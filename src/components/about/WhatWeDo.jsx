import { useState } from "react";
import { motion } from "framer-motion";
import {
  Newspaper,
  Globe2,
} from "lucide-react";

const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};


// ================= FLIP CARD =================

function FlipCard({
  icon,
  title,
  channel,
  description,
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      className="h-[320px] perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-700 transform-style-3d"
        animate={{
          rotateY: isFlipped ? 180 : 0,
        }}
        transition={{
          duration: 0.7,
          ease: [0.34, 1.56, 0.64, 1],
          type: "spring",
          stiffness: 200,
          damping: 20,
        }}
      >

        {/* ================= FRONT SIDE ================= */}

        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center [backface-visibility:hidden]">

          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
            {icon}
          </div>

          <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-red-600">
            {channel}
          </span>

          <h3 className="font-[Poppins] text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#111827]">
            {title}
          </h3>

          <p className="mt-3 max-w-sm font-[Poppins] text-sm leading-6 text-gray-600">
            {description}
          </p>

          <button
            type="button"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2.5 font-[Poppins] text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Learn More
          </button>

        </div>


        {/* ================= BACK SIDE ================= */}

        <div
          className="
            absolute
            w-full
            h-full
            rounded-2xl
            bg-gradient-to-br
            from-[#07111f]
            via-[#0a1a2e]
            to-[#07111f]
            p-7
            shadow-2xl
            backface-hidden
            rotate-y-180
            overflow-hidden
            border
            border-red-500/20
          "
        >

          {/* Animated background elements */}

          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-red-600/5 blur-3xl"></div>

          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-red-600/5 blur-3xl"></div>


          <div className="flex flex-col h-full items-center justify-center text-center relative z-10">

            {/* Icon */}

            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5 relative">

              <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-pulse"></div>

              <div className="relative z-10">
                {icon}
              </div>

            </div>


            {/* Title */}

            <h3 className="text-2xl font-bold text-white mb-2">
              {title}
            </h3>


            {/* Divider */}

            <div className="w-12 h-0.5 bg-red-500 mb-4"></div>


            {/* Description */}

            <p className="text-sm text-gray-300 leading-relaxed">
              {description}
            </p>


            {/* Learn More */}

            <motion.button
              type="button"
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 10px 30px -10px rgba(239, 68, 68, 0.4)",
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                mt-6
                rounded-full
                bg-gradient-to-r
                from-red-600
                to-red-500
                px-7
                py-3
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:shadow-lg
                hover:shadow-red-500/25
                relative
                overflow-hidden
              "
            >
              <span className="relative z-10">
                Learn More →
              </span>

              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>

            </motion.button>


            <p className="mt-3 text-xs text-gray-500">
              Flip to explore
            </p>

          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}


// ================= WHAT WE DO =================

export default function WhatWeDo() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      variants={fadeInUp}
      className="relative py-20 bg-white overflow-hidden"
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= HEADING ================= */}

        <motion.div
          variants={fadeInUp}
          className="max-w-3xl mx-auto text-center"
        >

          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-[11px] font-semibold uppercase tracking-[0.2em]"
          >
            What We Do
          </motion.span>


          <motion.h2
            variants={fadeInUp}
            className="mt-4 text-center font-[Poppins] text-2xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:whitespace-nowrap sm:text-left sm:text-3xl md:text-4xl lg:text-5xl"
          >
            Building Visibility.

            <span className="block font-extrabold text-red-600 sm:inline">
              {" "}
              Creating Connections.
            </span>
          </motion.h2>


          <motion.p
            variants={fadeInUp}
            className="mt-5 text-base text-gray-600 leading-7 max-w-2xl mx-auto"
          >
            We help industry businesses build visibility and business
            relationships through two complementary channels: media, which
            builds ongoing presence and credibility, and events, which create
            direct, in-person business engagement.
          </motion.p>


          <motion.p
            variants={fadeInUp}
            className="mt-3 text-base text-gray-500 leading-7 max-w-2xl mx-auto"
          >
            Both are designed around the specific needs of the electrical,
            renewable energy and construction industries.
          </motion.p>

        </motion.div>


        {/* ================= TWO CHANNELS ================= */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="mt-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >

          {/* ================= MEDIA ================= */}

          <div className="rounded-2xl border border-red-300 overflow-hidden">

            <FlipCard
              icon={
                <Newspaper
                  size={22}
                  className="text-red-600"
                />
              }
              title="Media"
              channel="Channel 01"
              description="Build an ongoing presence through credible, specialised media platforms that keep your brand visible and connected with the right industry audience."
            />

          </div>


          {/* ================= EVENTS ================= */}

          <div className="rounded-2xl border border-red-300 overflow-hidden">

            <FlipCard
              icon={
                <Globe2
                  size={22}
                  className="text-red-600"
                />
              }
              title="Events"
              channel="Channel 02"
              description="Create direct, in-person business engagement through industry-focused events built for networking, knowledge exchange and meaningful business relationships."
            />

          </div>

        </motion.div>


        {/* ================= INDUSTRIES ================= */}

        <motion.div
          variants={fadeInUp}
          className="mt-9 pt-6 border-t border-gray-100 max-w-5xl mx-auto"
        >

          <p className="text-[11px] uppercase tracking-[0.22em] text-gray-400 mb-4 text-center">
            Industries We Serve
          </p>


          <div className="flex flex-wrap gap-2.5 justify-center">

            {[
              "Electrical",
              "Renewable Energy",
              "Construction",
            ].map((industry, index) => (
              <motion.span
                key={industry}
                variants={fadeInUp}
                custom={index}
                whileHover={{
                  scale: 1.05,
                }}
                className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-xs font-medium text-gray-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-all duration-300 cursor-default"
              >
                {industry}
              </motion.span>
            ))}

          </div>

        </motion.div>

      </div>

    </motion.section>
  );
}