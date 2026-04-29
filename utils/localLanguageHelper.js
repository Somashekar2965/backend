const { LANGUAGES } = require('../config/constants');

/**
 * Complete Local Language Helper for JalSaathi
 * Supports Hindi, Marathi, Tamil, Telugu, KANNADA
 */
class LocalLanguageHelper {
  constructor() {
    this.messages = {
      // Language Mapping Update
      LANGUAGES: {
        1: 'hi',  // Hindi
        2: 'mr',  // Marathi
        3: 'ta',  // Tamil
        4: 'te',  // Telugu
        5: 'kn'   // Kannada ✅ NEW
      },

      // Welcome & Menu Messages
      welcome: {
        hi: 'स्वागत है जलसाथी में! अपनी रिपोर्ट के लिए नंबर दबाएं।',
        mr: 'जलसाथी मध्ये स्वागत आहे! अहवालासाठी क्रमांक दाबा।',
        ta: 'ஜல் சாதி வரவேற்கிறது! உங்கள் அறிக்கைக்கான எண்ணை அழுத்தவும்।',
        te: 'జల్ సాథి లో స్వాగతం! మీ నివేదిక కోసం సంఖ్య నొక్కండి।',
        kn: 'ಜಲಸಾಥಿ ಸ್ವಾಗತ! ನಿಮ್ಮ ವರದಿಗೆ ಸಂಖ್ಯೆ ಒತ್ತಿ।' // ✅ Kannada
      },

      // Resource Selection Menu
      resourceMenu: {
        hi: '1-पानी, 2-बिजली, 3-कचरा, 4-स्कोर सुनें, 5-सामुदायिक आंकड़े, 9-भाषा',
        mr: '1-पाणी, 2-विजेच्या, 3-कचरा, 4-स्कोअर ऐका, 5-समुदाय आकडेवारी, 9-भाषा',
        ta: '1-நீர், 2-மின்சாரம், 3-கழிவு, 4-மதிப்பெண் கேளுங்கள், 5-சமூக புள்ளிவிவரங்கள், 9-மொழி',
        te: '1-నీరు, 2-విద్యుత్, 3-అవసరాలు, 4-స్కోర్ వినండి, 5-సమాజ డేటా, 9-భాష',
        kn: '1-ನೀರು, 2-ವಿದ್ಯುತ್, 3-ಅಪಶಿಷ್ಟ, 4-ಸ್ಕೋರ್ ಕೇಳಿ, 5-ಸಮುದಾಯ ಡೇಟಾ, 9-ಭಾಷೆ' // ✅ Kannada
      },

      // Quantity Input Prompts
      quantityPrompt: {
        hi: 'अब मात्रा दर्ज करें। उदाहरण: 20 के लिए 20 दबाएं।',
        mr: 'आता प्रमाण नोंदवा. उदाहरण: 20 साठी 20 दाबा।',
        ta: 'இப்போது அளவை உள்ளிடவும். எடுத்துக்காட்டு: 20 க்கு 20 அழுத்தவும்।',
        te: 'ఇప్పుడు మొత్తం నమోదు చేయండి. ఉదాహరణ: 20 కి 20 నొక్కండి।',
        kn: 'ಈಗ ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ. ಉದಾ: 20 ಗೆ 20 ಒತ್ತಿ।' // ✅ Kannada
      },

      // Resource Names
      resources: {
        hi: { water: 'पानी', electricity: 'बिजली', waste: 'कचरा' },
        mr: { water: 'पाणी', electricity: 'विजेच्या', waste: 'कचरा' },
        ta: { water: 'நீர்', electricity: 'மின்சாரம்', waste: 'கழிவு' },
        te: { water: 'నీరు', electricity: 'విద్యుత్', waste: 'కచ్చ' },
        kn: { water: 'ನೀರು', electricity: 'ವಿದ್ಯುತ್', waste: 'ಅಪಶಿಷ್ಟ' } // ✅ Kannada
      },

      // Confirmation Messages
      confirmation: {
        hi: 'रिपोर्ट दर्ज हो गई! आपका स्कोर बढ़ गया। धन्यवाद!',
        mr: 'अहवाल नोंदवला! तुमचा स्कोअर वाढला. धन्यवाद!',
        ta: 'அறிக்கை பதிவு செய்யப்பட்டது! உங்கள் மதிப்பெண் அதிகரித்தது. நன்றி!',
        te: 'నివేదిక రికార్డు అయింది! మీ స్కోర్ పెరిగింది. ధన్యవాదాలు!',
        kn: 'ವರದಿ ನಮೂದಿಸಲ್ಪಟ್ಟಿದೆ! ನಿಮ್ಮ ಸ್ಕೋರ್ ಹೆಚ್ಚಾಗಿದೆ. ಧನ್ಯವಾದಗಳು!' // ✅ Kannada
      },

      // Eco Score Messages
      ecoScore: {
        hi: (score) => `आपका आज का इको स्कोर ${Math.round(score)} है।`,
        mr: (score) => `तुमचा आजचा इको स्कोअर ${Math.round(score)} आहे।`,
        ta: (score) => `உங்கள் இன்றைய எக்கோ மதிப்பெண் ${Math.round(score)} ஆகும்।`,
        te: (score) => `మీ ఈ రోజు ఎకో స్కోర్ ${Math.round(score)} ఉంది।`,
        kn: (score) => `ನಿಮ್ಮ ಇಂದಿನ ಇಕೋ ಸ್ಕೋರ್ ${Math.round(score)} ಆಗಿದೆ।` // ✅ Kannada
      },

      // Nudges/Tips - 10 Kannada nudges
      nudges: {
        hi: [
          '💧 1 बाल्टी पानी कम इस्तेमाल करें',
          '⚡ लाइट बंद करना न भूलें',
          '♻️ कचरा अलग करें',
          '🚰 नल बंद रखें',
          '🌱 प्लास्टिक कम करें'
        ],
        mr: [
          '💧 1 बाल्टी पाणी कमी वापरा',
          '⚡ दिवा बंद करा विसरू नका',
          '♻️ कचरा वेगळे करा',
          '🚰 नळ बंद ठेवा'
        ],
        ta: [
          '💧 1 குட்டை நீர் குறைவாக பயன்படுத்தவும்',
          '⚡ விளக்கை அணைக்க மறவாதீர்கள்',
          '♻️ கழிவுகளை பிரித்து வைக்கவும்'
        ],
        te: [
          '💧 1 తవ్వు నీరు తక్కువ ఉపయోగించండి',
          '⚡ లైట్ ఆఫ్ చేయడం మరచిపోకండి',
          '♻️ కచ్చ వేరు చేయండి'
        ],
        kn: [ // ✅ 10 NEW KANNADA NUDGES
          '💧 1 ಬಿಲ್ಲಿ ನೀರು ಕಡಿಮೆ ಬಳಸಿ',
          '⚡ ಲೈಟ್ ಆಫ್ ಮಾಡಲು ಮರೆಯಬೇಡಿ',
          '♻️ ಕಸವನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ',
          '🚰 ನೀರು ತೆರೆದಿಟ್ಟುಕೊಳ್ಳಬೇಡಿ',
          '🌱 ಪ್ಲಾಸ್ಟಿಕ್ ಕಡಿಮೆ ಬಳಸಿ',
          '💡 ಫ್ಯಾನ್ ಸ್ಪೀಡ್ ಕಡಿಮೆ ಮಾಡಿ',
          '🛁 ಸ್ನಾನಕ್ಕೆ 2 ಬಿಲ್ಲಿ ನೀರು',
          '🔌 ಪ್ಲಗ್ ಖಾಲಿ ಮಾಡಿ',
          '📱 ಫೋನ್ ಚಾರ್ಜರ್ ಆಫ್ ಮಾಡಿ',
          '🌳 ಮರಗಳನ್ನು ಉಳಿಸಿ'
        ]
      },

      // Community Stats
      communityStats: {
        hi: (stats) => `समुदाय ने ${stats.water}L पानी बचाया! औसत स्कोर ${stats.avg}%`,
        mr: (stats) => `समुदायाने ${stats.water}L पाणी वाचवले! सरासरी स्कोअर ${stats.avg}%`,
        ta: (stats) => `சமூகம் ${stats.water}L நீரை சேமித்தது! சராசரி மதிப்பெண் ${stats.avg}%`,
        te: (stats) => `సమాజం ${stats.water}L నీరు ఆదా చేసింది! సగటు స్కోర్ ${stats.avg}%`,
        kn: (stats) => `ಸಮುದಾಯ ${stats.water}L ನೀರು ಉಳಿಸಿದೆ! ಸರಾಸರಿ ಸ್ಕೋರ್ ${stats.avg}%` // ✅ Kannada
      },

      // Error Messages
      errors: {
        hi: {
          invalid: 'अमान्य विकल्प। मुख्य मेनू पर वापस।',
          timeout: 'समय समाप्त। मुख्य मेनू पर वापस।',
          network: 'नेटवर्क समस्या। पुनः प्रयास करें।'
        },
        mr: {
          invalid: 'अयोग्य पर्याय. मुख्य मेनूपर परत.',
          timeout: 'वेळ संपला. मुख्य मेनूपर परत.',
          network: 'नेटवर्क समस्या. पुन्हा प्रयत्न करा.'
        },
        ta: {
          invalid: 'தவறான தேர்வு. மெயின் மெனுவுக்கு திரும்பவும்.',
          timeout: 'நேரம் முடிந்தது. மெயின் மெனுவுக்கு திரும்பவும்.',
          network: 'நெட்வொர்க் பிரச்சனை. மீண்டும் முயற்சிக்கவும்.'
        },
        te: {
          invalid: 'తప్పు ఎంపిక. ప్రధాన మెనూకు తిరిగి వెళ్లండి.',
          timeout: 'సమయం అయిపోయింది. ప్రధాన మెనూకు తిరిగి.',
          network: 'నెట్వర్క్ సమస్య. మళ్లీ ప్రయత్నించండి.'
        },
        kn: { // ✅ Kannada Errors
          invalid: 'ತಪ್ಪು ಆಯ್ಕೆ. ಮುಖ್ಯ ಮೆನುವಿಗೆ ಮರಳಿ.',
          timeout: 'ಸಮಯ ಮುಗಿದಿದೆ. ಮುಖ್ಯ ಮೆನುವಿಗೆ ಮರಳಿ.',
          network: 'ನೆಟ್ವರ್ಕ್ ಸಮಸ್ಯೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
        }
      }
    };
  }

