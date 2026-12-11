import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  CheckCircle2,
  Layers,
  Compass,
  Target,
  Gem,
  Award,
  Newspaper,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

import { coreValues, whyTresub } from "./data";

const ease = [0.22, 1, 0.36, 1];
const AUTO_MS = 2000;

const mediaBrands = ["Electrical Mirror", "Renewable Mirror", "Construction Mirror"];
const eventPlatforms = ["ETES", "PowerPax", "RePax India"];

const tabs = [
  { id: "ecosystem", title: "Our Ecosystem", sub: "Media + Events", icon: Layers },
  { id: "vision", title: "Vision", sub: "Where we're headed", icon: Compass },
  { id: "mission", title: "Mission", sub: "What we build", icon: Target },
  { id: "values", title: "Core Values", sub: "What we stand for", icon: Gem },
  { id: "why", title: "Why Tresub Media", sub: "What sets us apart", icon: Award },
];

/* heading word that slides up out of a mask (driven by parent's inView) */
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

/* ---------- panel contents ---------- */

function Chips({ icon: Icon, label, items, color }) {
  return (
    <div>
      <p
        className={`mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] ${color}`}
      >
        <Icon size={14} /> {label}
      </p>
      <div className="flex flex-wrap gap-2.5">
        {items.map((b, i) => (
          <motion.span
            key={b}
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08, duration: 0.45, ease }}
            className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-100"
          >
            {b}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function PanelBody({ id }) {
  if (id === "ecosystem")
    return (
      <div className="space-y-8">
        <p className="max-w-lg text-[15px] leading-7 text-slate-400">
          Media and events working together as one connected business
          ecosystem.
        </p>
        <Chips
          icon={Newspaper}
          label="Media Brands"
          items={mediaBrands}
          color="text-[#ff5b66]"
        />
        <Chips
          icon={CalendarDays}
          label="Event Platforms"
          items={eventPlatforms}
          color="text-sky-300"
        />
      </div>
    );

  if (id === "vision")
    return (
      <p className="max-w-xl font-[Poppins] text-xl font-medium leading-[1.5] tracking-[-0.01em] text-slate-100 sm:text-2xl">
        “To be a{" "}
        <span className="text-[#ff4d5a]">trusted connector</span> within the
        industries we serve — bringing businesses, professionals and ideas
        together through media and events.”
      </p>
    );

  if (id === "mission")
    return (
      <p className="max-w-xl font-[Poppins] text-xl font-medium leading-[1.5] tracking-[-0.01em] text-slate-100 sm:text-2xl">
        “To build{" "}
        <span className="text-[#ff4d5a]">
          specialised media platforms and event experiences
        </span>{" "}
        that give industry businesses meaningful ways to reach their
        audience, showcase their work and form valuable business
        relationships.”
      </p>
    );

  if (id === "values")
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {coreValues.map((v, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
          >
            <span className="font-[Poppins] text-xs font-semibold text-[#ff4d5a]">
              0{i + 1}
            </span>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {v.title}
            </p>
            <p className="mt-1 text-[13px] leading-5 text-slate-400">
              {v.text}
            </p>
          </motion.div>
        ))}
      </div>
    );

  return (
    <div className="space-y-3.5">
      {whyTresub.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 + i * 0.09, duration: 0.5, ease }}
          className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
        >
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#ff4d5a]" />
          <p className="text-sm leading-6 text-slate-300">{p}</p>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- main ---------- */

export default function Ecosystem() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [clickHold, setClickHold] = useState(false);
  const holdTimer = useRef(null);

  // moves forward on its own; pauses while hovering or right after a click
  const auto = inView && !hovered && !clickHold;

  const releaseHold = () => {
    clearTimeout(holdTimer.current);
    setClickHold(false);
  };

  const selectTab = (i) => {
    setActive(i);
    setClickHold(true); // pause after click (also covers touch screens)
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => setClickHold(false), 6000);
  };

  useEffect(() => () => clearTimeout(holdTimer.current), []);

  // auto-advance
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(
      () => setActive((a) => (a + 1) % tabs.length),
      AUTO_MS
    );
    return () => clearTimeout(t);
  }, [auto, active]);

  const current = tabs[active];
  const Icon = current.icon;

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-white py-20 text-slate-900 sm:py-24"
    >
      {/* background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse at 50% 20%, black 15%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 20%, black 15%, transparent 70%)",
        }}
      />
      <div className="pointer-events-none absolute -right-32 top-20 h-[380px] w-[380px] rounded-full bg-red-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-[340px] w-[340px] rounded-full bg-sky-400/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ---------- HEADER ---------- */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease }}
              style={{ originX: 1 }}
              className="h-[2px] w-10 bg-[#e50919] sm:w-16"
            />
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={inView ? { opacity: 1, letterSpacing: "0.26em" } : {}}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
              className="whitespace-nowrap text-[11px] font-semibold uppercase text-[#e50919] sm:text-xs"
            >
              The Bigger Picture
            </motion.span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              style={{ originX: 0 }}
              className="h-[2px] w-10 bg-[#e50919] sm:w-16"
            />
          </div>
