import { motion } from "framer-motion";
import { Newspaper, Globe2 } from "lucide-react";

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

// ================= HOVER CARD =================

function HoverCard({ icon, title, channel, description }) {
  return (
    <motion.div variants={fadeInUp} className="h-[320px]">
      <div className="group relative h-full w-full overflow-hidden rounded-2xl bg-white">
        {/* Dark background sweep, left to right on hover */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-br from-[#07111f] via-[#0a1a2e] to-[#07111f]
            origin-left scale-x-0
            transition-transform duration-500 ease-out
            group-hover:scale-x-100
          "
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 transition-colors duration-500 group-hover:bg-red-500/10 group-hover:border group-hover:border-red-500/20">
            {icon}
          </div>

          {channel && (
            <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-red-600">
              {channel}
            </span>
          )}

          <h3 className="font-[Poppins] text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#111827] transition-colors duration-500 group-hover:text-white">
            {title}
          </h3>

          <div className="mt-3 h-0.5 w-12 bg-red-500 transition-colors duration-500" />

          <p className="mt-3 max-w-sm font-[Poppins] text-sm leading-6 text-gray-600 transition-colors duration-500 group-hover:text-gray-300">
            {description}
          </p>
        </div>
      </div>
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
          {/* Label */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-4 sm:gap-5"
          >
            {/* Left Line */}
            <span className="h-[2px] w-10 sm:w-16 bg-red-600" />

            {/* Text */}
            <span
              className="
      text-red-600
      text-[11px] sm:text-xs
      font-semibold
      uppercase
      tracking-[0.2em] sm:tracking-[0.24em]
      whitespace-nowrap
    "
            >
              What We Do
            </span>

            {/* Right Line */}
            <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
          </motion.div>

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
            <HoverCard
              icon={<Newspaper size={22} className="text-red-600" />}
              title="Media"
              description="Build an ongoing presence through credible, specialised media platforms that keep your brand visible and connected with the right industry audience."
            />
          </div>

          {/* ================= EVENTS ================= */}

          <div className="rounded-2xl border border-red-300 overflow-hidden">
            <HoverCard
              icon={<Globe2 size={22} className="text-red-600" />}
              title="Events"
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
            {["Electrical", "Renewable Energy", "Construction"].map(
              (industry, index) => (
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
              ),
            )}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
