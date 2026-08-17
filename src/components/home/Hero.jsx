import { ArrowRight, Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import heroBg from "../../assets/heroBG4.png";

// ========== LOGO IMPORTS ==========
import emLogo from "../../assets/logo/em.webp";
import etesLogo from "../../assets/logo/etesevent.png";
import ppLogo from "../../assets/logo/powerpax.avif";
import cmLogo from "../../assets/logo/cm.png";
import rmLogo from "../../assets/logo/rm.webp";
import repaxLogo from "../../assets/logo/Repax.webp";
import tresubLogo from "../../assets/logo/tresub2.png";

// ========== ORBIT LOGOS DATA ==========
const orbitLogos = [
  {
    id: 1,
    label: "EM",
    logo: emLogo,
    url: "https://electricalmirror.net/",
    title: "Electrical Mirror",
    description:
      "Industry-focused media covering electrical, power and infrastructure developments.",
  },
  {
    id: 2,
    label: "ETES",
    logo: etesLogo,
    url: "https://www.etesevent.com/",
    title: "ETES Events",
    description:
      "Business events and conferences connecting energy professionals, brands and industry leaders.",
  },
  {
    id: 3,
    label: "PP",
    logo: ppLogo,
    url: "https://powerpaxindia.com/",
    title: "PowerPax",
    description:
      "Power and energy industry platform bringing together businesses, technology and opportunities.",
  },
  {
    id: 4,
    label: "CM",
    logo: cmLogo,
    url: "https://constructionmirror.com/",
    title: "Construction Mirror",
    description:
      "Construction and infrastructure media delivering industry news, insights and business updates.",
  },
  {
    id: 5,
    label: "RM",
    logo: rmLogo,
    url: "https://www.renewablemirror.com/",
    title: "Renewable Mirror",
    description:
      "Renewable energy media covering solar, wind, storage and the clean energy ecosystem.",
  },
  {
    id: 6,
    label: "RePax",
    logo: repaxLogo,
    url: "https://repaxindia.com/",
    title: "RE PAX India",
    description:
      "Renewable energy business platform connecting brands, professionals, events and industry opportunities.",
  },
];

const POPUP_WIDTH = 240;
const POPUP_EST_HEIGHT = 190;
const POPUP_GAP = 16;

function OrbitLogos({ size = 420, badgeSize = 82, duration = 18 }) {
  const [isPaused, setIsPaused] = useState(false);
  const [popup, setPopup] = useState(null);
  const closeTimer = useRef(null);
  const center = size / 2;

  const radius = center - badgeSize / 2 - 18;

  const getPosition = (index) => {
    const total = orbitLogos.length;
    const angle = -90 + (360 / total) * index;
    const rad = (angle * Math.PI) / 180;

    return {
      x: center + radius * Math.cos(rad) - badgeSize / 2,
      y: center + radius * Math.sin(rad) - badgeSize / 2,
    };
  };

  const openPopup = (item, targetEl) => {
    clearTimeout(closeTimer.current);
    const rect = targetEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;

    const placement =
      spaceAbove >= POPUP_EST_HEIGHT + POPUP_GAP || spaceAbove > spaceBelow
        ? "top"
        : "bottom";

    let left = centerX - POPUP_WIDTH / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - POPUP_WIDTH - 12));

    const top =
      placement === "top" ? rect.top - POPUP_GAP : rect.bottom + POPUP_GAP;
    const arrowLeft = Math.max(20, Math.min(centerX - left, POPUP_WIDTH - 20));

    setIsPaused(true);
    setPopup({ item, left, top, placement, arrowLeft });
  };

  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setPopup(null);
      setIsPaused(false);
    }, 150);
  };

  const cancelClose = () => clearTimeout(closeTimer.current);

  const toggleClickPopup = (item, targetEl) => {
    if (popup?.item.id === item.id) {
      setPopup(null);
      setIsPaused(false);
    } else {
      openPopup(item, targetEl);
    }
  };

  useEffect(() => {
    if (!popup) return;
    const close = () => {
      setPopup(null);
      setIsPaused(false);
    };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [popup]);

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div
        className="absolute rounded-full border-2 border-[#B8860B]"
        style={{ inset: "7%" }}
      />

      <div
        className="absolute rounded-full bg-[#B8860B]/5 blur-3xl"
        style={{ inset: "20%" }}
      />

      <div
        className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          rounded-full bg-black/80 backdrop-blur-xl border-2 border-red-600
          flex items-center justify-center overflow-hidden z-20
        "
        style={{ width: size * 0.3, height: size * 0.3 }}
      >
        <img
          src={tresubLogo}
          alt="TRESUB MEDIA"
          className="w-[70%] h-[70%] object-contain"
        />
      </div>

      <div
        className="absolute inset-0"
        style={{
          animation: `orbit-spin ${duration}s linear infinite`,
          animationPlayState: isPaused ? "paused" : "running",
          transformOrigin: "center center",
          willChange: "transform",
        }}
      >
        {orbitLogos.map((item, index) => {
          const pos = getPosition(index);

          return (
            <div
              key={item.id}
              className="absolute"
              style={{
                width: badgeSize,
                height: badgeSize,
                left: pos.x,
                top: pos.y,
              }}
            >
              <div
                className="relative w-full h-full"
                style={{
                  animation: `orbit-counter-spin ${duration}s linear infinite`,
                  animationPlayState: isPaused ? "paused" : "running",
                  transformOrigin: "center center",
                }}
              >
                <button
                  type="button"
                  title={item.label}
                  onMouseEnter={(e) => openPopup(item, e.currentTarget)}
                  onMouseLeave={scheduleClose}
                  onClick={(e) => toggleClickPopup(item, e.currentTarget)}
                  className="
                    block w-full h-full rounded-full bg-black/85 backdrop-blur-md
                    border-2 border-[#B8860B] flex items-center justify-center
                    hover:scale-110 hover:border-[#DAA520] transition-all duration-300
                    cursor-pointer
                  "
                >
                  <img
                    src={item.logo}
                    alt={item.label}
                    className={`w-[75%] object-contain rounded-full pointer-events-none ${
                      item.label === "PP" || item.label === "RePax"
                        ? "h-[95%]"
                        : "h-[75%]"
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {popup &&
        createPortal(
          <div
            key={popup.item.id}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{
              position: "fixed",
              left: popup.left,
              top: popup.top,
              width: POPUP_WIDTH,
              transform:
                popup.placement === "top" ? "translateY(-100%)" : "none",
              zIndex: 9999,
            }}
          >
            <div
              className="
                rounded-2xl border border-[#DAA520]/70
                bg-gradient-to-b from-[#0c0c0c]/98 to-[#050505]/98
                backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.6)]
                ring-1 ring-[#B8860B]/20
                p-4 relative
              "
              style={{
                transformOrigin:
                  popup.placement === "top" ? "bottom center" : "top center",
                animation:
                  "popup-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            >
              <div className="w-10 h-1 rounded-full bg-red-600 mb-3" />

              <h3 className="text-white font-bold text-base leading-snug">
                {popup.item.title}
              </h3>

              <p className="mt-2 text-gray-300 text-xs leading-relaxed">
                {popup.item.description}
              </p>

              <a
                href={popup.item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-1.5 text-red-500 hover:text-red-400 text-xs font-semibold w-fit"
              >
                Explore Platform
                <ArrowRight size={14} />
              </a>

              <div
                className={`
                  absolute w-3.5 h-3.5 rotate-45 bg-[#0c0c0c] border-[#DAA520]/70
                  ${popup.placement === "top" ? "-bottom-[7px] border-r border-b" : "-top-[7px] border-l border-t"}
                `}
                style={{ left: popup.arrowLeft - 7 }}
              />
            </div>
          </div>,
          document.body,
        )}

      <style>{`
        @keyframes orbit-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes orbit-counter-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
        @keyframes popup-in {
          0% {
            opacity: 0;
            transform: scale(0.92);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

function MobileLogoChips({ chipSize = 64, duration = 20 }) {
  const [isPaused, setIsPaused] = useState(false);
  const [popup, setPopup] = useState(null);
  const closeTimer = useRef(null);

  const openPopup = (item, targetEl) => {
    clearTimeout(closeTimer.current);
    const rect = targetEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;

    const placement =
      spaceAbove >= POPUP_EST_HEIGHT + POPUP_GAP || spaceAbove > spaceBelow
        ? "top"
        : "bottom";

    let left = centerX - POPUP_WIDTH / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - POPUP_WIDTH - 12));

    const top =
      placement === "top" ? rect.top - POPUP_GAP : rect.bottom + POPUP_GAP;
    const arrowLeft = Math.max(20, Math.min(centerX - left, POPUP_WIDTH - 20));

    setIsPaused(true);
    setPopup({ item, left, top, placement, arrowLeft });
  };

  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setPopup(null);
      setIsPaused(false);
    }, 150);
  };

  const cancelClose = () => clearTimeout(closeTimer.current);

  const toggleClickPopup = (item, targetEl) => {
    if (popup?.item.id === item.id) {
      setPopup(null);
      setIsPaused(false);
    } else {
      openPopup(item, targetEl);
    }
  };

  useEffect(() => {
    if (!popup) return;
    const close = () => {
      setPopup(null);
      setIsPaused(false);
    };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [popup]);

  const loopItems = [...orbitLogos, ...orbitLogos];

  return (
    <div
      className="relative w-full overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        className="flex items-center gap-4 w-max"
        style={{
          animation: `chip-scroll-rtl ${duration}s linear infinite`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {loopItems.map((item, index) => (
          <button
            key={`${item.id}-${index}`}
            type="button"
            title={item.label}
            onClick={(e) => toggleClickPopup(item, e.currentTarget)}
            className="
              shrink-0 rounded-2xl bg-black/85 backdrop-blur-md
              border-2 border-[#B8860B] flex items-center justify-center
              hover:border-[#DAA520] active:scale-95 transition-all duration-200
              cursor-pointer
            "
            style={{ width: chipSize, height: chipSize }}
          >
            <img
              src={item.logo}
              alt={item.label}
              className={`w-[75%] object-contain rounded-xl pointer-events-none ${
                item.label === "PP" || item.label === "RePax"
                  ? "h-[95%]"
                  : "h-[75%]"
              }`}
            />
          </button>
        ))}
      </div>

      {popup &&
        createPortal(
          <div
            key={popup.item.id}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{
              position: "fixed",
              left: popup.left,
              top: popup.top,
              width: POPUP_WIDTH,
              transform:
                popup.placement === "top" ? "translateY(-100%)" : "none",
              zIndex: 9999,
            }}
          >
            <div
              className="
                rounded-2xl border border-[#DAA520]/70
                bg-gradient-to-b from-[#0c0c0c]/98 to-[#050505]/98
                backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.6)]
                ring-1 ring-[#B8860B]/20
                p-4 relative
              "
              style={{
                transformOrigin:
                  popup.placement === "top" ? "bottom center" : "top center",
                animation:
                  "popup-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            >
              <div className="w-10 h-1 rounded-full bg-red-600 mb-3" />

              <h3 className="text-white font-bold text-base leading-snug">
                {popup.item.title}
              </h3>

              <p className="mt-2 text-gray-300 text-xs leading-relaxed">
                {popup.item.description}
              </p>

              <a
                href={popup.item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-1.5 text-red-500 hover:text-red-400 text-xs font-semibold w-fit"
              >
                Explore Platform
                <ArrowRight size={14} />
              </a>

              <div
                className={`
                  absolute w-3.5 h-3.5 rotate-45 bg-[#0c0c0c] border-[#DAA520]/70
                  ${popup.placement === "top" ? "-bottom-[7px] border-r border-b" : "-top-[7px] border-l border-t"}
                `}
                style={{ left: popup.arrowLeft - 7 }}
              />
            </div>
          </div>,
          document.body,
        )}

      <style>{`
        @keyframes chip-scroll-rtl {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes popup-in {
          0% {
            opacity: 0;
            transform: scale(0.92);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section
      className="relative min-h-[620px] md:min-h-screen flex items-start md:items-center overflow-hidden pb-6 md:pb-12"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <nav className="absolute top-0 left-0 right-0 z-30 px-4 sm:px-6 lg:px-12 py-4 sm:py-5 backdrop-blur-sm bg-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/30">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="text-white font-bold text-lg sm:text-xl tracking-tight">
              News<span className="text-red-600">Hub</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Home", "About", "Product", "Gallery", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className={`text-sm font-medium transition-colors duration-200 ${
                  item === "Home"
                    ? "text-red-600 border-b-2 border-red-600 pb-0.5"
                    : "text-gray-600 hover:text-red-600"
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-4 right-4 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-red-200 shadow-2xl">
            <div className="flex flex-col gap-4">
              {["Home", "About", "Product", "Gallery", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className={`text-sm font-medium transition-colors duration-200 ${
                      item === "Home"
                        ? "text-red-600"
                        : "text-gray-600 hover:text-red-600"
                    }`}
                  >
                    {item}
                  </a>
                ),
              )}
            </div>
          </div>
        )}
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 md:pt-24 pb-8 md:pb-4">
        <div className="grid lg:grid-cols-[1fr_auto] items-center gap-6 lg:gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center justify-center sm:justify-start">
              <div className="flex items-center gap-2 sm:gap-3 rounded-full border border-white/40 bg-black/40 backdrop-blur-md px-3.5 sm:px-6 py-1.5 sm:py-3 shadow-2xl w-fit">
                <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-70 animate-ping"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500"></span>
                </span>

                <span className="text-white text-xs sm:text-base font-semibold tracking-wide">
                  Breaking News
                </span>
              </div>
            </div>
            <h1
              className="
    mt-8
    mb-4
    px-3
    text-center
    font-[Poppins]
    text-[24px]
    font-semibold
    leading-[1.25]
    tracking-[-0.025em]
    text-white
    xs:text-[26px]

    sm:px-0
    sm:text-left
    sm:text-4xl
    sm:leading-[1.2]

    md:text-5xl
    lg:text-5xl
  "
            >
              Connecting Industries
              <br className="sm:hidden" />
              Through <span className="text-red-600">Media, Events</span>
              <br className="sm:hidden" />
              &amp; Business
              <br className="sm:hidden" />
              <span className="font-extrabold text-red-600">Networks.</span>
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-white/90 leading-[1.9] max-w-[330px] sm:max-w-xl mx-auto lg:mx-0">
              Tresub Media brings together specialised industry media brands and
              business-focused events, helping companies reach the right
              audience, build visibility and form meaningful industry
              connections.
            </p>

            {/* <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-4">
              <button className="w-[260px] sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 sm:px-6 py-3 text-sm sm:text-base rounded-full transition-all duration-200 shadow-lg shadow-red-600/30 hover:shadow-red-600/50 sm:hover:scale-105">
                Explore Latest News
              </button>

              <button className="w-[260px] sm:w-auto flex items-center justify-center text-white hover:text-red-600 font-medium text-sm sm:text-base border border-white rounded-full px-6 py-3 hover:bg-white/10 transition-all duration-300">
                Learn More
              </button>
            </div> */}
          </div>

          <div className="hidden lg:flex items-end justify-end relative -right-8 top-36">
            <OrbitLogos size={340} badgeSize={62} duration={18} />
          </div>
        </div>

        <div className="lg:hidden mt-8">
          <MobileLogoChips chipSize={64} duration={20} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
