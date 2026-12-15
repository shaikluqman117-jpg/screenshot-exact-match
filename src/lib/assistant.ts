export const languages = ["English", "Hindi", "Hinglish", "Tamil"] as const;
export type Language = (typeof languages)[number];

export type AssistantReply = {
  content: string;
  followUps: string[];
  summary: string[];
  urgent: boolean;
};

const emergencyPattern = /chest pain|can'?t breathe|cannot breathe|trouble breathing|severe bleeding|unconscious|suicid|सीने में दर्द|सांस नहीं|மூச்சு|மார்பு வலி/i;

const emergencyReplies: Record<Language, string> = {
  English: "This may need urgent medical attention. Call your local emergency number now or ask someone nearby to help you. Do not wait for this demo conversation. If you can, tell the dispatcher your location and what is happening.",
  Hindi: "इसमें तुरंत चिकित्सा सहायता की आवश्यकता हो सकती है। अभी अपना स्थानीय आपातकालीन नंबर डायल करें या पास के किसी व्यक्ति से मदद माँगें। इस डेमो बातचीत का इंतज़ार न करें।",
  Hinglish: "Iske liye urgent medical help chahiye ho sakti hai. Abhi local emergency number par call karein ya paas ke kisi vyakti se madad maangein. Is demo conversation ka wait na karein.",
  Tamil: "இதற்கு அவசர மருத்துவ உதவி தேவைப்படலாம். இப்போதே உங்கள் உள்ளூர் அவசர எண்ணை அழைக்கவும் அல்லது அருகிலுள்ளவரிடம் உதவி கேட்கவும். இந்த டெமோ உரையாடலுக்காக காத்திருக்க வேண்டாம்.",
};

const genericReplies: Record<Language, string> = {
  English: "Thank you for sharing that. Symptoms can have many possible explanations, and this demonstration cannot diagnose you. It may help to note when they started, whether they are changing, and any other symptoms. A qualified clinician can assess persistent, worsening or concerning symptoms.",
  Hindi: "बताने के लिए धन्यवाद। लक्षणों के कई संभावित कारण हो सकते हैं और यह डेमो निदान नहीं कर सकता। लक्षण कब शुरू हुए, क्या वे बदल रहे हैं और अन्य लक्षण हैं या नहीं, इसे नोट करना मददगार हो सकता है। लगातार या बढ़ते लक्षणों के लिए योग्य चिकित्सक से सलाह लें।",
  Hinglish: "Share karne ke liye thank you. Symptoms ke kai possible reasons ho sakte hain, aur yeh demo diagnosis nahi kar sakta. Symptoms kab start hue, badal rahe hain ya nahi, aur anya symptoms ko note karna useful ho sakta hai. Persistent ya worsening symptoms ke liye qualified clinician se salah lein.",
  Tamil: "பகிர்ந்ததற்கு நன்றி. அறிகுறிகளுக்கு பல காரணங்கள் இருக்கலாம்; இந்த டெமோ நோயை கண்டறியாது. அவை எப்போது தொடங்கின, மாறுகின்றனவா, வேறு அறிகுறிகள் உள்ளனவா என்பதை குறித்துக் கொள்ளுங்கள். தொடரும் அல்லது மோசமடையும் அறிகுறிகளுக்கு தகுதியான மருத்துவரை அணுகவும்.",
};

const followUps: Record<Language, string[]> = {
  English: ["How long have you had this?", "What self-care is reasonable?", "When should I seek care?"],
  Hindi: ["लक्षण कितने समय से हैं?", "घर पर क्या सावधानी रख सकता हूँ?", "डॉक्टर से कब मिलना चाहिए?"],
  Hinglish: ["Symptoms kitne din se hain?", "Ghar par kya care kar sakta hoon?", "Doctor ko kab dikhana chahiye?"],
  Tamil: ["எத்தனை நாட்களாக உள்ளது?", "வீட்டில் என்ன கவனிப்பு செய்யலாம்?", "எப்போது மருத்துவரை பார்க்க வேண்டும்?"],
};

export function getAssistantReply(input: string, language: Language): AssistantReply {
  if (emergencyPattern.test(input)) {
    return {
      content: emergencyReplies[language],
      urgent: true,
      followUps: [],
      summary: ["Urgent warning signs were mentioned", "Emergency services should be contacted now", "No further demo assessment is appropriate"],
    };
  }

  if (/sore throat|throat pain|गले|தொண்டை/i.test(input)) {
    const soreThroatReplies: Record<Language, string> = {
      English: "A sore throat can occur with viral infections, irritation and other causes. General comfort measures include fluids, rest and warm salt-water gargling for adults when safe. Seek medical advice for severe or persistent symptoms, a high fever, a rash, or difficulty swallowing. Trouble breathing needs emergency help.",
      Hindi: "गले का दर्द वायरल संक्रमण, जलन और अन्य कारणों से हो सकता है। आराम, पर्याप्त तरल और वयस्कों के लिए सुरक्षित होने पर गुनगुने नमक के पानी से गरारे सहायक हो सकते हैं। तेज़ या लंबे समय तक रहने वाले लक्षणों, तेज़ बुखार या निगलने में कठिनाई पर चिकित्सा सलाह लें। सांस लेने में कठिनाई पर आपातकालीन मदद लें।",
      Hinglish: "Sore throat viral infection, irritation aur anya reasons se ho sakta hai. Rest, fluids aur adults ke liye safe ho toh warm salt-water gargle comfort ke liye helpful ho sakte hain. Severe ya persistent symptoms, high fever ya swallowing difficulty par medical advice lein. Breathing trouble mein emergency help lein.",
      Tamil: "தொண்டை வலி வைரஸ் தொற்று, எரிச்சல் மற்றும் பிற காரணங்களால் ஏற்படலாம். ஓய்வு, திரவங்கள், வயது வந்தோருக்கு பாதுகாப்பாக இருந்தால் வெதுவெதுப்பான உப்பு நீரில் கொப்பளித்தல் ஆறுதல் அளிக்கலாம். கடுமையான அல்லது நீடிக்கும் அறிகுறிகள், அதிக காய்ச்சல், விழுங்க சிரமம் இருந்தால் மருத்துவ ஆலோசனை பெறவும். மூச்சுத்திணறலுக்கு அவசர உதவி தேவை.",
    };
    return { content: soreThroatReplies[language], urgent: false, followUps: followUps[language], summary: ["Sore throat was the main concern", "Possible causes are broad; no diagnosis was made", "Red flags include breathing difficulty and severe or persistent symptoms"] };
  }

  return {
    content: genericReplies[language],
    urgent: false,
    followUps: followUps[language],
    summary: ["A general health concern was shared", "No diagnosis or treatment was provided", "Duration, severity and associated symptoms are useful for a clinician"],
  };
}
