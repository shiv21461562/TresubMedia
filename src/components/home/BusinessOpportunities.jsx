import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Megaphone, Network, Store } from "lucide-react";

/* ---------------------------------------------------------------
   Content (yahan se text badal sakte ho)
---------------------------------------------------------------- */
const DURATION = 2500; // ms: har card kitni der khula rahega

const opportunities = [
  {
    number: "01",
    icon: Megaphone,
    tag: "Media brands",
    title: "Advertising",
    text: "Reach relevant professional audiences through advertising across our specialised media brands.",
  },
  {
    number: "02",
    icon: Award,
    tag: "Events",
    title: "Sponsorship",
    text: "Build stronger brand visibility through sponsorship opportunities at our industry events.",
  },
  {
    number: "03",
    icon: Store,
    tag: "Events",
    title: "Exhibitions",
    text: "Meet businesses, professionals and decision makers through exhibition opportunities.",
  },
  {
    number: "04",
    icon: Network,
    tag: "Media + Events",
    title: "Partnerships",
    text: "Create broader partnerships spanning our media platforms and business events.",
  },
];

const ease = [0.22, 1, 0.36, 1];

/* ---------------------------------------------------------------
   Expanding panel: hover / click par khulta hai, auto bhi chalta hai
---------------------------------------------------------------- */
function Panel({ item, isActive, onSelect, running, onEnd, variants }) {
  const Icon = item.icon;

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.li
      variants={variants}
      style={{ flexGrow: isActive ? 3.4 : 1 }}
      className="relative min-h-0 min-w-0 basis-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
    >
      <button
        type="button"
        aria-expanded={isActive}
        onClick={onSelect}
        onMouseEnter={onSelect}
        onFocus={onSelect}
        onMouseMove={handleMove}
        className={`group relative block h-full w-full overflow-hidden rounded-2xl border text-left transition-[border-color,background-color,box-shadow] duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          isActive
            ? "border-red-500/60 bg-gradient-to-b from-[#173566] to-[#0d1f3f] shadow-[0_22px_44px_-22px_rgba(239,68,68,0.55)]"
            : "border-white/10 bg-[#0d1f3f] hover:border-white/25 hover:bg-[#10244a]"
        }`}
      >
        {/* Neeche ki laal roshni (active par) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-red-600/30 via-red-600/5 to-transparent transition-opacity duration-700 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Mouse spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.08), transparent 70%)",
          }}
        />

        {/* Upar: icon (+ mobile par chhota title) */}
        <span className="relative flex items-center gap-3 p-4 sm:p-5">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ${
              isActive
                ? "scale-105 border-red-500 bg-red-600 text-white shadow-[0_8px_22px_rgba(239,68,68,0.5)]"
                : "border-red-400/20 bg-red-500/10 text-red-400 group-hover:border-red-400/50"
            }`}
          >
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span
            className={`text-sm font-semibold text-white/85 transition-opacity duration-300 sm:hidden ${
              isActive ? "opacity-0" : "opacity-100"
            }`}
          >
            {item.title}
          </span>
        </span>

        {/* Collapsed: seedha khada title (sirf badi screen par) */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-5 hidden justify-center transition-opacity duration-300 sm:flex ${
            isActive ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="rotate-180 text-sm font-semibold tracking-wide text-white/75 [writing-mode:vertical-rl]">
            <span className="mt-2 font-mono text-xs text-red-400">
              {item.number}
            </span>
            {"  "}
            {item.title}
          </span>
        </span>

        {/* Expanded content */}
        <span
          className={`absolute inset-x-0 bottom-0 block p-4 pb-6 transition-all duration-500 sm:w-[300px] sm:p-5 sm:pb-6 ${
            isActive
              ? "translate-y-0 opacity-100 delay-300"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <span className="inline-block rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[10px] font-medium text-slate-200">
            {item.tag}
          </span>
          <span className="mt-2.5 block text-xl font-bold text-white">
            <span className="mr-2 font-mono text-xs font-semibold text-red-400">
              {item.number}
            </span>
            {item.title}
          </span>
          <span className="mt-1.5 block text-[13px] leading-6 text-slate-300">
            {item.text}
          </span>
        </span>

        {/* Auto-play progress line */}
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10"
          >
            <span
              onAnimationEnd={onEnd}
              style={{
                animationDuration: `${DURATION}ms`,
                animationPlayState: running ? "running" : "paused",
              }}
              className="bo-fill block h-full bg-gradient-to-r from-red-500 to-red-400"
            />
          </span>
        )}
      </button>
    </motion.li>
  );
}

