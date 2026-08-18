import aboutImg from "../../assets/about1.png";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const features = [
  "Trusted & Independent Journalism",
  "Renewable Energy News Coverage",
  "Business & Technology Insights",
  "Fast Breaking News Updates",
];

function About() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left Content - with animation */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="order-2 lg:order-1 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            {/* Tag */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex items-center justify-center gap-5"
            >
              {/* Left Line */}
              <span className="h-[2px] w-12 sm:w-16 bg-red-600" />

              {/* Text */}
              <span
                className="
      text-red-600
      text-xs sm:text-sm
      font-semibold
      uppercase
      tracking-[0.28em]
      whitespace-nowrap
    "
              >
                ABOUT US
              </span>

              {/* Right Line */}
              <span className="h-[2px] w-12 sm:w-16 bg-red-600" />
            </motion.div>

            {/* Heading */}

            <motion.h2
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.1 }}
              className="mt-5 px-4 text-left font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:mt-6 sm:px-0 sm:text-3xl lg:text-4xl"
            >
              Delivering News
              <br className="hidden sm:block" />
              That Inspires Trust.
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.2 }}
              className="mt-4 sm:mt-6 text-sm sm:text-lg text-gray-600 leading-6 sm:leading-8 max-w-md lg:max-w-none"
            >
              Tresub Media is an industry media and events company. We operate a
              portfolio of specialised media brands and event platforms that
              connect businesses, professionals and industry leaders across the
              electrical, renewable energy and construction sectors.
            </motion.p>

            {/* Features List */}

            {/* Features List */}

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="
    mt-6 sm:mt-8
    space-y-3 sm:space-y-4
    w-full
    max-w-md
    lg:max-w-none
    mx-auto
    pl-4 sm:pl-0
  "
            >
              {features.map((item) => (
                <motion.div
                  key={item}
                  variants={staggerItem}
                  className="flex items-center gap-3 group w-full"
                >
                  <CheckCircle2
                    size={20}
                    className="
          text-red-500
          group-hover:scale-110
          transition-transform
          duration-200
          flex-shrink-0
        "
                  />

                  <span
                    className="
          text-gray-700
          text-[15px] sm:text-lg
          font-normal sm:font-medium
          text-left
        "
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.5 }}
              onClick={() => navigate("/about")}
              className="
    group
    self-start
    ml-5 sm:ml-0
    mt-6 sm:mt-10
    inline-flex
    items-center
    justify-center
    gap-2
    border
    border-red-500
    text-red-600
    px-5 sm:px-8
    py-2 sm:py-3
    text-sm sm:text-base
    rounded-full
    hover:bg-red-600
    hover:text-white
    transition-all
    duration-300
    w-auto
  "
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Right Image - Bigger */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative order-1 lg:order-2 w-full flex justify-center"
          >
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
              <img
                src={aboutImg}
                alt="About Tresub Media"
                className="rounded-3xl shadow-2xl w-full h-auto object-cover lg:scale-105 xl:scale-110"
              />

              {/* Decorative gradient rings */}
              <div className="hidden sm:block absolute -top-6 -right-6 w-32 h-32 lg:w-40 lg:h-40 bg-red-100 rounded-full -z-10 blur-2xl opacity-40"></div>
              <div className="hidden sm:block absolute -bottom-10 -left-10 w-36 h-36 lg:w-48 lg:h-48 bg-red-100 rounded-full -z-10 blur-2xl opacity-30"></div>
              <div className="hidden sm:block absolute top-1/2 -right-10 w-20 h-20 lg:w-24 lg:h-24 bg-blue-100 rounded-full -z-10 blur-2xl opacity-30"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
