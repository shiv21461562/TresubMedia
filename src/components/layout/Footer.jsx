import { useState, useEffect } from "react";
import {
  FaChevronRight,
  FaPhone,
  FaMapPin,
  FaEnvelope,
  FaClock,
  FaArrowUp,
  FaWhatsapp,
} from "react-icons/fa6";

import { Link } from "react-router-dom";
import tresublogo from "../../assets/logo/tresub4.webp";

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
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-white text-gray-700 relative">
      {/* Top accent line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-red-500 via-red-400 to-orange-400" />

      <div className="border-t border-gray-200">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
          {/* 4 Balanced Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 sm:gap-y-12 lg:gap-x-12 xl:gap-x-16">
            {/* ================= LOGO + ABOUT ================= */}
            <div className="text-center sm:text-left">
              <Link
                to="/"
                className="inline-flex items-center mb-4 sm:mb-5 justify-center sm:justify-start"
              >
                <img
                  src={tresublogo}
                  alt="Tresub Media"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </Link>

              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-xs mx-auto sm:mx-0">
                Tresub Media Pvt. Ltd. is a leading media company committed to
                delivering quality content, impactful publications, and valuable
                connections.
              </p>
            </div>

            {/* ================= COMPANY ================= */}
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-5 sm:mb-6 relative inline-block">
                COMPANY
                <span className="absolute -bottom-2 left-1/2 sm:left-0 -translate-x-1/2 sm:translate-x-0 w-10 h-0.5 bg-red-500 rounded-full" />
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link
                    to="/about"
                    className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1.5 justify-center sm:justify-start"
                  >
                    <FaChevronRight size={10} className="text-red-500" />
                    About Us
                  </Link>
                </li>

                <li>
                  <Link
                    to="/privacy-policy"
                    className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1.5 justify-center sm:justify-start"
                  >
                    <FaChevronRight size={10} className="text-red-500" />
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1.5 justify-center sm:justify-start"
                  >
                    <FaChevronRight size={10} className="text-red-500" />
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* ================= PUBLICATIONS ================= */}
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-5 sm:mb-6 relative inline-block">
                PUBLICATIONS
                <span className="absolute -bottom-2 left-1/2 sm:left-0 -translate-x-1/2 sm:translate-x-0 w-10 h-0.5 bg-red-500 rounded-full" />
              </h3>

              <ul className="space-y-3">
              <li>
  <Link
    to="/monthly-magazine"
    className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1.5 justify-center sm:justify-start"
  >
    <FaChevronRight size={10} className="text-red-500" />
    Monthly Magazine
  </Link>
</li>
              </ul>

              {/* Newsletter */}
              <div className="mt-6 sm:mt-8">
                <p className="text-xs sm:text-sm font-semibold text-gray-800 mb-1">
                  Subscribe to our Newsletter
                </p>

                <p className="text-xs text-gray-500 mb-3 sm:mb-4 leading-relaxed max-w-xs mx-auto sm:mx-0">
                  Get the latest updates and stories delivered to your inbox.
                </p>

                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex items-center max-w-xs mx-auto sm:mx-0"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full min-w-0 text-xs sm:text-sm px-3 py-2.5 rounded-l-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-red-400 focus:border-red-400 text-gray-700 placeholder:text-gray-400"
                  />

                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex-shrink-0 bg-gradient-to-r from-red-500 to-orange-400 hover:opacity-90 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2.5 rounded-r-md transition-opacity"
                  >
                    <FaEnvelope size={14} className="sm:hidden" />

                    <span className="hidden sm:inline">Subscribe</span>
                  </button>
                </form>

                {subscribed && (
                  <p className="text-xs text-green-600 mt-2">
                    Thanks for subscribing!
                  </p>
                )}
              </div>
            </div>

            {/* ================= CONTACT ================= */}
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-5 sm:mb-6 relative inline-block">
                CONTACT US
                <span className="absolute -bottom-2 left-1/2 sm:left-0 -translate-x-1/2 sm:translate-x-0 w-10 h-0.5 bg-red-500 rounded-full" />
              </h3>

              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-center sm:items-start gap-3 justify-center sm:justify-start">
                  <FaPhone
                    size={16}
                    className="text-red-500 mt-0.5 flex-shrink-0"
                  />

                  <a
                    href="tel:+911205162126"
                    className="text-xs sm:text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors break-all"
                  >
                    +91-120-5162126
                  </a>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 justify-center sm:justify-start">
                  <FaMapPin
                    size={16}
                    className="text-red-500 mt-0.5 flex-shrink-0"
                  />

                  <address className="text-xs sm:text-sm text-gray-600 leading-relaxed not-italic text-center sm:text-left">
                    <p className="font-semibold text-gray-800">
                      Tresub Media Pvt. Ltd.
                    </p>

                    <p>Gaur City Mall, 14th Floor</p>
                    <p>Office No. 14130, 14130-A</p>
                    <p>Sector 4, Greater Noida – 201301</p>
                    <p>Uttar Pradesh, India</p>
                  </address>
                </div>

                {/* Emails */}
                <div className="flex items-start gap-3 justify-center sm:justify-start">
                  <FaEnvelope
                    size={16}
                    className="text-red-500 mt-0.5 flex-shrink-0"
                  />

                  <div className="text-xs sm:text-sm text-center sm:text-left">
                    <a
                      href="mailto:tresubmedia@gmail.com"
                      className="text-gray-600 hover:text-gray-900 transition-colors block font-medium break-all"
                    >
                      tresubmedia@gmail.com
                    </a>

                    <a
                      href="mailto:info@tresubmedia.com"
                      className="text-gray-600 hover:text-gray-900 transition-colors block mt-1 font-medium break-all"
                    >
                      info@tresubmedia.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 md:py-6">
            <p className="text-gray-600 text-xs sm:text-sm text-center">
              &copy; {currentYear}{" "}
              <span className="font-serif text-red-500 font-semibold">
                Tresub Media
              </span>{" "}
              Pvt. Ltd. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 bg-red-500 hover:bg-red-600 text-white w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:-translate-y-0.5"
        >
          <FaArrowUp size={16} />
        </button>
      )}

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/911205162126"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:-translate-y-0.5"
      >
        <FaWhatsapp size={22} />
      </a>
    </footer>
  );
}

export default Footer;
