










import { motion } from "framer-motion";

// ================= SMALL LOGOS =================
// Ye image ke upar chhote logos ke liye hain
import emSmallLogo from "../../assets/logo/em.webp";
import rmSmallLogo from "../../assets/logo/rm.webp";
import cmSmallLogo from "../../assets/logo/cm.png";

// ================= LONG LOGOS =================
// Ye card ke neeche bade logos ke liye hain
import emLogo from "../../assets/logo/EM Logo L.png";
import rmLogo from "../../assets/logo/RM Logo vector.png";
import cmLogo from "../../assets/logo/CM-LOGO PNG.png";

function MediaBrands() {
  const brands = [
    {
      shortName: "EM",

      // Small logo
      smallLogo: emSmallLogo,

      // Long logo
      logo: emLogo,

      name: "Electrical Mirror",
      industry: "Electrical & Power",

      description:
        "A media platform for the electrical and power industry, covering the businesses, technologies and people driving the sector.",

      website: "https://electricalmirror.net/",

      image:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",

      accent: "#ef1c24",
      softAccent: "#fff1f2",
      icon: "⚡",
    },

    {
      shortName: "RM",

      // Small logo
      smallLogo: rmSmallLogo,

      // Long logo
      logo: rmLogo,

      name: "Renewable Mirror",
      industry: "Renewable & Clean Energy",

      description:
        "A media platform for the renewable and clean energy industry, connecting stakeholders across the energy transition.",

      website: "https://renewablemirror.com/",

      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",

      accent: "#ef1c24",
      softAccent: "#fff1f2",
      icon: "♨",
      featured: true,
    },

    {
      shortName: "CM",

      // Small logo
      smallLogo: cmSmallLogo,

      // Long logo
      logo: cmLogo,

      name: "Construction Mirror",
      industry: "Construction & Infrastructure",

      description:
        "A media platform for the construction, equipment and infrastructure industry, serving contractors, developers and manufacturers.",

      website: "https://constructionmirror.com/",

      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85",

      accent: "#ef1c24",
      softAccent: "#fff1f2",
      icon: "▥",
    },
  ];

  const industries = [
    {
      name: "Electrical",
      icon: "⚡",
      color: "#ef1c24",
    },
    {
      name: "Renewable Energy",
      icon: "⌁",
      color: "#4caf50",
    },
    {
      name: "Construction",
      icon: "▥",
      color: "#f57c00",
    },
    {
      name: "Infrastructure",
      icon: "⌘",
      color: "#5546a5",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[330px] hidden h-[700px] w-[1100px] -translate-x-1/2 rounded-[50%] border border-red-100/50 lg:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-5xl text-center"
        >

          {/* Label */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-4 sm:gap-5"
          >
            <span className="h-[2px] w-8 bg-red-600 sm:w-12" />

            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-red-600 sm:text-sm sm:tracking-[0.3em]">
              Our Media Brands
            </span>

            <span className="h-[2px] w-8 bg-red-600 sm:w-12" />
          </motion.div>

          {/* Heading */}

       <h2 className="mt-5 font-[Poppins] text-[26px] font-bold leading-[1.12] tracking-[-0.035em] text-[#101827] sm:mt-6 sm:text-3xl md:text-4xl lg:text-[40px]">
  One Connected{" "}
  <span className="font-extrabold text-red-600">
    Business Ecosystem
  </span>
</h2>

          {/* Connector */}

          <div className="mx-auto mt-4 flex max-w-[220px] items-center justify-center gap-2">

            <span className="h-px flex-1 bg-gray-200" />

            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-red-100 bg-white text-red-600 shadow-sm">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.14" />

                <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.14-1.14" />
              </svg>

            </span>

            <span className="h-px flex-1 bg-gray-200" />

          </div>

          {/* Description */}

          <p className="mx-auto mt-5 max-w-3xl text-sm font-medium leading-7 text-slate-500 sm:text-base sm:leading-8 lg:text-lg">
            Our specialised media brands connect businesses, professionals
            and industry leaders with relevant audiences across key sectors.
          </p>

        </motion.div>

        {/* ================= BRAND CARDS ================= */}

        <div className="mt-10 mx-auto grid max-w-xs gap-10 sm:max-w-none sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-5 xl:gap-6">

          {brands.map((brand, index) => (

            <motion.div
              key={brand.name}

              initial={{
                opacity: 0,
                y: 50,
                x: index === 0 ? -30 : index === 2 ? 30 : 0,
              }}

              whileInView={{
                opacity: 1,
                y: index === 1 ? -6 : 0,
                x: 0,
              }}

              viewport={{
                once: true,
                amount: 0.2,
              }}

              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}

              whileHover={{
                y: index === 1 ? -10 : -6,
              }}

              className={`group relative mx-auto w-full max-w-[280px] sm:max-w-none ${
                brand.featured ? "mt-6 lg:mt-0 lg:-mt-1" : ""
              }`}
            >

             
              {/* ================= CARD ================= */}

              <div
                className="relative overflow-hidden rounded-[16px] border border-gray-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-all duration-500 sm:rounded-[20px]"
              >

                {/* Accent */}

                <div
                  className="absolute left-0 right-0 top-0 z-20 h-[2px] sm:h-[3px]"
                  style={{
                    background: brand.accent,
                  }}
                />

                {/* ================= IMAGE ================= */}

                <div className="relative mx-2 mt-2 overflow-hidden rounded-[12px] sm:mx-3 sm:mt-3 sm:rounded-[15px]">

                  <div className="relative h-[100px] sm:h-[130px] lg:h-[125px] xl:h-[135px]">

                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/35" />

                    {/* =================================================
                        SMALL OLD LOGO
                        IMAGE KE UPAR YEHI RAHEGA
                    ================================================= */}

                    <div className="absolute left-2 top-2 flex h-[34px] w-[34px] items-center justify-center overflow-hidden rounded-[9px] border border-white/70 bg-[#07152f] p-1 shadow-xl sm:left-3.5 sm:top-3.5 sm:h-[50px] sm:w-[50px] sm:rounded-[12px] sm:p-1.5">

                      <motion.img
                        whileHover={{
                          scale: 1.08,
                          rotate: 2,
                        }}
                        transition={{
                          duration: 0.3,
                        }}
                        src={brand.smallLogo}
                        alt={`${brand.name} logo`}
                        className="h-full w-full object-contain"
                      />

                    </div>

                  </div>

                  {/* Floating icon */}

                  <div className="absolute bottom-[-15px] left-1/2 z-20 flex h-[32px] w-[32px] -translate-x-1/2 items-center justify-center rounded-full border border-gray-100 bg-white text-sm shadow-[0_8px_18px_rgba(15,23,42,0.16)] sm:bottom-[-20px] sm:h-[42px] sm:w-[42px] sm:text-lg">

                    <span style={{ color: brand.accent }}>
                      {brand.icon}
                    </span>

                  </div>

                </div>

                {/* ================= CARD CONTENT ================= */}

                <div className="relative bg-white px-3.5 pb-3.5 pt-6 text-center sm:px-5 sm:pb-5 sm:pt-8">

                  <div className="relative z-10">

                    {/* =================================================
                        LONG LOGO
                        IMAGE KE NICHE YE BADA LOGO RAHEGA
                    ================================================= */}

                    <div className="flex h-14 items-center justify-center sm:h-16">

                      <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        className="h-full w-auto max-w-[260px] object-contain"
                      />

                    </div>

                    {/* Industry */}

                    <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:mt-1.5 sm:text-xs">
                      {brand.industry}
                    </p>

                    {/* Small line */}

                    <div
                      className="mx-auto mt-2 h-[2px] w-8 rounded-full sm:mt-3 sm:w-10"
                      style={{
                        backgroundColor: brand.accent,
                      }}
                    />

                    {/* Description */}

                    <p className="mx-auto mt-2.5 max-w-[240px] text-[11px] leading-5 text-slate-600 sm:mt-3.5 sm:max-w-[280px] sm:text-xs sm:leading-6">
                      {brand.description}
                    </p>

                    {/* Explore */}

                    <a
                      href={brand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold transition-all duration-300 sm:mt-5 sm:gap-2 sm:text-xs"
                      style={{
                        color: brand.accent,
                      }}
                    >

                      <span>
                        Explore Brand
                      </span>

                      <motion.span
                        initial={{
                          x: 0,
                        }}
                        whileHover={{
                          x: 7,
                        }}
                        transition={{
                          duration: 0.25,
                        }}
                        className="text-base leading-none sm:text-lg"
                      >
                        →
                      </motion.span>

                    </a>

                  </div>

                </div>

                {/* ================= BOTTOM ACCENT ================= */}

                <div className="relative h-1 w-full bg-gray-100">

                  <div
                    className="h-full w-[62%] rounded-r-full transition-all duration-500 group-hover:w-full"
                    style={{
                      backgroundColor: brand.accent,
                    }}
                  />

                </div>

              </div>

            </motion.div>

          ))}

        </div>

     

      </div>

    </section>
  );
}

export default MediaBrands;






// import { useState, useEffect, useRef } from "react";
// import { motion, useInView, useReducedMotion } from "framer-motion";

// // ================= SMALL LOGOS (image ke upar) =================
// import emSmallLogo from "../../assets/logo/em.webp";
// import rmSmallLogo from "../../assets/logo/rm.webp";
// import cmSmallLogo from "../../assets/logo/cm.png";

// // ================= LONG LOGOS (glass panel me, white chip par) =================
// import emLogo from "../../assets/logo/EM Logo L.png";
// import rmLogo from "../../assets/logo/RM Logo vector.png";
// import cmLogo from "../../assets/logo/CM-LOGO PNG.png";

// const brands = [
//   {
//     smallLogo: emSmallLogo,
//     logo: emLogo,
//     name: "Electrical Mirror",
//     industry: "Electrical & Power",
//     description:
//       "A media platform for the electrical and power industry, covering the businesses, technologies and people driving the sector.",
//     website: "https://electricalmirror.net/",
//     image:
//       "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     smallLogo: rmSmallLogo,
//     logo: rmLogo,
//     name: "Renewable Mirror",
//     industry: "Renewable & Clean Energy",
//     description:
//       "A media platform for the renewable and clean energy industry, connecting stakeholders across the energy transition.",
//     website: "https://renewablemirror.com/",
//     image:
//       "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     smallLogo: cmSmallLogo,
//     logo: cmLogo,
//     name: "Construction Mirror",
//     industry: "Construction & Infrastructure",
//     description:
//       "A media platform for the construction, equipment and infrastructure industry, serving contractors, developers and manufacturers.",
//     website: "https://constructionmirror.com/",
//     image:
//       "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85",
//   },
// ];

// const DURATION = 5000;
// const HOVER_DELAY = 110; // hover intent (ms)
// const LOCK_MS = 1200; // cards ghoomte waqt naya hover ignore
// const ease = [0.22, 1, 0.36, 1];

// const STOPS = [0, 1, 2, 2.5];

// const LOOK = {
//   x: [0, 108, 178, 215],
//   scale: [1, 0.84, 0.72, 0.6],
//   rotate: [0, 24, 32, 38],
//   opacity: [1, 0.9, 0.5, 0],
//   z: [90, -80, -140, -210],
// };

// const interp = (values, a) => {
//   const v = Math.min(a, STOPS[STOPS.length - 1]);
//   for (let k = 0; k < STOPS.length - 1; k++) {
//     if (v <= STOPS[k + 1]) {
//       const t = (v - STOPS[k]) / (STOPS[k + 1] - STOPS[k]);
//       return values[k] + (values[k + 1] - values[k]) * t;
//     }
//   }
//   return values[values.length - 1];
// };

// const wrap = (i, p, total) => {
//   let d = (((i - p) % total) + total) % total;
//   if (d > total / 2) d -= total;
//   return d;
// };

// const pad = (n) => String(n).padStart(2, "0");

// // ========================================
// // CARD
// // ========================================

// function Card({
//   brand,
//   i,
//   total,
//   index,
//   active,
//   running,
//   dragged,
//   onSelect,
//   onHoverIntent,
//   onHoverCancel,
// }) {
//   const distance = wrap(i, index, total);
//   const abs = Math.abs(distance);
//   const center = i === active;

//   const maxVisible = Math.min(2.5, total / 2);
//   const x = -50 + Math.sign(distance) * interp(LOOK.x, abs);
//   const scale = interp(LOOK.scale, abs);
//   const rotateY = -Math.sign(distance) * interp(LOOK.rotate, abs);
//   const z = interp(LOOK.z, abs);
//   const fade = Math.max(0, Math.min(1, (maxVisible - abs) / 0.5));
//   const opacity = interp(LOOK.opacity, abs) * fade;

//   const handleClick = (e) => {
//     // Side card: pehle center me laao. Center card: website kholo.
//     if (dragged.current || !center) {
//       e.preventDefault();
//       if (!dragged.current) onSelect();
//     }
//   };

//   return (
//     <motion.a
//       href={brand.website}
//       target="_blank"
//       rel="noopener noreferrer"
//       draggable={false}
//       aria-label={center ? `Open ${brand.name} website` : `Show ${brand.name}`}
//       aria-current={center}
//       onClick={handleClick}
//       onFocus={() => !center && onSelect()}
//       onPointerMove={(e) => {
//         if (e.pointerType === "mouse" && !center) onHoverIntent(i);
//       }}
//       onPointerLeave={onHoverCancel}
//       initial={false}
//       animate={{ x: `${x}%`, y: "-50%", scale, rotateY, z, opacity }}
//       transition={{
//         x: { duration: 1.4, ease },
//         scale: { duration: 1.4, ease },
//         rotateY: { duration: 1.4, ease },
//         z: { duration: 1.4, ease },
//         opacity: { duration: 1.1, ease: "easeInOut" },
//       }}
//       style={{
//         position: "absolute",
//         left: "50%",
//         top: "50%",
//         zIndex: Math.round(20 - abs * 6),
//         pointerEvents: abs > 1.6 ? "none" : "auto",
//         transformStyle: "preserve-3d",
//         backfaceVisibility: "hidden",
//         willChange: "transform",
//       }}
//       className={`group relative h-[92%] w-[70%] cursor-pointer select-none overflow-hidden rounded-[28px] border bg-[#0b1226] text-left outline-none transition-[border-color] duration-500 focus-visible:ring-2 focus-visible:ring-red-400 sm:w-[44%] lg:w-[30%] ${
//         center ? "border-red-400/80" : "border-white/15 hover:border-white/40"
//       }`}
//     >
//       {/* ---------- full-bleed photo ---------- */}
//       <img
//         src={brand.image}
//         alt=""
//         draggable={false}
//         className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${
//           center ? "scale-100" : "scale-[1.18]"
//         }`}
//       />

//       {/* shade: side cards dim, center stays bright */}
//       <div
//         className={`absolute inset-0 bg-[#050b1a] transition-opacity duration-700 ${
//           center ? "opacity-0" : "opacity-45"
//         }`}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-[#050b1a] via-[#050b1a]/55 to-[#050b1a]/10" />

//       {/* sheen */}
//       {center && (
//         <motion.div
//           key={`sheen-${active}`}
//           aria-hidden="true"
//           initial={{ x: "-120%" }}
//           animate={{ x: "320%" }}
//           transition={{ duration: 1.3, delay: 0.35, ease: "easeInOut" }}
//           className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
//         />
//       )}

//       {/* ---------- top row ---------- */}
//       <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-4 sm:p-5">
//         <div className="flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-2xl border border-white/25 bg-[#07152f]/80 p-1.5 shadow-xl backdrop-blur-md sm:h-[54px] sm:w-[54px]">
//           <img
//             src={brand.smallLogo}
//             alt={`${brand.name} logo`}
//             draggable={false}
//             className="h-full w-full object-contain"
//           />
//         </div>

//         <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md sm:text-[11px]">
//           {brand.industry}
//         </span>
//       </div>

//       {/* ---------- glass info panel ---------- */}
//       <div className="absolute inset-x-3 bottom-3 z-10 rounded-[22px] border border-white/15 bg-white/[0.08] p-3.5 backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-4">
//         {/* long logo on white chip */}
//         <div className="flex h-12 items-center justify-center rounded-xl bg-white px-4 shadow-lg shadow-black/20 sm:h-14">
//           <img
//             src={brand.logo}
//             alt={brand.name}
//             draggable={false}
//             className="max-h-[70%] w-auto max-w-full object-contain"
//           />
//         </div>

//         {/* expands smoothly when the card comes to focus */}
//         <div
//           className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//             center
//               ? "grid-rows-[1fr] opacity-100 delay-200"
//               : "grid-rows-[0fr] opacity-0"
//           }`}
//         >
//           <div className="min-h-0 overflow-hidden">
//             <p className="pt-3.5 text-[11px] leading-5 text-slate-200 sm:text-xs sm:leading-[1.65]">
//               {brand.description}
//             </p>

//             <span className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-2.5 text-xs font-bold text-white transition-[filter] duration-300 group-hover:brightness-110">
//               Explore Brand
//               <span className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1">
//                 ↗
//               </span>
//             </span>
//           </div>
//         </div>

//         {!center && (
//           <p className="mt-2.5 text-center text-[11px] font-semibold text-slate-300 transition-colors duration-300 group-hover:text-white">
//             Bring to focus
//           </p>
//         )}
//       </div>

//       {/* progress bar */}
//       {center && (
//         <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10">
//           <motion.div
//             key={active}
//             initial={{ scaleX: 0 }}
//             animate={{ scaleX: running ? 1 : 0 }}
//             transition={{
//               duration: running ? DURATION / 1000 : 0,
//               ease: "linear",
//             }}
//             className="h-full origin-left bg-gradient-to-r from-red-500 to-orange-300"
//           />
//         </div>
//       )}
//     </motion.a>
//   );
// }

// // ========================================
// // MAIN
// // ========================================

// function MediaBrands() {
//   const sectionRef = useRef(null);
//   const stageRef = useRef(null);
//   const dragged = useRef(false);
//   const lockUntil = useRef(0);
//   const hoverTimer = useRef(null);

//   const inView = useInView(sectionRef, { amount: 0.2 });
//   const reduce = useReducedMotion();

//   const total = brands.length;
//   // Shuru me beech wala brand (Renewable Mirror) center me
//   const [index, setIndex] = useState(1);
//   const [paused, setPaused] = useState(false);

//   const active = ((index % total) + total) % total;
//   const running = inView && !paused && !reduce && total > 1;

//   const lock = () => {
//     lockUntil.current = Date.now() + LOCK_MS;
//   };

//   const move = (direction) => {
//     lock();
//     setIndex((c) => c + direction);
//   };

//   const goTo = (i) => {
//     if (dragged.current) return;
//     lock();
//     setIndex((c) => c + wrap(i, c, total));
//   };

//   const onHoverIntent = (i) => {
//     if (Date.now() < lockUntil.current || hoverTimer.current) return;
//     hoverTimer.current = setTimeout(() => {
//       hoverTimer.current = null;
//       goTo(i);
//     }, HOVER_DELAY);
//   };

//   const onHoverCancel = () => {
//     clearTimeout(hoverTimer.current);
//     hoverTimer.current = null;
//   };

//   useEffect(() => () => clearTimeout(hoverTimer.current), []);

//   // autoplay
//   useEffect(() => {
//     if (!running) return;
//     const timer = setTimeout(() => move(1), DURATION);
//     return () => clearTimeout(timer);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [index, running]);

//   // drag / swipe
//   const spacing = () => {
//     const w = stageRef.current?.offsetWidth || 1000;
//     const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
//     const cardW = vw >= 1024 ? 0.3 : vw >= 640 ? 0.44 : 0.7;
//     return w * cardW * 1.08;
//   };

//   const handlePan = (e, info) => {
//     if (Math.abs(info.offset.x) > 10) dragged.current = true;
//   };

//   const handlePanEnd = (e, info) => {
//     if (!dragged.current) return;

//     const movement = -(info.offset.x + info.velocity.x * 0.18);
//     let steps = Math.round(movement / spacing());

//     if (Math.abs(info.offset.x) > 35 && steps === 0) {
//       steps = Math.sign(movement);
//     }
//     if (Math.abs(info.offset.x) > 35) {
//       lock();
//       setIndex((c) => c + steps);
//     }

//     setTimeout(() => {
//       dragged.current = false;
//     }, 150);
//   };

//   return (
//     <section className="relative overflow-hidden bg-[#050b1a] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//       {/* aurora + dot grid */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-0">
//         <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-red-600/25 blur-[120px]" />
//         <div className="absolute -right-32 top-40 h-96 w-96 rounded-full bg-indigo-600/25 blur-[120px]" />
//         <div className="absolute bottom-0 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-orange-500/15 blur-[120px]" />
//         <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-[1200px]">
//         {/* ================= HEADER ================= */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.7, ease }}
//           className="mx-auto max-w-4xl text-center"
//         >
//           <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md sm:text-sm">
//             <span className="relative flex h-2 w-2">
//               <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60 motion-reduce:hidden" />
//               <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
//             </span>
//             Our Media Brands
//           </span>

//           <h2 className="mt-6 font-[Poppins] text-[28px] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
//             One Connected{" "}
//             <span className="bg-gradient-to-r from-red-400 via-orange-400 to-amber-300 bg-clip-text font-extrabold text-transparent">
//               Business Ecosystem
//             </span>
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
//             Our specialised media brands connect businesses, professionals and
//             industry leaders with relevant audiences across key sectors.
//           </p>
//         </motion.div>

//         {/* ================= SLIDER ================= */}
//         <div
//           ref={sectionRef}
//           onPointerEnter={(e) => {
//             if (e.pointerType === "mouse") setPaused(true);
//           }}
//           onPointerLeave={(e) => {
//             if (e.pointerType === "mouse") {
//               setPaused(false);
//               onHoverCancel();
//             }
//           }}
//           className="relative mt-8 lg:mt-10"
//         >
//           <motion.div
//             ref={stageRef}
//             className="relative h-[520px] cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[540px] lg:h-[550px]"
//             style={{
//               perspective: 1600,
//               perspectiveOrigin: "50% 50%",
//               touchAction: "pan-y",
//             }}
//             onPan={handlePan}
//             onPanEnd={handlePanEnd}
//           >
//             {brands.map((brand, i) => (
//               <Card
//                 key={brand.name}
//                 brand={brand}
//                 i={i}
//                 total={total}
//                 index={index}
//                 active={active}
//                 running={running}
//                 dragged={dragged}
//                 onSelect={() => goTo(i)}
//                 onHoverIntent={onHoverIntent}
//                 onHoverCancel={onHoverCancel}
//               />
//             ))}
//           </motion.div>

//           {/* ================= NAVIGATION ================= */}
//           <div className="mx-auto mt-3 flex max-w-md items-center justify-between px-2">
//             <button
//               onClick={() => move(-1)}
//               aria-label="Previous brand"
//               className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-lg text-slate-300 backdrop-blur-md transition duration-300 hover:border-red-400 hover:bg-red-500/10 hover:text-white"
//             >
//               ←
//             </button>

//             <div className="flex flex-col items-center gap-3">
//               <div className="flex items-center gap-2">
//                 {brands.map((b, idx) => (
//                   <button
//                     key={b.name}
//                     onClick={() => goTo(idx)}
//                     aria-label={`Show ${b.name}`}
//                     aria-current={active === idx}
//                     className={`h-1.5 rounded-full transition-all duration-500 ${
//                       active === idx
//                         ? "w-9 bg-red-500"
//                         : "w-2.5 bg-white/20 hover:bg-white/50"
//                     }`}
//                   />
//                 ))}
//               </div>

//               <p className="font-[Poppins] text-xs font-semibold tabular-nums text-slate-500">
//                 <span className="text-sm text-white">{pad(active + 1)}</span>
//                 <span className="mx-1 text-slate-600">/</span>
//                 {pad(total)}
//               </p>
//             </div>

//             <button
//               onClick={() => move(1)}
//               aria-label="Next brand"
//               className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-lg text-slate-300 backdrop-blur-md transition duration-300 hover:border-red-400 hover:bg-red-500/10 hover:text-white"
//             >
//               →
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default MediaBrands;
