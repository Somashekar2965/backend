const twilio = require('twilio');

// WhatsApp uses Twilio Sandbox for testing
const whatsappConfig = {
  client: twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN),
  
  // WhatsApp Sandbox Numbers (replace with production)
  sandboxFrom: 'whatsapp:+14155238886', // Twilio Sandbox
  joinToken: 'join gentle-rain', // Your sandbox join code
  
  // Production WhatsApp (when approved)
  productionFrom: 'whatsapp:+1234567890',
  
  // Message templates for WhatsApp
  templates: {
    reportConfirmation: (resource, quantity, score) => 
      `✅ *${resource.toUpperCase()} Report Submitted!*\n${quantity}L reported\n🎯 Your Score: ${score}/100\n\nKeep it up! 💚`,
    
    dailyNudge: (tip) => 
      `💡 *Daily Eco Tip*\n${tip}\n\nTogether we save! 🌍`,
    
    communityUpdate: (stats) => 
      `🏘️ *Community Update*\n💧 Water Saved: ${stats.water}L\n⚡ Power Saved: ${stats.power}kWh\n📊 Avg Score: ${stats.avg}%`
  },
  
  // WhatsApp specific limits
  limits: {
    messagesPerSecond: 1,
    dailyLimit: 1000
  }
};

const sendWhatsApp = async (to, body, template = 'default') => {
  try {
    const message = whatsappConfig.templates[template] ? 
      whatsappConfig.templates[template](body) : body;
    
    const result = await whatsappConfig.client.messages.create({
      body: message,
      from: whatsappConfig.sandboxFrom,
      to: `whatsapp:${to}`
    });
    
    return result;
  } catch (error) {
    console.error('WhatsApp send failed:', error);
    throw error;
  }
};

module.exports = {
  ...whatsappConfig,
  sendWhatsApp
};