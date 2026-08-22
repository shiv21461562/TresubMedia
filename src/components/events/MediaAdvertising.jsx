import { ArrowUpRight } from "lucide-react";

import Reveal from "./Reveal";
import { mediaOfferings } from "./data";

// ================= SECTION EYEBROW =================

function SectionEyebrow({ children, center = false }) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.25em] text-red-600 mb-4 ${
        center ? "text-center" : ""
      }`}
    >
      {children}
    </p>
  );
}

// ================= MEDIA & ADVERTISING =================

export default function MediaAdvertising() {
  return (
    <section className="px-6 py-16 md:py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        {/* ================= HEADING ================= */}

        <Reveal className="max-w-2xl mx-auto text-center mb-8 md:mb-14">
          <SectionEyebrow center>Media &amp; Advertising</SectionEyebrow>

          <h2 className="mt-3 font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:text-4xl md:text-5xl">
            Media &amp; Advertising
          </h2>

          <p className="mt-4 md:mt-5 text-sm sm:text-base text-slate-500 leading-6 md:leading-relaxed">
            Tresub Media offers businesses a range of media and advertising
            opportunities across Electrical Mirror, Renewable Mirror and
            Construction Mirror, plus sponsorship and exhibition opportunities
            across our event platforms. Every option is designed to put your
            business in front of an industry-specific, relevant audience.
          </p>
        </Reveal>

        {/* ================= OFFERINGS ================= */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {mediaOfferings.map((offer, index) => {
            return (
              <Reveal key={index} delay={(index % 3) * 100}>
                <div className="group relative bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-red-600 hover:-translate-y-1 transition-all duration-300 h-full">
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

                  <div className="relative z-10 p-6">
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg transition-colors duration-500 group-hover:text-white">
                      {offer.title}
                    </h3>

                    <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-6 transition-colors duration-500 group-hover:text-gray-300">
                      {offer.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* ================= BUTTONS ================= */}

        <Reveal
          className="
    flex
    flex-col
    sm:flex-row
    flex-wrap
    justify-center
    items-center
    gap-3
    md:gap-4
    mt-10
    w-full
  "
        >
          {/* Media Kit */}
          <a
            href="/media-kit"
            className="
      w-full
      sm:w-auto
      min-w-[190px]
      inline-flex
      items-center
      justify-center
      gap-2
      bg-red-600
      hover:bg-red-700
      text-white
      px-6
      py-3
      rounded-full
      text-sm
      font-bold
      tracking-wide
      leading-none
      border-2
      border-white/80
      transition-all
      duration-300
      hover:scale-[1.04]
      shadow-md
      shadow-red-600/20
    "
          >
            <span>Request Media Kit</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>

          {/* Contact */}
          <a
            href="/contact"
            className="
      w-full
      sm:w-auto
      min-w-[190px]
      inline-flex
      items-center
      justify-center
      gap-2
      bg-red-600
      hover:bg-red-700
      text-white
      px-6
      py-3
      rounded-full
      text-sm
      font-bold
      tracking-wide
      leading-none
      border-2
      border-white/80
      transition-all
      duration-300
      hover:scale-[1.04]
      shadow-md
      shadow-red-600/20
    "
          >
            <span>Talk to Our Team</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>

          {/* Advertise */}
          <a
            href="/advertise"
            className="
      w-full
      sm:w-auto
      min-w-[190px]
      inline-flex
      items-center
      justify-center
      gap-2
      bg-red-600
      hover:bg-red-700
      text-white
      px-6
      py-3
      rounded-full
      text-sm
      font-bold
      tracking-wide
      leading-none
      border-2
      border-white/80
      transition-all
      duration-300
      hover:scale-[1.04]
      shadow-md
      shadow-red-600/20
    "
          >
            <span>Advertise With Us</span>
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
