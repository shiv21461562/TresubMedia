import { motion } from "framer-motion";

function WhyTresubMedia() {
  const reasons = [
    "One organisation, three industries — a connected ecosystem across electrical, renewable energy and construction.",
    "Specialised focus — each brand and event is dedicated to one industry, not a general business audience.",
    "Media and events together — visibility that works both in print/digital and in person.",
    "Clear business engagement — straightforward advertising, sponsorship and partnership pathways.",
    "Professional, industry-first approach — built for business decision-makers, not general readers.",
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-red-600">
            Why Tresub Media
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl lg:text-5xl">
            Why <span className="text-red-600">Tresub Media</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            A focused, industry-first ecosystem built to help businesses
            connect with the right audiences, platforms and opportunities.
          </p>
        </motion.div>

        {/* Why Tresub Points */}
        <div className="mx-auto mt-14 max-w-4xl space-y-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                x: 6,
              }}
              className="
                group
                flex
                items-start
                gap-4
                rounded-2xl
                border
                border-gray-100
                bg-[#f8fafc]
                p-5
                transition-all
                duration-300
                hover:border-red-200
                hover:bg-white
                hover:shadow-md
                sm:p-6
              "
            >
              {/* Number */}
              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-red-50
                  text-xs
                  font-bold
                  text-red-600
                  transition-all
                  duration-300
                  group-hover:bg-red-600
                  group-hover:text-white
                "
              >
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Content */}
              <p className="pt-1 text-sm leading-7 text-gray-700 sm:text-base">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyTresubMedia;