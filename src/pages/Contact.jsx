import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import contactPage from "../assets/contactPage.png";
import contactSide from "../assets/contactPage.png"; // Girl image
import contactBG from "../assets/contactPage2.png";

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

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Hero Section - Responsive */}
      <section className="relative overflow-hidden min-h-[420px] h-[70vh] sm:h-[560px] md:h-[650px] lg:h-[750px] xl:h-screen xl:min-h-[750px] xl:max-h-[900px]">
        {/* Background Image - Full display, no crop */}
        <div className="absolute inset-0 bg-gray-100">
          <img
            src={contactBG}
            alt="Background"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Content - Bottom left aligned */}
        <div className="absolute bottom-8 sm:bottom-12 lg:bottom-16 left-0 z-10 w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-[280px] xs:max-w-sm sm:max-w-xl lg:max-w-2xl text-left">
            <div
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-red-50 border border-red-200 text-red-600 text-[11px] sm:text-sm
          transition-all duration-700 ease-out
          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              We're Here to Help
            </div>

            <p
              className={`mt-2 sm:mt-4 text-xs xs:text-sm sm:text-base md:text-lg text-gray-600 max-w-xl leading-relaxed sm:leading-8
          transition-all duration-700 ease-out delay-300
          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              Let's Start a Conversation
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form - Responsive */}
      <section className="py-10 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-12 lg:gap-16 items-start">
            {/* Left Side - Image & Social */}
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
                <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4 text-gray-800 text-center sm:text-left">
                  Send us a <span className="text-red-600">Message</span>
                </h2>
                <p className="text-gray-600 mb-5 sm:mb-8 md:mb-10 text-xs xs:text-sm sm:text-base md:text-lg text-center sm:text-left">
                  Fill out the form below and our team will get back to you as
                  soon as possible.
                </p>
              </div>

          <form className="w-full max-w-2xl mx-auto space-y-4">

  {/* Company */}
  <input
    type="text"
    placeholder="Company"
    className="w-full h-12 border border-gray-200 rounded-lg px-4 text-sm text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-300 bg-gray-50/50 focus:bg-white"
  />

  {/* Designation */}
  <input
    type="text"
    placeholder="Designation"
    className="w-full h-12 border border-gray-200 rounded-lg px-4 text-sm text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-300 bg-gray-50/50 focus:bg-white"
  />

  {/* Email */}
  <input
    type="email"
    placeholder="Email"
    className="w-full h-12 border border-gray-200 rounded-lg px-4 text-sm text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-300 bg-gray-50/50 focus:bg-white"
  />

  {/* Phone */}
  <input
    type="tel"
    placeholder="Phone"
    className="w-full h-12 border border-gray-200 rounded-lg px-4 text-sm text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-300 bg-gray-50/50 focus:bg-white"
  />

  {/* Enquiry Type */}
  <select
    defaultValue=""
    className="w-full h-12 border border-gray-200 rounded-lg px-4 text-sm text-gray-600 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-300 bg-gray-50/50 focus:bg-white"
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
    rows={4}
    placeholder="Message"
    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-300 bg-gray-50/50 focus:bg-white resize-none"
  ></textarea>

  {/* Submit Button */}
  <button
    type="submit"
    className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-300 shadow-md shadow-red-100 active:scale-95"
  >
    <Send size={18} />
    Send Message
  </button>

</form>
            </div>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div
            ref={officeHeadRef}
            className={`text-center mb-8 sm:mb-14 ${revealBase} ${
              officeHeadIn ? revealShown : revealHidden
            }`}
          >
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-red-100 text-red-600 text-xs sm:text-sm font-semibold">
              Our Office
            </span>

            <h2 className="mt-3 sm:mt-4 text-2xl xs:text-3xl sm:text-4xl font-bold text-gray-900">
              Visit <span className="text-red-600">Tresub Media</span>
            </h2>

            <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-2">
              We'd love to meet you. Visit our office or get directions using
              Google Maps.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 sm:gap-10">
            {/* Left Side */}
            <div
              ref={infoCardRef}
              className={`lg:col-span-2 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-lg border border-gray-100 transition-shadow duration-500 hover:shadow-2xl
                ${revealBase} ${infoCardIn ? revealShown : "opacity-0 -translate-x-10"}`}
            >
              <div className="space-y-5 sm:space-y-8">
                {contactDetails.map(({ Icon, title, body }, i) => (
                  <div
                    key={title}
                    className={`flex gap-3.5 sm:gap-5 ${revealBase} ${
                      infoCardIn ? revealShown : revealHidden
                    }`}
                    style={{
                      transitionDelay: infoCardIn
                        ? `${150 + i * 120}ms`
                        : "0ms",
                    }}
                  >
                    <div className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl sm:rounded-2xl bg-red-100 flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:rotate-6">
                      <Icon className="text-red-600 w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <div>
                      <h3 className="font-bold text-base sm:text-xl text-gray-900">
                        {title}
                      </h3>
                      {body}
                    </div>
                  </div>
                ))}

                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center w-full bg-red-600 hover:bg-red-700 text-white py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] active:scale-95
                    ${revealBase} ${infoCardIn ? revealShown : revealHidden}`}
                  style={{ transitionDelay: infoCardIn ? "530ms" : "0ms" }}
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Google Map */}
            <div
              ref={mapRef}
              className={`lg:col-span-3 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-gray-100 transition-shadow duration-500 hover:shadow-2xl relative w-full h-[260px] xs:h-[320px] sm:h-[420px] md:h-[480px] lg:h-[550px]
                ${revealBase} delay-150 ${mapIn ? revealShown : "opacity-0 translate-x-10"}`}
            >
              <iframe
                title="Tresub Media Location"
                src="https://www.google.com/maps?q=Gaur+City+Mall+Greater+Noida&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