  /**
   * Get message by key and language
   */
  getMessage(key, language = 'hi', params = {}) {
    const lang = this.getLanguageCode(language) || 'hi';
    
    if (!this.messages[key]?.[lang]) {
      console.warn(`Message key "${key}" not found for language "${lang}"`);
      return this.messages.errors[lang]?.invalid || this.messages.errors.hi.invalid;
    }

    let message = this.messages[key][lang];
    
    // Replace parameters or call function
    if (typeof message === 'function') {
      message = message(params);
    } else {
      Object.keys(params).forEach(param => {
        const regex = new RegExp(`{${param}}`, 'g');
        message = message.replace(regex, params[param]);
      });
    }

    return message;
  }

  /**
   * Get language code from input (number/key/code)
   */
  getLanguageCode(input) {
    // Check if number (IVR)
    if (typeof input === 'number' && this.messages.LANGUAGES[input]) {
      return this.messages.LANGUAGES[input];
    }
    
    // Check if direct code
    if (['hi', 'mr', 'ta', 'te', 'kn'].includes(input)) {
      return input;
    }
    
    return null;
  }

  /**
   * Get random nudge for language
   */
  getRandomNudge(language = 'hi') {
    const lang = this.getLanguageCode(language) || 'hi';
    const nudges = this.messages.nudges[lang] || this.messages.nudges.hi;
    const randomIndex = Math.floor(Math.random() * nudges.length);
    return nudges[randomIndex];
  }

