import React, { useState, useRef, useEffect } from "react";
import aiGif from "../../assets/logo/ai.gif";

function VoiceBot({ title, description }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);
  const voicesRef = useRef([]);

  /* --------------------------------
     LOAD VOICES PROPERLY
     (voices load asynchronously in Chrome)
  -------------------------------- */
  useEffect(() => {
    if (!window.speechSynthesis) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voicesRef.current = voices;
      }
    };

    loadVoices();

    // Chrome fires this event once voices are actually ready
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const pickFemaleVoice = (voices) => {
    if (!voices || voices.length === 0) return null;

    // Priority list of known natural-sounding female voices
    const preferredNames = [
      "Google हिन्दी",
      "Google UK English Female",
      "Google US English",
      "Microsoft Heera",
      "Microsoft Swara",
      "Microsoft Zira",
      "Samantha",
      "Veena",
    ];

    // 1) Exact known good voices
    for (const name of preferredNames) {
      const match = voices.find((v) => v.name === name);
      if (match) return match;
    }

    // 2) Indian English + likely female
    let voice = voices.find(
      (v) =>
        v.lang === "en-IN" &&
        /female|woman|girl|zira|heera|swara|sangeeta/i.test(v.name)
    );
    if (voice) return voice;

    // 3) Any en-IN voice
    voice = voices.find((v) => v.lang.startsWith("en-IN"));
    if (voice) return voice;

    // 4) Any English female-sounding voice
    voice = voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        /female|woman|girl|zira|samantha|susan|karen/i.test(v.name)
    );
    if (voice) return voice;

    // 5) Fallback: first available voice
    return voices[0];
  };

  const speak = () => {
    if (!window.speechSynthesis) {
      alert("Your browser does not support voice speech.");
      return;
    }

    // Agar pehle se bol rahi hai toh dobara start na ho
    if (window.speechSynthesis.speaking) return;

    window.speechSynthesis.cancel();

    const text = `Welcome to ${title}. ${description} 
    We invite you to explore our website and discover more about our services, 
    solutions, latest updates, and everything we have to offer. 
    Visit our website and explore more.`;

    const speech = new SpeechSynthesisUtterance(text);

    // Get freshest voice list (in case it loaded after mount)
    const voices =
      voicesRef.current.length > 0
        ? voicesRef.current
        : window.speechSynthesis.getVoices();

    const femaleVoice = pickFemaleVoice(voices);

    if (femaleVoice) {
      speech.voice = femaleVoice;
      speech.lang = femaleVoice.lang;
    } else {
      speech.lang = "en-IN";
    }

    // Natural, slightly upbeat female-style delivery
    speech.rate = 1.05;
    speech.pitch = 1.15;
    speech.volume = 1;

    utteranceRef.current = speech;

    speech.onstart = () => setIsSpeaking(true);
    speech.onend = () => {
      setIsSpeaking(false);
      utteranceRef.current = null;
    };
    speech.onerror = () => {
      setIsSpeaking(false);
      utteranceRef.current = null;
    };

    window.speechSynthesis.speak(speech);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    utteranceRef.current = null;
  };

  // Mobile/touch devices ke liye click se toggle (hover nahi hota touch pe)
  const handleClick = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speak();
    }
  };

  return (
    <button
      type="button"
      onMouseEnter={speak}
      onMouseLeave={stopSpeaking}
      onClick={handleClick}
      aria-label={
        isSpeaking ? `Stop listening about ${title}` : `Listen about ${title}`
      }
      title={isSpeaking ? "Stop voice" : `Listen about ${title}`}
      className={`
        relative
        flex
        items-center
        justify-center
        w-28 h-28
        sm:w-32 sm:h-32
        translate-y-6
        bg-transparent
        border-0
        outline-none
        p-0
        m-0
        cursor-pointer
        hover:scale-105
        active:scale-95
        transition-transform
        duration-300
        overflow-visible
        ${isSpeaking ? "scale-105" : ""}
      `}
    >
      <img
        src={aiGif}
        alt="AI Voice Assistant"
        draggable={false}
        className="
          w-full
          h-full
          object-contain
           scale-[1.4]
          pointer-events-none
          select-none
        "
      />

      {isSpeaking && (
        <>
          <span
            className="
              absolute
              inset-1
              rounded-full
              border-2
              border-red-400/70
              animate-ping
              pointer-events-none
            "
          />
          <span
            className="
              absolute
              inset-3
              rounded-full
              border
              border-red-300/40
              animate-pulse
              pointer-events-none
            "
          />
        </>
      )}

      <span
        className="
          absolute
          right-1
          bottom-1
          w-3
          h-3
          rounded-full
          bg-green-400
          border-2
          border-[#0b0f19]
          shadow-[0_0_8px_rgba(74,222,128,0.8)]
        "
      />
    </button>
  );
}

export default VoiceBot;