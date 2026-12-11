
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  HardHat,
  Leaf,
  Megaphone,
  Network,
  Pause,
  Play,
  Sun,
  Zap,
} from "lucide-react";

/* ---------------------------------------------------------------
   Content
---------------------------------------------------------------- */
const DURATION = 2000;

const tabs = [

{
  id: "overview",
  label: "RE-PAX India",
  icon: Sun,
  dot: "bg-red-500",
  tag: "Solar Summit & Awards",

  title: "Powering Connections. Accelerating The Energy Transition.",

  description:
    "RE-PAX India is a dynamic platform bringing together renewable energy leaders, solar manufacturers, EPC companies, technology innovators and industry professionals. Through conferences, exhibitions and leadership awards, it creates opportunities for knowledge sharing, business growth and meaningful industry connections.",

  points: [
    "Solar Summit & Industry Conference",
    "Renewable Energy Exhibition",
    "Industry Leadership Awards",
    "Business Networking & Partnerships",
  ],

  cta: "Explore RE-PAX India",
  href: "https://www.repaxindia.com/",

  image: "/explore/repax.png",
},

  {
    id: "electrical",
    label: "Electrical Mirror",
    icon: Zap,
    dot: "bg-amber-400",
    tag: "Media Brand",
    title: "Electrical Mirror",
    description:
      "A monthly magazine for India's electrical and power industry, delivering the latest news, insightful articles and in-depth interviews.",
    points: [
      "Latest industry news",
      "Insightful articles",
      "In-depth interviews",
      "Monthly editions",
    ],
    cta: "Visit Electrical Mirror",
    href: "https://electricalmirror.net",
    image: "/explore/electrical-mirror.webp",
  },
  {
    id: "renewable",
    label: "Renewable Mirror",
    icon: Leaf,
    dot: "bg-emerald-400",
    tag: "Media Brand",
    title: "Renewable Mirror",
    description:
      "A monthly magazine for India's renewable energy sector, built to deliver credible insights, amplify industry voices and foster informed dialogue.",
    points: [
      "Credible industry insights",
      "Interviews and industry voices",
      "Technical articles and company features",
      "Monthly editions",
    ],
    cta: "Visit Renewable Mirror",
    href: "https://renewablemirror.com",
    image: "/explore/renewable-mirror.webp",
  },
  {
    id: "construction",
    label: "Construction Mirror",
    icon: HardHat,
    dot: "bg-orange-400",
    tag: "Media Brand",
    title: "Construction Mirror",
    description:
      "India's monthly magazine on construction equipment and infrastructure, covering the people and developments shaping the industry.",
    points: [
      "Expert interviews",
      "Engineering and technology",
      "Funding and regulations",
      "Labour laws and sustainability",
    ],
    cta: "Visit Construction Mirror",
    href: "https://constructionmirror.com",
    image: "/explore/construction-mirror.webp",
  },
  {
    id: "events",
    label: "Event Platforms",
    icon: CalendarDays,
    dot: "bg-sky-400",
    tag: "Events",
    title: "Our Event Platforms",
    description:
      "Platforms created for industry engagement, networking and business development.",
    points: [
      "ETES",
      "PowerPax",
      "RePax India",
      "Industry engagement and networking",
    ],
    cta: "Explore Events",
    to: "/events",
    image: "/explore/events.webp",
  },
  {
    id: "engage",
    label: "Business Engagement",
    icon: Megaphone,
    dot: "bg-violet-400",
    tag: "Work With Us",
    title: "Business Engagement",
    description:
      "There are several ways for businesses to engage with our ecosystem, across both media and events.",
    points: ["Advertising", "Sponsorships", "Exhibitions", "Partnerships"],
    cta: "Partner With Us",
    to: "/contact",
    image: "/explore/business-engagement.webp",
  },
];

const ease = [0.22, 1, 0.36, 1];

