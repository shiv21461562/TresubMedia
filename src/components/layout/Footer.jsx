// import { useState, useEffect } from "react";
// import {
//   FaChevronRight,
//   FaPhone,
//   FaLocationDot,
//   FaEnvelope,
//   FaArrowUp,
//   FaArrowRight,
//   FaWhatsapp,
//   FaBookOpen,
// } from "react-icons/fa6";

// import { Link } from "react-router-dom";
// import tresublogo from "../../assets/logo/tresub4.webp";

// // ====== Contact numbers (change here only) ======
// const PHONE_DISPLAY = "+91 7428 693 331";
// const PHONE_LINK = "tel:+917428693331";
// const WHATSAPP_DISPLAY = "+91 98731 68426";
// const WHATSAPP_LINK = "https://wa.me/919873168426";
// const LANDLINE_DISPLAY = "+91-120-5162126";
// const LANDLINE_LINK = "tel:+911205162126";

// const navLink =
//   "group inline-flex items-center gap-2.5 text-[15px] text-slate-300 hover:text-amber-300 transition-colors duration-300";

// const Heading = ({ children }) => (
//   <h3 className="font-serif text-white font-bold text-lg mb-6 relative inline-block">
//     {children}
//     <span className="absolute -bottom-2 left-1/2 sm:left-0 -translate-x-1/2 sm:translate-x-0 w-10 h-0.5 bg-gradient-to-r from-amber-300 to-amber-500 rounded-full" />
//   </h3>
// );

// const IconTile = ({ children, tone = "gold" }) => (
//   <span
//     className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border ${
//       tone === "green"
//         ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
//         : "border-amber-400/20 bg-amber-400/10 text-amber-400"
//     }`}
//   >
//     {children}
//   </span>
// );

// function Footer() {
//   const currentYear = new Date().getFullYear();
//   const [showTopBtn, setShowTopBtn] = useState(false);
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);

//   const handleNewsletterSubmit = (e) => {
//     e.preventDefault();
//     if (!email) return;

//     // TODO: hook this up to your actual newsletter/API endpoint
//     setSubscribed(true);
//     setEmail("");
//     setTimeout(() => setSubscribed(false), 4000);
//   };

//   useEffect(() => {
//     const handleScroll = () => setShowTopBtn(window.scrollY > 300);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="relative overflow-hidden bg-[#070d20] text-slate-300">
     


//       <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">




   
        

//         {/* ================= MAIN GRID ================= */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-10 py-14 sm:py-16">
//           {/* BRAND + NEWSLETTER */}
//           <div className="lg:col-span-4 text-center sm:text-left">
//             <Link
//               to="/"
//               className="inline-flex items-center mb-5 justify-center sm:justify-start rounded-2xl bg-white px-3.5 py-2.5 shadow-lg shadow-black/40"
//             >
//               <img
//                 src={tresublogo}
//                 alt="Tresub Media"
//                 className="h-10 sm:h-12 w-auto object-contain"
//               />
//             </Link>

//             <p className="text-sm text-slate-400 leading-relaxed max-w-sm mx-auto sm:mx-0">
//               Tresub Media Pvt. Ltd. is a leading media company committed to
//               delivering quality content, impactful publications, and valuable
//               connections.
//             </p>

//             <div className="mt-7 max-w-sm mx-auto sm:mx-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
//               <p className="text-sm font-semibold text-white">
//                 Subscribe to our Newsletter
//               </p>
//               <p className="text-xs text-slate-400 mt-1 mb-3 leading-relaxed">
//                 Get the latest updates and stories delivered to your inbox.
//               </p>

//               <form
//                 onSubmit={handleNewsletterSubmit}
//                 className="flex items-center rounded-full border border-white/15 bg-[#0b1226] p-1 focus-within:border-amber-400/70 transition-colors"
//               >
//                 <input
//                   type="email"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="Your email"
//                   className="w-full min-w-0 bg-transparent text-sm px-4 py-2 text-white placeholder:text-slate-500 focus:outline-none"
//                 />
//                 <button
//                   type="submit"
//                   aria-label="Subscribe"
//                   className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-[#0b1730] hover:brightness-110 transition"
//                 >
//                   <FaArrowRight size={13} />
//                 </button>
//               </form>

