
import { motion } from "framer-motion";
import {
  Newspaper,
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";

// ================= ANIMATIONS =================

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};

// ================= SERVICE CARD =================

function ServiceCard({
  icon: Icon,
  number,
  category,
  title,
  description,
  href
}) {
  return (
    <motion.a
      href={href}
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="group relative flex min-w-0
      min-h-[235px] flex-col overflow-hidden
      rounded-[18px] border border-[#E50914]/70
      bg-gradient-to-br from-[#1B293D] to-[#172536]
      p-5
      shadow-[0_10px_25px_rgba(0,0,0,0.12)]
      transition-all duration-300
      hover:shadow-[0_15px_30px_rgba(229,9,20,0.10)]"
    >

      {/* Subtle permanent glow */}
      <div className="pointer-events-none absolute
      -right-16 -top-16 h-36 w-36 rounded-full
      bg-[#E50914]/[0.07] blur-[60px]" />

      <div className="relative z-10 flex h-full flex-col">

        {/* Icon and number */}
        <div className="flex items-center justify-between">

          <div className="flex h-12 w-12
          items-center justify-center rounded-[14px]
          border border-[#E50914] bg-[#E50914]
          text-white shadow-[0_7px_18px_rgba(229,9,20,0.20)]
          transition-transform duration-300
          group-hover:scale-105">

            <Icon size={23} strokeWidth={1.9} />

          </div>

          <span className="text-[11px] font-semibold
          tracking-[0.18em] text-white/45">
            {number}
          </span>

        </div>

        {/* Card content */}
        <div className="mt-5">

          <p className="text-[10px] font-bold
          uppercase tracking-[0.20em]
          text-[#E50914]">
            {category}
          </p>

          <h3 className="mt-2.5 text-[18px]
          font-semibold leading-[1.35]
          tracking-[-0.025em] text-white">
            {title}
          </h3>

          <p className="mt-2.5 text-[12px]
          leading-[1.8] text-[#C0CBD8]">
            {description}
          </p>

        </div>

        {/* Explore footer */}
        <div className="mt-auto flex items-center
        justify-between border-t border-white/[0.12]
        pt-3.5 mt-5">

          <span className="text-[12px]
          font-semibold text-white">
            Explore More
          </span>

          <span className="flex h-9 w-9
          items-center justify-center rounded-full
          bg-[#E50914] text-white
          shadow-[0_5px_15px_rgba(229,9,20,0.18)]
          transition-transform duration-300
          group-hover:translate-x-1">

            <ArrowUpRight size={18} />

          </span>

        </div>

      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0
      h-[3px] w-full bg-[#E50914]" />

    </motion.a>
  );
}

// ================= MAIN SECTION =================

export default function WhatWeDo() {

  return (

    <section
      id="what-we-do"
      className="relative overflow-hidden
      bg-white px-5 py-10
      sm:px-8 sm:py-12
      lg:px-10 lg:py-14"
    >

      {/* Compact container */}
      <div className="mx-auto max-w-[1280px]">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden
          rounded-[22px] border border-[#1D2B3D]
          bg-[#07111F]
          px-6 py-7
          shadow-[0_20px_50px_rgba(7,17,31,0.13)]
          sm:px-8 sm:py-9
          lg:px-9 lg:py-9
          xl:px-10 xl:py-10"
        >

          {/* Background decoration */}
          <div className="pointer-events-none absolute
          -right-36 -top-36 h-[380px] w-[380px]
          rounded-full border border-white/[0.045]" />

          <div className="pointer-events-none absolute
          -left-40 bottom-0 h-[260px] w-[260px]
          rounded-full bg-[#E50914]/[0.045]
          blur-[100px]" />

          {/* ================= LEFT + RIGHT ================= */}

          <div className="relative z-10 grid
          items-center gap-8
          lg:grid-cols-[0.95fr_1.05fr]
          lg:gap-8 xl:gap-10">

            {/* ================= LEFT CONTENT ================= */}

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="min-w-0"
            >

              {/* Label */}
              <motion.div
                variants={fadeUp}
                className="mb-5 flex items-center gap-3"
              >

                <span className="h-[2px] w-8 bg-[#E50914]" />

                <span className="text-[10px]
                font-bold uppercase tracking-[0.22em]
                text-[#E50914]">
                  What We Do
                </span>

                <span className="h-[2px] w-8 bg-[#E50914]" />

              </motion.div>

              {/* Main heading */}
              <motion.p
                variants={fadeUp}
                className="font-[Poppins]
                text-[35px] font-semibold
                leading-[1.16] tracking-[-0.045em]
                text-white sm:text-[42px]
                xl:text-[46px]"
              >

                Building Visibility.

                <span className="mt-1 block
                text-[#E50914]">
                  Creating Connections.
                </span>

              </motion.p>

              {/* Red accent */}
              <motion.div
                variants={fadeUp}
                className="mt-5 h-[3px] w-14
                rounded-full bg-[#E50914]"
              />

              {/* Description */}
              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-[550px]
                text-[13px] leading-[1.9]
                text-[#C0CBD8] sm:text-[14px]"
              >

                We help industry businesses build visibility
                and business relationships through two
                complementary channels: media, which builds
                ongoing presence and credibility, and events,
                which create direct, in-person business engagement.

              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-3 max-w-[530px]
                text-[12px] leading-[1.9]
                text-[#9DADBF] sm:text-[13px]"
              >

                Both are designed around the specific needs
                of the electrical, renewable energy and
                construction industries.

              </motion.p>

              {/* ================= CTA BUTTONS ================= */}

              <motion.div
                variants={fadeUp}
                className="mt-6 flex flex-wrap gap-3"
              >

                {/* Primary CTA */}
              {/* Primary CTA */}
<a
  href="#media"
  className="group inline-flex h-[47px]
  items-center gap-3 rounded-[25px]
  border border-white/20
  bg-white/[0.04] px-4
  text-[12px] font-semibold text-white
  transition-all duration-300
  hover:-translate-y-1
  hover:border-[#E50914]/70
  hover:bg-white/[0.08]"
>
  Explore Our Media

</a>

                {/* Secondary CTA */}
                <a
                  href="#events"
                  className="group inline-flex h-[47px]
                  items-center gap-3 rounded-[25px]
                  border border-white/20
                  bg-white/[0.04] px-4
                  text-[12px] font-semibold text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#E50914]/70
                  hover:bg-white/[0.08]"
                >

                  Discover Events

               

                </a>

              </motion.div>

              {/* Trust points */}
              <motion.div
                variants={fadeUp}
                className="mt-6 flex flex-wrap
                gap-x-5 gap-y-3
                border-t border-white/10 pt-4"
              >

                <span className="flex items-center
                gap-2 text-[11px] text-[#C0CBD8]">

                  <CheckCircle2
                    size={14}
                    className="text-[#E50914]"
                  />

                  Industry-focused Media

                </span>

                <span className="flex items-center
                gap-2 text-[11px] text-[#C0CBD8]">

                  <CheckCircle2
                    size={14}
                    className="text-[#E50914]"
                  />

                  Business Networking

                </span>

              </motion.div>

            </motion.div>

            {/* ================= RIGHT PANEL ================= */}

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative min-w-0
              rounded-[20px]
              border border-white/[0.09]
              bg-[#101C2B] p-4
              shadow-[0_15px_35px_rgba(0,0,0,0.15)]
              sm:p-5 lg:p-5"
            >

              {/* Panel heading */}
              <motion.div
                variants={fadeUp}
                className="mb-5 flex items-center
                justify-between gap-3"
              >

                <div>

                  <p className="text-[10px]
                  font-bold uppercase
                  tracking-[0.20em] text-[#AEBBCB]">
                    What We Offer
                  </p>

                  <h3 className="mt-1.5 text-lg
                  font-semibold text-white">
                    Our Core Channels
                  </h3>

                </div>

            

              </motion.div>

              {/* Two service cards */}
              <div className="grid grid-cols-1
              gap-3 sm:grid-cols-2">

                <div id="media">
                  <ServiceCard
                    icon={Newspaper}
                    number="01"
                    category="Media"
                    title="Building Brand Visibility"
                    description="Specialised publications and industry credibility that keep your brand visible and connected with the right audience."
                    href="#media"
                  />
                </div>

                <div id="events">
                  <ServiceCard
                    icon={CalendarDays}
                    number="02"
                    category="Events"
                    title="Creating Business Connections"
                    description="Networking, knowledge exchange and meaningful business engagement through industry-focused events."
                    href="#events"
                  />
                </div>

              </div>

              {/* Our approach */}
              <motion.div
                variants={fadeUp}
                className="mt-5 flex items-center
                justify-between gap-3
                border-t border-white/10 pt-4"
              >

                <div>

                  <div className="flex items-center gap-2">

                

                    <p className="text-[10px]
                    font-bold uppercase
                    tracking-[0.18em] text-[#E50914]">
                      Our Approach
                    </p>

                  </div>

                  <p className="mt-1.5 text-[12px]
                  font-semibold text-white">
                    Connecting Industries.
                    Creating Opportunities.
                  </p>

                </div>

                <div className="flex h-9 w-9
                shrink-0 items-center justify-center
                rounded-full border border-[#E50914]/30
                bg-[#E50914]/10 text-[#E50914]">

                  <ArrowUpRight size={18} />

                </div>

              </motion.div>

            </motion.div>

          </div>

          {/* ================= INDUSTRIES FOOTER ================= */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative z-10 mt-7
            flex flex-wrap items-center
            justify-between gap-4
            border-t border-white/10 pt-5"
          >

            <div>

         

            </div>

         

          </motion.div>

        </motion.div>

      </div>

    </section>

  );
}
