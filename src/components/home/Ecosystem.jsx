import { motion } from "framer-motion";

/* ---------------------------------------------------------------
   Content (yahan se text / brands badal sakte ho)
---------------------------------------------------------------- */
const parent = {
  number: "01",
  title: "Tresub Media",
  description:
    "The parent organisation bringing together specialised media brands and business-focused event platforms.",
};

const media = {
  number: "02",
  title: "Our Media Brands",
  description: "Specialised industry media brands, each focused on its own sector.",
  items: [
    { name: "Electrical Mirror", dot: "bg-amber-400" },
    { name: "Renewable Mirror", dot: "bg-emerald-400" },
    { name: "Construction Mirror", dot: "bg-orange-400" },
  ],
};

const events = {
  number: "03",
  title: "Our Event Platforms",
  description:
    "Platforms created for industry engagement, networking and business development.",
  items: [
    { name: "ETES", dot: "bg-sky-400" },
    { name: "PowerPax", dot: "bg-violet-400" },
    { name: "RePax India", dot: "bg-red-500" },
  ],
};

const engagement = {
  number: "04",
  title: "Business Engagement",
  description:
    "The ways businesses engage with our ecosystem.",
  items: ["Advertising", "Sponsorships", "Exhibitions", "Partnerships"],
};

/* ---------------------------------------------------------------
   Animation variants
---------------------------------------------------------------- */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const stepVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ---------------------------------------------------------------
   Small building blocks
---------------------------------------------------------------- */

// Connector line jisme ek laal roshni upar se neeche behti hai
const PulseLine = ({ className = "", delay = 0 }) => (
  <span
    aria-hidden="true"
    className={`block w-px overflow-hidden bg-white/15 ${className}`}
  >
    <span className="eco-pulse" style={{ animationDelay: `${delay}s` }} />
  </span>
);

const Badge = ({ children }) => (
  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-red-500/60 text-[11px] font-bold text-red-400">
    {children}
  </span>
);

const Node = ({ number, title, description, children }) => (
  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left transition-colors duration-300 hover:border-red-500/40 hover:bg-white/[0.07] sm:p-7">
    <div className="flex items-center gap-3">
      <Badge>{number}</Badge>
      <h3 className="text-lg font-semibold text-white sm:text-xl">{title}</h3>
    </div>
    <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
      {description}
    </p>
    {children}
  </div>
);

const BrandPills = ({ items }) => (
  <ul className="mt-5 flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item.name}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/90"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
        {item.name}
      </li>
    ))}
  </ul>
);

/* ---------------------------------------------------------------
   Main component
---------------------------------------------------------------- */
function Ecosystem() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="relative mx-auto max-w-7xl">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16"
        >
          <p className="font-[Poppins] text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111827] sm:text-5xl">
            One Connected
            <br />
            <span className="font-extrabold text-red-600">
              Business Ecosystem
            </span>
          </p>

          <p className="max-w-xl text-sm leading-7 text-gray-600 sm:text-base lg:justify-self-end">
            Tresub Media brings together media and events under one organised
            business ecosystem — each brand and platform focused on a specific
            industry, and each connected back to the same parent company.
          </p>
        </motion.div>

        {/* ================= DIAGRAM PANEL ================= */}
        <div className="relative mt-12 overflow-hidden rounded-[28px] bg-[#07152f] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-14 lg:mt-16 lg:px-14 lg:py-16">
          {/* Dotted grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
      
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative mx-auto max-w-5xl"
          >
            {/* ---------- Level 1 : Parent ---------- */}
            <motion.div variants={stepVariants} className="mx-auto max-w-xl">
              <div className="rounded-2xl bg-gradient-to-br from-red-500 via-red-600/40 to-white/10 p-px">
                <div className="rounded-[15px] bg-[#0b1d3d] p-6 text-center sm:p-8">
                  <div className="flex items-center justify-center gap-3">
                    <Badge>{parent.number}</Badge>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {parent.title}
                    </h3>
                  </div>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-300">
                    {parent.description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ---------- Connector : split ---------- */}
            <motion.div
              variants={stepVariants}
              aria-hidden="true"
              className="relative h-12 md:h-16"
            >
              <PulseLine className="absolute left-1/2 top-0 h-full -translate-x-1/2 md:h-1/2" />
              <span className="absolute left-1/4 right-1/4 top-1/2 hidden h-px bg-white/15 md:block" />
              <PulseLine
                delay={0.8}
                className="absolute left-1/4 top-1/2 hidden h-1/2 -translate-x-1/2 md:block"
              />
              <PulseLine
                delay={0.8}
                className="absolute left-3/4 top-1/2 hidden h-1/2 -translate-x-1/2 md:block"
              />
            </motion.div>

            {/* ---------- Level 2 : Media + Events ---------- */}
            <motion.div
              variants={stepVariants}
              className="grid md:grid-cols-2"
            >
              <div className="py-2 md:px-3 md:py-0">
                <Node
                  number={media.number}
                  title={media.title}
                  description={media.description}
                >
                  <BrandPills items={media.items} />
                </Node>
              </div>

              <div className="py-2 md:px-3 md:py-0">
                <Node
                  number={events.number}
                  title={events.title}
                  description={events.description}
                >
                  <BrandPills items={events.items} />
                </Node>
              </div>
            </motion.div>

            {/* ---------- Connector : merge ---------- */}
            <motion.div
              variants={stepVariants}
              aria-hidden="true"
              className="relative h-12 md:h-16"
            >
              <PulseLine
                delay={1.4}
                className="absolute left-1/4 top-0 hidden h-1/2 -translate-x-1/2 md:block"
              />
              <PulseLine
                delay={1.4}
                className="absolute left-3/4 top-0 hidden h-1/2 -translate-x-1/2 md:block"
              />
              <span className="absolute left-1/4 right-1/4 top-1/2 hidden h-px bg-white/15 md:block" />
              <PulseLine
                delay={2.2}
                className="absolute bottom-0 left-1/2 h-full -translate-x-1/2 md:h-1/2"
              />
            </motion.div>

            {/* ---------- Level 3 : Business engagement ---------- */}
            <motion.div variants={stepVariants}>
              <Node
                number={engagement.number}
                title={engagement.title}
                description={engagement.description}
              >
                <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {engagement.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-medium text-white transition-colors duration-300 hover:border-red-600 hover:bg-red-600"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Node>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Connector pulse animation */}
      <style>{`
        .eco-pulse {
          position: absolute;
          left: 0;
          top: -28px;
          width: 1px;
          height: 28px;
          background: linear-gradient(to bottom, transparent, #ef4444);
          animation: ecoPulse 2.6s linear infinite;
        }

        @keyframes ecoPulse {
          from { top: -28px; }
          to   { top: 100%; }
        }
      `}</style>
    </section>
  );
}

export default Ecosystem;