  /**
   * Get resource name in local language
   */
  getResourceName(resourceType, language = 'hi') {
    const lang = this.getLanguageCode(language) || 'hi';
    return this.messages.resources[lang][resourceType] || resourceType;
  }

  /**
   * Format eco score message
   */
  formatEcoScore(score, language = 'hi') {
    return this.getMessage('ecoScore', language, { score });
  }

  /**
   * Get full IVR menu speech
   */
  getIVRMenu(language = 'hi') {
    return [
      this.getMessage('welcome', language),
      this.getMessage('resourceMenu', language)
    ].join(' ');
  }

  /**
   * Validate supported language
   */
  isValidLanguage(language) {
    return ['hi', 'mr', 'ta', 'te', 'kn'].includes(this.getLanguageCode(language));
  }

  /**
   * Get all supported languages
   */
  getSupportedLanguages() {
    return [
      { code: 'hi', name: 'हिंदी', ivrKey: 1 },
      { code: 'mr', name: 'मराठी', ivrKey: 2 },
      { code: 'ta', name: 'தமிழ்', ivrKey: 3 },
      { code: 'te', name: 'తెలుగు', ivrKey: 4 },
      { code: 'kn', name: 'ಕನ್ನಡ', ivrKey: 5 } // ✅ Kannada Added
    ];
  }

  getLanguageName(code) {
    const names = {
      hi: 'हिंदी',
      mr: 'मराठी',
      ta: 'தமிழ்',
      te: 'తెలుగు',
      kn: 'ಕನ್ನಡ' // ✅ Kannada
    };
    return names[code] || code;
  }
}

// Singleton instance
const languageHelper = new LocalLanguageHelper();
module.exports = languageHelper;