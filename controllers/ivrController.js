const ivrService = require('../services/ivrService');
const { IVR_OPTIONS, LANGUAGES } = require('../config/constants');

exports.handleVoiceCall = (req, res) => {
  const twiml = new Twilio.twiml.VoiceResponse();
  
  twiml.say({
    voice: 'alice',
    language: 'hi-IN'
  }, 'स्वागत है जलसाथी में। अपनी रिपोर्ट दर्ज करने के लिए निम्नलिखित विकल्प दबाएं।');
  
  const gather = twiml.gather({
    numDigits: 1,
    action: '/webhooks/twilio/gather',
    timeout: 10
  });
  
  gather.say('1 दबाएं पानी के लिए, 2 बिजली के लिए, 3 कचरे के लिए, 4 अपनी इको स्कोर सुनने के लिए।');
  
  twiml.redirect('/webhooks/twilio/voice');
  
  res.type('text/xml');
  res.send(twiml.toString());
};

exports.handleKeyPress = async (req, res) => {
  const twiml = new Twilio.twiml.VoiceResponse();
  const { Digits, From } = req.body;
  const option = IVR_OPTIONS[Digits];

  if (!option) {
    twiml.say('अमान्य विकल्प। कृपया पुनः प्रयास करें।');
    twiml.redirect('/webhooks/twilio/voice');
    res.type('text/xml');
    res.send(twiml.toString());
    return;
  }

  try {
    switch (option) {
      case 'water_report':
        await ivrService.handleResourceReport(From, 'water');
        break;
      case 'eco_score':
        await ivrService.playEcoScore(From);
        break;
      default:
        twiml.say('यह सुविधा जल्द ही उपलब्ध होगी।');
    }
  } catch (error) {
    twiml.say('कुछ त्रुटि हुई। कृपया पुनः प्रयास करें।');
  }

  twiml.redirect('/webhooks/twilio/voice');
  res.type('text/xml');
  res.send(twiml.toString());
};