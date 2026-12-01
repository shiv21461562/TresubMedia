// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";

// const features = [
//   {
//     title: "Verified Journalism",
//     desc: "Every story is carefully verified and fact-checked before publication to maintain credibility.",
//   },
//   {
//     title: "Fast News Updates",
//     desc: "Get breaking news and important updates quickly without compromising on accuracy.",
//   },
//   {
//     title: "Expert Analysis",
//     desc: "Beyond headlines, we provide meaningful insights from industry experts.",
//   },
//   {
//     title: "Global Coverage",
//     desc: "Stay connected with important developments from India and around the world.",
//   },
//   {
//     title: "Trusted Reporting",
//     desc: "Independent journalism built on transparency, ethics and public trust.",
//   },
//   {
//     title: "24×7 News Desk",
//     desc: "Round-the-clock reporting ensures you never miss important stories.",
//   },
// ];

// function WhyChoose() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.2 });

//   return (
//     <section
//       ref={ref}
//       className="py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-red-50/30 relative overflow-hidden"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Heading */}

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7 }}
//           className="text-center max-w-3xl mx-auto"
//         >
//           {/* Label */}
//           <div className="flex items-center justify-center gap-4 sm:gap-5">
//             {/* Left Line */}
//             <span className="h-[2px] w-10 sm:w-16 bg-red-600" />

//             {/* Text */}
//             <span
//               className="
//       text-red-600
//       text-xs sm:text-sm
//       font-semibold
//       uppercase
//       tracking-[0.24em] sm:tracking-[0.28em]
//       whitespace-nowrap
//     "
//             >
//               Why Choose Us
//             </span>

//             {/* Right Line */}
//             <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
//           </div>

//           <h2 className="mx-auto mt-5 px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:mt-6 sm:px-0 sm:text-3xl lg:text-4xl">
//             Why Millions Trust{" "}
//             <span className="font-extrabold text-red-600">Tresub Media</span>
//           </h2>

//           <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-slate-600 leading-6 sm:leading-8 max-w-2xl mx-auto px-2">
//             We are committed to delivering fast, accurate and unbiased
//             journalism that empowers readers with reliable information across
//             Renewable Energy, Business, Technology and Global Affairs.
//           </p>
//         </motion.div>

//         {/* Cards */}

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8 mt-10 sm:mt-14 lg:mt-16">
//           {features.map((item, index) => {
//             return (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 60 }}
//                 animate={isInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{
//                   duration: 0.6,
//                   delay: index * 0.12,
//                 }}
//                 className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 lg:p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 ease-out cursor-default overflow-hidden text-center sm:text-left"
//               >
//                 {/* Full dark overlay on hover - no gradient */}
//                 <div className="absolute inset-0 bg-slate-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>

//                 {/* subtle pattern overlay */}
//                 <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

//                 {/* Content wrapper */}
//                 <div className="relative z-10 flex h-full flex-col items-center justify-center text-center sm:items-start sm:text-left">
//                   {/* Title */}

//                   <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-white transition-colors duration-500">
//                     {item.title}
//                   </h3>

//                   {/* Description */}

//                   <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 group-hover:text-white/90 transition-colors duration-500 leading-6 sm:leading-7">
//                     {item.desc}
//                   </p>

//                   {/* Bottom Line */}

//                   <div className="mt-5 sm:mt-6 w-12 h-1 rounded-full bg-red-500 group-hover:w-24 group-hover:bg-white transition-all duration-500 ease-out mx-auto sm:mx-0"></div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default WhyChoose;


import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

// Har feature ka apna simple line-icon (alag library ki zarurat nahi)
const icons = {
  verified: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.2 7.7 8 9 4.8-1.3 8-4.5 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  fast: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  analysis: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21v-7M11 21V8M16 21v-9M21 21V4" />
    </>
  ),
  global: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
    </>
  ),
  trusted: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14.5-1.5 7 5-2.5 5 2.5-1.5-7" />
    </>
  ),
  desk: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

const features = [
  {
    icon: "verified",
    title: "Verified Journalism",
    desc: "Every story is carefully verified and fact-checked before publication to maintain credibility.",
  },
  {
    icon: "fast",
    title: "Fast News Updates",
    desc: "Get breaking news and important updates quickly without compromising on accuracy.",
  },
  {
    icon: "analysis",
    title: "Expert Analysis",
    desc: "Beyond headlines, we provide meaningful insights from industry experts.",
  },
  {
    icon: "global",
    title: "Global Coverage",
    desc: "Stay connected with important developments from India and around the world.",
  },
  {
    icon: "trusted",
    title: "Trusted Reporting",
    desc: "Independent journalism built on transparency, ethics and public trust.",
  },
  {
    icon: "desk",
    title: "24×7 News Desk",
    desc: "Round-the-clock reporting ensures you never miss important stories.",
  },
];

// Mouse ke saath chalne wali laal roshni (border + andar ka glow dono)
const trackMouse = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

const topics = [
  "Renewable Energy",
  "Business",
  "Technology",
  "Global Affairs",
];

// wide = true wale cards 2 column cover karte hain (pehla aur aakhri)
const FeatureCard = ({ item, index, wide }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: EASE }}
    onMouseMove={trackMouse}
    className={`group relative rounded-2xl bg-white/10 p-px ${
      wide ? "sm:col-span-2" : ""
    }`}
  >
    {/* Glowing border (cursor ke paas sabse tez) */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        background:
          "radial-gradient(240px circle at var(--x, 50%) var(--y, 50%), rgba(239,68,68,0.95), transparent 70%)",
      }}
    />

    {/* Card body */}
    <div
      className={`relative h-full overflow-hidden rounded-[15px] bg-[#0a1b38] p-6 ${
        wide ? "sm:flex sm:items-center sm:gap-6 sm:p-7" : ""
      }`}
    >
      {/* Andar ka halka glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(300px circle at var(--x, 50%) var(--y, 50%), rgba(239,68,68,0.14), transparent 70%)",
        }}
      />

      {/* Icon */}
      <span
        className={`relative flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-red-400 transition-colors duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white ${
          wide ? "h-12 w-12 sm:h-14 sm:w-14" : "h-11 w-11"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className={wide ? "h-6 w-6" : "h-5 w-5"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icons[item.icon]}
        </svg>
      </span>

      <div className={`relative ${wide ? "mt-5 sm:mt-0" : "mt-5"}`}>
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>

        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
          {item.desc}
        </p>

        <span className="mt-5 block h-0.5 w-8 rounded-full bg-red-500 transition-all duration-500 group-hover:w-16" />
      </div>
    </div>
  </motion.div>
);

function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-[#07152f] px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
      {/* Dotted grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Red glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* ================= LEFT : heading ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <h2 className="font-[Poppins] text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Why Millions Trust{" "}
            <span className="font-extrabold text-red-500">Tresub Media</span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
            We are committed to delivering fast, accurate and unbiased
            journalism that empowers readers with reliable information across
            Renewable Energy, Business, Technology and Global Affairs.
          </p>

          {/* Coverage areas */}
          <ul className="mt-8 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li
                key={topic}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/90"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                {topic}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ================= RIGHT : features ================= */}
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((item, index) => (
            <FeatureCard
              key={item.title}
              item={item}
              index={index}
              wide={index === 0 || index === features.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;