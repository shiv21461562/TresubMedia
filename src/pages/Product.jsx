import { useEffect, useRef, useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import heroBG4 from "../assets/finalBG3.png";
import { BookOpen, Laptop, Mail, Megaphone } from "lucide-react";
import productBG from "../assets/productBG7.png";

const products = [
  {
    title: "Renewable Mirror",
    image: "/weblogo/RM.png",
    description:
      "India's leading renewable energy magazine covering Solar, Wind, Green Hydrogen, Battery Storage, EV, and Sustainability.",
    website: "https://renewablemirror.com",
    tag: "Renewable Energy",
  },
  {
    title: "Electrical Mirror",
    image: "/weblogo/EM.webp",
    description:
      "Latest updates from the Electrical, Power, Smart Grid, Automation and Energy sectors.",
    website: "https://electricalmirror.net",
    tag: "Power & Automation",
  },
  {
    title: "Construction Mirror",
    image: "/weblogo/cm.png",
    description:
      "Infrastructure, Construction Equipment, Building Materials and Real Estate Industry News.",
    website: "https://constructionmirror.com",
    tag: "Infrastructure",
  },
];

const features = [
  {
    icon: BookOpen,
    title: "Magazines",
    desc: "In-depth coverage of renewable energy, electrical and construction industries.",
  },
  {
    icon: Laptop,
    title: "Digital Platforms",
    desc: "Real-time news, updates and insights at your fingertips.",
  },
  {
    icon: Mail,
    title: "Newsletters",
    desc: "Curated stories and expert opinions delivered to your inbox.",
  },
  {
    icon: Megaphone,
    title: "Events & Webinars",
    desc: "Industry conferences and webinars that connect and create opportunities.",
  },
];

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
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function ProductCard({ item, index }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`group relative bg-[#0b0f19] rounded-2xl overflow-hidden
border border-yellow-500/60
shadow-[0_0_20px_rgba(234,179,8,0.08)]
hover:border-yellow-400
hover:shadow-[0_0_35px_rgba(234,179,8,0.25)]
transition-all duration-700 ease-out hover:-translate-y-2
${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      {/* Logo / Image */}
      <div className="relative h-48 sm:h-56 flex items-center justify-center bg-[#0b0f19] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain p-6 sm:p-8 transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-red-600 text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 sm:px-3 sm:py-1 rounded-full tracking-wide shadow-md shadow-red-900/40">
          {item.tag}
        </span>
      </div>

      {/* Red accent line that grows on hover */}
      <div className="h-[2px] w-full bg-red-700/60 group-hover:bg-red-500 transition-colors duration-500" />

      <div className="p-5 sm:p-7 relative z-10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-red-500 transition-colors duration-300">
          {item.title}
        </h2>

        <p className="text-sm sm:text-base text-gray-400 leading-6 sm:leading-7 mb-4 sm:mb-6">
          {item.description}
        </p>

        <a
          href={item.website}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-red-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base
            hover:bg-red-700 hover:gap-3 transition-all duration-300 shadow-md shadow-red-900/40 hover:shadow-red-500/40"
        >
          Visit Website
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </div>
  );
}

function ProductsIntro({ loaded }) {
  return (
    <section className="relative w-full min-h-[500px] sm:min-h-[550px] md:min-h-[600px] lg:min-h-[650px] bg-black overflow-hidden">
      {/* Background Image - Responsive with dark overlay on mobile */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-end">
        <img
          src={productBG}
          alt="Tresub Media Products"
          className="h-full w-auto object-contain opacity-100 mr-0 sm:mr-2 md:mr-4 lg:mr-8"
        />
        {/* Dark overlay - darker on mobile */}
        <div className="absolute inset-0 bg-black/85 sm:bg-black/40 md:bg-black/20 lg:bg-transparent" />
      </div>

      {/* Content - Responsive with bottom padding on mobile */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-16 flex items-end sm:items-center min-h-[500px] sm:min-h-[550px] md:min-h-[600px] lg:min-h-[650px] pt-28 sm:pt-16 md:pt-20 lg:pt-24 pb-8 sm:pb-0">
        <div className="max-w-full sm:max-w-xl lg:max-w-[550px] text-left">
          {/* OUR PRODUCTS */}
          <span
            className={`inline-block bg-red-600 text-white text-[10px] sm:text-xs font-bold tracking-[0.18em] px-4 sm:px-5 py-2 sm:py-2.5 rounded-md
            transition-all duration-700
            ${
              loaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            OUR PRODUCTS
          </span>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
            className={`mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]
            transition-all duration-700 delay-150
            ${
              loaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            News.
            <br />
            Insights.
            <br />
            <span className="text-red-500">Impact.</span>
          </h1>

          {/* Description */}
          <p
            className={`mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-full sm:max-w-lg
            transition-all duration-700 delay-300
            ${
              loaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            Tresub Media delivers trusted journalism and industry intelligence
            through diverse platforms that inform, engage and empower
            professionals across sectors.
          </p>

          {/* Divider */}
          <div
            className={`mt-5 sm:mt-7 w-16 sm:w-20 h-1 bg-red-600 rounded-full
            transition-all duration-700 delay-400
            ${
              loaded
                ? "opacity-100 scale-x-100"
                : "opacity-0 scale-x-0 origin-left"
            }`}
          />

          {/* Feature list - Responsive */}
          <div
            className={`mt-5 sm:mt-7 space-y-3 sm:space-y-4 pb-4 sm:pb-0
            transition-all duration-700 delay-500
            ${
              loaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start sm:items-center gap-3 sm:gap-4"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-red-600 text-white shadow-lg shadow-red-900/30">
                  <Icon size={16} sm:size={19} strokeWidth={2} />
                </span>

                <div>
                  <h3 className="font-semibold text-white text-sm sm:text-base">
                    {title}
                  </h3>

                  <p className="mt-0.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      {/* Google Font */}
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap");
      `}</style>
    </section>
  );
}

export default function Product() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <>
      <Navbar />

      {/* OUR PRODUCTS INTRO SECTION */}
      <ProductsIntro loaded={loaded} />

      {/* PRODUCTS SECTION — dark theme matching reference */}
      <section
        id="publications"
        className="bg-black py-12 sm:py-16 md:py-24 relative overflow-hidden"
      >
        {/* subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] lg:w-[900px] h-[400px] sm:h-[600px] md:h-[800px] lg:h-[900px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <span className="text-red-500 font-semibold tracking-[0.2em] text-[10px] sm:text-sm uppercase">
              Our Publications
            </span>
            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Trusted <span className="text-red-600">Across</span> Industries
            </h2>
            <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto px-4 sm:px-0">
              Tresub Media Hub connects professionals through industry-leading
              publications covering Renewable Energy, Electrical and
              Construction sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            {products.map((item, index) => (
              <ProductCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}