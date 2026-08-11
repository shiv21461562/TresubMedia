  import {
    FaFacebookF,
    FaXTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaChevronRight,
    FaPhone,
    FaMapPin,
    FaEnvelope,
    FaClock,
  } from "react-icons/fa6";
  import { motion } from "framer-motion";
  import { Link } from "react-router-dom";

  function Footer() {
    const currentYear = new Date().getFullYear();

    return (
      <footer className="bg-white text-gray-700 relative">
        {/* Top accent line above the footer */}
        <div className="h-[3px] w-full bg-gradient-to-r from-red-500 via-red-400 to-orange-400" />
        <div className="border-t border-gray-200">
          {/* Main Footer */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
              {/* Company - Mobile Centered */}
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-4 sm:mb-6 relative inline-block">
                  COMPANY
                  <span className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:transform-none w-10 h-0.5 bg-red-500 rounded-full"></span>
                </h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  <li>
                    <Link
                      to="/about"
                      className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 group justify-center sm:justify-start"
                    >
                      <FaChevronRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-500"
                      />
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 group justify-center sm:justify-start"
                    >
                      <FaChevronRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-500"
                      />
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms-and-conditions"
                      className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 group justify-center sm:justify-start"
                    >
                      <FaChevronRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-500"
                      />
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 group justify-center sm:justify-start"
                    >
                      <FaChevronRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-500"
                      />
                      Careers
                    </a>
                  </li>
                </ul>
              </div>

              {/* Services - Mobile Centered */}
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-4 sm:mb-6 relative inline-block">
                  SERVICES
                  <span className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:transform-none w-10 h-0.5 bg-red-500 rounded-full"></span>
                </h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  {[
                    "Subscriptions",
                    "Membership Plans",
                    "Business Partnerships",
                    "Career Opportunities",
                  ].map((item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 group justify-center sm:justify-start"
                      >
                        <FaChevronRight
                          size={10}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-500"
                        />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Publications - Mobile Centered */}
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-4 sm:mb-6 relative inline-block">
                  PUBLICATIONS
                  <span className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:transform-none w-10 h-0.5 bg-red-500 rounded-full"></span>
                </h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  {["Weekly Magazine", "Monthly Magazine"].map((item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 group justify-center sm:justify-start"
                      >
                        <FaChevronRight
                          size={10}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-500"
                        />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

{/* Social Icons */}
{/* Social Icons */}
<div className="mt-6 sm:mt-8">
  <h4 className="font-serif text-gray-900 font-bold text-xl sm:text-2xl mb-4 sm:mb-5 text-center sm:text-left">
    Connect with us
  </h4>

  <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4">
    {[
      { Icon: FaFacebookF, bg: "#4267B2", label: "Facebook" },
      {
        Icon: FaInstagram,
        bg: "linear-gradient(135deg, #405DE6, #833AB4, #FD1D1D, #FCAF45)",
        label: "Instagram",
      },
      { Icon: FaLinkedinIn, bg: "#0A66C2", label: "LinkedIn" },
      { Icon: FaYoutube, bg: "#FF0000", label: "YouTube" },
      { Icon: FaXTwitter, bg: "#000000", label: "X (Twitter)" },
    ].map(({ Icon, bg, label }, index) => (
      <motion.a
        key={index}
        href="#"
        aria-label={label}
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.2 }}
      className="
  w-7 h-7
  sm:w-8 sm:h-8
  rounded-full
  flex items-center justify-center
  text-white
  shadow-sm
  flex-shrink-0
"
        style={{ background: bg }}
      >
       <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
      </motion.a>
    ))}
  </div>
</div>




              </div>

              {/* Contact & Office Hours - Mobile Centered */}
              <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
                <h3 className="font-serif text-gray-900 font-bold text-base sm:text-lg tracking-wide mb-4 sm:mb-6 relative inline-block">
                  CONTACT US
                  <span className="absolute -bottom-2 left-1/2 sm:left-0 transform -translate-x-1/2 sm:transform-none w-10 h-0.5 bg-red-500 rounded-full"></span>
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  {/* Phone */}
                  <div className="flex items-center sm:items-start gap-3 group justify-center sm:justify-start">
                    <FaPhone size={16} className="text-red-500 mt-0.5 group-hover:scale-110 transition-transform flex-shrink-0" />
                    <a
                      href="tel:+911205162126"
                      className="text-xs sm:text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors break-all"
                    >
                      +91-120-5162126
                    </a>
                  </div>

                  {/* Address */}
                  <div className="flex items-center sm:items-start gap-3 group justify-center sm:justify-start">
                    <FaMapPin size={16} className="text-red-500 mt-0.5 group-hover:scale-110 transition-transform flex-shrink-0" />
                    <address className="text-xs sm:text-sm text-gray-600 leading-relaxed not-italic text-center sm:text-left">
                      <p className="font-semibold text-gray-800">Tresub Media Pvt. Ltd.</p>
                      <p>Gaur City Mall, 14th Floor</p>
                      <p>Office No. 14130, 14130-A</p>
                      <p>Sector 4, Greater Noida – 201301</p>
                      <p>Uttar Pradesh, India</p>
                    </address>
                  </div>

                  {/* Emails */}
                  <div className="flex items-center sm:items-start gap-3 group justify-center sm:justify-start">
                    <FaEnvelope size={16} className="text-red-500 mt-0.5 group-hover:scale-110 transition-transform flex-shrink-0" />
                    <div className="text-xs sm:text-sm text-center sm:text-left">
                      <a
                        href="mailto:neha@electricalmirror.net"
                        className="text-gray-600 hover:text-gray-900 transition-colors block font-medium break-all"
                      >
                        neha@electricalmirror.net
                      </a>
                      <a
                        href="mailto:neha@constructionmirror.com"
                        className="text-gray-600 hover:text-gray-900 transition-colors block mt-1 font-medium break-all"
                      >
                        neha@constructionmirror.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                  <div className="flex items-center sm:items-start gap-3 justify-center sm:justify-start">
                    <FaClock size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 tracking-wide">OFFICE HOURS</p>
                      <p className="text-xs sm:text-sm text-gray-500">
                        Monday – Saturday <br />
                        10:30 AM – 7:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar - Mobile Centered */}
          <div className="border-t border-gray-200 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 md:py-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                <p className="text-gray-500 text-center sm:text-left">
                  &copy; {currentYear} <span className="font-serif text-gray-700 font-semibold">Tresub Media</span>. All rights reserved.
                </p>
                <div className="flex items-center gap-4 sm:gap-6 text-gray-500 font-medium flex-wrap justify-center">
                  <Link
                    to="/privacy-policy"
                    className="hover:text-gray-900 transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms-and-conditions"
                    className="hover:text-gray-900 transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    Sitemap
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  export default Footer;