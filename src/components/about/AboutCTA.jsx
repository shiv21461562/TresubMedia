import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Newspaper } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* heading word that slides up out of a mask */
function Reveal({ children, inView, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "115%" }}
        animate={inView ? { y: "0%" } : {}}
        transition={{ duration: 0.8, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function AboutCTA() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, ease, delay },
  });

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-[#07111f] px-4 py-10 sm:px-6 sm:py-14"
    >
      {/* ---------- CARD (flat border, no gradient ring) ---------- */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.97 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.9, ease }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b1627] px-5 py-9 text-center sm:px-10 sm:py-11"
      >
        {/* subtle dot grid only */}
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse at center, black 25%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 25%, transparent 80%)",
          }}
        />

        {/* ---------- CORNER: top-right live badge ---------- */}
        <motion.div
          initial={{ opacity: 0, x: reduce ? 0 : 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ type: "spring", stiffness: 110, damping: 14, delay: 1 }}
          className="absolute right-3 top-3 sm:right-5 sm:top-5"
        >
          <motion.div
            animate={reduce ? {} : { y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-2.5 py-2 backdrop-blur sm:gap-2.5 sm:px-3"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e50919] text-white sm:h-8 sm:w-8">
              <Newspaper size={15} />
            </span>
            <div className="hidden text-left leading-tight sm:block">
              <p className="text-[11px] font-semibold text-white">
                Breaking News
              </p>
              <p className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Live updates
              </p>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative">
          {/* Label with lines */}
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
              style={{ originX: 1 }}
              className="h-[2px] w-8 bg-[#e50919] sm:w-12"
            />
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={inView ? { opacity: 1, letterSpacing: "0.24em" } : {}}
              transition={{ duration: 0.9, ease, delay: 0.4 }}
              className="whitespace-nowrap text-[10px] font-semibold uppercase text-[#e50919] sm:text-[11px]"
            >
              Join Our Community
            </motion.span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.35 }}
              style={{ originX: 0 }}
              className="h-[2px] w-8 bg-[#e50919] sm:w-12"
            />
          </div>

          {/* Heading (one line on larger screens to save height) */}
          <p className="mt-4 font-[Poppins] text-[clamp(1.4rem,3.6vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.04em]">
            <span className="text-white">
              {["Stay", "Updated", "With"].map((w, i) => (
                <span key={w}>
                  <Reveal inView={inView} delay={0.5 + i * 0.08}>
                    {w}
                  </Reveal>{" "}
                </span>
              ))}
            </span>
            <span className="text-[#e50919]">
              {["Trusted", "News"].map((w, i) => (
                <span key={w}>
                  <Reveal inView={inView} delay={0.75 + i * 0.1}>
                    {w}
                  </Reveal>{" "}
                </span>
              ))}
            </span>
          </p>

          {/* Paragraph */}
          <motion.p
            {...rise(0.95)}
            className="mx-auto mt-3 max-w-xl text-[13px] leading-6 text-slate-400"
          >
            Get breaking news, renewable energy insights, business trends and
            exclusive industry updates delivered with speed and accuracy.
          </motion.p>

          {/* Button */}
          <motion.div {...rise(1.05)} className="mt-5 flex justify-center">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#e50919] py-2 pl-5 pr-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f01a2a] hover:shadow-[0_10px_30px_rgba(229,9,25,0.4)]"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/25 opacity-0 blur-sm transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
              <span className="relative">Contact Us</span>
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#e50919] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}