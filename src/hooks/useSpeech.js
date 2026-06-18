import { useState, useRef, useCallback } from "react";

// Hindi → English translation map for common fabrication words
const HI_EN_MAP = {
  // Numbers
  एक: "1",
  दो: "2",
  तीन: "3",
  चार: "4",
  पाँच: "5",
  पांच: "5",
  छह: "6",
  सात: "7",
  आठ: "8",
  नौ: "9",
  दस: "10",
  // Materials
  "स्क्वायर ट्यूब": "SQUARE TUBE",
  "चौकोर पाइप": "SQUARE TUBE",
  "राउंड पाइप": "ROUND PIPE",
  "गोल पाइप": "ROUND PIPE",
  एंगल: "ANGLE",
  कोण: "ANGLE",
  फ्लैट: "FLAT BAR",
  पट्टी: "FLAT BAR",
  बर्ची: "BERCHI",
  बर्चि: "BERCHI",
  बॉल: "BALL",
  गोला: "BALL",
  "चमकदार रॉड": "BRIGHT ROD",
  "चमकीली छड़": "BRIGHT ROD",
  प्राइमर: "YELLOW PRIMER",
  पेंट: "PAINT",
  गेट: "GATE",
  दरवाजा: "GATE",
  ग्रिल: "GRILL",
  जाली: "GRILL",
  रेलिंग: "RAILING",
  सीढ़ी: "STAIRCASE RAILING",
  शेड: "SHED",
  छत: "ROOFING SHED",
  फेंसिंग: "FENCING",
  // Sizes
  मिलीमीटर: "MM",
  सेंटीमीटर: "CM",
  इंच: "INCH",
  फुट: "FEET",
  मीटर: "METER",
  // Units
  किलो: "KG",
  किलोग्राम: "KG",
  "स्क्वायर फुट": "SQ.FT",
  "वर्ग फुट": "SQ.FT",
  // Actions (ignored in output)
  जोड़ो: "",
  लिखो: "",
  डालो: "",
  करो: "",
  नोट: "NOTE",
  नोट्स: "NOTE",
  फिनिशिंग: "WITH FINISHING",
};

function translateHindiToEnglish(text) {
  let result = text;
  // Replace known Hindi words
  Object.entries(HI_EN_MAP).forEach(([hi, en]) => {
    result = result.replace(new RegExp(hi, "gi"), en);
  });
  // Clean up extra spaces
  return result.replace(/\s+/g, " ").trim().toUpperCase();
}

export function useSpeech() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef(null);

  const startListening = useCallback((lang = "hi-IN", onResult) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(
        "Voice input not supported in this browser. Use Chrome on Android.",
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      const raw = event.results[0][0].transcript;
      setTranscript(raw);
      const translated =
        lang === "hi-IN" ? translateHindiToEnglish(raw) : raw.toUpperCase();
      onResult && onResult(translated, raw);
    };

    recognition.onerror = (e) => {
      console.error("Speech error:", e.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
    recognitionRef.current = recognition;
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const speak = useCallback((text, lang = "hi-IN") => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }, []);

  return { isListening, transcript, startListening, stopListening, speak };
}
