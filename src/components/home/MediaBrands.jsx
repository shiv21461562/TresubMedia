


// import { motion } from "framer-motion";

// import emLogo from "../../assets/logo/em.webp";
// import rmLogo from "../../assets/logo/rm.webp";
// import cmLogo from "../../assets/logo/cm.png";

// function MediaBrands() { 
//   const brands = [
//     {
//       shortName: "EM",
//       logo: emLogo,
//       name: "Electrical Mirror",
//       industry: "Electrical & Power",
//       description:
//         "A media platform for the electrical and power industry, covering the businesses, technologies and people driving the sector.",
//       website: "https://electricalmirror.net/",
//       image:
//         "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",
//       accent: "#ef1c24",
//       softAccent: "#fff1f2",
//       icon: "⚡",
//     },
//     {
//       shortName: "RM",
//       logo: rmLogo,
//       name: "Renewable Mirror",
//       industry: "Renewable & Clean Energy",
//       description:
//         "A media platform for the renewable and clean energy industry, connecting stakeholders across the energy transition.",
//       website: "https://renewablemirror.com/",
//       image:
//         "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
//       accent: "#2563eb",
//       softAccent: "#eff6ff",
//       icon: "♨",
//       featured: true,
//     },
//     {
//       shortName: "CM",
//       logo: cmLogo,
//       name: "Construction Mirror",
//       industry: "Construction & Infrastructure",
//       description:
//         "A media platform for the construction, equipment and infrastructure industry, serving contractors, developers and manufacturers.",
//       website: "https://constructionmirror.com/",
//       image:
//         "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85",
//       accent: "#f57c00",
//       softAccent: "#fff7ed",
//       icon: "▥",
//     },
//   ];

//   const industries = [
//     {
//       name: "Electrical",
//       icon: "⚡",
//       color: "#ef1c24",
//     },
//     {
//       name: "Renewable Energy",
//       icon: "⌁",
//       color: "#4caf50",
//     },
//     {
//       name: "Construction",
//       icon: "▥",
//       color: "#f57c00",
//     },
//     {
//       name: "Infrastructure",
//       icon: "⌘",
//       color: "#5546a5",
//     },
//   ];

//   return (
//     <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//       {/* =========================================================
//           BACKGROUND DECORATION
//       ========================================================= */}

//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         {/* Thin decorative circle */}
//         <div className="absolute left-1/2 top-[330px] hidden h-[700px] w-[1100px] -translate-x-1/2 rounded-[50%] border border-red-100/50 lg:block" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-[1200px]">
//         {/* =========================================================
//             HEADER
//         ========================================================= */}

//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{
//             duration: 0.7,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//           className="mx-auto max-w-5xl text-center"
//         >
//           {/* Label */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="flex items-center justify-center gap-4 sm:gap-5"
//           >
//             <span className="h-[2px] w-8 bg-red-600 sm:w-12" />

//             <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-red-600 sm:text-sm sm:tracking-[0.3em]">
//               Our Media Brands
//             </span>

//             <span className="h-[2px] w-8 bg-red-600 sm:w-12" />
//           </motion.div>

//           {/* Heading */}
//           <h2 className="mt-5 font-[Poppins] text-[30px] font-bold leading-[1.12] tracking-[-0.035em] text-[#101827] sm:mt-6 sm:text-4xl md:text-5xl lg:text-[54px]">
//             One Connected{" "}
//             <span className="font-extrabold text-red-600">
//               Business Ecosystem
//             </span>
//           </h2>

//           {/* Decorative connector */}
//           <div className="mx-auto mt-4 flex max-w-[220px] items-center justify-center gap-2">
//             <span className="h-px flex-1 bg-gray-200" />

//             <span className="flex h-7 w-7 items-center justify-center rounded-full border border-red-100 bg-white text-red-600 shadow-sm">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 className="h-4 w-4"
//                 stroke="currentColor"
//                 strokeWidth="2.5"
//               >
//                 <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.14" />
//                 <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.14-1.14" />
//               </svg>
//             </span>

//             <span className="h-px flex-1 bg-gray-200" />
//           </div>

//           {/* Description */}
//           <p className="mx-auto mt-5 max-w-3xl text-sm font-medium leading-7 text-slate-500 sm:text-base sm:leading-8 lg:text-lg">
//             Our specialised media brands connect businesses, professionals
//             and industry leaders with relevant audiences across key sectors.
//           </p>
//         </motion.div>

//         {/* =========================================================
//             BRAND CARDS
//         ========================================================= */}

