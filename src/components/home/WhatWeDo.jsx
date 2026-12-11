import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Eye,
  Megaphone,
  Mic,
  MonitorSmartphone,
  Newspaper,
  Pause,
  Play,
  Plus,
  Store,
  Users,
} from "lucide-react";

/* ---------------------------------------------------------------
   Settings
---------------------------------------------------------------- */
const DURATION = 2000; // ms: har service kitni der khuli rahegi (2 second)

/* ---------------------------------------------------------------
   Content (yahan se text, points aur groups badal sakte ho)
---------------------------------------------------------------- */
const groups = [
  {
    name: "Media",
    note: "Reach your audience",
    items: [
      {
        id: "industry-media",
        icon: Newspaper,
        title: "Industry Media",
        description:
          "Specialised media platforms built around specific industries and professional audiences.",
        points: ["Industry-specific brands", "Professional readership", "Trusted content"],
      },
      {
        id: "digital-media",
        icon: MonitorSmartphone,
        title: "Digital Media",
        description:
          "Digital platforms that help businesses stay visible and connected with their target audience.",
        points: ["Digital platforms", "Targeted audience", "Always-on visibility"],
      },
    ],
  },
  {
    name: "Promotion",
    note: "Get noticed",
    items: [
      {
        id: "advertising",
        icon: Megaphone,
        title: "Advertising",
        description:
          "Targeted advertising opportunities across our specialised media brands and platforms.",
        points: ["Print and digital", "Relevant audiences", "Flexible options"],
      },
      {
        id: "brand-visibility",
        icon: Eye,
        title: "Brand Visibility",
        description:
          "Build awareness and strengthen your brand presence within relevant industry communities.",
        points: ["Brand awareness", "Industry communities", "Repeat exposure"],
      },
    ],
  },
  {
    name: "Events",
    note: "Meet in person",
    items: [
      {
        id: "exhibitions",
        icon: Store,
        title: "Exhibitions",
        description:
          "Exhibition opportunities that put businesses directly in front of industry professionals.",
        points: ["Showcase your offering", "Meet professionals", "Direct leads"],
      },
      {
        id: "conferences",
        icon: Mic,
        title: "Conferences",
        description:
          "Industry-focused conferences designed around knowledge exchange and business engagement.",
        points: ["Knowledge exchange", "Networking", "Business engagement"],
      },
      {
        id: "sponsorships",
        icon: Award,
        title: "Sponsorships",
        description:
          "Sponsorship opportunities that help brands create stronger visibility and engagement.",
        points: ["Prominent placement", "Audience engagement", "Stronger recall"],
      },
    ],
  },
  {
    name: "Together",
    note: "Build with us",
    items: [
      {
        id: "partnerships",
        icon: Users,
        title: "Partnerships",
        description:
          "Flexible partnerships spanning media, events and industry engagement.",
        points: ["Media and events", "Tailored to your goals", "Long-term collaboration"],
      },
    ],
  },
];

// Flat list (group info ke saath): auto-slide aur left card ke liye
const all = groups.flatMap((g) =>
  g.items.map((it) => ({ ...it, group: g.name, note: g.note }))
);

const ease = [0.22, 1, 0.36, 1];

