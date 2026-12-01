import { useCallback, useEffect, useRef, useState } from "react";
import repaxBanner from "../../assets/RepaxPopup/repax-popup.png";

// Agar banner par click karke kisi page par bhejna ho to yahan link daal do.
// Khali chhodoge to banner sirf dikhega (link nahi lagega).
const BANNER_LINK = "";

// Website open hone ke kitni der baad popup aaye (milliseconds)
const OPEN_DELAY = 600;

const RepaxPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeBtnRef = useRef(null);
  const zoomRef = useRef(null);

  // Smooth close: pehle fade-out animation, phir unmount
  const closePopup = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => setIsOpen(false), 250);
  }, []);

  // Page open hone par thodi der baad popup dikhao
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), OPEN_DELAY);
    return () => clearTimeout(timer);
  }, []);

  // Escape key se close
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleEscape);
    closeBtnRef.current?.focus();

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, closePopup]);

  // Popup ka continuous zoom in / zoom out (JS se chalta hai, isliye CSS override ya
  // reduced-motion setting isse band nahi kar sakti)
  useEffect(() => {
    if (!isOpen || !zoomRef.current) return;

    const zoom = zoomRef.current.animate(
      [
        { transform: "scale(0.97)" },
        { transform: "scale(1.05)" },
        { transform: "scale(0.97)" },
      ],
      { duration: 3200, iterations: Infinity, easing: "ease-in-out" }
    );

    return () => zoom.cancel();
  }, [isOpen]);

  if (!isOpen) return null;

  const banner = (
    <img
      src={repaxBanner}
      alt="RE PAX India Solar Summit Awards and Expo"
      className="block h-auto max-h-[72vh] w-full object-contain"
      draggable={false}
    />
  );

  return (
    <>
      {/* Overlay: navbar (top 90px) khula rahega, bahar click karne par popup band */}
      <div
        onClick={closePopup}
        className={`repax-overlay fixed inset-x-0 bottom-0 top-[90px] z-[99999] flex items-center justify-center bg-black/75 px-4 py-5 backdrop-blur-[3px] sm:px-6 ${
          isClosing ? "repax-overlay-out" : ""
        }`}
      >
        {/* Popup Box */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="RE PAX India Solar Summit 2026"
          onClick={(e) => e.stopPropagation()}
          className={`repax-box relative w-full max-w-[680px] ${
            isClosing ? "repax-box-out" : ""
          }`}
        >
          <div ref={zoomRef} className="repax-zoom relative">
          {/* Soft glow peeche */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-amber-400/30 via-red-500/20 to-orange-300/30 blur-2xl"
          />

      






{/* Close Button */}
<button
  ref={closeBtnRef}
  onClick={closePopup}
  aria-label="Close popup"
  className="
    absolute -right-3 -top-3 z-20
    flex h-10 w-10 items-center justify-center
    rounded-full
   bg-red-600
    text-3xl font-light leading-none text-white
    transition-all duration-300
    hover:rotate-90 hover:scale-110
    hover:bg-[#7f1d1d]
    focus:outline-none
    sm:-right-4 sm:-top-4 sm:h-11 sm:w-11
  "
>
  &times;
</button>






          {/* Banner */}
          <div className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.6)]">
            {BANNER_LINK ? (
              <a href={BANNER_LINK} target="_blank" rel="noopener noreferrer">
                {banner}
              </a>
            ) : (
              banner
            )}
          </div>

          {/* Caption */}
          <p className="mt-4 text-center text-[10px] font-semibold tracking-[3px] text-white/90 sm:text-xs">
            RE PAX INDIA • SOLAR SUMMIT & AWARDS • 2026
          </p>
          </div>
        </div>
      </div>

      <style>{`
        /* Popup open animation */
        .repax-overlay {
          animation: repaxFadeIn 0.35s ease-out both;
        }
        .repax-box {
          animation: repaxPopIn 0.5s cubic-bezier(0.22, 1.2, 0.36, 1) both;
        }

        /* Popup close animation */
        .repax-overlay-out {
          animation: repaxFadeOut 0.25s ease-in both;
        }
        .repax-box-out {
          animation: repaxPopOut 0.25s ease-in both;
        }

        @keyframes repaxFadeIn  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes repaxFadeOut { from { opacity: 1; } to { opacity: 0; } }

        @keyframes repaxPopIn {
          from { opacity: 0; transform: translateY(24px) scale(0.92); }
          to   { opacity: 1; transform: translateY(-12px) scale(1); }
        }
        @keyframes repaxPopOut {
          from { opacity: 1; transform: translateY(-12px) scale(1); }
          to   { opacity: 0; transform: translateY(12px) scale(0.95); }
        }
      `}</style>
    </>
  );
};

export default RepaxPopup;