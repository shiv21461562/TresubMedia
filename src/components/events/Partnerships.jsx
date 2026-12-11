
"use client";

import { ArrowUpRight, Handshake } from "lucide-react";
import { motion } from "framer-motion";

import Reveal from "./Reveal";
import { partnershipTypes } from "./data";

const ease = [0.22, 1, 0.36, 1];

export default function Partnerships() {
  return (
    <section className="relative overflow-hidden bg-[#07111f] px-5 py-14 sm:px-8 lg:px-10 lg:py-16">

      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />

      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-red-600/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-7 md:flex-row md:items-end">

          <Reveal>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-400">
                <Handshake size={16} />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-red-400">
                Collaboration Network
              </span>
            </div>

        <p className="font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-tight text-white sm:text-4xl">
  Strong connections.
  <span className="block text-red-500">
    Greater possibilities.
  </span>
</p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="max-w-md text-[12px] leading-6 text-slate-400 md:text-right">
              We bring organisations, industry leaders and innovators
              together to build meaningful partnerships and create
              opportunities across the industries we serve.
            </p>
          </Reveal>
        </div>

        {/* Partnership Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipTypes.map((partner, index) => (
            <Reveal key={index} delay={index * 0.07}>
              <motion.div
                whileHover={{ scale: 1.035 }}
                transition={{ duration: 0.3, ease }}
                className="group relative flex h-full min-h-[185px] flex-col items-center justify-center rounded-xl border border-red-500/50 bg-[#101d30] px-4 py-6 text-center transition-colors duration-300 hover:border-red-500"
              >

                {/* Icon */}
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
                  <Handshake size={19} strokeWidth={1.7} />
                </div>

                {/* Content */}
                <div className="mx-auto max-w-[260px]">
                  <h3 className="font-[Poppins] text-[13px] font-semibold leading-snug text-white">
                    {partner.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.7] text-slate-400">
                    {partner.text}
                  </p>
                </div>

              </motion.div>
            </Reveal>
          ))}
        </div>

     

      </div>
    </section>
  );
}
