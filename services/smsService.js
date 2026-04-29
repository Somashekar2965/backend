const twilioConfig = require('../config/twilio');
const whatsappConfig = require('../config/whatsapp');
const { client } = twilioConfig;
const languageHelper = require('../utils/localLanguageHelper');
const logger = require('../utils/logger');
const { db, admin } = require('../firebaseAdmin');
const reportService = require('./reportService');
const User = require('../models/User');
const formatter = require('../utils/formatter');

/**
 * SMS Service - Handles inbound SMS + bulk nudges
 * Supports feature phones + WhatsApp
 */
class SMSService {
  /**
   * Process incoming SMS (Missed call style: "W25" = 25L Water)
   */
  async processSMSReport(phoneNumber, message) {
    try {
      const normalizedPhone = phoneNumber.replace('+91', '').replace('whatsapp:', '');
      const user = await User.findByPhone(normalizedPhone);
      
      if (!user) {
        await this.sendSMS(phoneNumber, languageHelper.getMessage('errors.registerFirst', user?.language || 'hi'));
        return;
      }

      // Parse formats: "W25", "water 25", "1 25"
      const parsed = this.parseSMSMessage(message);
      if (!parsed) {
        await this.sendSMS(phoneNumber, '📝 Format: W25 (25L water) or E15 (15kWh)');
        return;
      }

      // Create report
      const report = await reportService.createReport({
        userId: user.uid,
        communityId: user.communityId,
        resourceType: parsed.type,
        quantity: parsed.quantity,
        source: 'sms'
      });

      // Send confirmation + score
      const scoreDoc = await db.collection('scores').doc(user.uid).get();
      const score = scoreDoc.exists ? scoreDoc.data().dailyScore || 0 : 0;
      
      const confirmation = formatter.formatSMS('report', {
        quantity: parsed.quantity,
        resource: languageHelper.getResourceName(parsed.type, user.language),
        score
      }, user.language);

      await this.sendSMS(phoneNumber, confirmation);
      
      logger.info('SMS Report processed', { phone: normalizedPhone, reportId: report.id });
      
    } catch (error) {
      logger.error('SMS processing failed', { phone: phoneNumber, error: error.message });
      await this.sendSMS(phoneNumber, languageHelper.getMessage('errors.network', 'hi'));
    }
  }

  /**
   * Parse SMS message to extract resource + quantity
   */
  parseSMSMessage(message) {
    const normalized = message.trim().toLowerCase();
    
    // Format 1: W25, E15, K10 (water, electricity, waste)
    const shortMatch = normalized.match(/^([wek])\s*(\d{1,4})$/);
    if (shortMatch) {
      const [, type, qty] = shortMatch;
      return {
        type: { w: 'water', e: 'electricity', k: 'waste' }[type],
        quantity: parseFloat(qty)
      };
    }

    // Format 2: water 25, paani 25
    const synonyms = {
      water: ['water', 'w', 'paani', 'నీరు', 'நீர்', 'ನೀರು'],
      electricity: ['electricity', 'e', 'bijli', 'విద్యుత్', 'மின்சாரம்', 'ವಿದ್ಯುತ್'],
      waste: ['waste', 'k', 'kachra', 'కచ్చ', 'கழிவு', 'ಅಪಶಿಷ್ಟ']
    };

    for (const [type, words] of Object.entries(synonyms)) {
      const wordMatch = words.find(word => normalized.startsWith(word));
      if (wordMatch) {
        const qtyMatch = normalized.match(/\d{1,4}/);
        if (qtyMatch) {
          return { type, quantity: parseFloat(qtyMatch[0]) };
        }
      }
    }

    return null;
  }

  /**
   * Send single SMS
   */
  async sendSMS(to, body, language = 'hi') {
    try {
      // Truncate to 160 chars
      const message = body.substring(0, 157) + ' #JalSaathi';
      
      const result = await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: to
      });

      logger.info('SMS sent', { to, sid: result.sid, length: message.length });
      return result;
    } catch (error) {
      logger.error('SMS send failed', { to, error: error.message });
      throw error;
    }
  }

  /**
   * Bulk nudge to community/language group
   */
  async sendBulkNudge(phoneNumbers, message, language = 'hi') {
    const results = [];
    const errors = [];

    // Process in batches of 10 (Twilio limits)
    for (let i = 0; i < phoneNumbers.length; i += 10) {
      const batch = phoneNumbers.slice(i, i + 10);
      const batchPromises = batch.map(phone => 
        this.sendSMS(phone, message, language).catch(err => {
          errors.push({ phone, error: err.message });
        })
      );
      
      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
      
      // Rate limit between batches
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    logger.info('Bulk nudge complete', { 
      sent: results.length, 
      failed: errors.length, 
      total: phoneNumbers.length 
    });

    return { sent: results.length, failed: errors.length, errors };
  }

  /**
   * Send daily nudge to all active users
   */
  async sendDailyNudges() {
    const usersSnapshot = await db.collection('users')
      .where('lastNudge', '<=', admin.firestore.Timestamp.fromDate(new Date(Date.now() - 24*60*60*1000)))
      .limit(1000)
      .get();

    const nudges = {};
    for (const doc of usersSnapshot.docs) {
      const user = doc.data();
      const phone = `+91${user.phoneNumber}`;
      
      if (!nudges[user.language]) {
        nudges[user.language] = [];
      }
      nudges[user.language].push(phone);
    }

    const results = [];
    for (const [lang, phones] of Object.entries(nudges)) {
      const message = languageHelper.getRandomNudge(lang);
      const result = await this.sendBulkNudge(phones, message, lang);
      results.push(result);
    }

    return results;
  }

  /**
   * Handle Twilio SMS status callbacks
   */
  async handleStatusCallback(statusData) {
    logger.info('SMS Status', statusData);
    
    // Update delivery stats in Firestore
    await db.collection('sms-stats').add({
      ...statusData,
      receivedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return { acknowledged: true };
  }
}

module.exports = new SMSService();