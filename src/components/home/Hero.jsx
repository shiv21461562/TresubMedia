

import { useState } from "react";
import heroBg from "../../assets/heroBG7.png";

// Magazine cover images
import magazine1 from "../../assets/magazine4.jpeg";
import magazine2 from "../../assets/magazine1.jpeg";
import magazine3 from "../../assets/magazine3.jpeg";
import magazine4 from "../../assets/logo/Repax1.jpg";
import powerpaxLogo from "../../assets/logo/powerpax3.png";
import etesLogo from "../../assets/logo/etesevent4.png";

import RepaxPopup from "../common/RepaxPopup";

const magazines = [
  {
    img: magazine1,
    issue: "ISSUE 01",
    title: "Industry Pulse",
    tag: "Electrical Mirror",
    link: "https://electricalmirror.net/",
  },
  {
    img: magazine3,
    issue: "ISSUE 03",
    title: "Events Digest",
    tag: "renewable Mirror",
    link: "https://www.renewablemirror.com/",
  },
  {
    img: magazine2,
    issue: "ISSUE 02",
    title: "Business Focus",
    tag: "Construction Mirror",
    link: "https://constructionmirror.com/",
  },
  {
    img: magazine4,
    issue: "ISSUE 04",
    title: "RE PAX",
    tag: "Solar Summit & Awards",
    link: "https://www.repaxindia.com/",
  },
  {
    img: powerpaxLogo,
    issue: "ISSUE 05",
    title: "PowerPax",
    tag: "Renewable Energy Expo",
    link: "https://powerpaxindia.com/",
  },
  {
    img: etesLogo,
    issue: "ISSUE 06",
    title: "ETES",
    tag: "Energy Technology Expo",
    link: "https://www.etesevent.com/",
  },
];