//         <div className="mt-10 grid max-w-xs gap-10 mx-auto sm:max-w-none sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-5 xl:gap-6">
//           {brands.map((brand, index) => (
//             <motion.div
//               key={brand.name}
//               initial={{
//                 opacity: 0,
//                 y: 50,
//                 x: index === 0 ? -30 : index === 2 ? 30 : 0,
//               }}
//               whileInView={{
//                 opacity: 1,
//                 y: index === 1 ? -6 : 0,
//                 x: 0,
//               }}
//               viewport={{
//                 once: true,
//                 amount: 0.2,
//               }}
//               transition={{
//                 duration: 0.8,
//                 delay: index * 0.12,
//                 ease: [0.22, 1, 0.36, 1],
//               }}
//               whileHover={{
//                 y: index === 1 ? -10 : -6,
//               }}
//               className={`group relative mx-auto w-full max-w-[280px] sm:max-w-none ${
//                 brand.featured ? "mt-6 lg:mt-0 lg:-mt-1" : ""
//               }`}
//             >
//               {/* Featured badge */}
//               {brand.featured && (
//                 <div className="absolute left-1/2 top-0 z-30 -translate-x-1/2 -translate-y-1/2">
//                   <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-3 py-1 text-[8px] font-bold uppercase tracking-wide text-white shadow-lg shadow-red-500/25 sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[10px]">
//                     <span>★</span>
//                     Featured Brand
//                   </div>
//                 </div>
//               )}

//               {/* Card */}
//               <div
//                 className={`relative overflow-hidden rounded-[16px] border bg-white transition-all duration-500 sm:rounded-[20px] ${
//                   brand.featured
//                    ? "border-blue-200 shadow-[0_10px_30px_rgba(15,23,42,0.08)]" 
//                     : "border-gray-200 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
//                 }`}
//               >
//                 {/* Accent top line */}
//                 <div
//                   className="absolute left-0 right-0 top-0 z-20 h-[2px] sm:h-[3px]"
//                   style={{
//                     background: brand.accent,
//                   }}
//                 />

//                 {/* =================================================
//                     IMAGE
//                 ================================================= */}

//                 <div className="relative mx-2 mt-2 overflow-hidden rounded-[12px] sm:mx-3 sm:mt-3 sm:rounded-[15px]">
//                   <div className="relative h-[100px] sm:h-[130px] lg:h-[125px] xl:h-[135px]">
//                     <img
//                       src={brand.image}
//                       alt={brand.name}
//                       className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                     />

//                     {/* Image overlay */}
//                     <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/35" />

//                     {/* Logo */}
//                     <div className="absolute left-2 top-2 flex h-[34px] w-[34px] items-center justify-center overflow-hidden rounded-[9px] border border-white/70 bg-[#07152f] p-1 shadow-xl sm:left-3.5 sm:top-3.5 sm:h-[50px] sm:w-[50px] sm:rounded-[12px] sm:p-1.5">
//                       <motion.img
//                         whileHover={{
//                           scale: 1.08,
//                           rotate: 2,
//                         }}
//                         transition={{ duration: 0.3 }}
//                         src={brand.logo}
//                         alt={`${brand.name} logo`}
//                         className="h-full w-full object-contain"
//                       />
//                     </div>
//                   </div>

//                   {/* Floating icon */}
//                   <div className="absolute bottom-[-15px] left-1/2 z-20 flex h-[32px] w-[32px] -translate-x-1/2 items-center justify-center rounded-full border border-gray-100 bg-white text-sm shadow-[0_8px_18px_rgba(15,23,42,0.16)] sm:bottom-[-20px] sm:h-[42px] sm:w-[42px] sm:text-lg">
//                     <span style={{ color: brand.accent }}>
//                       {brand.icon}
//                     </span>
//                   </div>
//                 </div>

//                 {/* =================================================
//                     CARD CONTENT
//                 ================================================= */}

//                 <div className="relative bg-white px-3.5 pb-3.5 pt-6 text-center sm:px-5 sm:pb-5 sm:pt-8">
//                   <div className="relative z-10">
//                     {/* Brand title */}
//                     <h3 className="text-[14px] font-extrabold tracking-[-0.02em] sm:text-[18px]">
//                       {brand.name === "Electrical Mirror" ? (
//                         <>
//                           <span className="text-red-600">Electrical</span>{" "}
//                           <span className="text-[#111827]">
//                             Mi<span className="text-red-600">r</span>ror
//                           </span>
//                         </>
//                       ) : brand.name === "Renewable Mirror" ? (
//                         <>
//                           <span className="text-blue-600">Renewable</span>{" "}
//                           <span className="text-[#111827]">
//                             Mi<span className="text-blue-600">r</span>ror
//                           </span>
//                         </>
//                       ) : (
//                         <>
//                           <span className="text-orange-500">Construction</span>{" "}
//                           <span className="text-[#111827]">
//                             Mi<span className="text-orange-500">r</span>ror
//                           </span>
//                         </>
//                       )}
//                     </h3>

//                     {/* Industry */}
//                     <p className="mt-1 text-[10px] font-semibold text-slate-500 sm:mt-1.5 sm:text-xs">
//                       {brand.industry}
//                     </p>

