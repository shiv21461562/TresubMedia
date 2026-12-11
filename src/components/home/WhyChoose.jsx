"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Award,
  BarChart3,
  Clock,
  Globe,
  ShieldCheck,
  Zap,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/* ---------------------------------------------------------------
   Content (yahan se text badal sakte ho)
   - span: bento grid mein card kitni jagah lega
   - visual: card ke andar ka chhota design
---------------------------------------------------------------- */
const features = [
  {
    icon: ShieldCheck,
    title: "Verified Journalism",
    desc: "Every story is fact-checked to maintain accuracy and credibility.",
    span: "sm:col-span-2",
    visual: "rings",
  },
  {
    icon: Zap,
    title: "Fast News Updates",
    desc: "Get breaking news and important updates without delay.",
    span: "",
    visual: "signal",
  },
  {
    icon: BarChart3,
    title: "Expert Analysis",
    desc: "Meaningful insights and perspectives from industry experts.",
    span: "",
    visual: "bars",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    desc: "Important developments from India and around the world.",
    span: "sm:col-span-2",
    visual: "globe",
  },
  {
    icon: Award,
    title: "Trusted Reporting",
    desc: "Independent journalism built on transparency and public trust.",
    span: "sm:col-span-2",
    visual: "tags",
  },
  {
    icon: Clock,
    title: "24×7 News Desk",
    desc: "Round-the-clock reporting so you never miss a story.",
    span: "sm:col-span-2 lg:col-span-1",
    visual: "clock",
  },
];

const topics = ["Renewable Energy", "Business", "Technology", "Global Affairs"];
const trustTags = ["Independent", "Transparent", "Public trust"];

/* ---------------------------------------------------------------
   Card ke andar ke chhote visuals (hover par tez / chamakdaar)
---------------------------------------------------------------- */
function LiveClock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const time = now
    ? now.toLocaleTimeString("en-GB", { hour12: false })
    : "--:--:--";

  return (
    <div className="flex items-end justify-between">
      <span className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-white transition-colors duration-300 group-hover:text-red-300">
        {time}
      </span>
      <span className="mb-1 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-red-300">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
        </span>
        On air
      </span>
    </div>
  );
}

function Bars() {
  const heights = [35, 55, 40, 75, 60, 92];
  return (
    <div className="flex h-12 items-end gap-1.5" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 + i * 0.07, ease: EASE }}
          style={{ height: `${h}%` }}
          className={`w-full origin-bottom rounded-t-sm transition-colors duration-500 ${
            i === heights.length - 1
              ? "bg-red-500"
              : "bg-white/15 group-hover:bg-red-500/50"
          }`}
        />
      ))}
    </div>
  );
}

function Signal() {
  return (
    <div aria-hidden="true">
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <span className="wc-slide absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-red-500 to-red-400" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
        <span>Breaking</span>
        <span className="text-red-400">Live</span>
      </div>
    </div>
  );
}

function Rings() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-36 w-36 shrink-0 place-items-center sm:grid"
    >
      {[0, 1.2, 2.4].map((d) => (
        <span
          key={d}
          style={{ animationDelay: `${d}s` }}
          className="wc-ring absolute inset-0 rounded-full border border-red-500/40"
        />
      ))}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-red-400/30 bg-red-500/15 text-red-300 transition-transform duration-500 group-hover:scale-110">
        <ShieldCheck size={26} strokeWidth={1.6} />
      </span>
    </div>
  );
}

function GlobeVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-36 w-36 shrink-0 sm:block"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.8">
          <circle cx="50" cy="50" r="38" />
          <ellipse cx="50" cy="50" rx="16" ry="38" />
          <ellipse cx="50" cy="50" rx="30" ry="38" />
          <path d="M12 50h76M18 30h64M18 70h64" />
        </g>
      </svg>
      <span className="absolute left-[58%] top-[34%] h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
      <span className="absolute left-[38%] top-[58%] h-1.5 w-1.5 rounded-full bg-red-400" />
      <span className="absolute left-[66%] top-[62%] h-1.5 w-1.5 rounded-full bg-red-400" />
      <div className="wc-orbit absolute inset-0 rounded-full border border-dashed border-red-500/30">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-red-500" />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Bento card: glow border + spotlight + top line + scroll fade-in
