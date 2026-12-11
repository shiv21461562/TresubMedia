
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { mediaOfferings } from "./data";

const DURATION = 5000;
const ease = [0.22, 1, 0.36, 1];

const STOPS = [0, 1, 2, 2.5];

const LOOK = {
  x: [0, 108, 175, 215],
  scale: [1, 0.86, 0.72, 0.6],
  rotate: [0, 22, 32, 38],
  opacity: [1, 0.88, 0.5, 0],
  z: [90, -70, -140, -210],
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
// CARD COMPONENT
// ========================================

function Card({
  offer,
  i,
  total,
  index,
  active,
  running,
  onSelect,
}) {
  const distance = wrap(i, index, total);
  const abs = Math.abs(distance);

  const maxVisible = Math.min(2.5, total / 2);
  const center = i === active;

  const x =
    -50 + Math.sign(distance) * interp(LOOK.x, abs);

  const scale = interp(LOOK.scale, abs);

  const rotateY =
    -Math.sign(distance) * interp(LOOK.rotate, abs);

  const z = interp(LOOK.z, abs);

  const fade = Math.max(
    0,
    Math.min(1, (maxVisible - abs) / 0.5)
  );

  const opacity = interp(LOOK.opacity, abs) * fade;

  return (
    <motion.button
      type="button"
      aria-label={`Show ${offer.title}`}
      aria-current={center}
      onClick={onSelect}
      initial={false}
      animate={{
        x: `${x}%`,
        y: "-50%",
        scale,
        rotateY,
        z,
        opacity,
      }}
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
        pointerEvents: abs > 2.2 ? "none" : "auto",
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        willChange: "transform",
      }}
      className={`group h-[72%] w-[52%] select-none overflow-hidden rounded-[17px] border text-left transition-colors duration-500 sm:w-[34%] lg:w-[22%] ${
        center
          ? "cursor-default border-[1.5px] border-red-500 bg-[#1b2c4c]"
          : "cursor-pointer border border-[#344766] bg-[#122441] hover:border-slate-400"
      }`}
    >
      {/* CARD BACKGROUND */}
      <div
        className={`pointer-events-none absolute inset-0 transition-colors duration-700 ${
          center
            ? "bg-gradient-to-br from-[#263b60] via-[#1c2d4d] to-[#34243d]"
            : "bg-gradient-to-br from-[#172d4c] via-[#122441] to-[#211e39]"
        }`}
      />

      {/* SUBTLE BORDER DETAIL */}
      <motion.div
        animate={{
          opacity: center ? 1 : 0,
        }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute inset-0 rounded-[16px] border border-red-300/30"
      />

      {/* TOP LINE */}
      <div
        className={`absolute inset-x-0 top-0 h-px transition-colors duration-700 ${
          center ? "bg-red-400/70" : "bg-white/10"
        }`}
      />

      {/* NUMBER */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 font-[Poppins] text-[28px] font-extrabold leading-none sm:right-4 sm:top-3 sm:text-[34px] lg:text-[40px]"
        style={{
          color: "transparent",
          WebkitTextStroke: center
            ? "1px rgba(248,113,113,0.8)"
            : "1px rgba(148,163,184,0.28)",
          transition: "all 0.6s ease",
        }}
      >
        {pad(i + 1)}
      </span>

      {/* CONTENT */}
      <div className="relative z-10 flex h-full flex-col items-start justify-end p-3 pb-4 sm:p-4 sm:pb-5 lg:p-5 lg:pb-6">

        {/* CATEGORY */}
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

          Media Opportunities
        </span>

        {/* TITLE */}
        <h3
          className={`mt-3 max-w-full font-[Poppins] font-bold leading-[1.3] tracking-[-0.025em] transition-colors duration-500 ${
            center
              ? "text-[18px] text-white sm:text-[20px] lg:text-[22px]"
              : "text-[14px] text-slate-100 sm:text-[15px] lg:text-base"
          }`}
        >
          {offer.title}
        </h3>

        {/* DESCRIPTION */}
        <p
          className={`mt-2.5 max-w-full text-[10px] leading-[1.7] transition-colors duration-500 sm:text-[11px] sm:leading-5 ${
            center
              ? "text-slate-200"
              : "text-slate-400"
          }`}
        >
          {offer.text}
        </p>

        {/* ACTION */}
        <span
          className={`mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold transition-colors duration-500 sm:text-[11px] ${
            center
              ? "text-white"
              : "text-slate-300 group-hover:text-white"
          }`}
        >
          {center ? "Discover opportunity" : "Bring to focus"}

          <span className="text-sm text-red-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </span>
      </div>

      {/* PROGRESS BAR */}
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
    </motion.button>
  );
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function MediaAdvertising() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const dragged = useRef(false);

  const inView = useInView(sectionRef, { amount: 0.2 });
  const reduce = useReducedMotion();

  const total = mediaOfferings.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = total
    ? ((index % total) + total) % total
    : 0;

  const running = inView && !paused && !reduce && total > 1;

  // NAVIGATION
  const move = (direction) => {
    setIndex((current) => current + direction);
  };

  // CLICK CARD
  const goTo = (i) => {
    if (dragged.current) return;

    setIndex((current) => {
      return current + wrap(i, current, total);
    });
  };

  // AUTOPLAY
  useEffect(() => {
    if (!running) return;

    const timer = setTimeout(() => {
      move(1);
    }, DURATION);

    return () => clearTimeout(timer);
  }, [index, running]);

  // DRAG
  const spacing = () => {
    const w = stageRef.current?.offsetWidth || 1000;

    const vw =
      typeof window !== "undefined" ? window.innerWidth : 1200;

    const cardW =
      vw >= 1024 ? 0.22 : vw >= 640 ? 0.34 : 0.52;

    return w * cardW * 1.08;
  };

  const handlePan = (e, info) => {
    if (Math.abs(info.offset.x) > 10) {
      dragged.current = true;
    }
  };

  const handlePanEnd = (e, info) => {
    if (!dragged.current) return;

    const movement =
      -(info.offset.x + info.velocity.x * 0.18);

    let steps = Math.round(movement / spacing());

    if (Math.abs(info.offset.x) > 35 && steps === 0) {
      steps = Math.sign(movement);
    }

    if (Math.abs(info.offset.x) > 35) {
      setIndex((current) => current + steps);
    }

    setTimeout(() => {
      dragged.current = false;
    }, 150);
  };

  // CTA
  const links = [
    { label: "Request Media Kit", href: "/media-kit" },
    { label: "Talk to Our Team", href: "/contact" },
    { label: "Advertise With Us", href: "/advertise" },
  ];

  if (!total) return null;

  return (
    <section className="relative overflow-hidden border-y border-slate-100 bg-[#f8fafc] px-5 py-16 sm:px-8 md:py-20 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <Reveal className="mb-9 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">

          <div className="max-w-2xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-red-600" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-700">
                Media & Advertising
              </span>
            </div>

            <p className="font-[Poppins] text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-4xl md:text-5xl">
              More than media.

              <span className="block font-extrabold text-red-600">
                A platform for growth.
              </span>
            </p>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500">
            Explore the different ways your business can connect with
            industry-specific audiences through our media brands and
            advertising platforms.
          </p>

        </Reveal>

        {/* SLIDER */}
        <div
          ref={sectionRef}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setPaused(false);
          }}
          className="relative"
        >

          <div className="relative overflow-hidden rounded-[28px] bg-[#07152f] p-4 sm:p-6 lg:p-8">

            {/* HEADER INSIDE SLIDER */}
            <div className="relative mb-2 flex items-end justify-between px-2 sm:px-3">

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                  Explore our offerings
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Select an opportunity to discover more
                </p>
              </div>

              <p className="font-[Poppins] text-sm font-semibold tabular-nums text-slate-400">
                <span className="text-lg text-white">
                  {pad(active + 1)}
                </span>

                <span className="mx-1 text-slate-600">/</span>

                {pad(total)}
              </p>
            </div>

            {/* SLIDER STAGE */}
            <motion.div
              ref={stageRef}
              className="relative h-[390px] select-none overflow-hidden cursor-grab active:cursor-grabbing sm:h-[420px] lg:h-[450px]"
              style={{
                perspective: 1600,
                perspectiveOrigin: "50% 50%",
                touchAction: "pan-y",
              }}
              onPan={handlePan}
              onPanEnd={handlePanEnd}
            >

              {mediaOfferings.map((offer, i) => (
                <Card
                  key={offer.title || i}
                  offer={offer}
                  i={i}
                  total={total}
                  index={index}
                  active={active}
                  running={running}
                  onSelect={() => goTo(i)}
                />
              ))}

            </motion.div>

            {/* BOTTOM NAVIGATION */}
            <div className="relative mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-5 sm:px-3">

              {/* DOTS */}
              <div className="flex flex-wrap items-center gap-2">

                {mediaOfferings.map((item, idx) => (
                  <button
                    key={item.title || idx}
                    onClick={() => goTo(idx)}
                    aria-label={`Show ${item.title}`}
                    aria-current={active === idx}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      active === idx
                        ? "w-9 bg-red-500"
                        : "w-2.5 bg-white/20 hover:bg-white/50"
                    }`}
                  />
                ))}

              </div>

              {/* ARROWS */}
              <div className="flex items-center gap-5">

                <button
                  onClick={() => move(-1)}
                  aria-label="Previous opportunity"
                  className="text-xl text-slate-400 transition duration-300 hover:-translate-x-1 hover:text-white"
                >
                  ←
                </button>

                <button
                  onClick={() => move(1)}
                  aria-label="Next opportunity"
                  className="group flex items-center gap-3 text-xs font-semibold text-slate-300 transition hover:text-white"
                >
                  Next opportunity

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