//               {subscribed && (
//                 <p className="text-xs text-emerald-400 mt-2">
//                   Thanks for subscribing!
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* COMPANY */}
//           <div className="lg:col-span-2 text-center sm:text-left">
//             <Heading>Company</Heading>
//             <ul className="space-y-4">
//               {[
//                 { to: "/about", label: "About Us" },
//                 { to: "/privacy-policy", label: "Privacy Policy" },
//                 { to: "/terms-and-conditions", label: "Terms & Conditions" },
//               ].map((item) => (
//                 <li key={item.to}>
//                   <Link to={item.to} className={navLink}>
//                     <FaChevronRight
//                       size={10}
//                       className="text-amber-400 transition-transform duration-300 group-hover:translate-x-1"
//                     />
//                     {item.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* PUBLICATIONS */}
//           <div className="lg:col-span-2 text-center sm:text-left">
//             <Heading>Publications</Heading>
//             <Link
//               to="/monthly-magazine"
//               className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-400/40 hover:bg-white/[0.06] p-3 transition-all duration-300 max-w-[14rem] mx-auto sm:mx-0"
//             >
//               <IconTile>
//                 <FaBookOpen size={15} />
//               </IconTile>
//               <span className="text-left leading-tight">
//                 <span className="block text-sm font-semibold text-white">
//                   Monthly Magazine
//                 </span>
//                 <span className="block text-xs text-slate-400 mt-0.5 group-hover:text-amber-300 transition-colors">
//                   Read now
//                 </span>
//               </span>
//             </Link>
//           </div>

//           {/* CONTACT */}
//           <div className="sm:col-span-2 lg:col-span-4 text-center sm:text-left">
//             <Heading>Contact Us</Heading>

//             <div className="space-y-4">
//               <div className="flex items-center gap-3 justify-center sm:justify-start">
//                 <IconTile>
//                   <FaPhone size={14} />
//                 </IconTile>
//                 <div className="text-sm text-left">
//                   <a
//                     href={PHONE_LINK}
//                     className="block font-medium text-white hover:text-amber-300 transition-colors"
//                   >
//                     {PHONE_DISPLAY}
//                   </a>
//                   <a
//                     href={LANDLINE_LINK}
//                     className="block text-slate-400 hover:text-amber-300 transition-colors"
//                   >
//                     {LANDLINE_DISPLAY}
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 justify-center sm:justify-start">
//                 <IconTile tone="green">
//                   <FaWhatsapp size={18} />
//                 </IconTile>
//                 <a
//                   href={WHATSAPP_LINK}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-sm font-medium text-white hover:text-emerald-300 transition-colors"
//                 >
//                   {WHATSAPP_DISPLAY}
//                 </a>
//               </div>

//               <div className="flex items-center gap-3 justify-center sm:justify-start">
//                 <IconTile>
//                   <FaEnvelope size={14} />
//                 </IconTile>
//                 <div className="text-sm text-left">
//                   <a
//                     href="mailto:tresubmedia@gmail.com"
//                     className="block font-medium text-white hover:text-amber-300 transition-colors break-all"
//                   >
//                     tresubmedia@gmail.com
//                   </a>
//                   <a
//                     href="mailto:info@tresubmedia.com"
//                     className="block text-slate-400 hover:text-amber-300 transition-colors break-all"
//                   >
//                     info@tresubmedia.com
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3 justify-center sm:justify-start">
//                 <IconTile>
//                   <FaLocationDot size={14} />
//                 </IconTile>
//                 <address className="text-sm text-slate-400 leading-relaxed not-italic text-left">
//                   <p className="font-semibold text-white">
//                     Tresub Media Pvt. Ltd.
//                   </p>
//                   <p>Gaur City Mall, 14th Floor</p>
//                   <p>Office No. 14130, 14130-A</p>
//                   <p>Sector 4, Greater Noida – 201301</p>
//                   <p>Uttar Pradesh, India</p>
//                 </address>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================= WATERMARK ================= */}
//       <div aria-hidden="true" className="relative select-none pt-6 sm:pt-10">
//         <div className="text-center font-serif font-black leading-[0.8] tracking-tight text-[22vw] lg:text-[13rem] bg-gradient-to-b from-amber-200/25 via-white/[0.06] to-transparent bg-clip-text text-transparent pb-4">
//           TRESUB
//         </div>
//       </div>

