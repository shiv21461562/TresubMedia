import { useState, useEffect, useRef } from "react";

const WhatsAppIcon = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.386.7 4.61 1.906 6.478L4 29l7.72-1.87A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.75a9.7 9.7 0 0 1-4.95-1.36l-.355-.21-4.58 1.11 1.128-4.46-.232-.366A9.68 9.68 0 0 1 5.25 15c0-5.93 4.824-10.75 10.754-10.75S26.75 9.07 26.75 15 21.934 24.75 16.004 24.75z" />
    <path d="M21.62 17.86c-.303-.152-1.79-.883-2.067-.984-.278-.101-.48-.152-.682.152-.202.303-.783.983-.96 1.185-.176.202-.353.227-.656.076-.303-.152-1.28-.472-2.44-1.508-.902-.804-1.512-1.798-1.689-2.101-.176-.303-.019-.467.133-.618.136-.136.303-.354.454-.53.152-.177.202-.303.303-.505.101-.202.05-.379-.025-.53-.076-.152-.682-1.646-.935-2.254-.246-.591-.497-.511-.682-.52l-.582-.01c-.202 0-.53.076-.808.379-.278.303-1.06 1.036-1.06 2.527s1.086 2.933 1.238 3.135c.152.202 2.137 3.263 5.176 4.575.723.312 1.287.499 1.727.638.726.231 1.386.198 1.908.12.582-.087 1.79-.732 2.043-1.44.253-.707.253-1.313.177-1.44-.076-.126-.278-.202-.582-.353z" />
  </svg>
);

const MESSAGE = "Hi there! Need any help? 👋";
const TYPE_SPEED = 45; // ms per character
const HOLD_AFTER_TYPING = 1500; // ms popup stays after text finishes

const WhatsAppButton = () => {
  const phoneNumber = "919876543210";

  const [isHovered, setIsHovered] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);

  const typeTimeoutRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const clearTimers = () => {
    if (typeTimeoutRef.current) clearTimeout(typeTimeoutRef.current);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
  };

  const handleMouseEnter = () => {
    clearTimers();
    setIsHovered(true);
    setShowPopup(true);
    setTypedText("");
    setIsTypingDone(false);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    clearTimers();
    setShowPopup(false);
    setIsTypingDone(false);
  };

  // Typewriter effect — runs while popup is open
  useEffect(() => {
    if (!showPopup) return;

    if (typedText.length < MESSAGE.length) {
      typeTimeoutRef.current = setTimeout(() => {
        setTypedText(MESSAGE.slice(0, typedText.length + 1));
      }, TYPE_SPEED);
    } else {
      setIsTypingDone(true);
    }

    return () => clearTimeout(typeTimeoutRef.current);
  }, [showPopup, typedText]);

  // Auto-close once typing is done, regardless of hover state
  useEffect(() => {
    if (isTypingDone) {
      closeTimeoutRef.current = setTimeout(() => {
        setShowPopup(false);
      }, HOLD_AFTER_TYPING);
    }
    return () => clearTimeout(closeTimeoutRef.current);
  }, [isTypingDone]);

  useEffect(() => clearTimers, []);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3">
      {/* Typewriter popup */}
      <div
        className={`
          relative max-w-[240px]
          rounded-2xl rounded-br-sm
          bg-white
          px-4 py-3
          shadow-xl
          text-sm text-gray-800
          transition-all duration-300 ease-out
          ${showPopup ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-95 pointer-events-none"}
        `}
      >
        <span>{typedText}</span>
        <span
          className={`inline-block w-[2px] h-4 align-middle ml-0.5 bg-gray-500 ${
            isTypingDone ? "opacity-0" : "animate-pulse"
          }`}
        />
        {/* little tail */}
        <span className="absolute -bottom-1.5 right-4 w-3 h-3 bg-white rotate-45 rounded-[2px]" />
      </div>

      {/* WhatsApp button */}
      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Ripple */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"></span>

        {/* Button */}
        <div
          className="
            relative
            w-16 h-16
            rounded-full
            bg-[#25D366]
            flex items-center justify-center
            shadow-xl
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:shadow-[0_0_30px_rgba(37,211,102,0.7)]
          "
        >
          <WhatsAppIcon className="text-white w-8 h-8" />
        </div>
      </a>
    </div>
  );
};

export default WhatsAppButton;
