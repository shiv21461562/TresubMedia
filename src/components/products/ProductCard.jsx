// import { useEffect, useRef, useState } from "react";

// import VoiceBot from "../common/VoiceBot";

// function useReveal() {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const node = ref.current;

//     if (!node) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           observer.disconnect();
//         }
//       },
//       {
//         threshold: 0.15,
//       },
//     );

//     observer.observe(node);

//     return () => observer.disconnect();
//   }, []);

//   return [ref, visible];
// }

// export default function ProductCard({ item, index }) {
//   const [ref, visible] = useReveal();

//   const titleWords = item.title.split(" ");
//   const lastWord = titleWords[titleWords.length - 1]; // "Mirror"
//   const mainTitle = titleWords.slice(0, -1).join(" ");
//   const isRenewable = item.title.toLowerCase().includes("renewable");
//   const accentColor = isRenewable ? "#2563EB" : "#E7000B";

//   return (
//     <div
//       ref={ref}
//       style={{
//         transitionDelay: `${index * 120}ms`,
//       }}
//       className={`
//         group
//         relative
//         bg-[#0b0f19]
//         rounded-2xl
//         overflow-hidden
//         border
//         border-yellow-500/60
//         hover:border-red-400
//         hover:border-red-400
//         hover:shadow-[0_0_35px_rgba(234,179,8,0.25)]
//         transition-all
//         duration-700
//         ease-out
//         hover:-translate-y-2
//         ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
//       `}
//     >
//       {/* ================= LOGO / IMAGE ================= */}

//       <div className="relative h-48 sm:h-56 flex items-center justify-center bg-[#0b0f19] overflow-hidden">
//         <img
//           src={item.image}
//           alt={item.title}
//           className="
//             h-full
//             w-full
//             object-contain
//             p-6
//             sm:p-8
//             transition-transform
//             duration-700
//             group-hover:scale-105
//           "
//         />

//         {/* Tag */}

//         <span
//           className="
//             absolute
//             top-3
//             left-3
//             sm:top-4
//             sm:left-4
//             bg-red-600
//             text-white
//             text-[10px]
//             sm:text-xs
//             font-semibold
//             px-2.5
//             py-1
//             sm:px-3
//             sm:py-1
//             rounded-full
//             tracking-wide
//             shadow-md
//             shadow-red-900/40
//           "
//         >
//           {item.tag}
//         </span>
//       </div>

//       {/* ================= RED ACCENT ================= */}

//       <div className="h-[2px] w-full bg-red-700/60 group-hover:bg-red-500 transition-colors duration-500" />

//       {/* ================= CONTENT ================= */}

//       <div className="p-5 sm:p-7 relative z-10 text-center sm:text-left">
//         <h2
//           className="
//             text-xl
//             sm:text-2xl
//             font-bold
//             mb-1
//             sm:mb-2
//             transition-colors
//             duration-300
//           "
//         >
//           <span style={{ color: accentColor }}>{mainTitle}</span>{" "}
//           <span className="text-white">
//             {lastWord.split("").map((char, i) =>
//               i === 3 ? (
//                 <span key={i} style={{ color: accentColor }}>
//                   {char}
//                 </span>
//               ) : (
//                 <span key={i}>{char}</span>
//               ),
//             )}
//           </span>
//         </h2>

//         {/* ================= TAGLINE (optional) ================= */}

//         {item.tagline && (
//           <p
//             className="
//               text-xs
//               sm:text-sm
//               font-semibold
//               text-gray-400
//               mb-3
//               sm:mb-4
//             "
//           >
//             {item.tagline}
//           </p>
//         )}

//         <p
//           className="
//             text-sm
//             sm:text-base
//             text-gray-400
//             leading-6
//             sm:leading-7
//             mb-4
//             sm:mb-6
//           "
//         >
//           {item.description}
//         </p>

//         {/* ================= WEBSITE BUTTON ================= */}

//         <a
//           href={item.website}
//           target="_blank"
//           rel="noreferrer"
//           className="
//             inline-flex
//             items-center
//             gap-2
//             bg-red-600
//             text-white
//             px-4
//             sm:px-6
//             py-2.5
//             sm:py-3
//             rounded-lg
//             font-semibold
//             text-sm
//             sm:text-base
//             hover:bg-red-700
//             hover:gap-3
//             transition-all
//             duration-300
//             shadow-md
//             shadow-red-900/40
//             hover:shadow-red-500/40
//           "
//         >
//           Visit Website
//           <span className="transition-transform duration-300 group-hover:translate-x-1">
//             →
//           </span>
//         </a>

