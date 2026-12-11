import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import heroImage from "../../assets/aboutHero3.png";

const highlights = [
  "Industry-focused Media",
  "Business Networking",
  "Business-focused Events",
];

const ease = [0.22, 1, 0.36, 1];

export default function AboutHero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };

  const rise = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section
      aria-labelledby="about-hero-title"
      className="relative isolate overflow-hidden bg-[#07111f] text-white"
    >
      {/* soft glows (ConnectSkool style) */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-red-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-sky-400/10 blur-[130px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-7xl px-5 pb-0 pt-24 text-center sm:px-8 sm:pt-28 lg:pt-32"
      >
        {/* Pill badge */}
        <motion.div variants={rise}>
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200">
            Industry Media &amp; Events
          </span>
        </motion.div>

        {/* Heading – single line, one accent colour */}
        <motion.p
          id="about-hero-title"
          variants={rise}
          className="mx-auto mt-6 max-w-5xl font-[Poppins] text-[clamp(1.9rem,4.6vw,3.4rem)] font-bold leading-[1.1] tracking-tight"
        >
          Stay Ahead With{" "}
          <span className="text-[#f52c3b]">Breaking News</span>
        </motion.p>

        {/* Description */}
        <motion.p
          variants={rise}
          className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-[15px]"
        >
          Tresub Media is an industry media and events company built around a
          simple idea: businesses grow when they can be seen, heard and
          connected within their industry.
        </motion.p>

        {/* Highlights – dots like ConnectSkool */}
        <motion.ul
          variants={rise}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs text-slate-400 sm:text-[13px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {item}
            </li>
          ))}
        </motion.ul>

        {/* Buttons */}
        <motion.div
          variants={rise}
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#media"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#e50919] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(229,9,25,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fa2635]"
          >
            Explore Our Media
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <a
            href="#events"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
          >
            Discover Events
          </a>
        </motion.div>

        {/* Showcase card – rounded frame, image fills it (like ConnectSkool) */}
        <motion.div
          variants={rise}
          className="relative mx-auto mt-10 w-full max-w-[1000px] sm:mt-12"
        >
          {/* Cropped card: top corners rounded, bottom runs off the section edge */}
          <div className="h-[240px] overflow-hidden rounded-t-[28px] border border-b-0 border-white/10 bg-[#07111f] shadow-[0_-10px_60px_-20px_rgba(0,0,0,0.5)] sm:h-[360px] lg:h-[440px]">
            <img
              src={heroImage}
              alt="Tresub Media magazine collection"
              loading="eager"
              className="block h-auto w-full object-cover object-top"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}