import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import heroImage from "../assets/aboutHero.png";
import { ArrowRight, PlayCircle } from "lucide-react";
import aboutImg from "../assets/aboutCard.png";
import {
  CheckCircle2,
  Newspaper,
  Globe2,
  ShieldCheck,
  TrendingUp,
  Target,
  Compass,
  Layers,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

const features = [
  {
    icon: Newspaper,
    title: "Trusted Journalism",
    desc: "Delivering authentic, unbiased and fact-based reporting.",
  },
  {
    icon: Globe2,
    title: "Industry Coverage",
    desc: "Renewable Energy, Business, Technology and Infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Information",
    desc: "Research-driven content trusted by professionals.",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    desc: "Helping businesses stay ahead with industry updates.",
  },
];

const coreValues = [
  {
    title: "Industry Focus",
    text: "We build for specific industries, not a general audience",
  },
  {
    title: "Credibility",
    text: "We present businesses and information accurately and professionally",
  },
  {
    title: "Connection",
    text: "We prioritise real business relationships over passive visibility",
  },
  {
    title: "Professionalism",
    text: "We operate to a consistent, high standard across every brand and event",
  },
];

const whyTresub = [
  "A connected ecosystem across three important industries",
  "Media and events working together, not in isolation",
  "Dedicated, industry-specific platforms rather than generic coverage",
  "A straightforward, professional approach to business engagement",
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// ================= FLIP CARD COMPONENT =================
function FlipCard({ icon, title, channel, description, tag }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      className="h-[320px] perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-700 transform-style-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ 
          duration: 0.7, 
          ease: [0.34, 1.56, 0.64, 1],
          type: "spring",
          stiffness: 200,
          damping: 20
        }}
      >
        {/* ================= FRONT SIDE ================= */}
        <div
          className="
            absolute
            w-full
            h-full
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-7
            shadow-md
            backface-hidden
            overflow-hidden
            hover:shadow-xl
            transition-shadow
            duration-300
          "
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              {icon}
            </div>

            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
              {channel}
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-bold text-gray-900">{title}</h3>

          <p className="mt-3 text-sm text-gray-500 leading-6">
            {description}
          </p>

          <div className="absolute bottom-7 left-7 right-7 flex items-center gap-2 text-sm font-semibold text-red-600">
            {tag}
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>

          {/* Decorative line */}
          <div className="absolute bottom-16 left-7 right-7 h-px bg-gradient-to-r from-red-200 to-transparent opacity-50"></div>
        </div>

        {/* ================= BACK SIDE (Dark Background) ================= */}
        <div
          className="
            absolute
            w-full
            h-full
            rounded-2xl
            bg-gradient-to-br
            from-[#07111f]
            via-[#0a1a2e]
            to-[#07111f]
            p-7
            shadow-2xl
            backface-hidden
            rotate-y-180
            overflow-hidden
            border
            border-red-500/20
          "
        >
          {/* Animated background elements */}
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-red-600/5 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-red-600/5 blur-3xl"></div>
          
          <div className="flex flex-col h-full items-center justify-center text-center relative z-10">
            {/* Icon with glow */}
            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5 relative">
              <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-pulse"></div>
              <div className="relative z-10">{icon}</div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>

            <div className="w-12 h-0.5 bg-red-500 mb-4"></div>

            <p className="text-sm text-gray-300 leading-relaxed">
              {description}
            </p>

            <motion.button
              type="button"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px -10px rgba(239, 68, 68, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              className="
                mt-6
                rounded-full
                bg-gradient-to-r
                from-red-600
                to-red-500
                px-7
                py-3
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:shadow-lg
                hover:shadow-red-500/25
                relative
                overflow-hidden
              "
            >
              <span className="relative z-10">Learn More →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>

            <p className="mt-3 text-xs text-gray-500">
              Flip to explore
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [aboutRef, aboutInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [imageRef, imageInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [ecosystemRef, ecosystemInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen flex items-center bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              ref={heroRef}
              variants={staggerContainer}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
            >
              <motion.h1
                variants={fadeInUp}
                className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900"
              >
                Stay Ahead With
                <span className="block text-red-600">Breaking News</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="mt-6 text-lg text-gray-700 leading-8 max-w-xl"
              >
                Tresub Media is an industry media and events company built
                around a simple idea: businesses grow when they can be seen,
                heard and connected within their industry. We bring this to life
                through specialised media brands and business-focused event
                platforms.
              </motion.p>

              {/* Buttons */}
              <motion.div
                variants={fadeInUp}
                className="mt-10 flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 rounded-3xl bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center gap-2 transition"
                >
                  Read Latest News
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 rounded-3xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-900 font-semibold flex items-center gap-2 transition"
                >
                  <PlayCircle size={18} />
                  Watch Stories
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >
              <img
                src={heroImage}
                alt="News"
                className="w-full max-w-2xl object-contain rounded-2xl"
              />

              <div className="absolute bottom-10 right-0 bg-white rounded-2xl shadow-xl px-5 py-4 border border-gray-100">
                <p className="text-2xl font-bold text-gray-900">100+</p>
                <p className="text-gray-600 text-sm">Daily Articles</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* WHAT WE DO SECTION - CENTERED WITH FLIP CARDS */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="relative py-20 bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Heading - Centered */}
          <motion.div 
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              What We Do
            </motion.span>

            <motion.h2
              variants={fadeInUp}
              className="mt-5 text-3xl md:text-4xl font-bold text-gray-900 leading-tight"
            >
              Building Visibility.
              <span className="text-red-600"> Creating Connections.</span>
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="mt-5 text-base text-gray-600 leading-7 max-w-2xl mx-auto"
            >
              We help industry businesses build visibility and business
              relationships through two complementary channels: media, which
              builds ongoing presence and credibility, and events, which create
              direct, in-person business engagement.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="mt-3 text-base text-gray-500 leading-7 max-w-2xl mx-auto"
            >
              Both are designed around the specific needs of the electrical,
              renewable energy and construction industries.
            </motion.p>
          </motion.div>

          {/* Two Channels - Flip Cards */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {/* Media Flip Card */}
            <FlipCard
              icon={<Newspaper size={22} className="text-red-600" />}
              title="Media"
              channel="Channel 01"
              description="Build an ongoing presence through credible, specialised media platforms that keep your brand visible and connected with the right industry audience."
              tag="Ongoing Visibility"
            />

            {/* Events Flip Card */}
            <FlipCard
              icon={<Globe2 size={22} className="text-red-600" />}
              title="Events"
              channel="Channel 02"
              description="Create direct, in-person business engagement through industry-focused events built for networking, knowledge exchange and meaningful business relationships."
              tag="Direct Engagement"
            />
          </motion.div>

          {/* Industries - Centered */}
          <motion.div 
            variants={fadeInUp}
            className="mt-9 pt-6 border-t border-gray-100 max-w-5xl mx-auto"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-gray-400 mb-4 text-center">
              Industries We Serve
            </p>

            <div className="flex flex-wrap gap-2.5 justify-center">
              {["Electrical", "Renewable Energy", "Construction"].map(
                (industry, index) => (
                  <motion.span
                    key={industry}
                    variants={fadeInUp}
                    custom={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-xs font-medium text-gray-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-all duration-300 cursor-default"
                  >
                    {industry}
                  </motion.span>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        ref={aboutRef}
        initial="hidden"
        animate={aboutInView ? "visible" : "hidden"}
        className="py-24 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div variants={fadeInLeft} className="order-2 lg:order-1">
              <motion.span
                variants={fadeInUp}
                className="inline-flex px-4 py-1.5 rounded-full bg-red-50 text-red-600 border border-red-200 text-xs font-semibold tracking-wide uppercase"
              >
                Who We Are
              </motion.span>

              <motion.h2
                variants={fadeInUp}
                className="mt-6 text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
              >
                Empowering Industries
                <br />
                Through <span className="text-red-600">Trusted Journalism</span>
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="mt-6 text-base leading-7 text-gray-700 max-w-xl"
              >
                Tresub Media is the parent company behind Electrical Mirror,
                Renewable Mirror and Construction Mirror — three media brands,
                each dedicated to a specific industry — and ETES, PowerPax and
                RePax India — three event platforms serving the electrical,
                power and renewable energy sectors. Together, these brands and
                events form one connected business ecosystem.
              </motion.p>

              {/* CTA Button */}
              <motion.button
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 bg-red-600  text-white px-7 py-3.5 rounded-3xl flex items-center gap-2 transition-all duration-300 shadow-lg shadow-red-200 text-sm font-medium"
              >
                Explore Publications
              </motion.button>
            </motion.div>

            {/* Right Image */}
            <motion.div
              ref={imageRef}
              variants={fadeInRight}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                {/* Decorative background elements */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={imageInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute -top-8 -right-8 w-40 h-40 rounded-3xl bg-red-100/50 -z-10"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={imageInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-red-50 -z-10"
                />

                {/* Main Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl"
                >
                  <motion.img
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={imageInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    src={aboutImg}
                    alt="Tresub Media"
                    className="w-full h-auto max-h-[500px] object-contain object-center"
                  />

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </motion.div>

                {/* Experience Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={imageInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl px-5 py-3.5 border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <motion.h2
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={imageInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.8, duration: 0.3 }}
                        className="text-3xl font-bold text-red-600 leading-none"
                      >
                        15+
                      </motion.h2>
                      <p className="text-gray-500 text-xs font-medium mt-1">
                        Years of Excellence
                      </p>
                    </div>
                    <div className="w-px h-10 bg-gray-200"></div>
                    <div className="text-left">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                        Industry
                      </p>
                      <p className="text-sm font-semibold text-gray-700">
                        Experience
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Top-right floating badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={imageInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg px-4 py-2.5 border border-gray-100 hidden lg:block"
                >
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-green-400"
                    />
                    <span className="text-xs font-medium text-gray-700">
                      Trusted Source
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Ecosystem / Vision / Mission / Values Section */}
      <motion.section
        ref={ecosystemRef}
        initial="hidden"
        animate={ecosystemInView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="py-24 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.span
            variants={fadeInUp}
            className="inline-flex px-4 py-1.5 rounded-full bg-red-50 text-red-600 border border-red-200 text-xs font-semibold tracking-wide uppercase"
          >
            The Bigger Picture
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="mt-6 text-3xl lg:text-4xl font-bold text-gray-900 leading-tight max-w-2xl"
          >
            Our Ecosystem, Vision
            <span className="text-red-600"> &amp; Values</span>
          </motion.h2>

          {/* Ecosystem + Vision + Mission grid */}
          <div className="mt-14 grid lg:grid-cols-3 gap-8">
            {/* Ecosystem */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50/60 p-8 transition-all duration-500 hover:shadow-2xl"
            >
              <span className="absolute inset-0 bg-[#07111f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-red-50 group-hover:bg-red-500/10 flex items-center justify-center transition-colors duration-500">
                  <Layers size={22} className="text-red-600 group-hover:text-red-500 transition-colors duration-500" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
                  Our Ecosystem
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-gray-700 group-hover:text-gray-300 leading-6 transition-colors duration-500">
                  <li>
                    <span className="font-semibold text-gray-900 group-hover:text-white transition-colors duration-500">
                      Media Brands:
                    </span>{" "}
                    Electrical Mirror, Renewable Mirror, Construction Mirror
                  </li>
                  <li>
                    <span className="font-semibold text-gray-900 group-hover:text-white transition-colors duration-500">
                      Event Platforms:
                    </span>{" "}
                    ETES, PowerPax, RePax India
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50/60 p-8 transition-all duration-500 hover:shadow-2xl"
            >
              <span className="absolute inset-0 bg-[#07111f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-red-50 group-hover:bg-red-500/10 flex items-center justify-center transition-colors duration-500">
                  <Compass size={22} className="text-red-600 group-hover:text-red-500 transition-colors duration-500" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
                  Vision
                </h3>
                <p className="mt-4 text-sm text-gray-700 group-hover:text-gray-300 leading-6 transition-colors duration-500">
                  To be a trusted connector within the industries we serve —
                  bringing businesses, professionals and ideas together through
                  media and events.
                </p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50/60 p-8 transition-all duration-500 hover:shadow-2xl"
            >
              <span className="absolute inset-0 bg-[#07111f] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></span>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-red-50 group-hover:bg-red-500/10 flex items-center justify-center transition-colors duration-500">
                  <Target size={22} className="text-red-600 group-hover:text-red-500 transition-colors duration-500" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
                  Mission
                </h3>
                <p className="mt-4 text-sm text-gray-700 group-hover:text-gray-300 leading-6 transition-colors duration-500">
                  To build specialised media platforms and event experiences that
                  give industry businesses meaningful ways to reach their
                  audience, showcase their work and form valuable business
                  relationships.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Core Values + Why Tresub Media */}
          <div className="mt-8 grid lg:grid-cols-2 gap-8">
            {/* Core Values */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-gray-100 p-8 transition-all duration-300 hover:shadow-xl"
            >
              <h3 className="text-xl font-bold text-gray-900">Core Values</h3>
              <div className="mt-6 space-y-5">
                {coreValues.map((value, index) => (
                  <motion.div 
                    key={index} 
                    className="flex gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CheckCircle2
                      size={18}
                      className="text-red-600 shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-gray-700 leading-6">
                      <span className="font-semibold text-gray-900">
                        {value.title}
                      </span>{" "}
                      — {value.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Why Tresub Media */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-[#07111f] p-8 transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-red-500" />
                <h3 className="text-xl font-bold text-white">
                  Why Tresub Media
                </h3>
              </div>
              <div className="mt-6 space-y-5">
                {whyTresub.map((point, index) => (
                  <motion.div 
                    key={index} 
                    className="flex gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CheckCircle2
                      size={18}
                      className="text-red-500 shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-gray-300 leading-6">{point}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-[#07111f] py-24"
      >
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-semibold"
          >
            Join Our Community
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-4xl md:text-5xl font-bold text-white"
          >
            Stay Updated With
            <span className="text-red-500"> Trusted News</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-gray-300 max-w-2xl mx-auto leading-8"
          >
            Get breaking news, renewable energy insights, business trends and
            exclusive industry updates delivered with speed and accuracy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/contact"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}

export default Hero;