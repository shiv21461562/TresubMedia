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

  // Smooth & slow scroll to top
  const scrollToTop = () => {
    // 👇 Increase this value for slower scrolling
    const duration = 2000;

    const startPosition = window.scrollY;
    const startTime = performance.now();

    // Smooth ease-in-out
    const easeInOutCubic = (t) => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      const eased = easeInOutCubic(progress);

      window.scrollTo(
        0,
        startPosition * (1 - eased)
      );

      if (progress < 1) {
        animationRef.current =
          requestAnimationFrame(animateScroll);
      } else {
        animationRef.current = null;
      }
    };

    // Cancel previous animation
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
        bottom-6
        left-6
        z-[9999]

        flex
        h-11
        w-11
        items-center
        justify-center

        rounded-full
        bg-red-500
        text-white

        border
        border-white/20
        shadow-lg

        transition-all
        duration-300
        ease-out

        hover:-translate-y-1
        hover:bg-red-600
        hover:shadow-xl

        focus:outline-none
        focus:ring-2
        focus:ring-red-400
        focus:ring-offset-2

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