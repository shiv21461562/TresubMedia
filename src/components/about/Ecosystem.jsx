import { motion } from "framer-motion";
import {
  CheckCircle2,
  Layers,
  Compass,
  Target,
  Sparkles,
} from "lucide-react";

import {
  fadeInUp,
  staggerContainer,
} from "./animations";

import {
  coreValues,
  whyTresub,
} from "./data";

export default function Ecosystem() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      variants={staggerContainer}
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
{/* Label */}
<motion.div
  variants={fadeInUp}
  className="
    flex
    items-center
    justify-center
    gap-4
    sm:gap-5
  "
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
    The Bigger Picture
  </span>

  {/* Right Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
</motion.div>
        <motion.h2
          variants={fadeInUp}
          className="mx-auto mt-4 max-w-2xl px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:px-0 sm:text-3xl lg:text-4xl"
        >
          Our Ecosystem, Vision

          <span className="font-extrabold text-red-600">
            {" "}
            &amp; Values
          </span>
        </motion.h2>

        {/* Ecosystem + Vision + Mission */}
        <div className="mt-14 grid lg:grid-cols-3 gap-8">

          {/* Ecosystem */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-red-400 bg-white p-8 transition-all duration-500 hover:shadow-2xl"
          >
            <span className="absolute inset-0 bg-[#07111f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>

            <div className="relative z-10">

              <div className="w-12 h-12 rounded-2xl bg-red-50 group-hover:bg-red-500/10 flex items-center justify-center transition-colors duration-500">
                <Layers
                  size={22}
                  className="text-red-600 group-hover:text-red-500 transition-colors duration-500"
                />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
                Our Ecosystem
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-gray-700 group-hover:text-gray-300 leading-6 transition-colors duration-500">

                <li>
                  <span className="font-semibold text-gray-900 group-hover:text-white transition-colors duration-500">
                    Media Brands:
                  </span>{" "}
                  Electrical Mirror, Renewable Mirror, Construction Mirror
                </li>

                <li>
                  <span className="font-semibold text-gray-900 group-hover:text-white transition-colors duration-500">
                    Event Platforms:
                  </span>{" "}
                  ETES, PowerPax, RePax India
                </li>

              </ul>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-red-400 bg-gray-50/60 p-8 transition-all duration-500 hover:shadow-2xl"
          >
            <span className="absolute inset-0 bg-[#07111f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>

            <div className="relative z-10">

              <div className="w-12 h-12 rounded-2xl bg-red-50 group-hover:bg-red-500/10 flex items-center justify-center transition-colors duration-500">
                <Compass
                  size={22}
                  className="text-red-600 group-hover:text-red-500 transition-colors duration-500"
                />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
                Vision
              </h3>

              <p className="mt-4 text-sm text-gray-700 group-hover:text-gray-300 leading-6 transition-colors duration-500">
                To be a trusted connector within the industries we serve —
                bringing businesses, professionals and ideas together through
                media and events.
              </p>

            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-red-400 bg-white p-8 transition-all duration-500 hover:shadow-2xl"
          >
            <span className="absolute inset-0 bg-[#07111f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>

            <div className="relative z-10">

              <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-red-500/10 flex items-center justify-center transition-colors duration-500">
                <Target
                  size={22}
                  className="text-red-600 group-hover:text-red-500 transition-colors duration-500"
                />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
                Mission
              </h3>

              <p className="mt-4 text-sm text-gray-700 group-hover:text-gray-300 leading-6 transition-colors duration-500">
                To build specialised media platforms and event experiences
                that give industry businesses meaningful ways to reach their
                audience, showcase their work and form valuable business
                relationships.
              </p>

            </div>
          </motion.div>

        </div>

        {/* Core Values + Why Tresub Media */}
        <div className="mt-8 grid lg:grid-cols-2 gap-8">

          {/* Core Values */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-gray-100 p-8 transition-all duration-300 hover:shadow-xl"
          >
            <h3 className="text-xl font-bold text-gray-900">
              Core Values
            </h3>

            <div className="mt-6 space-y-5">
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  className="flex gap-3"
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >
                  <CheckCircle2
                    size={18}
                    className="text-red-600 shrink-0 mt-0.5"
                  />

                  <p className="text-sm text-gray-700 leading-6">
                    <span className="font-semibold text-gray-900">
                      {value.title}
                    </span>{" "}
                    — {value.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why Tresub Media */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-[#07111f] p-8 transition-all duration-300 hover:shadow-2xl"
          >
            <div className="flex items-center gap-2">

              <Sparkles
                size={18}
                className="text-red-500"
              />

              <h3 className="text-xl font-bold text-white">
                Why Tresub Media
              </h3>

            </div>

            <div className="mt-6 space-y-5">
              {whyTresub.map((point, index) => (
                <motion.div
                  key={index}
                  className="flex gap-3"
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >
                  <CheckCircle2
                    size={18}
                    className="text-red-500 shrink-0 mt-0.5"
                  />

                  <p className="text-sm text-gray-300 leading-6">
                    {point}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}