---------------------------------------------------------------- */
function BentoCard({ item, index, reduceMotion }) {
  const Icon = item.icon;
  const wide = item.span.includes("col-span-2");
  const sideVisual = item.visual === "rings" || item.visual === "globe";

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  /* Scroll karke aane par: blur se saaf hoke fade-in */
  const cardV = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 50,
      scale: reduceMotion ? 1 : 0.95,
      filter: reduceMotion ? "blur(0px)" : "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        ease: EASE,
        delay: reduceMotion ? 0 : (index % 3) * 0.1,
      },
      // Animation ke baad filter hata do, taaki text sharp rahe
      transitionEnd: { filter: "none" },
    },
  };

  return (
    <motion.div
      variants={cardV}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      onMouseMove={handleMove}
      whileHover={
        reduceMotion ? {} : { y: -4, transition: { duration: 0.3, ease: EASE } }
      }
      className={`group relative isolate rounded-2xl p-px ${item.span}`}
    >
      {/* Border glow jo mouse ke saath chalta hai */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(239,68,68,0.95), transparent 75%)",
        }}
      />

      <div className="relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-[15px] border border-white/[0.08] bg-[#0c1d39] p-5 transition-colors duration-500 group-hover:border-transparent group-hover:bg-[#0e2140] sm:p-6">
        {/* Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(239,68,68,0.12), transparent 75%)",
          }}
        />

        {/* Upar ki laal line (hover par left se bharti hai) */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-red-500 via-red-400 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
        />

        {/* Index */}
        <span
          aria-hidden="true"
          className="absolute right-5 top-5 font-mono text-xs font-semibold text-white/25 transition-colors duration-500 group-hover:text-red-400"
        >
          0{index + 1}
        </span>

        <div
          className={`relative flex h-full flex-1 ${
            sideVisual ? "items-center justify-between gap-4" : "flex-col"
          }`}
        >
          {/* Text */}
          <div className="flex flex-1 flex-col">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-400 transition-all duration-500 group-hover:scale-110 group-hover:border-red-500 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-[0_8px_24px_rgba(239,68,68,0.4)]">
              <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>

            <h3 className="mt-5 text-[17px] font-semibold text-white">
              {item.title}
            </h3>
            <p
              className={`mt-2 text-[13px] leading-6 text-slate-400 transition-colors duration-300 group-hover:text-slate-200 ${
                wide ? "max-w-sm" : ""
              }`}
            >
              {item.desc}
            </p>

            {/* Neeche wale visuals */}
            {!sideVisual && (
              <div className="mt-auto pt-6">
                {item.visual === "signal" && <Signal />}
                {item.visual === "bars" && <Bars />}
                {item.visual === "clock" && <LiveClock />}
                {item.visual === "tags" && (
                  <div className="flex flex-wrap gap-2">
                    {trustTags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-slate-300 transition-all duration-300 group-hover:border-red-500/40 group-hover:text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {item.visual === "rings" && <Rings />}
          {item.visual === "globe" && <GlobeVisual />}
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------------------------------------------------------
   Main section
---------------------------------------------------------------- */
export default function WhyChoose() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  /* Scroll ke saath left ki laal line bharti hai */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.11,
        delayChildren: 0.1,
      },
    },
  };

  const rise = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 26,
      filter: reduceMotion ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: EASE },
      transitionEnd: { filter: "none" },
    },
  };

  const headingV = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.13 } },
  };

  const lineV = {
    hidden: { y: reduceMotion ? "0%" : "110%" },
    visible: { y: "0%", transition: { duration: 0.9, ease: EASE } },
  };

  const chips = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
  };

  const chip = {
    hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
  };

  return (
    <motion.section
      ref={sectionRef}
      aria-labelledby="why-choose-title"
      initial={{ opacity: reduceMotion ? 1 : 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative bg-[#07152f] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background (alag wrapper mein, taaki sticky sahi chale) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "25px 25px",
            maskImage: "linear-gradient(to bottom, black 55%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent)",
          }}
        />
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-500/[0.09] blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-red-500/[0.08] blur-[100px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1350px] items-start gap-12 lg:grid-cols-[0.8fr_1.55fr] lg:gap-14">
        {/* =================== LEFT (sticky) =================== */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:sticky lg:top-28"
        >
          <motion.div variants={rise} className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-red-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.23em] text-red-400">
              Why Choose Us
            </span>
          </motion.div>

          <motion.h2
            id="why-choose-title"
            variants={headingV}
            className="font-[Poppins] text-[2.1rem] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[2.5rem] xl:text-[2.9rem]"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineV} className="block">
                Why Millions
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineV} className="block">
                Trust
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span
                variants={lineV}
                className="block bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent"
              >
                Tresub Media
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-5 max-w-[400px] text-[14px] leading-7 text-slate-300"
          >
            We deliver fast, accurate and unbiased journalism that empowers
            readers with reliable information across industries and around the
            world.
          </motion.p>

          <motion.div variants={chips} className="mt-7 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <motion.span
                key={topic}
                variants={chip}
                className="cursor-default rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[11px] font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-white"
              >
                <span className="mr-2 text-red-500">●</span>
                {topic}
              </motion.span>
            ))}
          </motion.div>

          {/* Statement: laal line scroll ke saath bharti hai */}
          <motion.div variants={rise} className="relative mt-9 pl-5">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-white/10"
            />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduceMotion ? 1 : fill }}
              className="absolute left-0 top-0 h-full w-0.5 origin-top rounded-full bg-red-500"
            />
            <p className="text-[13px] font-semibold text-white">
              News that informs. Journalism that matters.
            </p>
            <p className="mt-1 text-[12px] text-slate-500">
              Independent. Informed. Impactful.
            </p>
          </motion.div>
        </motion.div>

        {/* =================== RIGHT: BENTO =================== */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <BentoCard
              key={item.title}
              item={item}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>

      <style>{`
        .wc-ring { animation: wcRing 3.6s ease-out infinite; }
        .group:hover .wc-ring { animation-duration: 1.8s; }
        @keyframes wcRing {
          0%   { transform: scale(0.55); opacity: 0.8; }
          100% { transform: scale(1.15); opacity: 0; }
        }
        .wc-slide { animation: wcSlide 2.2s ease-in-out infinite; }
        .group:hover .wc-slide { animation-duration: 1s; }
        @keyframes wcSlide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .wc-orbit { animation: wcOrbit 14s linear infinite; }
        .group:hover .wc-orbit { animation-duration: 5s; }
        @keyframes wcOrbit { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .wc-ring, .wc-slide, .wc-orbit { animation: none; }
        }
      `}</style>
    </motion.section>
  );
}