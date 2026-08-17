import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PlayCircle } from "lucide-react";
import heroImage from "../../assets/aboutHero.png";
import { fadeInUp, fadeInRight, staggerContainer } from "./animations";

export default function AboutHero() {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex items-center bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            ref={heroRef}
            variants={staggerContainer}
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
          >
            <motion.h1
              variants={fadeInUp}
              className="mt-4 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:px-0 sm:text-left sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Stay Ahead With
              <span className="block font-extrabold text-red-600">
                Breaking News
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-4 text-sm sm:text-base md:text-lg text-gray-700 leading-6 md:leading-8 max-w-xl"
            >
              Tresub Media is an industry media and events company built around
              a simple idea: businesses grow when they can be seen, heard and
              connected within their industry. We bring this to life through
              specialised media brands and business-focused event platforms.
            </motion.p>

            {/* Buttons */}
            {/* Buttons */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap justify-center gap-4 sm:justify-start"
            >
              <div className="flex items-center gap-2 rounded-3xl bg-red-600 px-8 py-3 font-[Poppins] text-sm font-semibold tracking-[-0.01em] text-white sm:text-base">
                Explore Our Media
              </div>

              <div className="flex items-center gap-2 rounded-3xl border border-gray-300 bg-white px-8 py-3 font-[Poppins] text-sm font-semibold tracking-[-0.01em] text-gray-900 sm:text-base">
                <PlayCircle size={18} />
                Discover Our Stories
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <img
              src={heroImage}
              alt="News"
              className="w-full max-w-2xl object-contain rounded-2xl"
            />

         <div className="absolute bottom-3 right-0 sm:bottom-10 bg-white rounded-lg sm:rounded-2xl shadow-lg px-2 py-1.5 sm:px-5 sm:py-4 border border-gray-100">
  <p className="text-sm sm:text-2xl font-bold text-gray-900">100+</p>

  <p className="text-[9px] sm:text-sm text-gray-600">Daily Articles</p>
</div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