<p className="mt-6 font-[Poppins] text-[clamp(1.5rem,4vw,2.8rem)] font-bold leading-[1.15] tracking-[-0.045em] sm:whitespace-nowrap">
  <span className="text-slate-900">
    {["Our", "Ecosystem,", "Vision"].map((w, i) => (
      <span key={w}>
        <Reveal inView={inView} delay={0.3 + i * 0.09}>
          {w}
        </Reveal>{" "}
      </span>
    ))}
  </span>
  <span className="text-[#e50919]">
    <Reveal inView={inView} delay={0.6}>
      &amp;
    </Reveal>{" "}
    <Reveal inView={inView} delay={0.7}>
      Values
    </Reveal>
  </span>
</p>

          <motion.span
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, ease, delay: 0.9 }}
            className="mx-auto mt-6 block h-[3px] w-20 rounded-full bg-[#e50919]"
          />
        </div>

        {/* ---------- SHOWCASE ---------- */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease, delay: 0.5 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            releaseHold(); // mouse gone -> resume right away
          }}
          className="mt-14 grid gap-4 rounded-[28px] border border-slate-800 bg-[#07111f] p-3 text-white shadow-[0_40px_90px_-30px_rgba(7,17,31,0.55)] sm:p-4 lg:grid-cols-[300px_1fr] lg:gap-5"
        >
          {/* ----- TABS ----- */}
          <div
            role="tablist"
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t, i) => {
              const TabIcon = t.icon;
              const isActive = i === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(i)}
                  className="group relative shrink-0 overflow-hidden rounded-2xl px-4 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 lg:shrink"
                >
                  {isActive && (
                    <motion.span
                      layoutId="eco-active"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-white shadow-[0_10px_30px_-10px_rgba(255,255,255,0.25)]"
                    >
                      <span className="absolute left-0 top-1/2 h-8 w-[4px] -translate-y-1/2 rounded-r-full bg-[#e50919]" />
                    </motion.span>
                  )}

                  <span className="relative flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isActive
                          ? "bg-red-50 text-[#e50919]"
                          : "bg-white/5 text-slate-400 group-hover:text-white"
                      }`}
                    >
                      <TabIcon size={17} />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block whitespace-nowrap text-sm font-semibold transition-colors duration-300 lg:whitespace-normal ${
                          isActive
                            ? "text-slate-900"
                            : "text-slate-400 group-hover:text-slate-200"
                        }`}
                      >
                        {t.title}
                      </span>
                      <span
                        className={`hidden text-xs transition-colors duration-300 lg:block ${
                          isActive ? "text-slate-500" : "text-slate-500"
                        }`}
                      >
                        {t.sub}
                      </span>
                    </span>
                    <ChevronRight
                      size={16}
                      className={`ml-auto hidden shrink-0 transition-all duration-300 lg:block ${
                        isActive
                          ? "translate-x-0 text-[#ff4d5a] opacity-100"
                          : "-translate-x-1 text-slate-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </span>

                  {/* auto-advance progress */}
                  {isActive && auto && (
                    <motion.span
                      key={`p-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                      style={{ originX: 0 }}
                      className="absolute bottom-0 left-0 h-[2px] w-full bg-[#e50919]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* ----- PANEL ----- */}
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-white/10 bg-[#0a1628] p-6 sm:p-8 lg:min-h-[420px] lg:p-10">
            {/* watermark icon */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`wm-${current.id}`}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease }}
                className="pointer-events-none absolute -bottom-10 -right-8 text-white/[0.04]"
              >
                <Icon size={260} strokeWidth={1} />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-600/15 blur-[90px]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: reduce ? 0 : 36, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: reduce ? 0 : -24, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease }}
                className="relative"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="font-[Poppins] text-sm font-semibold text-[#ff4d5a]">
                    0{active + 1}
                    <span className="text-slate-600"> / 0{tabs.length}</span>
                  </span>
                  <span className="h-px w-10 bg-white/15" />
                </div>

                <h3 className="mb-6 font-[Poppins] text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                  {current.title}
                </h3>

                <PanelBody id={current.id} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}