/* Auto-slide sirf desktop par (mobile par rows khulne se page hilta hai) */
function useIsDesktop() {
  const [v, setV] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const f = () => setV(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return v;
}

/* ---------------------------------------------------------------
   Ek service row (accordion) - dark card ke andar
---------------------------------------------------------------- */
function Row({ item, isOpen, onSelect, reduce }) {
  const Icon = item.icon;

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border transition-colors duration-300 ${
        isOpen
          ? "border-white bg-white shadow-[0_16px_36px_-18px_rgba(0,0,0,0.6)]"
          : "border-white/10 bg-white/[0.04] hover:border-red-400/60 hover:bg-white/[0.07]"
      }`}
    >
      {/* Left red bar */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 h-full w-1 origin-top bg-[#e10613] transition-transform duration-300 ${
          isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
        }`}
      />

      <h3>
        <button
          type="button"
          id={`btn-${item.id}`}
          aria-expanded={isOpen}
          aria-controls={`panel-${item.id}`}
          onClick={onSelect}
          className="flex w-full items-center gap-3.5 px-4 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#e10613] sm:px-5 sm:py-3"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
              isOpen
                ? "bg-[#e10613] text-white shadow-lg shadow-[#e10613]/30"
                : "bg-white/10 text-white/70 group-hover:bg-[#e10613]/20 group-hover:text-red-300"
            }`}
          >
            <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>

          <span
            className={`flex-1 font-[Poppins] text-[15px] font-semibold tracking-[-0.01em] transition-all duration-300 sm:text-base ${
              isOpen
                ? "text-[#07152f]"
                : "text-white/90 group-hover:translate-x-1"
            }`}
          >
            {item.title}
          </span>

          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              isOpen
                ? "rotate-45 border-slate-200 text-slate-500"
                : "border-white/15 text-white/50 group-hover:border-red-400/60 group-hover:text-red-300"
            }`}
          >
            <Plus size={14} aria-hidden="true" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`panel-${item.id}`}
            role="region"
            aria-labelledby={`btn-${item.id}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease }}
            className="overflow-hidden"
          >
            <div className="relative px-4 pb-4 pt-0 sm:px-5 sm:pl-[4.5rem] sm:pr-20">
              <Icon
                aria-hidden="true"
                strokeWidth={1}
                className="pointer-events-none absolute -bottom-2 right-3 h-20 w-20 text-[#07152f]/[0.05] sm:right-5"
              />

              <p className="relative max-w-md text-[13px] leading-6 text-slate-600">
                {item.description}
              </p>

              <ul className="relative mt-3 flex flex-wrap gap-1.5">
                {item.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------------------------------
   Main component
---------------------------------------------------------------- */
function WhatWeDo() {
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const rootRef = useRef(null);

  const [openId, setOpenId] = useState(all[0].id);
  const [paused, setPaused] = useState(false); // pause button se
  const [pinned, setPinned] = useState(false); // click kiya: mouse hatne tak ruka rahe
  const [barKey, setBarKey] = useState(0); // timer ko 0 se restart karne ke liye
  const inView = useInView(rootRef, { amount: 0.25 });

  const activeIdx = all.findIndex((s) => s.id === openId);
  const shown = all[activeIdx];
  const ShownIcon = shown.icon;

  const autoplay = isDesktop;
  const running = autoplay && inView && !paused && !pinned;

  const next = () => setOpenId(all[(activeIdx + 1) % all.length].id);

  const barStyle = {
    animationDuration: `${DURATION}ms`,
    animationPlayState: running ? "running" : "paused",
  };

  /* Click: wo service khuli rahegi, mouse card se hatne par auto-slide wapas */
  const select = (id) => {
    setOpenId(id);
    setPinned(true);
    setBarKey((k) => k + 1);
  };

  const unpin = () => {
    if (!pinned) return;
    setPinned(false);
    setBarKey((k) => k + 1); // naye sire se 2 second
  };

  const status = pinned
    ? "Move away to resume"
    : paused
    ? "Paused"
    : "";

  return (
    <section className="relative bg-white px-4 py-14 sm:px-8 sm:py-16 lg:py-20">
      <motion.div
        ref={rootRef}
        initial={{ opacity: 0, y: reduce ? 0 : 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease }}
        className="mx-auto max-w-[1180px]"
      >
        {/* =================== ONE DARK CARD =================== */}
        <div className="rounded-[1.75rem] bg-gradient-to-br from-[#e10613]/60 via-white/10 to-sky-400/40 p-px shadow-[0_40px_90px_-40px_rgba(7,21,47,0.9)]">
          <div
            onMouseLeave={unpin}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) unpin();
            }}
            className="relative rounded-[calc(1.75rem-1px)] bg-[#07152f]"
          >
            {/* Decorations (overflow-hidden alag wrapper mein, taaki sticky chale) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
            >
              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#e10613]/15 blur-3xl" />
              <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl" />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                  maskImage:
                    "radial-gradient(ellipse at 80% 30%, black, transparent 70%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at 80% 30%, black, transparent 70%)",
                }}
              />
            </div>

            <div className="relative grid gap-8 p-4 sm:p-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:p-9">
              {/* ============ LEFT: intro + live spotlight (sticky) ============ */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-red-500 sm:w-12" />
                  <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.24em] text-red-500 sm:text-xs sm:tracking-[0.28em]">
                    What We Do
                  </span>
                </div>

                <h2 className="mt-4 font-[Poppins] text-2xl font-semibold leading-[1.18] tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.1rem]">
                  Helping Businesses{" "}
                  <span className="font-extrabold">Build Visibility</span> &
                  Relationships
                </h2>

                <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
                  We help industry businesses build visibility and business
                  relationships through media, digital platforms and
                  business-focused events.
                </p>

                <Link
                  to="/contact"
                  className="group relative mt-6 inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-b from-[#f01a26] to-[#d0050f] px-6 py-3 text-[13px] font-semibold text-white shadow-lg shadow-[#e10613]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#e10613]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
                  />
                  <span className="relative">Talk to our team</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="relative transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                {/* ---------- Live spotlight (desktop) ---------- */}
                <div className="relative mt-7 hidden overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:block">
                  {/* rings */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 top-1/2 -translate-y-1/2"
                  >
                    {[110, 180, 250].map((size, i) => (
                      <motion.span
                        key={size}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
                        style={{ width: size, height: size }}
                        animate={
                          reduce
                            ? undefined
                            : { scale: [1, 1.06, 1], opacity: [0.9, 0.4, 0.9] }
                        }
                        transition={{
                          duration: 4,
                          delay: i * 0.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>

                  {/* Pause / Play */}
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Play auto-slide" : "Pause auto-slide"}
                    className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#07152f]/70 text-white/80 transition-colors hover:border-[#e10613] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {paused ? (
                      <Play size={13} aria-hidden="true" />
                    ) : (
                      <Pause size={13} aria-hidden="true" />
                    )}
                  </button>

                  <div className="relative min-h-[104px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={shown.id}
                        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                        transition={{ duration: 0.28, ease }}
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#f01a26] to-[#c8040e] text-white shadow-xl shadow-[#e10613]/30">
                          <ShownIcon size={22} strokeWidth={1.6} aria-hidden="true" />
                        </span>

                        <p className="mt-3.5 text-xs font-semibold text-red-400">
                          {shown.group}
                        </p>
                        <p className="mt-0.5 font-[Poppins] text-xl font-bold tracking-[-0.02em] text-white">
                          {shown.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">{shown.note}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Step bars: 8 services, active wali 2 second mein bharti hai */}
                  <div className="relative mt-4">
                    <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-white/40">
                      <span>{status}</span>
                      <span className="tabular-nums">
                        {String(activeIdx + 1).padStart(2, "0")} /{" "}
                        {String(all.length).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      {all.map((s, i) => (
                        <button
                          key={s.id}
                          type="button"
                          aria-label={`Show ${s.title}`}
                          onClick={() => select(s.id)}
                          className="group/bar relative h-5 flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-400"
                        >
                          <span className="absolute inset-x-0 top-1/2 block h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-all duration-200 group-hover/bar:h-1.5">
                            {i < activeIdx && (
                              <span className="block h-full w-full bg-[#e10613]" />
                            )}
                            {i === activeIdx && (
                              <span
                                key={`${openId}-${barKey}`}
                                onAnimationEnd={autoplay ? next : undefined}
                                style={autoplay ? barStyle : undefined}
                                className={`wd-fill block h-full bg-[#ff4d57] ${
                                  autoplay ? "" : "w-full"
                                }`}
                              />
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ============ RIGHT: grouped accordion ============ */}
              <div className="space-y-5">
                {groups.map((group) => (
                  <div key={group.name}>
                    <div className="mb-2 flex items-center gap-3">
                      <span className="font-[Poppins] text-[13px] font-semibold text-white/85">
                        {group.name}
                      </span>
                      <span className="h-px flex-1 bg-white/10" />
                      <span className="text-[11px] text-white/40">{group.note}</span>
                    </div>

                    <div className="space-y-2">
                      {group.items.map((item) => (
                        <Row
                          key={item.id}
                          item={item}
                          reduce={reduce}
                          isOpen={openId === item.id}
                          onSelect={() => select(item.id)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <style>{`
        .wd-fill {
          transform-origin: left;
          animation-name: wdFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @keyframes wdFill {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}

export default WhatWeDo;





// import { motion } from "framer-motion";
// import { ArrowUpRight } from "lucide-react";

// const services = [
//   {
//     title: "Industry Media",
//     description:
//       "Specialised media platforms built around specific industries and professional audiences.",
//     image:
//       "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=90",
//   },
//   {
//     title: "Digital Media",
//     description:
//       "Digital platforms that help businesses stay visible and connected with their target audience.",
//     image:
//       "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=90",
//   },
//   {
//     title: "Advertising",
//     description:
//       "Targeted advertising opportunities across our specialised media brands and platforms.",
//     image:
//       "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=90",
//   },
//   {
//     title: "Brand Visibility",
//     description:
//       "Build awareness and strengthen your brand presence within relevant industry communities.",
//     image:
//       "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=90",
//   },
//   {
//     title: "Exhibitions",
//     description:
//       "Exhibition opportunities that put businesses directly in front of industry professionals.",
//     image:
//       "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=90",
//   },
//   {
//     title: "Conferences",
//     description:
//       "Industry-focused conferences designed around knowledge exchange and business engagement.",
//     image:
//       "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=90",
//   },
//   {
//     title: "Sponsorships",
//     description:
//       "Sponsorship opportunities that help brands create stronger visibility and engagement.",
//     image:
//       "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=90",
//   },
//   {
//     title: "Partnerships",
//     description:
//       "Flexible partnerships spanning media, events and industry engagement.",
//     image:
//       "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=90",
//   },
// ];

// const cardReveal = {
//   hidden: {
//     opacity: 0,
//     y: 65,
//     rotateX: 12,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     rotateX: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// function WhatWeDo() {
//   return (
//     <section className="relative isolate overflow-hidden bg-[#f6f7fc] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">

//       {/* ================= BACKGROUND EFFECTS ================= */}

//       <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-200/30 blur-[130px]" />

//       <div className="pointer-events-none absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-red-100/50 blur-[130px]" />

//       <div className="pointer-events-none absolute bottom-0 left-[35%] h-[300px] w-[300px] rounded-full bg-blue-100/40 blur-[120px]" />

//       <div className="relative mx-auto max-w-[1500px]">

//         {/* ================= HERO HEADER ================= */}

//         <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

//           {/* LEFT CONTENT */}

//           <motion.div
//             initial={{ opacity: 0, x: -35 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >

//             <div className="mb-7 flex items-center gap-3">
//               <span className="text-3xl font-black italic text-red-600">
//                 //
//               </span>

//               <span className="text-xs font-bold uppercase tracking-[0.38em] text-[#14213b]">
//                 What We Do
//               </span>
//             </div>

//             <h2 className="max-w-3xl text-[36px] font-extrabold leading-[1.13] tracking-[-0.045em] text-[#111c32] sm:text-5xl lg:text-[59px]">
//               Helping Businesses Build

//               <span className="mt-1 block text-red-600">
//                 Visibility & Relationships
//               </span>
//             </h2>

//             <div className="mt-7 h-[5px] w-[75px] rounded-full bg-red-600" />

//             <p className="mt-7 max-w-[590px] text-[15px] leading-8 text-[#58657b] sm:text-[17px]">
//               We help industry businesses build visibility and business
//               relationships through media, digital platforms and
//               business-focused events.
//             </p>

//             <div className="mt-8 flex flex-wrap gap-3">
//               {["INDUSTRY MEDIA", "DIGITAL PLATFORMS", "BUSINESS EVENTS"].map(
//                 (item) => (
//                   <span
//                     key={item}
//                     className="rounded-full border border-white bg-white/80 px-5 py-3 text-[10px] font-bold tracking-[0.13em] text-[#38455e] shadow-sm backdrop-blur-md"
//                   >
//                     {item}
//                   </span>
//                 )
//               )}
//             </div>

//           </motion.div>

//           {/* RIGHT IMAGE COLLAGE */}

//           <motion.div
//             initial={{ opacity: 0, x: 55 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1 }}
//             className="relative mx-auto h-[330px] w-full max-w-[650px] sm:h-[390px]"
//           >

//             {/* MAIN CURVED IMAGE */}

//             <div className="absolute right-0 top-5 h-[260px] w-[91%] overflow-hidden rounded-[160px_0_0_160px] border-[6px] border-white shadow-[0_25px_60px_rgba(25,45,85,0.20)] sm:h-[310px]">

//               <img
//                 src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=90"
//                 alt="Business exhibition"
//                 className="h-full w-full object-cover"
//               />

//               <div className="absolute inset-0 bg-gradient-to-r from-[#14213b]/35 via-transparent to-[#14213b]/20" />

//             </div>

//             {/* FLOATING MAGAZINE IMAGE */}

//             <motion.div
//               whileHover={{ rotate: -3, y: -5 }}
//               className="absolute bottom-0 left-0 z-10 h-[145px] w-[43%] overflow-hidden rounded-[22px] border-[6px] border-white shadow-2xl sm:h-[175px]"
//             >
//               <img
//                 src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&q=90"
//                 alt="Industry media"
//                 className="h-full w-full object-cover"
//               />
//             </motion.div>

//             {/* FLOATING DIGITAL IMAGE */}

//             <motion.div
//               whileHover={{ rotate: 3, y: -5 }}
//               className="absolute bottom-0 right-0 z-20 h-[125px] w-[40%] overflow-hidden rounded-[22px] border-[6px] border-white shadow-2xl sm:h-[150px]"
//             >
//               <img
//                 src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=90"
//                 alt="Digital platforms"
//                 className="h-full w-full object-cover"
//               />
//             </motion.div>

//             {/* FLOATING LABEL */}

//             <div className="absolute right-3 top-0 z-30 flex items-center gap-3 rounded-full bg-red-600 px-5 py-3 text-white shadow-xl">
//               <span className="h-2 w-2 animate-pulse rounded-full bg-white" />

//               <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
//                 Creating Connections
//               </span>
//             </div>

//           </motion.div>

//         </div>

//         {/* ================= 3D WAVE SERVICE CARDS ================= */}

//         <div className="relative mt-20">

//           {/* CONTINUOUS WAVE PLATFORM */}

//           <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">

//             <svg
//               viewBox="0 0 1500 700"
//               preserveAspectRatio="none"
//               className="h-full w-full"
//             >

//               <defs>
//                 <linearGradient
//                   id="waveSurface"
//                   x1="0"
//                   y1="0"
//                   x2="1"
//                   y2="0"
//                 >
//                   <stop offset="0%" stopColor="#dce6f8" />
//                   <stop offset="50%" stopColor="#ffffff" />
//                   <stop offset="100%" stopColor="#dce6f8" />
//                 </linearGradient>

//                 <linearGradient
//                   id="waveRed"
//                   x1="0"
//                   y1="0"
//                   x2="1"
//                   y2="0"
//                 >
//                   <stop offset="0%" stopColor="#a90019" />
//                   <stop offset="50%" stopColor="#ff334b" />
//                   <stop offset="100%" stopColor="#b90020" />
//                 </linearGradient>
//               </defs>

//               {/* Main flowing platform */}

//               <path
//                 d="M-100 250 C250 100 430 390 760 260 S1250 120 1600 280"
//                 fill="none"
//                 stroke="url(#waveSurface)"
//                 strokeWidth="100"
//               />

//               <path
//                 d="M-100 250 C250 100 430 390 760 260 S1250 120 1600 280"
//                 fill="none"
//                 stroke="#ffffff"
//                 strokeWidth="2"
//               />

//               {/* Second wave */}

//               <path
//                 d="M-100 570 C230 420 500 690 850 550 S1300 420 1600 570"
//                 fill="none"
//                 stroke="url(#waveSurface)"
//                 strokeWidth="90"
//               />

//               {/* Red lower ribbon */}

//               <path
//                 d="M-100 670 C250 560 480 750 820 640 S1300 530 1600 660"
//                 fill="none"
//                 stroke="url(#waveRed)"
//                 strokeWidth="45"
//               />

//             </svg>

//           </div>

//           {/* SECTION INTRO */}

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="relative z-10 mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
//           >

//             <div>
//               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-600">
//                 Our Expertise
//               </span>

//               <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#14213b] sm:text-3xl">
//                 Everything Your Business Needs
//               </h3>
//             </div>

//             <p className="max-w-sm text-sm leading-7 text-[#68758b]">
//               Connecting industries, building brands and creating
//               meaningful business opportunities.
//             </p>

//           </motion.div>

//           {/* CARDS GRID */}

//           <div
//             className="relative z-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-16"
//             style={{ perspective: "1800px" }}
//           >

//             {services.map((service, index) => (

//               <motion.div
//                 key={service.title}
//                 variants={cardReveal}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.12 }}
//                 transition={{
//                   delay: (index % 4) * 0.1,
//                 }}
//                 whileHover={{
//                   y: -15,
//                   rotateZ: 0,
//                   scale: 1.035,
//                   zIndex: 30,
//                 }}
//                 style={{
//                   transformStyle: "preserve-3d",
//                   rotateZ: [-1.5, 1.2, -1.2, 1.5][index % 4],
//                 }}
//                 className="group relative"
//               >

//                 {/* 3D CARD SHADOW */}

//                 <div
//                   className="absolute -bottom-5 left-[10%] h-10 w-[80%] rounded-[50%] bg-[#142b52]/20 blur-xl transition-all duration-500 group-hover:bg-red-500/25"
//                   style={{ transform: "translateZ(-30px)" }}
//                 />

//                 {/* CARD BODY */}

//                 <div
//                   className="relative h-[245px] overflow-hidden border-[2px] border-white bg-gradient-to-br from-white via-[#f7f9ff] to-[#e6edfc] shadow-[0_18px_28px_-12px_rgba(30,50,90,0.35),inset_0_2px_5px_white] transition-all duration-500 group-hover:shadow-[0_30px_45px_-12px_rgba(30,50,90,0.40),inset_0_3px_8px_white]"
//                   style={{
//                     borderRadius: "35px 14px 35px 14px",
//                     transform: "translateZ(20px)",
//                   }}
//                 >

//                   {/* CARD IMAGE */}

//                   <div className="absolute inset-y-0 right-0 w-[57%] overflow-hidden">

//                     <img
//                       src={service.image}
//                       alt={service.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover opacity-85 transition-transform duration-1000 group-hover:scale-110"
//                     />

//                     {/* Image blending */}

//                     <div className="absolute inset-0 bg-gradient-to-r from-[#f7f9ff] via-[#f7f9ff]/65 to-transparent" />

//                     <div className="absolute inset-0 bg-gradient-to-t from-white/25 to-transparent" />

//                   </div>

//                   {/* GLASS REFLECTION */}

//                   <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/65 via-transparent to-blue-100/20" />

//                   {/* CARD TEXT */}

//                   <div className="relative z-20 flex h-full items-center p-5 sm:p-6">

//                     <div className="w-[67%]">

//                       <div className="mb-4 flex items-center gap-2.5">

//                         <span className="h-7 w-[5px] -skew-x-[20deg] rounded-full bg-gradient-to-b from-red-400 to-red-700 shadow-md transition-all duration-300 group-hover:h-9" />

//                         <h3 className="text-[17px] font-extrabold leading-tight tracking-[-0.04em] text-[#101b35] sm:text-[18px]">
//                           {service.title}
//                         </h3>

//                       </div>

//                       <p className="text-[12px] font-medium leading-[1.8] text-[#34425b] sm:text-[13px]">
//                         {service.description}
//                       </p>

//                     </div>

//                   </div>

//                   {/* RED 3D CURVED RIBBON */}

//                   <svg
//                     className="pointer-events-none absolute bottom-0 right-0 z-20 h-[105px] w-[155px] transition-transform duration-500 group-hover:scale-110"
//                     viewBox="0 0 160 105"
//                     preserveAspectRatio="none"
//                   >

//                     <defs>
//                       <linearGradient
//                         id={`cardRibbon${index}`}
//                         x1="0"
//                         y1="0"
//                         x2="1"
//                         y2="1"
//                       >
//                         <stop offset="0%" stopColor="#ff6574" />
//                         <stop offset="45%" stopColor="#ed001f" />
//                         <stop offset="100%" stopColor="#850015" />
//                       </linearGradient>
//                     </defs>

//                     <path
//                       d="M160 0 C140 35 110 42 80 62 C52 81 28 96 0 105 L160 105 Z"
//                       fill={`url(#cardRibbon${index})`}
//                     />

//                     <path
//                       d="M160 0 C140 35 110 42 80 62"
//                       fill="none"
//                       stroke="#ffffff"
//                       strokeWidth="2"
//                       opacity=".9"
//                     />

//                     <path
//                       d="M0 104 C55 88 110 64 160 35"
//                       fill="none"
//                       stroke="#ffabb5"
//                       strokeWidth="1.5"
//                       opacity=".75"
//                     />

//                   </svg>

//                   {/* GLASS TOP EDGE */}

//                   <div className="pointer-events-none absolute left-8 right-8 top-0 z-30 h-[2px] rounded-full bg-white" />

//                   {/* REFLECTION */}

//                   <div className="pointer-events-none absolute bottom-3 left-6 z-30 h-[2px] w-20 bg-gradient-to-r from-transparent via-white to-transparent" />

//                 </div>

//               </motion.div>

//             ))}

//           </div>

//         </div>

//         {/* ================= BOTTOM CTA ================= */}

//         <motion.div
//           initial={{ opacity: 0, y: 35 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="relative mt-24 overflow-hidden rounded-[28px] bg-[#111d34] px-7 py-10 sm:px-12 sm:py-12"
//         >

//           {/* Background circles */}

//           <div className="pointer-events-none absolute -right-16 -top-32 h-80 w-80 rounded-full border-[50px] border-red-600/15" />

//           <div className="pointer-events-none absolute -bottom-28 right-[30%] h-64 w-64 rounded-full bg-red-600/20 blur-[90px]" />

//           <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

//             <div>

//               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-400">
//                 Let's Create Something Bigger
//               </span>

//               <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Your Brand Deserves More Visibility.
//               </h3>

//               <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400">
//                 Let's connect your business with the right industry
//                 audience and create meaningful opportunities.
//               </p>

//             </div>

//             <a
//               href="/contact"
//               className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-red-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition-all duration-300 hover:bg-white hover:text-red-600"
//             >
//               Let's Talk

//               <ArrowUpRight
//                 size={20}
//                 className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//               />

//             </a>

//           </div>

//         </motion.div>

//       </div>

//     </section>
//   );
// }

// export default WhatWeDo;