//                     {/* Small line */}
//                     <div
//                       className="mx-auto mt-2 h-[2px] w-8 rounded-full sm:mt-3 sm:w-10"
//                       style={{
//                         backgroundColor: brand.accent,
//                       }}
//                     />

//                     {/* Description */}
//                     <p className="mx-auto mt-2.5 max-w-[240px] text-[11px] leading-5 text-slate-600 sm:mt-3.5 sm:max-w-[280px] sm:text-xs sm:leading-6">
//                       {brand.description}
//                     </p>

//                     {/* Explore */}
//                     <a
//                       href={brand.website}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold transition-all duration-300 sm:mt-5 sm:gap-2 sm:text-xs"
//                       style={{
//                         color: brand.accent,
//                       }}
//                     >
//                       <span>Explore Brand</span>

//                       <motion.span
//                         initial={{ x: 0 }}
//                         whileHover={{ x: 7 }}
//                         transition={{ duration: 0.25 }}
//                         className="text-base leading-none sm:text-lg"
//                       >
//                         →
//                       </motion.span>
//                     </a>
//                   </div>
//                 </div>

//                 {/* Bottom accent */}
//                 <div className="relative h-1 w-full bg-gray-100">
//                   <div
//                     className="h-full w-[62%] rounded-r-full transition-all duration-500 group-hover:w-full"
//                     style={{
//                       backgroundColor: brand.accent,
//                     }}
//                   />
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* =========================================================
//             INDUSTRY PILLS
//         ========================================================= */}

//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{
//             duration: 0.7,
//             delay: 0.15,
//           }}
//           className="mx-auto mt-10 max-w-5xl sm:mt-12"
//         >
//           <div className="rounded-full border border-gray-200 bg-white p-1.5 shadow-[0_10px_35px_rgba(15,23,42,0.08)]">
//             <div className="grid grid-cols-2 gap-1 sm:flex sm:items-center sm:justify-center">
//               {industries.map((industry, index) => (
//                 <motion.div
//                   key={industry.name}
//                   whileHover={{
//                     y: -2,
//                     scale: 1.02,
//                   }}
//                   transition={{ duration: 0.2 }}
//                   className={`flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
//                     index === 0
//                       ? "bg-red-600 text-white shadow-lg shadow-red-500/20"
//                       : "text-slate-600 hover:bg-gray-50"
//                   }`}
//                 >
//                   <span
//                     className="text-base"
//                     style={{
//                       color: index === 0 ? "#fff" : industry.color,
//                     }}
//                   >
//                     {industry.icon}
//                   </span>

//                   {industry.name}
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default MediaBrands;










import { motion } from "framer-motion";

// ================= SMALL LOGOS =================
// Ye image ke upar chhote logos ke liye hain
import emSmallLogo from "../../assets/logo/em.webp";
import rmSmallLogo from "../../assets/logo/rm.webp";
import cmSmallLogo from "../../assets/logo/cm.png";

// ================= LONG LOGOS =================
// Ye card ke neeche bade logos ke liye hain
import emLogo from "../../assets/logo/EM Logo png.png";
import rmLogo from "../../assets/logo/RM Logo large White.png";
import cmLogo from "../../assets/logo/CM-LOGO FINAL large low.png";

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

          <h2 className="mt-5 font-[Poppins] text-[30px] font-bold leading-[1.12] tracking-[-0.035em] text-[#101827] sm:mt-6 sm:text-4xl md:text-5xl lg:text-[54px]">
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

              {/* ================= FEATURED BADGE ================= */}

              {brand.featured && (
                <div className="absolute left-1/2 top-0 z-30 -translate-x-1/2 -translate-y-1/2">

                  <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-3 py-1 text-[8px] font-bold uppercase tracking-wide text-white shadow-lg shadow-red-500/25 sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[10px]">

                    <span>★</span>

                    Featured Brand

                  </div>

                </div>
              )}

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

        {/* ================= INDUSTRY PILLS ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
          className="mx-auto mt-10 max-w-5xl sm:mt-12"
        >

          <div className="rounded-full border border-gray-200 bg-white p-1.5 shadow-[0_10px_35px_rgba(15,23,42,0.08)]">

            <div className="grid grid-cols-2 gap-1 sm:flex sm:items-center sm:justify-center">

              {industries.map((industry, index) => (

                <motion.div
                  key={industry.name}

                  whileHover={{
                    y: -2,
                    scale: 1.02,
                  }}

                  transition={{
                    duration: 0.2,
                  }}

                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                    index === 0
                      ? "bg-red-600 text-white shadow-lg shadow-red-500/20"
                      : "text-slate-600 hover:bg-gray-50"
                  }`}
                >

                  <span
                    className="text-base"
                    style={{
                      color: index === 0 ? "#fff" : industry.color,
                    }}
                  >
                    {industry.icon}
                  </span>

                  {industry.name}

                </motion.div>

              ))}

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default MediaBrands;