//       {/* ================= BOTTOM BAR ================= */}
//       <div className="relative border-t border-white/10 bg-black/20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
//           <p className="text-slate-400 text-xs sm:text-sm text-center">
//             &copy; {currentYear}{" "}
//             <span className="font-serif text-amber-300 font-semibold">
//               Tresub Media
//             </span>{" "}
//             Pvt. Ltd. All Rights Reserved.
//           </p>

//           <div className="flex items-center gap-5 text-xs sm:text-sm text-slate-400">
//             <Link
//               to="/privacy-policy"
//               className="hover:text-amber-300 transition-colors"
//             >
//               Privacy Policy
//             </Link>
//             <span className="h-3 w-px bg-white/15" />
//             <Link
//               to="/terms-and-conditions"
//               className="hover:text-amber-300 transition-colors"
//             >
//               Terms & Conditions
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Back to top button */}
//       {showTopBtn && (
//         <button
//           onClick={scrollToTop}
//           aria-label="Back to top"
//           className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 bg-gradient-to-br from-amber-300 to-amber-500 text-[#0b1730] w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-0.5"
//         >
//           <FaArrowUp size={16} />
//         </button>
//       )}

//       {/* WhatsApp floating button */}
//       <a
//         href={WHATSAPP_LINK}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Chat on WhatsApp"
//         className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-0.5"
//       >
//         <FaWhatsapp size={26} />
//       </a>
//     </footer>
//   );
// }

// export default Footer;


import { useState, useEffect } from "react";
import {
  FaChevronRight,
  FaPhone,
  FaLocationDot,
  FaEnvelope,
  FaArrowUp,
  FaArrowRight,
  FaWhatsapp,
  FaBookOpen,
} from "react-icons/fa6";

import { Link } from "react-router-dom";
import tresublogo from "../../assets/logo/tresub4.webp";

// ====== Contact numbers (change here only) ======
const PHONE_DISPLAY = "+91 7428 693 331";
const PHONE_LINK = "tel:+917428693331";
const WHATSAPP_DISPLAY = "+91 98731 68426";
const WHATSAPP_LINK = "https://wa.me/919873168426";
const LANDLINE_DISPLAY = "+91-120-5162126";
const LANDLINE_LINK = "tel:+911205162126";

const navLink =
  "group inline-flex items-center gap-2.5 text-[15px] text-slate-300 hover:text-orange-300 transition-colors duration-300";

const Heading = ({ children }) => (
  <h3 className="font-serif text-white font-bold text-lg mb-6 relative inline-block">
    {children}
    <span className="absolute -bottom-2 left-1/2 sm:left-0 -translate-x-1/2 sm:translate-x-0 w-10 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full" />
  </h3>
);

