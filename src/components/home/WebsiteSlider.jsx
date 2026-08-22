import { useEffect, useRef, useState, useCallback } from "react";
import magazine1 from "../../assets/magazine4.jpeg";
import magazine2 from "../../assets/magazine1.jpeg";
import magazine3 from "../../assets/magazine3.jpeg";
import magazine4 from "../../assets/logo/Repax1.jpg";
import powerpaxLogo from "../../assets/logo/powerpax1.png";
import etesLogo from "../../assets/logo/etesevent1.png";

const magazines = [
  {
    img: magazine1,
    title: "Industry Pulse",
    tag: "Electrical Mirror",
    link: "https://electricalmirror.net/",
  },
  {
    img: magazine3,
    title: "Events Digest",
    tag: "Renewable Mirror",
    link: "https://www.renewablemirror.com/",
  },
  {
    img: magazine2,
    title: "Business Focus",
    tag: "Construction Mirror",
    link: "https://constructionmirror.com/",
  },
  {
    img: magazine4,
    title: "RE PAX",
    tag: "Solar Summit & Awards",
    link: "https://www.repaxindia.com/",
  },
  {
    img: powerpaxLogo,
    title: "PowerPax",
    tag: "Renewable Energy Expo",
    link: "https://powerpaxindia.com/",
  },
  {
    img: etesLogo,
    title: "ETES",
    tag: "Energy Technology Expo",
    link: "https://www.etesevent.com/",
  },
];

// Duplicated once for a seamless right-to-left loop (continuous scroll trick)
const slides = [...magazines, ...magazines];
const COUNT = magazines.length;

const SPEED_PX_PER_FRAME = 1.2;
const RESUME_AFTER_MANUAL = 5000; // ms before auto-scroll resumes after manual action

function WebsiteSlider() {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const rafRef = useRef(null);
  const resumeTimeoutRef = useRef(null);
  const halfWidthRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Measure the width of one full set (for the seamless loop reset point)
  useEffect(() => {
    const measure = () => {
      const firstOfSecondSet = cardRefs.current[COUNT];
      if (firstOfSecondSet) {
        halfWidthRef.current = firstOfSecondSet.offsetLeft;
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const updateActiveIndex = useCallback(() => {
    const track = trackRef.current;
    const half = halfWidthRef.current;
    if (!track || !half) return;
    const pos = track.scrollLeft % half;
    let closest = 0;
    let closestDist = Infinity;
    for (let i = 0; i < COUNT; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;
      const dist = Math.abs(card.offsetLeft - pos);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    }
    setActiveIndex(closest);
  }, []);

  // Continuous right-to-left auto-scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const step = () => {
      if (!isPaused) {
        track.scrollLeft += SPEED_PX_PER_FRAME;
        const half = halfWidthRef.current;
        if (half && track.scrollLeft >= half) {
          track.scrollLeft -= half; // seamless jump back, content is identical here
        }
        updateActiveIndex();
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused, updateActiveIndex]);

  useEffect(() => () => clearTimeout(resumeTimeoutRef.current), []);

  const pauseThenResume = useCallback(() => {
    setIsPaused(true);
    clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(
      () => setIsPaused(false),
      RESUME_AFTER_MANUAL,
    );
  }, []);

  const goToIndex = useCallback(
    (index) => {
      const track = trackRef.current;
      const card = cardRefs.current[index];
      if (!track || !card) return;
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      setActiveIndex(index);
      pauseThenResume();
    },
    [pauseThenResume],
  );

  const goNext = useCallback(() => {
    goToIndex((activeIndex + 1) % COUNT);
  }, [activeIndex, goToIndex]);

  const goPrev = useCallback(() => {
    goToIndex((activeIndex - 1 + COUNT) % COUNT);
  }, [activeIndex, goToIndex]);

  // Manual drag/swipe on the track also pauses briefly
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const handlePointerDown = () => pauseThenResume();
    track.addEventListener("pointerdown", handlePointerDown);
    return () => track.removeEventListener("pointerdown", handlePointerDown);
  }, [pauseThenResume]);

  return (
    <>
      <style>{`
        .tresub-track::-webkit-scrollbar { display: none; }
        .tresub-track {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>

      <div className="w-full bg-white py-10">
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
          {/* Section Heading */}

          <div className="text-center mb-10 sm:mb-12">
            {/* Top Label */}
            <div className="flex items-center justify-center gap-3 sm:gap-7 mb-6">
              <span className="block h-[2px] w-10 sm:w-24 bg-red-600" />

              <span className="text-red-600 text-xs sm:text-sm font-bold uppercase tracking-[0.3em] whitespace-nowrap">
                Our Network
              </span>

              <span className="block h-[2px] w-10 sm:w-24 bg-red-600" />
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0a1128] mb-3">
              Our Industry <span className="text-red-600">Platforms</span>
            </h2>

            {/* Description */}
            <p className="max-w-3xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
              Connecting industries through trusted media, events, and business
              platforms.
            </p>
          </div>

          {/* Track — continuous auto-scroll, right to left */}

          <div
            ref={trackRef}
            className="tresub-track flex gap-5 sm:gap-6 overflow-x-auto px-1 py-2"
          >
            {slides.map((mag, i) => {
              const originalIndex = i % COUNT;
              return (
                <a
                  key={i}
                  ref={(el) => (cardRefs.current[i] = el)}
                  href={mag.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className={`
  group shrink-0
  w-[140px] xs:w-[150px] sm:w-[165px] md:w-[180px]
  bg-[#0a1128]
  border-2
  rounded-xl p-3.5
  transition-all duration-300 ease-out
  cursor-pointer block relative
  ${
    originalIndex === activeIndex
      ? "border-red-600"
      : "border-transparent hover:border-red-600"
  }
`}
                >
                  <div className="relative h-[135px] xs:h-[150px] sm:h-[165px] md:h-[185px] w-full rounded-md overflow-hidden bg-gradient-to-br from-[#182449] to-[#0a1128]">
                    {mag.img ? (
                      <img
                        src={mag.img}
                        alt={mag.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white font-bold text-center">
                        <span className="text-[10px]">{mag.title}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 text-center text-white text-[10px] sm:text-[11px] font-semibold tracking-wide truncate">
                    {mag.title}
                    <small className="block text-gray-300 font-normal text-[8.5px] sm:text-[9.5px] mt-0.5 truncate">
                      {mag.tag}
                    </small>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Arrows + Dots together at the bottom */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={goPrev}
              aria-label="Previous"
              className="
                w-8 h-8 flex items-center justify-center rounded-full
                bg-white border border-gray-200 shadow-sm
                text-gray-600 hover:text-red-600 hover:border-red-600
                transition-colors duration-200
              "
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {magazines.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`
                    rounded-full transition-all duration-300
                    ${
                      i === activeIndex
                        ? "w-3 h-3 bg-red-600"
                        : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                    }
                  `}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              aria-label="Next"
              className="
                w-8 h-8 flex items-center justify-center rounded-full
                bg-white border border-gray-200 shadow-sm
                text-gray-600 hover:text-red-600 hover:border-red-600
                transition-colors duration-200
              "
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default WebsiteSlider;
