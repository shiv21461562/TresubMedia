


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





// import { useState } from "react";
// import { motion } from "framer-motion";

// // ================= SMALL LOGOS (image ke upar, corner mein) =================
// import emSmallLogo from "../../assets/logo/em.webp";
// import rmSmallLogo from "../../assets/logo/rm.webp";
// import cmSmallLogo from "../../assets/logo/cm.png";

// // ================= LONG LOGOS (expand hone par dikhte hain) =================
// import emLogo from "../../assets/logo/EM Logo L.png";
// import rmLogo from "../../assets/logo/RM Logo vector.png";
// import cmLogo from "../../assets/logo/CM-LOGO PNG.png";

// const EASE = [0.22, 1, 0.36, 1];

// const brands = [
//   {
//     shortName: "EM",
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
//     shortName: "RM",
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
//     shortName: "CM",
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

// function MediaBrands() {
//   // Shuru mein beech wala brand (Renewable Mirror) khula rahega
//   const [active, setActive] = useState(1);

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#f3f5f9] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//       <div className="mx-auto max-w-7xl">
//         {/* ================= HEADER ================= */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.7, ease: EASE }}
//           className="mx-auto max-w-3xl text-center"
//         >
//           <h2 className="font-[Poppins] text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#07152f] sm:text-4xl lg:text-5xl">
//             Specialised Media for{" "}
//             <span className="font-extrabold text-red-600">Every Industry</span>
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
//             Our specialised media brands connect businesses, professionals and
//             industry leaders with relevant audiences across key sectors.
//           </p>
//         </motion.div>

//         {/* ================= EXPANDING PANELS ================= */}
//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.15 }}
//           transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
//           className="mt-10 flex flex-col gap-3 lg:mt-14 lg:h-[540px] lg:flex-row lg:gap-4"
//         >
//           {brands.map((brand, i) => {
//             const isActive = i === active;

//             return (
//               <article
//                 key={brand.name}
//                 tabIndex={0}
//                 aria-label={brand.name}
//                 onMouseEnter={() => setActive(i)}
//                 onFocus={() => setActive(i)}
//                 onClick={() => setActive(i)}
//                 style={{ flexGrow: isActive ? 3.4 : 1 }}
//                 className={`relative min-w-0 cursor-pointer overflow-hidden rounded-3xl bg-[#07152f] shadow-[0_20px_50px_rgba(7,21,47,0.18)] outline-none transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-4 focus-visible:ring-red-500/50 lg:h-auto lg:basis-0 ${
//                   isActive ? "h-[500px]" : "h-[92px]"
//                 }`}
//               >
//                 {/* Photo */}
//                 <img
//                   src={brand.image}
//                   alt=""
//                   className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out ${
//                     isActive ? "scale-100" : "scale-110"
//                   }`}
//                 />

//                 {/* Gradient (text padhne ke liye) */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#07152f] via-[#07152f]/40 to-[#07152f]/5" />

//                 {/* Band panels par gehra parda */}
//                 <div
//                   className={`absolute inset-0 bg-[#07152f]/65 transition-opacity duration-700 ${
//                     isActive ? "opacity-0" : "opacity-100"
//                   }`}
//                 />

//                 {/* Upar ki laal line (sirf khule panel par) */}
//                 <span
//                   aria-hidden="true"
//                   className={`absolute left-0 top-0 z-10 h-1 bg-red-600 transition-all duration-700 ${
//                     isActive ? "w-full" : "w-0"
//                   }`}
//                 />

//                 {/* Small logo */}
//                 <div className="absolute left-4 top-1/2 z-10 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center overflow-hidden rounded-xl border border-white/25 bg-[#07152f] p-1.5 shadow-xl lg:top-5 lg:h-[52px] lg:w-[52px] lg:translate-y-0">
//                   <img
//                     src={brand.smallLogo}
//                     alt={`${brand.name} logo`}
//                     className="h-full w-full object-contain"
//                   />
//                 </div>

//                 {/* Band panel ka naam (mobile: seedha, desktop: khada) */}
//                 <span
//                   className={`absolute left-[76px] top-1/2 z-10 -translate-y-1/2 text-base font-semibold text-white transition-opacity duration-500 lg:bottom-8 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:text-xl lg:[writing-mode:vertical-rl] ${
//                     isActive ? "pointer-events-none opacity-0" : "opacity-100"
//                   }`}
//                 >
//                   {brand.name}
//                 </span>

//                 {/* Khule panel ka content */}
//                 <div
//                   className={`absolute inset-x-0 bottom-0 z-10 p-6 transition-all duration-500 sm:p-8 ${
//                     isActive
//                       ? "translate-y-0 opacity-100 delay-300"
//                       : "pointer-events-none translate-y-4 opacity-0"
//                   }`}
//                 >
//                   <div className="lg:min-w-[320px] lg:max-w-[440px]">
//                     {/* Long logo (white chip par, taaki saaf dikhe) */}
//                     <div className="inline-flex h-14 items-center rounded-xl bg-white px-4 shadow-lg">
//                       <img
//                         src={brand.logo}
//                         alt={`${brand.name} logo`}
//                         className="max-h-9 w-auto max-w-[220px] object-contain"
//                       />
//                     </div>

//                     <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white">
//                       <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
//                       {brand.industry}
//                     </p>

//                     <p className="mt-2 text-sm leading-6 text-slate-200">
//                       {brand.description}
//                     </p>

//                     <a
//                       href={brand.website}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       tabIndex={isActive ? 0 : -1}
//                       className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#07152f] transition-colors duration-300 hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
//                     >
//                       Explore Brand
//                       <svg
//                         viewBox="0 0 24 24"
//                         className="h-4 w-4"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         aria-hidden="true"
//                       >
//                         <path d="M7 17 17 7M8 7h9v9" />
//                       </svg>
//                     </a>
//                   </div>
//                 </div>
//               </article>
//             );
//           })}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// export default MediaBrands;