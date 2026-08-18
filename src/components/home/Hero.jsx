import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

import heroBg from "../../assets/heroBG4.png";

// Animation variants — parent controls stagger, children just fade+slide up
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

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

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-44 sm:pt-36 md:pt-24 pb-8 md:pb-4">
        <div className="grid lg:grid-cols-[1fr_auto] items-center gap-6 lg:gap-12">
          <motion.div
            className="max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center sm:justify-start"
            >
              <div className="flex items-center gap-2 sm:gap-3 rounded-full border border-white/40 bg-black/40 backdrop-blur-md px-3.5 sm:px-6 py-1.5 sm:py-3 shadow-2xl w-fit">
                <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-70 animate-ping"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500"></span>
                </span>

                <span className="text-white text-xs sm:text-base font-semibold tracking-wide">
                  Breaking News
                </span>
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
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
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-white/90 leading-[1.9] max-w-[330px] sm:max-w-xl mx-auto lg:mx-0"
            >
              Tresub Media brings together specialised industry media brands and
              business-focused events, helping companies reach the right
              audience, build visibility and form meaningful industry
              connections.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