/* ---------------------------------------------------------------
   Main section
---------------------------------------------------------------- */
function BusinessOpportunities() {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const inView = useInView(listRef, { amount: 0.4 });

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const running = inView && !hovered;
  const next = () => setActive((a) => (a + 1) % opportunities.length);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const mouseOnly = (value) => (e) => {
    if (e.pointerType === "mouse") setHovered(value);
  };

  /* Scroll karke aane par fade-in */
  const card = {
    hidden: {
      opacity: reduce ? 1 : 0,
      y: reduce ? 0 : 40,
      scale: reduce ? 1 : 0.97,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.85,
        ease,
        when: "beforeChildren",
        staggerChildren: reduce ? 0 : 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const rise = {
    hidden: {
      opacity: reduce ? 1 : 0,
      y: reduce ? 0 : 20,
      filter: reduce ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.75, ease },
      transitionEnd: { filter: "none" },
    },
  };

  const pop = {
    hidden: {
      opacity: reduce ? 1 : 0,
      y: reduce ? 0 : 30,
      filter: reduce ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease },
      transitionEnd: { filter: "none" },
    },
  };

  return (
    <section
      aria-labelledby="business-opportunities-title"
      className="bg-[#f8fafc] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
    >
      <motion.div
        variants={card}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl rounded-[1.75rem] bg-gradient-to-br from-red-500/70 via-white/15 to-sky-400/40 p-px shadow-[0_24px_60px_-30px_rgba(7,21,47,0.65)]"
      >
        <div
          onMouseMove={handleMove}
          className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-[#07152f]"
        >
          {/* Mouse spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(440px circle at var(--mx, 20%) var(--my, 15%), rgba(255,255,255,0.06), transparent 65%)",
            }}
          />

     
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
          />

          <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
            {/* =================== LEFT =================== */}
            <div className="flex flex-col justify-center px-6 py-9 sm:px-10 lg:px-11 lg:py-11">
              <motion.span
                variants={rise}
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-red-300"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
                </span>
                Business Opportunities
              </motion.span>

              <motion.p
                id="business-opportunities-title"
                variants={rise}
                className="mt-4 font-[Poppins] text-[1.7rem] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-3xl lg:text-[2.3rem]"
              >
                Find The Right Way To{" "}
                <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
                  Work With Us
                </span>
              </motion.p>

              <motion.p
                variants={rise}
                className="mt-4 text-sm leading-7 text-slate-300"
              >
                Companies can work with Tresub Media in several ways — through
                advertising across our media brands, sponsorship or exhibition
                space at our events, or a broader partnership spanning media
                and events together.
              </motion.p>

              <motion.p
                variants={rise}
                className="mt-3 text-sm leading-7 text-slate-400"
              >
                Our team works with each business to identify the right
                combination of platforms for their goals.
              </motion.p>

              <motion.div variants={rise} className="mt-6">
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-[#f01a26] to-[#d0050f] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-red-600/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
                  />
                  <span className="relative">Talk To Our Team</span>
                
                </Link>
              </motion.div>
            </div>

            {/* =================== RIGHT: expanding panels =================== */}
            <div className="border-t border-white/10 bg-[#0b1b38]/60 p-4 backdrop-blur-sm sm:p-6 lg:border-l lg:border-t-0 lg:p-8">
              <ul
                ref={listRef}
                onPointerEnter={mouseOnly(true)}
                onPointerLeave={mouseOnly(false)}
                className="flex h-[520px] flex-col gap-2 sm:h-[340px] sm:flex-row"
              >
                {opportunities.map((item, i) => (
                  <Panel
                    key={item.number}
                    item={item}
                    isActive={i === active}
                    onSelect={() => setActive(i)}
                    running={running}
                    onEnd={next}
                    variants={pop}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      <style>{`
        .bo-fill {
          transform-origin: left;
          animation-name: boFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @keyframes boFill {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}

export default BusinessOpportunities;