const IconTile = ({ children, tone = "gold" }) => (
  <span
    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border ${
      tone === "green"
        ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
        : "border-red-500/25 bg-red-500/10 text-red-400"
    }`}
  >
    {children}
  </span>
);

function Footer() {
  const currentYear = new Date().getFullYear();
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    // TODO: hook this up to your actual newsletter/API endpoint
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#070d20] text-slate-300">


      <div className="h-[3px] w-full bg-gradient-to-r from-red-500 via-orange-400 via-30% via-yellow-400 via-55% to-fuchsia-500" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-10 pt-14 pb-10 sm:pt-16 sm:pb-12">
          {/* BRAND + NEWSLETTER */}
          <div className="lg:col-span-4 text-center sm:text-left">
            <Link
              to="/"
              className="inline-flex items-center mb-5 justify-center sm:justify-start rounded-2xl bg-white px-3.5 py-2.5 shadow-lg shadow-black/40"
            >
              <img
                src={tresublogo}
                alt="Tresub Media"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mx-auto sm:mx-0">
              Tresub Media Pvt. Ltd. is a leading media company committed to
              delivering quality content, impactful publications, and valuable
              connections.
            </p>

            <div className="mt-7 max-w-sm mx-auto sm:mx-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm font-semibold text-white">
                Subscribe to our Newsletter
              </p>
              <p className="text-xs text-slate-400 mt-1 mb-3 leading-relaxed">
                Get the latest updates and stories delivered to your inbox.
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="flex items-center rounded-full border border-white/15 bg-[#0b1226] p-1 focus-within:border-red-400/70 transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full min-w-0 bg-transparent text-sm px-4 py-2 text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white hover:brightness-110 transition"
                >
                  <FaArrowRight size={13} />
                </button>
              </form>

              {subscribed && (
                <p className="text-xs text-emerald-400 mt-2">
                  Thanks for subscribing!
                </p>
              )}
            </div>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <Heading>Company</Heading>
            <ul className="space-y-4">
              {[
                { to: "/about", label: "About Us" },
                { to: "/product", label: "Brands" },
                { to: "/events", label: "Events" },
                { to: "/privacy-policy", label: "Privacy Policy" },
                { to: "/terms-and-conditions", label: "Terms & Conditions" },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={navLink}>
                    <FaChevronRight
                      size={10}
                      className="text-orange-400 transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PUBLICATIONS */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <Heading>Publications</Heading>
            <Link
              to="/monthly-magazine"
              className="group flex flex-col items-center sm:items-start gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] hover:border-red-400/40 p-5 transition-all duration-300 max-w-[15rem] mx-auto sm:mx-0"
            >
              <IconTile>
                <FaBookOpen size={16} />
              </IconTile>
              <span className="text-center sm:text-left leading-snug">
                <span className="block text-base font-semibold text-white">
                  Monthly Magazine
                </span>
                <span className="block text-xs text-slate-400 mt-1">
                  Our latest stories, every month.
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-orange-400 group-hover:text-orange-300">
                Read now
                <FaArrowRight
                  size={11}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>

          {/* CONTACT */}
          <div className="sm:col-span-2 lg:col-span-4 text-center sm:text-left">
            <Heading>Contact Us</Heading>

            <div className="space-y-4">
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <IconTile>
                  <FaPhone size={14} />
                </IconTile>
                <div className="text-sm text-left">
                  <a
                    href={PHONE_LINK}
                    className="block font-medium text-white hover:text-orange-300 transition-colors"
                  >
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href={LANDLINE_LINK}
                    className="block text-slate-400 hover:text-orange-300 transition-colors"
                  >
                    {LANDLINE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <IconTile tone="green">
                  <FaWhatsapp size={18} />
                </IconTile>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white hover:text-emerald-300 transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <IconTile>
                  <FaEnvelope size={14} />
                </IconTile>
                <div className="text-sm text-left">
                  <a
                    href="mailto:tresubmedia@gmail.com"
                    className="block font-medium text-white hover:text-orange-300 transition-colors break-all"
                  >
                    tresubmedia@gmail.com
                  </a>
                  <a
                    href="mailto:info@tresubmedia.com"
                    className="block text-slate-400 hover:text-orange-300 transition-colors break-all"
                  >
                    info@tresubmedia.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 justify-center sm:justify-start">
                <IconTile>
                  <FaLocationDot size={14} />
                </IconTile>
                <address className="text-sm text-slate-400 leading-relaxed not-italic text-left">
                  <p className="font-semibold text-white">
                    Tresub Media Pvt. Ltd.
                  </p>
                  <p>Gaur City Mall, 14th Floor</p>
                  <p>Office No. 14130, 14130-A</p>
                  <p>Sector 4, Greater Noida – 201301</p>
                  <p>Uttar Pradesh, India</p>
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= WATERMARK ================= */}
      <div aria-hidden="true" className="relative select-none -mb-3 sm:-mb-6">
        <div className="text-center font-serif font-black leading-[0.8] tracking-tight text-[22vw] lg:text-[13rem] bg-gradient-to-b from-red-400/25 via-white/[0.06] to-transparent bg-clip-text text-transparent pb-4">
          TRESUB
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-400 text-xs sm:text-sm text-center">
            &copy; {currentYear}{" "}
            <span className="font-serif text-orange-300 font-semibold">
              Tresub Media
            </span>{" "}
            Pvt. Ltd. All Rights Reserved.
          </p>

          <div className="flex items-center gap-5 text-xs sm:text-sm text-slate-400">
            <Link
              to="/privacy-policy"
              className="hover:text-orange-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <Link
              to="/terms-and-conditions"
              className="hover:text-orange-300 transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 bg-gradient-to-br from-red-500 to-orange-500 text-white w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-0.5"
        >
          <FaArrowUp size={16} />
        </button>
      )}

      {/* WhatsApp floating button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-0.5"
      >
        <FaWhatsapp size={26} />
      </a>
    </footer>
  );
}

export default Footer;