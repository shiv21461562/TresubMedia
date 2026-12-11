import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  animate,
} from "framer-motion";
import { Network } from "lucide-react";
import aboutImg from "../../assets/aboutCard.png";

const ease = [0.22, 1, 0.36, 1];

const paragraph =
  "Tresub Media is the parent company behind Electrical Mirror, Renewable Mirror and Construction Mirror — three media brands, each dedicated to a specific industry — and ETES, PowerPax and RePax India — three event platforms serving the electrical, power and renewable energy sectors. Together, these brands and events form one connected business ecosystem.";

/* ---------- small helpers ---------- */

// Heading word that slides up out of a mask
function Reveal({ children, inView, delay = 0, className = "" }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "115%", rotate: 4 }}
        animate={inView ? { y: "0%", rotate: 0 } : {}}
        transition={{ duration: 0.85, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Paragraph word that "lights up" as you scroll
function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

// Number that counts up when visible
function Counter({ to, inView, delay = 0, reduce }) {
  const mv = useMotionValue(reduce ? to : 0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(mv, to, { duration: 1.6, ease: "easeOut", delay });
    return () => controls.stop();
  }, [inView, to, delay, mv, reduce]);
  return <motion.span>{rounded}</motion.span>;
}

/* ---------- main ---------- */

export default function WhoWeAre() {
  const sectionRef = useRef(null);
  const paraRef = useRef(null);
  const imgRef = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  // card grows in as the section enters the screen
  const { scrollYProgress: enter } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });
  const cardScale = useTransform(enter, [0, 1], reduce ? [1, 1] : [0.88, 1]);
  const cardY = useTransform(enter, [0, 1], reduce ? [0, 0] : [90, 0]);
  const cardRadius = useTransform(enter, [0, 1], [72, 36]);

  // whole-section progress (parallax blobs)
  const { scrollYProgress: whole } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const blobY1 = useTransform(whole, [0, 1], reduce ? [0, 0] : [-80, 120]);
  const blobY2 = useTransform(whole, [0, 1], reduce ? [0, 0] : [100, -100]);
  const cardBlobY = useTransform(whole, [0, 1], reduce ? [0, 0] : [-40, 60]);

  // paragraph word-by-word scroll reveal
  const { scrollYProgress: paraProgress } = useScroll({
    target: paraRef,
    offset: ["start 88%", "end 58%"],
  });
  const words = paragraph.split(" ");

  // image parallax
  const { scrollYProgress: imgProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(imgProgress, [0, 1], reduce ? ["0%", "0%"] : ["-9%", "9%"]);
  const imgFrameY = useTransform(imgProgress, [0, 1], reduce ? [0, 0] : [30, -30]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
  };
  const rise = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#07111f] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* dark bg glows (parallax) */}
      <motion.div
        style={{ y: blobY1 }}
        className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-red-600/20 blur-[130px]"
      />
      <motion.div
        style={{ y: blobY2 }}
        className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-sky-500/15 blur-[130px]"
      />

      {/* ---------- WHITE BASE CARD ---------- */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ scale: cardScale, y: cardY, borderRadius: cardRadius }}
        className="relative mx-auto max-w-7xl overflow-hidden bg-white p-6 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] sm:p-10 lg:p-14"
      >
        {/* decorations inside card */}
        <motion.div
          style={{ y: cardBlobY }}
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red-100/80 blur-3xl"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(to bottom left, black, transparent 55%)",
            WebkitMaskImage:
              "linear-gradient(to bottom left, black, transparent 55%)",
          }}
        />

        {/* red line that draws across the top of the card */}
        <motion.span
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
          style={{ originX: 0 }}
          className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-red-600 via-red-400 to-transparent"
        />

        <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ---------- TEXT ---------- */}
          <div className="order-2 lg:order-1">
            {/* Label with lines on both sides */}
            <div className="flex items-center gap-4 sm:gap-5">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, ease, delay: 0.2 }}
                style={{ originX: 1 }}
                className="h-[2px] w-12 bg-[#e50919] sm:w-16"
              />
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                animate={inView ? { opacity: 1, letterSpacing: "0.26em" } : {}}
                transition={{ duration: 0.9, ease, delay: 0.4 }}
                className="whitespace-nowrap text-[11px] font-semibold uppercase text-[#e50919] sm:text-xs"
              >
                Who We Are
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, ease, delay: 0.3 }}
                style={{ originX: 0 }}
                className="h-[2px] w-12 bg-[#e50919] sm:w-16"
              />
            </div>

            {/* heading: two lines, dark + red, word-by-word mask reveal */}
            <hp className="mt-6 font-[Poppins] text-[clamp(1.7rem,3.3vw,2.7rem)] font-bold leading-[1.15] tracking-[-0.045em]">
              <span className="block text-slate-900">
                {["Empowering", "Industries"].map((w, i) => (
                  <span key={w}>
                    <Reveal inView={inView} delay={0.5 + i * 0.1}>
                      {w}
                    </Reveal>{" "}
                  </span>
                ))}
              </span>
              <span className="block text-[#e50919]">
                {["Through", "Trusted", "Journalism"].map((w, i) => (
                  <span key={w}>
                    <Reveal inView={inView} delay={0.7 + i * 0.1}>
                      {w}
                    </Reveal>{" "}
                  </span>
                ))}
              </span>
            </hp>

            {/* red bar under heading */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.9, ease, delay: 1.1 }}
              style={{ originX: 0 }}
              className="mt-6 block h-[3px] w-20 rounded-full bg-[#e50919] sm:w-24"
            />

            {/* paragraph: words light up with scroll */}
            <p
              ref={paraRef}
              className="mt-5 max-w-xl text-[15px] leading-7 text-slate-700 sm:text-base sm:leading-8"
            >
              {reduce
                ? paragraph
                : words.map((w, i) => {
                    const start = (i / words.length) * 0.85;
                    const end = start + 0.15;
                    return (
                      <ScrollWord
                        key={i}
                        progress={paraProgress}
                        range={[start, end]}
                      >
                        {w}
                      </ScrollWord>
                    );
                  })}
            </p>

            {/* counters */}
            <motion.div
              variants={rise}
              className="mt-7 flex items-center gap-6"
            >
              <div>
              
              
              </div>
            
        
            </motion.div>
          </div>

          {/* ---------- IMAGE ---------- */}
          <div className="relative order-1 mx-auto w-full max-w-md sm:max-w-lg lg:order-2 lg:max-w-none">
            {/* offset outline that moves with scroll */}
            <motion.div
              style={{ y: imgFrameY }}
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-red-500/30 sm:translate-x-5 sm:translate-y-5"
            />

            {/* clip-path reveal */}
            <motion.div
              ref={imgRef}
              initial={{ clipPath: "inset(18% 18% 18% 18% round 40px)", opacity: 0 }}
              animate={
                inView
                  ? { clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }
                  : {}
              }
              transition={{ duration: 1.2, ease, delay: 0.3 }}
              className="relative h-[300px] overflow-hidden rounded-3xl bg-slate-100 shadow-[0_25px_60px_-20px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 sm:h-[400px] lg:h-[460px]"
            >
              <motion.img
                style={{ y: imgY }}
                src={aboutImg}
                alt="Tresub Media"
                className="absolute inset-0 h-full w-full scale-[1.2] object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
            </motion.div>

            {/* badge: slides in, then floats */}
            <motion.div
              initial={{ opacity: 0, x: reduce ? 0 : -40, scale: 0.9 }}
              animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 1 }}
              className="absolute -bottom-4 left-3 sm:-left-5"
            >
            
             
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}