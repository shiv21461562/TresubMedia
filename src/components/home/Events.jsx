import { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import etesLogo from "../../assets/logo/etesevent3.png";
import powerpaxLogo from "../../assets/logo/powerpax2.png";
import repaxLogo from "../../assets/logo/Repax2.webp";

const events = [
  {
    name: "ETES",
    logo: etesLogo,
    logoClass: "max-h-9 sm:max-h-10",
    type: "Electrical & Power Event",
    description:
      "A platform bringing together the electrical and power industry for engagement, networking and business development.",
    website: "https://www.etesevent.com/",
  },
  {
    name: "PowerPax",
    logo: powerpaxLogo,
    logoClass: "max-h-11 sm:max-h-12",
    type: "Renewable Energy Expo",
    description:
      "A renewable energy expo connecting exhibitors, businesses and industry professionals.",
    website: "https://powerpaxindia.com/",
  },
  {
    name: "RePax India",
    logo: repaxLogo,
    logoClass: "max-h-9 sm:max-h-10",
    type: "Renewable Energy Conference",
    description:
      "A renewable energy conference focused on knowledge exchange and industry dialogue.",
    website: "https://repaxindia.com/",
  },
];

const DURATION = 5000;
const HOVER_DELAY = 110; // hover intent (ms)
const LOCK_MS = 1200; // ignore hover while cards are moving
const ease = [0.22, 1, 0.36, 1];

const STOPS = [0, 1, 2, 2.5];

const LOOK = {
  x: [0, 112, 178, 215],
  scale: [1, 0.84, 0.72, 0.6],
  rotate: [0, 24, 32, 38],
  opacity: [1, 0.85, 0.5, 0],
  z: [90, -80, -140, -210],
};

const interp = (values, a) => {
  const v = Math.min(a, STOPS[STOPS.length - 1]);
  for (let k = 0; k < STOPS.length - 1; k++) {
    if (v <= STOPS[k + 1]) {
      const t = (v - STOPS[k]) / (STOPS[k + 1] - STOPS[k]);
      return values[k] + (values[k + 1] - values[k]) * t;
    }
  }
  return values[values.length - 1];
};

const wrap = (i, p, total) => {
  let d = (((i - p) % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
};

const pad = (n) => String(n).padStart(2, "0");

// ========================================
// CARD
// ========================================

function Card({
  event,
  i,
  total,
  index,
  active,
  running,
  dragged,
  onSelect,
  onHoverIntent,
  onHoverCancel,
}) {
  const distance = wrap(i, index, total);
  const abs = Math.abs(distance);
  const center = i === active;

  const maxVisible = Math.min(2.5, total / 2);
  const x = -50 + Math.sign(distance) * interp(LOOK.x, abs);
  const scale = interp(LOOK.scale, abs);
  const rotateY = -Math.sign(distance) * interp(LOOK.rotate, abs);
  const z = interp(LOOK.z, abs);
  const fade = Math.max(0, Math.min(1, (maxVisible - abs) / 0.5));
  const opacity = interp(LOOK.opacity, abs) * fade;

  const handleClick = (e) => {
    // Side card: bring to centre first (touch / click). Centre card: open site.
    if (dragged.current || !center) {
      e.preventDefault();
      if (!dragged.current) onSelect();
    }
  };

  return (
    <motion.a
      href={event.website}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label={center ? `Open ${event.name} website` : `Show ${event.name}`}
      aria-current={center}
      onClick={handleClick}
      onFocus={() => !center && onSelect()}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && !center) onHoverIntent(i);
      }}
      onPointerLeave={onHoverCancel}
      initial={false}
      animate={{ x: `${x}%`, y: "-50%", scale, rotateY, z, opacity }}
      transition={{
        x: { duration: 1.4, ease },
        scale: { duration: 1.4, ease },
        rotateY: { duration: 1.4, ease },
        z: { duration: 1.4, ease },
        opacity: { duration: 1.1, ease: "easeInOut" },
      }}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        zIndex: Math.round(20 - abs * 6),
        pointerEvents: abs > 1.6 ? "none" : "auto",
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        willChange: "transform",
      }}
      className={`group h-[78%] w-[70%] select-none overflow-hidden rounded-[20px] border text-left outline-none transition-[border-color,box-shadow,background-color] duration-500 focus-visible:ring-2 focus-visible:ring-red-400 sm:w-[44%] lg:w-[30%] ${
        center
          ? "cursor-pointer border-[1.5px] border-red-500 bg-[#1b2c4c]"
          : "cursor-pointer border-[#344766] bg-[#122441] hover:border-red-400/70"
      }`}
    >
      {/* background */}
      <div
        className={`pointer-events-none absolute inset-0 transition-colors duration-700 ${
          center
            ? "bg-gradient-to-br from-[#263b60] via-[#1c2d4d] to-[#34243d]"
            : "bg-gradient-to-br from-[#172d4c] via-[#122441] to-[#211e39]"
        }`}
      />

      {/* inner border detail */}
      <motion.div
        animate={{ opacity: center ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute inset-0 rounded-[19px] border border-red-300/30"
      />

      {/* top line */}
      <div
        className={`absolute inset-x-0 top-0 h-px transition-colors duration-700 ${
          center ? "bg-red-400/70" : "bg-white/10"
        }`}
      />

      {/* sheen that sweeps across the card when it comes to focus */}
      {center && (
        <motion.div
          key={`sheen-${active}`}
          aria-hidden="true"
          initial={{ x: "-120%" }}
          animate={{ x: "220%" }}
          transition={{ duration: 1.3, delay: 0.35, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
      )}

      {/* content */}
      <div className="relative z-10 flex h-full flex-col p-4 pb-5 sm:p-5 sm:pb-6 lg:p-6">
        {/* logo tile */}
        <div
          className={`flex h-[72px] items-center rounded-2xl bg-white px-5 shadow-lg shadow-black/20 transition-transform duration-500 sm:h-20 ${
            center ? "scale-100" : "scale-[0.97]"
          }`}
        >
          <img
            src={event.logo}
            alt={event.name}
            draggable={false}
            className={`w-auto max-w-full object-contain object-left ${event.logoClass}`}
          />
        </div>

        <div className="mt-auto">
          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] transition-all duration-500 sm:text-[9px] ${
              center
                ? "border-red-400/40 bg-red-500/10 text-red-200"
                : "border-slate-400/20 bg-white/[0.06] text-slate-300"
            }`}
          >
            <span
              className={`h-1 w-1 rounded-full ${
                center ? "bg-red-400" : "bg-slate-400"
              }`}
            />
            Industry Event
          </span>

          <h3
            className={`mt-3 font-[Poppins] font-bold leading-[1.3] tracking-[-0.025em] transition-colors duration-500 ${
              center
                ? "text-[18px] text-white sm:text-[20px] lg:text-[22px]"
                : "text-[15px] text-slate-100 sm:text-[16px] lg:text-[17px]"
            }`}
          >
            <span className="sr-only">{event.name}: </span>
            {event.type}
          </h3>

          <p
            className={`mt-2.5 text-[11px] leading-[1.7] transition-colors duration-500 sm:text-xs sm:leading-5 ${
              center ? "text-slate-200" : "text-slate-400"
            }`}
          >
            {event.description}
          </p>

          <span
            className={`mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold transition-colors duration-500 ${
              center ? "text-white" : "text-slate-300 group-hover:text-white"
            }`}
          >
            {center ? "Explore event" : "Bring to focus"}
            <span className="text-sm text-red-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </span>
        </div>
      </div>

      {/* progress bar */}
      {center && (
        <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10">
          <motion.div
            key={active}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: running ? 1 : 0 }}
            transition={{
              duration: running ? DURATION / 1000 : 0,
              ease: "linear",
            }}
            className="h-full origin-left bg-gradient-to-r from-red-600 via-red-400 to-orange-300"
          />
        </div>
      )}
    </motion.a>
  );
}

// ========================================
// MAIN
// ========================================

function Events() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const dragged = useRef(false);
  const lockUntil = useRef(0);
  const hoverTimer = useRef(null);

  const inView = useInView(sectionRef, { amount: 0.2 });
  const reduce = useReducedMotion();

  const total = events.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = ((index % total) + total) % total;
  const running = inView && !paused && !reduce && total > 1;

  const lock = () => {
    lockUntil.current = Date.now() + LOCK_MS;
  };

  const move = (direction) => {
    lock();
    setIndex((c) => c + direction);
  };

  const goTo = (i) => {
    if (dragged.current) return;
    lock();
    setIndex((c) => c + wrap(i, c, total));
  };

  // Hover intent: only reacts to real mouse movement, and never while
  // the cards are still moving (prevents flip-flopping under a still cursor).
  const onHoverIntent = (i) => {
    if (Date.now() < lockUntil.current || hoverTimer.current) return;
    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = null;
      goTo(i);
    }, HOVER_DELAY);
  };

  const onHoverCancel = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // autoplay
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => move(1), DURATION);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, running]);

  // drag / swipe
  const spacing = () => {
    const w = stageRef.current?.offsetWidth || 1000;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
    const cardW = vw >= 1024 ? 0.3 : vw >= 640 ? 0.44 : 0.7;
    return w * cardW * 1.1;
  };

  const handlePan = (e, info) => {
    if (Math.abs(info.offset.x) > 10) dragged.current = true;
  };

  const handlePanEnd = (e, info) => {
    if (!dragged.current) return;

    const movement = -(info.offset.x + info.velocity.x * 0.18);
    let steps = Math.round(movement / spacing());

    if (Math.abs(info.offset.x) > 35 && steps === 0) {
      steps = Math.sign(movement);
    }
    if (Math.abs(info.offset.x) > 35) {
      lock();
      setIndex((c) => c + steps);
    }

    setTimeout(() => {
      dragged.current = false;
    }, 150);
  };

  return (
    <section className="relative overflow-hidden border-y border-slate-100 bg-[#f8fafc] px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease }}
          className="mb-9 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-red-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-700">
                Our Events
              </span>
            </div>

            <h2 className="font-[Poppins] text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-4xl md:text-5xl">
              Events that create
              <span className="block font-extrabold text-red-600">
                real business connections.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500">
            Our event platforms bring together businesses, professionals and
            industry leaders for meaningful engagement, networking and business
            development.
          </p>
        </motion.div>

        {/* ================= SLIDER ================= */}
        <div
          ref={sectionRef}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              setPaused(false);
              onHoverCancel();
            }
          }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[28px] bg-[#07152f] p-4 sm:p-6 lg:p-8">
            {/* glow behind the centre card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/20 blur-3xl"
            />

            {/* header inside slider */}
            <div className="relative mb-2 flex items-end justify-between px-2 sm:px-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                  Explore our events
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Hover over an event to bring it into focus
                </p>
              </div>

              <p className="font-[Poppins] text-sm font-semibold tabular-nums text-slate-400">
                <span className="text-lg text-white">{pad(active + 1)}</span>
                <span className="mx-1 text-slate-600">/</span>
                {pad(total)}
              </p>
            </div>

            {/* stage */}
            <motion.div
              ref={stageRef}
              className="relative h-[400px] cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[430px] lg:h-[460px]"
              style={{
                perspective: 1600,
                perspectiveOrigin: "50% 50%",
                touchAction: "pan-y",
              }}
              onPan={handlePan}
              onPanEnd={handlePanEnd}
            >
              {events.map((event, i) => (
                <Card
                  key={event.name}
                  event={event}
                  i={i}
                  total={total}
                  index={index}
                  active={active}
                  running={running}
                  dragged={dragged}
                  onSelect={() => goTo(i)}
                  onHoverIntent={onHoverIntent}
                  onHoverCancel={onHoverCancel}
                />
              ))}
            </motion.div>

            {/* bottom navigation */}
            <div className="relative mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-5 sm:px-3">
              <div className="flex items-center gap-2">
                {events.map((item, idx) => (
                  <button
                    key={item.name}
                    onClick={() => goTo(idx)}
                    aria-label={`Show ${item.name}`}
                    aria-current={active === idx}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      active === idx
                        ? "w-9 bg-red-500"
                        : "w-2.5 bg-white/20 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-5">
                <button
                  onClick={() => move(-1)}
                  aria-label="Previous event"
                  className="text-xl text-slate-400 transition duration-300 hover:-translate-x-1 hover:text-white"
                >
                  ←
                </button>

                <button
                  onClick={() => move(1)}
                  aria-label="Next event"
                  className="group flex items-center gap-3 text-xs font-semibold text-slate-300 transition hover:text-white"
                >
                  Next event
                  <span className="text-base text-red-400 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Events;