/* ---------------------------------------------------------------
   Image
---------------------------------------------------------------- */
function TabImage({ src, alt, Icon }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#14305f] to-[#0a1830]">
        <Icon size={64} strokeWidth={1.2} className="text-white/25" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

/* ---------------------------------------------------------------
   CTA
---------------------------------------------------------------- */
function CtaLink({ tab }) {
  const className =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-[#f01a26] to-[#d0050f] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#e10613]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#e10613]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
      />

      <span className="relative">{tab.cta}</span>

      {tab.href ? (
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : (
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="relative transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  return tab.href ? (
    <a
      href={tab.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {inner}
    </a>
  ) : (
    <Link to={tab.to} className={className}>
      {inner}
    </Link>
  );
}

/* ---------------------------------------------------------------
   Main Component
---------------------------------------------------------------- */
function TresubShowcase() {
  const reduce = useReducedMotion();

  const rootRef = useRef(null);
  const tabsRef = useRef(null);
  const btnRefs = useRef([]);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(false);

  const inView = useInView(rootRef, { amount: 0.2 });

  // Hover par auto-slide pause, mouse leave par resume.
  const running = inView && !paused && !hoveredTab;

  const tab = tabs[active];
  const ActiveIcon = tab.icon;

  // Change active tab
  const goTo = (i) => {
    setActive(i);

    const wrap = tabsRef.current;
    const el = btnRefs.current[i];

    if (wrap && el && wrap.scrollWidth > wrap.clientWidth) {
      wrap.scrollTo({
        left:
          el.offsetLeft -
          (wrap.clientWidth - el.clientWidth) / 2,
        behavior: "smooth",
      });
    }
  };

  // Automatic next slide
  const next = () => {
    if (!running) return;

    setActive((prev) => (prev + 1) % tabs.length);
  };

  // Mouse spotlight
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--mx",
      `${e.clientX - r.left}px`
    );

    e.currentTarget.style.setProperty(
      "--my",
      `${e.clientY - r.top}px`
    );
  };

  // Keyboard navigation
  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;

    e.preventDefault();

    const n =
      e.key === "ArrowRight"
        ? (active + 1) % tabs.length
        : (active - 1 + tabs.length) % tabs.length;

    goTo(n);
    btnRefs.current[n]?.focus();
  };

  /* Animation variants */
  const panel = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.07,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.22 },
    },
  };

  const imageV = {
    hidden: {
      opacity: 0,
      x: reduce ? 0 : -28,
      scale: reduce ? 1 : 0.97,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.7, ease },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease },
    },
  };

  const barStyle = {
    animationDuration: `${DURATION}ms`,
    animationPlayState: running ? "running" : "paused",
  };

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <motion.div
        ref={rootRef}
        initial={{ opacity: 0, y: reduce ? 0 : 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease }}
        className="mx-auto max-w-[1180px]"
      >
        {/* BIG CARD */}
        <div className="rounded-[1.75rem] bg-gradient-to-br from-[#e10613]/70 via-white/10 to-sky-400/50 p-px shadow-[0_30px_80px_-40px_rgba(7,21,47,0.8)]">
          <div
            onMouseMove={handleMove}
            className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-[#07152f]"
          >
            {/* Mouse spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(460px circle at var(--mx, 25%) var(--my, 20%), rgba(255,255,255,0.07), transparent 65%)",
              }}
            />

            {/* Background glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#e10613]/15 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl"
            />

            {/* Dotted background removed */}

            <div className="relative min-h-[540px] p-5 pb-9 sm:p-8 sm:pb-11 lg:min-h-[480px] lg:p-10 lg:pb-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  id={`panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${tab.id}`}
                  variants={panel}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative isolate grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12"
                >
                  {/* Image */}
                  <motion.div
                    variants={imageV}
                    className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-[#0d1d3d] shadow-2xl shadow-black/30 ring-1 ring-white/5 [&_img]:transition-transform [&_img]:duration-700 hover:[&_img]:scale-105"
                  >
                    <TabImage
                      src={tab.image}
                      alt={tab.title}
                      Icon={ActiveIcon}
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07152f]/60 via-transparent to-transparent" />
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10">
                    <motion.span
                      variants={item}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${tab.dot}`}
                      />
                      {tab.tag}
                    </motion.span>

                    <motion.p
                      variants={item}
                      role="heading"
                      aria-level={2}
                      className="mt-5 font-[Poppins] text-[1.7rem] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.2rem]"
                    >
                      {tab.title}
                    </motion.p>

                    <motion.p
                      variants={item}
                      className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-[15px]"
                    >
                      {tab.description}
                    </motion.p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {tab.points.map((point) => (
                        <motion.li
                          key={point}
                          variants={item}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white/90 backdrop-blur-sm sm:text-[14px]"
                        >
                          <CheckCircle2
                            size={18}
                            aria-hidden="true"
                            className="shrink-0 text-[#ff4d57]"
                          />
                          {point}
                        </motion.li>
                      ))}
                    </ul>

                    <motion.div variants={item} className="mt-8">
                      <CtaLink tab={tab} />
                    </motion.div>
                  </div>

                  {/* Outline number */}
                  <motion.span
                    variants={item}
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 right-0 -z-10 hidden select-none font-[Poppins] text-[9rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] lg:block"
                  >
                    {String(active + 1).padStart(2, "0")}
                  </motion.span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pause / Play */}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#07152f]/70 text-white/80 backdrop-blur-md transition-colors hover:border-[#e10613] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {paused ? (
                <Play size={14} aria-hidden="true" />
              ) : (
                <Pause size={14} aria-hidden="true" />
              )}
            </button>

            {/* Progress bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1 bg-white/10"
            >
              <span
                key={tab.id}
                onAnimationEnd={next}
                style={barStyle}
                className="sc-fill block h-full bg-gradient-to-r from-[#e10613] to-[#ff4d57]"
              />
            </div>
          </div>
        </div>





        

        {/* TAB CARDS */}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Explore Tresub Media"
          onKeyDown={onKeyDown}
          className="-mx-5 mt-4 flex snap-x gap-3 overflow-x-auto px-5 pb-4 pt-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((t, i) => {
            const Icon = t.icon;
            const isActive = i === active;

            return (
              <button
                key={t.id}
                ref={(el) => (btnRefs.current[i] = el)}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${t.id}`}
                tabIndex={isActive ? 0 : -1}
                onMouseEnter={() => {
                  setActive(i);
                  setHoveredTab(true);
                }}
                onMouseLeave={() => {
                  setHoveredTab(false);
                }}
                onClick={() => goTo(i)}
                className={`relative flex min-w-[140px] shrink-0 snap-center flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl border px-3 py-4 text-center text-[13px] font-semibold leading-tight transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e10613] lg:min-w-0 ${
                  isActive
                    ? "-translate-y-0.5 border-[#e10613] bg-gradient-to-b from-red-50 to-white text-[#07152f] shadow-[0_14px_32px_-14px_rgba(225,6,19,0.5)] ring-1 ring-[#e10613]"
                    : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-red-300 hover:text-[#07152f]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-[#e10613] text-white shadow-lg shadow-[#e10613]/30"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>

                {t.label}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-red-100"
                  >
                    <span
                      key={t.id}
                      style={barStyle}
                      className="sc-fill block h-full bg-[#e10613]"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>









      </motion.div>

      <style>{`
        .sc-fill {
          transform-origin: left;
          animation-name: scFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }

        @keyframes scFill {
          from {
            transform: scaleX(0);
          }

          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
}

export default TresubShowcase;
