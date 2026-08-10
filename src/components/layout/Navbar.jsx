import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo/Tresub-Logo.webp";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/about" },
  { name: "Brands", path: "/product" },
    { name: "Events", path: "/events" },

  { name: "CONTACT", path: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [hovered, setHovered] = useState(null);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-3 items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 justify-self-start"
          >
            <img
              src={logo}
              alt="Tresub Media"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu - centered */}
          <nav className="hidden md:flex items-center justify-center gap-1 justify-self-center">
            {navLinks.slice(0, -1).map((item) => {
              const isActive = location.pathname === item.path;
              const isHovered = hovered === item.name;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onMouseEnter={() => setHovered(item.name)}
                  onMouseLeave={() => setHovered(null)}
                  className="relative px-4 py-2 mx-0.5 group/link"
                >
                  {/* Pill background on hover */}
                  <span
                    className={`absolute inset-0 rounded-full bg-gray-100 transition-all duration-300 ease-out ${
                      isHovered && !isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-90"
                    }`}
                  />

                  <span
                    className={`relative z-10 text-[12px] uppercase tracking-[0.08em] font-bold font-['Poppins',sans-serif] transition-colors duration-300 ${
                      isActive
                        ? "text-red-600"
                        : "text-gray-700 group-hover/link:text-gray-950"
                    }`}
                  >
                    {item.name}
                  </span>

                  {/* Active / hover underline */}
                  <span
                    className={`absolute left-4 right-4 -bottom-0.5 h-[2px] bg-red-600 rounded-full origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover/link:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Contact Button - Right Side */}
       <div className="hidden md:flex items-center justify-end justify-self-end overflow-visible">
  <Link
    to="/contact"
    className="relative inline-block group overflow-visible"
  >
    <button
      className="relative px-7 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white text-[12px] uppercase tracking-[0.08em] font-bold font-['Poppins',sans-serif] rounded-xl shadow-lg shadow-red-600/20 transition-all duration-300 hover:scale-105 cursor-pointer flex items-center gap-2"
    >
      <span>Contact</span>
    </button>
  </Link>
</div>

          {/* Mobile Button */}
          <button
            className="md:hidden justify-self-end relative flex items-center justify-center w-8 h-8 rounded-full text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className="relative w-[18px] h-[18px]">
              <Menu
                size={18}
                strokeWidth={2.2}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <X
                size={18}
                strokeWidth={2.2}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col py-2">
          {navLinks.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => {
                  setIsOpen(false);
                }}
                className={`relative mx-3 my-0.5 px-4 py-2.5 rounded-xl transition-colors duration-300 font-['Poppins',sans-serif] tracking-[0.08em] text-[11.5px] font-semibold uppercase flex items-center gap-3 ${
                  isActive
                    ? "text-red-600 bg-red-50"
                    : "text-gray-700 hover:text-gray-950 hover:bg-gray-50"
                }`}
                style={{
                  transitionDelay: isOpen ? `${index * 40}ms` : "0ms",
                  transform: isOpen ? "translateX(0)" : "translateX(-8px)",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                    isActive ? "bg-red-500" : "bg-gray-300"
                  }`}
                />
                {item.name}
                {isActive && (
                  <span className="ml-auto text-red-500 text-base leading-none">
                    →
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
