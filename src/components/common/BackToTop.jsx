import { useEffect, useState, useRef } from "react";
import { FaArrowUp } from "react-icons/fa6";

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const animationRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const scrollToTop = () => {
    const duration = 2000;

    const startPosition = window.scrollY;
    const startTime = performance.now();

    const easeInOutCubic = (t) => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startPosition * (1 - eased));

      if (progress < 1) {
        animationRef.current =
          requestAnimationFrame(animateScroll);
      } else {
        animationRef.current = null;
      }
    };

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    animationRef.current =
      requestAnimationFrame(animateScroll);
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`
        fixed
        bottom-5
        left-4
        sm:bottom-6
        sm:left-6
        z-[9999]

        flex
        h-11
        w-11
        items-center
        justify-center

        rounded-full
        bg-red-500
        text-white

        border-0
        outline-none
        ring-0

        shadow-[0_4px_12px_rgba(0,0,0,0.18)]

        transition-[opacity,transform,background-color]
        duration-300
        ease-out

        hover:-translate-y-1
        hover:bg-red-600

        focus:outline-none
        focus:ring-0
        focus:ring-offset-0

        ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-5 opacity-0"
        }
      `}
    >
      <FaArrowUp className="text-sm" />
    </button>
  );
}

export default BackToTop;