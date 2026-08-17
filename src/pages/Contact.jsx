import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import contactSide from "../assets/contactPage.png"; // Girl image
import contactBG from "../assets/contact11.png";

/**
 * Reveals an element with a fade + slide-up when it scrolls into view.
 * Fires once, then disconnects — no re-triggering on scroll back up.
 */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

// Shared transition classes for scroll-reveal elements
const revealBase = "transition-all duration-700 ease-out";
const revealHidden = "opacity-0 translate-y-10";
const revealShown = "opacity-100 translate-y-0";

function Contact() {
  // Hero mounts animated on page load
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Scroll-reveal refs for each section/element
  const [imgRef, imgIn] = useReveal();
  const [formHeadRef, formHeadIn] = useReveal();
  const [formRef, formIn] = useReveal();

  const [officeHeadRef, officeHeadIn] = useReveal();
  const [infoCardRef, infoCardIn] = useReveal();
  const [mapRef, mapIn] = useReveal(0.05);

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    formData.append("access_key", "044e611d-2233-4c6a-b2fa-53aa8de99d1d");

    formData.append("subject", "New Contact Form Enquiry - Tresub Media");

    formData.append("from_name", "Tresub Media Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        e.target.reset();
        setShowSuccess(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Unable to send your enquiry. Please try again.");
    }
  };

  const contactDetails = [
    {
      Icon: MapPin,
      title: "Office Address",
      body: (
        <p className="text-gray-600 mt-1.5 sm:mt-2 text-sm sm:text-base leading-6 sm:leading-7">
          Tresub Media Pvt. Ltd.
          <br />
          Gaur City Mall, 14th Floor Office No. 14130, Sector-4, Greater Noida,
          Uttar Pradesh - 201301
        </p>
      ),
    },
    {
      Icon: Phone,
      title: "Phone",
      body: (
        <a
          href="tel:+911205162126"
          className="text-red-600 hover:underline text-sm sm:text-base"
        >
          +91-120-5162126
        </a>
      ),
    },
    {
      Icon: Mail,
      title: "Email",
      body: (
        <a
          href="mailto:info@tresubmedia.com"
          className="text-red-600 hover:underline text-sm sm:text-base break-all"
        >
          info@tresubmedia.com
        </a>
      ),
    },
  ];

  // Quick-glance strip shown inside the hero
  const heroQuickInfo = [
    {
      Icon: Phone,
      title: "Phone",
      lines: ["+91 7428693331"],
    },
    {
      Icon: Mail,
      title: "Email",
      lines: ["neha@electricalmirror.net"],
    },
  ];

  return (
    <>
      <div className="bg-white overflow-x-hidden">






        {/* ========== HERO SECTION ========== */}
        <section className="relative overflow-hidden min-h-[640px] sm:h-[640px] md:h-[700px] lg:h-[750px] xl:h-screen xl:min-h-[750px] xl:max-h-[900px]">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={contactBG}
              alt="Tresub Media background"
              className={`w-full h-full object-cover object-left sm:object-center transition-all duration-1000 ease-out
        ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-100"}`}
            />
          </div>

          {/* Language selector */}
          <div
            className={`absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-10 z-20
      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
      bg-white/80 backdrop-blur-sm border border-[#14263D]/10
      text-[#14263D] text-xs sm:text-sm font-semibold
      transition-all duration-700 ease-out
      ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"}`}
          >
            ENG
          </div>

          {/* Hero Content */}
          <div className="relative z-10 min-h-[640px] sm:h-full">
            <div className="h-full flex items-center px-6 sm:px-8 lg:px-12 xl:px-16 py-20 sm:py-0">
              <div className="w-full max-w-4xl mx-auto sm:mx-0">
                {/* Small Label */}
                <div
                  className={`
    flex w-fit items-center gap-2
    pt-10 sm:pt-0
    mb-4 sm:mb-5
    mx-auto sm:mx-0
    transition-all duration-700 ease-out
    ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
  `}
                >
                  {/* Left Red Line */}
                  <span className="w-8 sm:w-10 h-[2px] bg-red-600 shrink-0"></span>

                  {/* Label */}
                  <span
                    className="
      block
      text-center sm:text-left
      text-[10px] sm:text-xs
      font-bold uppercase
      tracking-[0.2em]
      text-[#14263D]
    "
                  >
                    Let's Connect
                  </span>
                </div>{" "}
                {/* Heading */}
                <h1
                  className={`
            text-center sm:text-left
            text-4xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl
            font-[Poppins] font-semibold tracking-[-0.03em]
            text-[#14263D] leading-[1.05]
            transition-all duration-700 ease-out
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"}
          `}
                >
                  GET IN{" "}
                  <span className="font-extrabold text-red-600">TOUCH</span>
                </h1>
                {/* Paragraph */}
                <p
                  className={`
            mt-5 mx-auto max-w-[320px] text-center
            font-[Poppins] text-[15px] font-normal leading-6 tracking-[-0.01em]
            text-[#14263D]/70
            sm:mt-5 sm:mx-0 sm:max-w-xl sm:text-left sm:text-base
            md:text-lg lg:text-xl
            transition-all duration-700 ease-out delay-150
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
                >
                  Have a question, idea, or business opportunity? We'd love to
                  hear from you and explore how we can work together.
                </p>
                {/* Contact Information */}
                <div
                  className={`
            mt-9 sm:mt-8 lg:mt-9
            transition-all duration-700 ease-out delay-300
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
                >
                  {/* Mobile: stacked rows */}
                  <div className="flex flex-col gap-6 sm:hidden max-w-xs mx-auto">
                    {heroQuickInfo.map(({ Icon, title, lines }) => (
                      <div key={title} className="flex items-center gap-4">
                        <Icon
                          className="text-red-600 w-7 h-7 shrink-0"
                          strokeWidth={1.6}
                        />
                        <span className="w-px self-stretch bg-[#14263D]/15" />
                        <div className="text-left">
                          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#14263D]">
                            {title}
                          </p>
                          {lines.map((line) => (
                            <p
                              key={line}
                              className="text-sm font-medium mt-0.5 text-[#14263D]"
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop grid (unchanged) */}
                  <div className="hidden sm:grid grid-cols-4 gap-x-4 lg:gap-x-6 max-w-3xl">
                    {heroQuickInfo.map(({ Icon, title, lines }) => (
                      <div key={title} className="min-w-0 text-left">
                        <Icon
                          className="text-red-600 w-6 h-6"
                          strokeWidth={1.8}
                        />
                        <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#14263D]">
                          {title}
                        </p>
                        {lines.map((line) => (
                          <p
                            key={line}
                            className="text-xs md:text-sm font-medium mt-1 text-[#14263D] whitespace-nowrap"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                {/* CTA Buttons */}
                <div
                  className={`
    mt-8 sm:mt-9
    flex flex-row
    items-center justify-center sm:justify-start
    gap-2.5 sm:gap-3
    w-full sm:w-auto
    transition-all duration-700 ease-out delay-500
    ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
  `}
                >
                  {/* Send Enquiry */}
                  <a
                    href="#contact-form"
                    className="
      inline-flex items-center justify-center
      gap-1.5
      bg-red-600 hover:bg-red-700
      text-white
      px-4 sm:px-5
      py-2.5
      rounded-lg
      text-xs sm:text-sm
      font-semibold
      whitespace-nowrap
      transition-all duration-300
      hover:-translate-y-0.5
      active:scale-95
      shadow-md shadow-red-200
    "
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    Send an Enquiry
                  </a>

                  {/* Call Us */}
                  <a
                    href="tel:+917428693331"
                    className="
      inline-flex items-center justify-center
      gap-1.5
      bg-white
      hover:bg-gray-50
      border border-[#14263D]/20
      text-[#14263D]
      px-4 sm:px-5
      py-2.5
      rounded-lg
      text-xs sm:text-sm
      font-semibold
      whitespace-nowrap
      transition-all duration-300
      hover:-translate-y-0.5
      active:scale-95
    "
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    Call Us
                  </a>
                </div>
                {/* Bottom Trust Text */}
                <div
                  className={`mt-8 sm:mt-10 flex items-center justify-center sm:justify-start gap-3 max-w-xs sm:max-w-none mx-auto sm:mx-0
            transition-all duration-700 ease-out delay-700
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
                >
                  <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-red-600" />
                  </div>

                  <div className="text-left">
                    <p className="text-xs font-semibold text-[#14263D]">
                      We usually respond within 24 hours
                    </p>
                    <p className="text-[10px] text-[#14263D]/60 mt-0.5">
                      Your message is important to us.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>






        {/* Contact Form */}
        <section id="contact-form" className="py-10 sm:py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-12 lg:gap-16 items-start">
              {/* Left Side - Image */}
              <div
                ref={imgRef}
                className={`space-y-6 sm:space-y-8 order-2 lg:order-1
                ${revealBase} ${imgIn ? revealShown : "opacity-0 -translate-x-10"}`}
              >
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-100 h-[220px] xs:h-[280px] sm:h-[400px] md:h-[500px] lg:h-[650px] flex items-center justify-center bg-white transition-shadow duration-500 ">
                  <img
                    src={contactSide}
                    alt="Get in Touch"
                    className="max-w-full max-h-full object-contain p-3 sm:p-6 transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Right Side - Form */}
              <div className="order-1 lg:order-2">
                <div
                  ref={formHeadRef}
                  className={`${revealBase} ${formHeadIn ? revealShown : revealHidden}`}
                >
                  <h2 className="mb-2 text-center font-[Poppins] text-2xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#14263D] sm:mb-4 sm:text-3xl sm:text-left md:text-4xl">
                    Let’s Start a{" "}
                    <span className="font-extrabold text-red-600">
                      Conversation
                    </span>
                  </h2>
                  <p className="text-[#14263D]/70 mb-5 sm:mb-8 md:mb-10 text-xs xs:text-sm sm:text-base md:text-lg text-center sm:text-left">
                    Whether you’re looking to collaborate, explore a
                    partnership, or have a question, we’re here to help. Let’s
                    start a conversation.
                  </p>
                </div>
                <form
                  onSubmit={handleSubmit}
                  className="w-[92%] xs:w-[88%] sm:w-full max-w-2xl mx-auto space-y-3 sm:space-y-2"
                >
                  {/* Company */}
                  <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    required
                    className="
  w-full h-12 sm:h-14
  rounded-xl
  border border-gray-200
  bg-gray-50/40
  px-5
  text-sm text-gray-700
  placeholder:text-gray-400
  outline-none
  transition-all duration-300
  hover:border-gray-300
  focus:border-red-500
  focus:bg-white
  focus:ring-4
  focus:ring-red-500/10
"
                  />

                  {/* Designation */}
                  <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    required
                    className="
  w-full h-12 sm:h-14
  rounded-xl
  border border-gray-200
  bg-gray-50/40
  px-5
  text-sm text-gray-700
  placeholder:text-gray-400
  outline-none
  transition-all duration-300
  hover:border-gray-300
  focus:border-red-500
  focus:bg-white
  focus:ring-4
  focus:ring-red-500/10
"
                  />

                  {/* Email */}
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className="
  w-full h-12 sm:h-14
  rounded-xl
  border border-gray-200
  bg-gray-50/40
  px-5
  text-sm text-gray-700
  placeholder:text-gray-400
  outline-none
  transition-all duration-300
  hover:border-gray-300
  focus:border-red-500
  focus:bg-white
  focus:ring-4
  focus:ring-red-500/10
"
                  />

                  {/* Phone */}
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    required
                    className="
  w-full h-12 sm:h-14
  rounded-xl
  border border-gray-200
  bg-gray-50/40
  px-5
  text-sm text-gray-700
  placeholder:text-gray-400
  outline-none
  transition-all duration-300
  hover:border-gray-300
  focus:border-red-500
  focus:bg-white
  focus:ring-4
  focus:ring-red-500/10
"
                  />

                  {/* Enquiry Type */}
                  <select
                    name="enquiry_type"
                    defaultValue=""
                    required
                    className="
  w-full h-12 sm:h-14
  rounded-xl
  border border-gray-200
  bg-gray-50/40
  px-5
  text-sm text-gray-600
  outline-none
  cursor-pointer
  transition-all duration-300
  hover:border-gray-300
  focus:border-red-500
  focus:bg-white
  focus:ring-4
  focus:ring-red-500/10
"
                  >
                    <option value="" disabled>
                      Enquiry Type
                    </option>

                    <option value="general">General Enquiries</option>

                    <option value="media">Media & Advertising</option>

                    <option value="partnerships">Event Partnerships</option>

                    <option value="exhibitions">Exhibitions</option>

                    <option value="sponsorship">Sponsorship</option>

                    <option value="business">General Business Enquiries</option>
                  </select>

                  {/* Message */}
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Message"
                    required
                    className="
  w-full
  min-h-[130px]
  rounded-xl
  border border-gray-200
  bg-gray-50/40
  px-5 py-4
  text-sm text-gray-700
  placeholder:text-gray-400
  outline-none
  transition-all duration-300
  resize-none

  focus:border-red-500
  focus:bg-white
  focus:ring-4
  focus:ring-red-500/10
"
                  ></textarea>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full xs:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-300 shadow-md shadow-red-100 active:scale-95"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>





        {/* ========== OFFICE LOCATION ========== */}
        <section className="py-14 sm:py-18 lg:py-20 bg-white relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 left-0 w-32 h-32 opacity-40 pointer-events-none">
            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: 36 }).map((_, i) => (
                <span key={i} className="w-1 h-1 rounded-full bg-red-300" />
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* ================= HEADING ================= */}
            <div
              ref={officeHeadRef}
              className={`text-center max-w-4xl mx-auto mb-9 sm:mb-12
        ${revealBase} ${officeHeadIn ? revealShown : revealHidden}`}
            >
              {/* Small Label */}
              <div className="flex items-center justify-center gap-4 mb-3">
                <span className="hidden sm:block w-10 h-[2px] bg-red-600" />

                <span
                  className="text-[10px] sm:text-xs font-bold
          uppercase tracking-[0.2em] text-red-600"
                >
                  Get In Touch
                </span>

                <span className="hidden sm:block w-10 h-[2px] bg-red-600" />
              </div>

              {/* Main Heading */}
              <h2 className="font-[Poppins] text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#14263D] sm:text-4xl md:text-5xl">
                Our{" "}
                <span className="font-extrabold text-red-600">Location</span>
              </h2>

              {/* Subtitle */}
              <p
                className="mt-3 text-xs sm:text-sm md:text-base
        text-gray-500 leading-6 max-w-2xl mx-auto"
              >
                Find us at our office or reach out to our team directly.
              </p>

              <div className="w-12 h-[2px] bg-red-600 mx-auto mt-4" />
            </div>

            {/* ================= CONTENT ================= */}
            <div className="grid lg:grid-cols-5 gap-5 sm:gap-7 lg:gap-8 items-stretch">
              {/* ================= LEFT CARD ================= */}
              <div
                ref={infoCardRef}
                className={`lg:col-span-2
          bg-white
          rounded-2xl sm:rounded-3xl
          border border-gray-100
          shadow-[0_8px_35px_rgba(20,38,61,0.08)]
          p-5 sm:p-7 lg:p-8
          flex flex-col
          ${revealBase} ${
            infoCardIn ? revealShown : "opacity-0 -translate-x-10"
          }`}
              >
                {/* Address */}
                <div
                  className={`flex gap-4
            ${revealBase} ${infoCardIn ? revealShown : revealHidden}`}
                  style={{
                    transitionDelay: infoCardIn ? "150ms" : "0ms",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 shrink-0 rounded-xl
            bg-red-50 border border-red-100
            flex items-center justify-center"
                  >
                    <MapPin className="w-5 h-5 text-red-600" />
                  </div>

                  {/* Content */}
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#14263D]">
                      Office Address
                    </h3>

                    <div
                      className="mt-2 text-xs sm:text-sm
              text-gray-500 leading-6"
                    >
                      Tresub Media Pvt. Ltd.
                      <br />
                      Gaur City Mall, 14th Floor Office No. 14130,14130-A,
                      <br />
                      Sector-4, Greater Noida,
                      <br />
                      Uttar Pradesh - 201318
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100 my-6" />

                {/* Phone */}
                <div
                  className={`flex gap-4
            ${revealBase} ${infoCardIn ? revealShown : revealHidden}`}
                  style={{
                    transitionDelay: infoCardIn ? "270ms" : "0ms",
                  }}
                >
                  <div
                    className="w-12 h-12 shrink-0 rounded-xl
            bg-red-50 border border-red-100
            flex items-center justify-center"
                  >
                    <Phone className="w-5 h-5 text-red-600" />
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#14263D]">
                      Phone
                    </h3>

                    <a
                      href="tel:+911205162126"
                      className="inline-block mt-2 text-xs sm:text-sm
                text-red-600 hover:text-red-700 transition-colors"
                    >
                      +91-120-5162126
                    </a>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100 my-6" />

                {/* Email */}
                <div
                  className={`flex gap-4
            ${revealBase} ${infoCardIn ? revealShown : revealHidden}`}
                  style={{
                    transitionDelay: infoCardIn ? "390ms" : "0ms",
                  }}
                >
                  <div
                    className="w-12 h-12 shrink-0 rounded-xl
            bg-red-50 border border-red-100
            flex items-center justify-center"
                  >
                    <Mail className="w-5 h-5 text-red-600" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#14263D]">
                      Email
                    </h3>

                    <a
                      href="mailto:info@tresubmedia.com"
                      className="inline-block mt-2 text-xs sm:text-sm
                text-red-600 hover:text-red-700
                transition-colors break-all"
                    >
                      info@tresubmedia.com
                    </a>
                  </div>
                </div>

                {/* Get Directions */}
                <a
                  href="https://www.google.com/maps?q=Gaur+City+Mall+Greater+Noida"
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-7
            w-full
            inline-flex items-center justify-center gap-2
            bg-red-600 hover:bg-red-700
            text-white
            py-3.5
            rounded-xl
            text-sm font-semibold
            shadow-lg shadow-red-100
            transition-all duration-300
            hover:-translate-y-0.5
            active:scale-[0.98]
            ${revealBase} ${infoCardIn ? revealShown : revealHidden}`}
                  style={{
                    transitionDelay: infoCardIn ? "530ms" : "0ms",
                  }}
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </a>
              </div>

              {/* ================= GOOGLE MAP ================= */}
              <div
                ref={mapRef}
                className={`lg:col-span-3
          relative
          min-h-[350px]
          sm:min-h-[420px]
          lg:min-h-[560px]
          rounded-2xl sm:rounded-3xl
          overflow-hidden
          border border-gray-100
          shadow-[0_8px_35px_rgba(20,38,61,0.08)]
          ${revealBase} delay-150 ${
            mapIn ? revealShown : "opacity-0 translate-x-10"
          }`}
              >
                <iframe
                  title="Tresub Media Location"
                  src="https://www.google.com/maps?q=Gaur+City+Mall+Greater+Noida&output=embed"
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* Map Label */}
                <div
                  className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6
          bg-white/95 backdrop-blur-md
          rounded-xl
          px-4 py-3
          shadow-lg
          border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg
              bg-red-50
              flex items-center justify-center"
                    >
                      <MapPin className="w-4 h-4 text-red-600" />
                    </div>

                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#14263D]">
                        Tresub Media Pvt. Ltd.
                      </p>

                      <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5">
                        Greater Noida, Uttar Pradesh
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* popup message */}

      {showSuccess && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-[#14263D]/60 backdrop-blur-sm"
            onClick={() => setShowSuccess(false)}
          />

          {/* Popup */}
          <div className="relative w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 text-center shadow-2xl">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all duration-300 hover:bg-red-50 hover:text-red-600"
            >
              <X size={18} />
            </button>

            {/* Success Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 shadow-lg shadow-red-200">
                <CheckCircle2
                  size={32}
                  className="text-white"
                  strokeWidth={2.2}
                />
              </div>
            </div>

            {/* Heading */}
            <h3 className="mt-6 font-[Poppins] text-2xl font-bold text-[#14263D]">
              Message Sent!
            </h3>

            {/* Description */}
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Thank you for reaching out to us. Your enquiry has been
              successfully submitted.
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Our team will get back to you soon.
            </p>

            {/* Done Button */}
            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-red-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 active:scale-95"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Contact;