function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
       <RepaxPopup />
      <style>{`
        @keyframes tresub-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .tresub-marquee-track {
          animation: tresub-marquee 25s linear infinite;
          width: max-content;
          display: flex;
          gap: 0.75rem;
        }
        @media (min-width: 640px) {
          .tresub-marquee-track {
            gap: 1rem;
          }
        }
        .tresub-marquee-wrapper:hover .tresub-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-[5%] py-4 bg-white relative z-10">
        <div className="flex items-center gap-2.5">
          <div
            className="w-11 h-11 rounded-tl-xl rounded-tr-xl rounded-bl-xl flex items-center justify-center text-white font-bold text-sm"
            style={{
              background:
                "conic-gradient(from 90deg,#ffcd3c,#e21f26,#1e6fff,#0a1128,#ffcd3c)",
            }}
          >
            T
          </div>
          <div className="leading-tight">
            <div className="text-xl font-extrabold tracking-wide text-gray-900">
              TRESUB
            </div>
            <div className="text-[10px] font-semibold tracking-wide text-red-600">
              media private limited
            </div>
          </div>
        </div>

        <ul className="hidden md:flex gap-9 list-none">
          {["Home", "About", "Brands", "Events"].map((item) => (
            <li key={item}>
              <a
                href="#"
                className={`font-bold text-sm tracking-wide pb-2 relative ${
                  item === "Home"
                    ? "text-red-600 border-b-2 border-red-600"
                    : "text-gray-700"
                }`}
              >
                {item.toUpperCase()}
              </a>
            </li>
          ))}
        </ul>

        <button className="hidden sm:block bg-red-600 text-white font-bold text-[13px] tracking-wide px-6 py-3 rounded-full">
          CONTACT
        </button>

        <button
          className="md:hidden text-gray-900 text-2xl leading-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden bg-white px-6 py-4 flex flex-col gap-4 relative z-10 shadow-md">
          {["Home", "About", "Brands", "Events"].map((item) => (
            <a
              key={item}
              href="#"
              className={`font-bold text-sm ${
                item === "Home" ? "text-red-600" : "text-gray-700"
              }`}
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      )}

      {/* HERO SECTION */}
      <section
        className="relative min-h-fit md:min-h-[92vh] overflow-hidden flex items-start md:items-center"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="relative z-[3] w-full px-[5%] pt-10 pb-14 md:py-16">
          {/* LEFT SIDE CONTENT - 50% */}
          <div className="md:w-1/2 text-left">
            {/* Breaking News */}
            <div className="flex justify-center md:justify-start mb-6 sm:mb-8">
              <span className="inline-flex items-center gap-2 sm:gap-2.5 bg-white/[.06] border border-white/15 backdrop-blur-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-white font-bold text-xs sm:text-sm text-left">
                <span className="relative flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-red-500/30 animate-[ping_2s_ease-in-out_infinite]" />
                  <span className="absolute w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-red-600 shadow-[0_0_12px_rgba(226,31,38,0.75)] animate-pulse" />
                </span>
                Breaking News
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[26px] xs:text-[30px] sm:text-4xl md:text-5xl font-extrabold leading-[1.2] md:leading-[1.15] text-white max-w-3xl mb-5 md:mb-6 text-center md:text-left">
              Connecting Industries Through
              <br />
              <span className="text-red-600">Media, Events</span> &amp;
              <br />
              Business<span className="text-red-600">Networks.</span>
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-sm sm:text-base md:text-[17px] leading-[1.6] md:leading-[1.7] max-w-xl mb-10 text-center md:text-left mx-auto md:mx-0">
              Tresub Media brings together specialised industry media brands and
              business-focused events, helping companies reach the right
              audience, build visibility and form meaningful industry
              connections.
            </p>
          </div>

          {/* RIGHT SIDE SLIDER - 50% */}
          <div className="md:absolute md:right-0 md:-bottom-2 md:w-[735px]">
            <div className="tresub-marquee-wrapper relative w-full max-w-full overflow-hidden py-12">
              {/* Fade edges */}
              {/* <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-[#0a1128] to-transparent z-10" /> */}
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-[#0a1128] to-transparent z-10" />

              <div className="tresub-marquee-track">
                {/* Duplicate cards for seamless loop */}
                {[...magazines, ...magazines].map((mag, i) => (
                <a
  key={i}
  href={mag.link}
  target="_blank"
  rel="noopener noreferrer"
  className="
    group
    shrink-0
    w-[130px] xs:w-[140px] sm:w-[155px] md:w-[170px]
    bg-[#0a1128]/55
    border border-white/15
    rounded-xl p-3.5
    backdrop-blur-md
    shadow-xl shadow-black/40
    transition-all duration-300
    hover:-translate-y-1.5
    hover:border-red-600/60
    hover:shadow-2xl
    hover:shadow-red-600/20
    cursor-pointer block
    relative
    z-0
    hover:z-10
  "
>
  {/* Magazine Image */}
  <div
    className="
      relative h-[130px] xs:h-[145px] sm:h-[160px] md:h-[175px] w-full
      rounded-md overflow-hidden
      bg-gradient-to-br from-[#182449] to-[#0a1128]
    "
  >
    {mag.img ? (
      <img
        src={mag.img}
        alt={mag.title}
        className="
          absolute inset-0
          w-full h-full
          object-cover
          object-top
          transition-transform
          duration-500
          ease-out
          group-hover:scale-110
        "
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center text-white font-bold text-center">
        <span className="text-2xl block">⚡</span>
        <span className="text-[10px]">ETES</span>
      </div>
    )}
  </div>

  {/* Card Content */}
  <div className="mt-2 text-center text-white text-[10px] sm:text-[11px] font-semibold tracking-wide truncate">
    {mag.title}
    <small className="block text-gray-300 font-normal text-[8.5px] sm:text-[9.5px] mt-0.5 truncate">
      {mag.tag}
    </small>
  </div>
</a>
                ))}
              </div>
            </div>
          </div>




        </div>
      </section>

      {/* WHATSAPP FLOAT */}
      <a
        href="#"
        className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25d366] flex items-center justify-center shadow-xl z-20"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="#fff"
          className="sm:w-[26px] sm:h-[26px]"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.36c1.36.73 2.9 1.12 4.62 1.12h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.13-2.9-7-1.88-1.88-4.36-2.86-7.01-2.86zm0 18.11h-.01c-1.53 0-3.02-.4-4.32-1.16l-.31-.18-3.22.81.86-3.14-.2-.32a8.11 8.11 0 0 1-1.24-4.31c0-4.48 3.65-8.13 8.14-8.13 2.17 0 4.21.85 5.74 2.39a8.06 8.06 0 0 1 2.38 5.75c0 4.49-3.65 8.09-7.82 8.09z" />
        </svg>
      </a>
    </>
  );
}

export default Hero;






// import { useState } from "react";
// import heroBg from "../../assets/heroBG4.png";

// function Hero() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <>
//       {/* NAVBAR */}
//       <nav className="flex items-center justify-between px-[5%] py-4 bg-white relative z-10">
//         <div className="flex items-center gap-2.5">
//           <div
//             className="w-11 h-11 rounded-tl-xl rounded-tr-xl rounded-bl-xl flex items-center justify-center text-white font-bold text-sm"
//             style={{
//               background:
//                 "conic-gradient(from 90deg,#ffcd3c,#e21f26,#1e6fff,#0a1128,#ffcd3c)",
//             }}
//           >
//             T
//           </div>

//           <div className="leading-tight">
//             <div className="text-xl font-extrabold tracking-wide text-gray-900">
//               TRESUB
//             </div>

//             <div className="text-[10px] font-semibold tracking-wide text-red-600">
//               media private limited
//             </div>
//           </div>
//         </div>

//         <ul className="hidden md:flex gap-9 list-none">
//           {["Home", "About", "Brands", "Events"].map((item) => (
//             <li key={item}>
//               <a
//                 href="#"
//                 className={`font-bold text-sm tracking-wide pb-2 relative ${
//                   item === "Home"
//                     ? "text-red-600 border-b-2 border-red-600"
//                     : "text-gray-700"
//                 }`}
//               >
//                 {item.toUpperCase()}
//               </a>
//             </li>
//           ))}
//         </ul>

//         <button className="hidden sm:block bg-red-600 text-white font-bold text-[13px] tracking-wide px-6 py-3 rounded-full">
//           CONTACT
//         </button>

//         <button
//           className="md:hidden text-gray-900 text-2xl leading-none"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//           aria-label="Toggle menu"
//         >
//           ☰
//         </button>
//       </nav>

//       {/* MOBILE MENU */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white px-6 py-4 flex flex-col gap-4 relative z-10 shadow-md">
//           {["Home", "About", "Brands", "Events"].map((item) => (
//             <a
//               key={item}
//               href="#"
//               className={`font-bold text-sm ${
//                 item === "Home" ? "text-red-600" : "text-gray-700"
//               }`}
//             >
//               {item.toUpperCase()}
//             </a>
//           ))}
//         </div>
//       )}

//       {/* HERO SECTION */}
//       <section
//         className="relative min-h-[62vh] sm:min-h-[80vh] md:min-h-[92vh] overflow-hidden flex items-start md:items-center"
//         style={{
//           backgroundImage: `url(${heroBg})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//         }}
//       >
//         <div className="relative z-[3] w-full px-[5%] pt-10 pb-14 md:py-16">
//           {/* LEFT SIDE CONTENT */}
//           <div className="md:w-1/2 text-left">
// {/* Breaking News badge */}
// <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-5 py-2.5 sm:px-4 sm:py-2 rounded-full w-fit mx-auto md:mx-0 mb-5 mt-3 sm:mt-0">
//   <span className="w-2.5 h-2.5 sm:w-2 sm:h-2 rounded-full bg-red-600 animate-pulse" />
//   <span className="text-white text-sm sm:text-sm font-semibold tracking-wide">
//     Breaking News
//   </span>
// </div>

// <h1 className="pt-6 sm:pt-4 md:pt-0 text-[28px] xs:text-[32px] sm:text-4xl md:text-5xl font-extrabold leading-[1.25] md:leading-[1.15] text-white max-w-3xl mb-5 md:mb-6 text-center md:text-left">
//   Connecting Industries
//   <br />
//   Through
//   <br />
//   <span className="text-red-600">Media, Events</span> &amp;
//   <br />
//   Business<span className="text-red-600">Networks.</span>
// </h1>


//         {/* Description */}
// <p className="pt-3 sm:pt-0 text-gray-300 text-base sm:text-base md:text-[17px] leading-[1.6] md:leading-[1.7] max-w-xl mb-10 text-center md:text-left mx-auto md:mx-0">
//   Tresub Media brings together specialised industry media brands
//   and business-focused events, helping companies reach the right
//   audience, build visibility and form meaningful industry
//   connections.
// </p>
//           </div>
//         </div>
//       </section>

//       {/* WHATSAPP FLOAT */}
//       <a
//         href="#"
//         className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25d366] flex items-center justify-center shadow-xl z-20"
//       >
//         <svg
//           width="22"
//           height="22"
//           viewBox="0 0 24 24"
//           fill="#fff"
//           className="sm:w-[26px] sm:h-[26px]"
//         >
//           <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.36c1.36.73 2.9 1.12 4.62 1.12h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.13-2.9-7-1.88-1.88-4.36-2.86-7.01-2.86zm0 18.11h-.01c-1.53 0-3.02-.4-4.32-1.16l-.31-.18-3.22.81.86-3.14-.2-.32a8.11 8.11 0 0 1-1.24-4.31c0-4.48 3.65-8.13 8.14-8.13 2.17 0 4.21.85 5.74 2.39a8.06 8.06 0 0 1 2.38 5.75c0 4.49-3.65 8.09-7.82 8.09z" />
//         </svg>
//       </a>
//     </>
//   );
// }

// export default Hero;