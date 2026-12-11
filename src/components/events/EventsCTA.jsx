
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ease = [0.22, 1, 0.36, 1];

function Reveal({ children, inView, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "115%" }}
        animate={inView ? { y: "0%" } : {}}
        transition={{ duration: 0.85, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function EventsCTA() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.4 });

  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, ease, delay },
  });

  return (
    <section
      ref={ref}
      className="px-4 pb-16 pt-16 sm:px-6 sm:pt-20 md:pb-20 md:pt-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{
            opacity: 0,
            y: reduce ? 0 : 30,
            scale: reduce ? 1 : 0.98,
          }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.85, ease }}
          className="relative flex flex-col items-center justify-center gap-7 overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#07111f] px-6 py-9 text-center text-white sm:px-10 sm:py-10 md:flex-row md:justify-between md:gap-10 md:px-12 md:py-11 md:text-left"
        >
          {/* Dot pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "linear-gradient(to bottom left, black, transparent 65%)",
              WebkitMaskImage:
                "linear-gradient(to bottom left, black, transparent 65%)",
            }}
          />

          {/* Red glow */}
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-red-600/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-40 w-40 rounded-full bg-blue-500/[0.06] blur-[90px]" />

          {/* Content - Centered */}
          <div className="relative z-10 flex flex-1 flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.7, ease, delay: 0.2 }}
                style={{ originX: 1 }}
                className="h-[2px] w-8 bg-[#e50919] sm:w-10"
              />

              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                animate={
                  inView
                    ? { opacity: 1, letterSpacing: "0.22em" }
                    : {}
                }
                transition={{ duration: 0.8, ease, delay: 0.3 }}
                className="whitespace-nowrap text-[10px] font-semibold uppercase text-[#ff3443] sm:text-[11px]"
              >
                Partner With Us
              </motion.span>

              <motion.span
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.7, ease, delay: 0.25 }}
                style={{ originX: 0 }}
                className="h-[2px] w-8 bg-[#e50919] sm:w-10"
              />
            </div>

            <h2 className="mt-4 font-[Poppins] text-[clamp(1.45rem,3vw,2.15rem)] font-bold leading-[1.2] tracking-[-0.04em]">
              <span className="block text-white">
                {["Want", "to", "be", "part", "of"].map((word, i) => (
                  <span key={word}>
                    <Reveal inView={inView} delay={0.35 + i * 0.06}>
                      {word}
                    </Reveal>{" "}
                  </span>
                ))}
              </span>

              <span className="block text-[#e50919]">
                {["our", "next", "event?"].map((word, i) => (
                  <span key={word}>
                    <Reveal inView={inView} delay={0.72 + i * 0.07}>
                      {word}
                    </Reveal>{" "}
                  </span>
                ))}
              </span>
            </h2>

            <motion.p
              {...rise(0.9)}
              className="mx-auto mt-3 max-w-md text-[12px] leading-6 text-slate-400 md:mx-auto md:text-[13px]"
            >
              Connect with TRESUB Media to explore partnerships, sponsorships
              and event opportunities.
            </motion.p>
          </div>

          {/* Button - Original Right Position */}
          <motion.div {...rise(1)} className="relative z-10 shrink-0">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full bg-white py-2 pl-5 pr-2 text-[13px] font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e50919] hover:text-white hover:shadow-[0_12px_30px_rgba(229,9,25,0.3)]"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/40 opacity-0 blur-sm transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

              <span className="relative">Get in Touch</span>

              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#e50919] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#e50919]">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