//         {/* ================= VOICE BOT ================= */}

//         <div className="flex justify-center sm:justify-start">
//           <VoiceBot title={item.title} description={item.description} />
//         </div>
//       </div>
//     </div>
//   );
// }








import { useEffect, useRef, useState } from "react";

import VoiceBot from "../common/VoiceBot";

import emLogo from "../../assets/logo/EM Logo png.png";
import rmLogo from "../../assets/logo/RM Logo large White.png";
import cmLogo from "../../assets/logo/CM-LOGO FINAL large low.png";

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

export default function ProductCard({ item, index }) {
  const [ref, visible] = useReveal();

  // Select logo according to product title
  const productLogo = item.title.toLowerCase().includes("electrical")
    ? emLogo
    : item.title.toLowerCase().includes("renewable")
      ? rmLogo
      : item.title.toLowerCase().includes("construction")
        ? cmLogo
        : item.image;

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 120}ms`,
      }}
      className={`
        group
        relative
        bg-[#0b0f19]
        rounded-2xl
        overflow-hidden
        border
        border-red-500/60
        hover:border-red-400
        hover:border-red-400
        hover:shadow-[0_0_35px_rgba(234,179,8,0.25)]
        transition-all
        duration-700
        ease-out
        hover:-translate-y-2
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      {/* ================= LOGO / IMAGE ================= */}

      <div className="relative h-48 sm:h-56 flex items-center justify-center bg-[#0b0f19] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="
            h-full
            w-full
            object-contain
            p-6
            sm:p-8
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        {/* Tag */}

        <span
          className="
            absolute
            top-3
            left-3
            sm:top-4
            sm:left-4
            bg-red-600
            text-white
            text-[10px]
            sm:text-xs
            font-semibold
            px-2.5
            py-1
            sm:px-3
            sm:py-1
            rounded-full
            tracking-wide
            shadow-md
            shadow-red-900/40
          "
        >
          {item.tag}
        </span>
      </div>

      {/* ================= RED ACCENT ================= */}

      <div className="h-[2px] w-full bg-red-700/60 group-hover:bg-red-500 transition-colors duration-500" />

      {/* ================= CONTENT ================= */}

      <div className="p-5 sm:p-7 relative z-10 text-center sm:text-left">

        {/* ================= PRODUCT LOGO ================= */}

        <h2
          className="
            mb-1
            sm:mb-2
            flex
            items-center
            justify-center
            sm:justify-start
            min-h-[48px]
          "
        >
          <img
            src={productLogo}
            alt={item.title}
            className="
              h-10
              sm:h-12
              w-auto
              max-w-[260px]
              object-contain
              object-left
            "
          />
        </h2>

        {/* ================= TAGLINE ================= */}

        {item.tagline && (
          <p
            className="
              text-xs
              sm:text-sm
              font-semibold
              text-gray-400
              mb-3
              sm:mb-4
            "
          >
            {item.tagline}
          </p>
        )}

        {/* ================= DESCRIPTION ================= */}

        <p
          className="
            text-sm
            sm:text-base
            text-gray-400
            leading-6
            sm:leading-7
            mb-4
            sm:mb-6
          "
        >
          {item.description}
        </p>

        {/* ================= WEBSITE BUTTON ================= */}

        <a
          href={item.website}
          target="_blank"
          rel="noreferrer"
          className="
            inline-flex
            items-center
            gap-2
            bg-red-600
            text-white
            px-4
            sm:px-6
            py-2.5
            sm:py-3
            rounded-lg
            font-semibold
            text-sm
            sm:text-base
            hover:bg-red-700
            hover:gap-3
            transition-all
            duration-300
            shadow-md
            shadow-red-900/40
            hover:shadow-red-500/40
          "
        >
          Visit Website

          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>

        {/* ================= VOICE BOT ================= */}

        <div className="flex justify-center sm:justify-start">
          <VoiceBot
            title={item.title}
            description={item.description}
          />
        </div>
      </div>
    </div>
  );
}