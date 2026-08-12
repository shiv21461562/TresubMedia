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
          <h2 className="mx-auto mt-5 px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:mt-6 sm:px-0 sm:text-3xl lg:text-4xl">
            Why{" "}
            <span className="font-extrabold text-red-600">Tresub Media</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            A focused, industry-first ecosystem built to help businesses connect
            with the right audiences, platforms and opportunities.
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
              className="group relative overflow-hidden rounded-2xl  bg-white p-5 transition-all duration-300 hover:border-red-200 hover:bg-white hover:shadow-md sm:p-6"
            >
              {/* ============================================= */}
              {/* STEP BY STEP UNDERLINE ANIMATION */}
              {/* ============================================= */}
              <div className="relative flex items-start gap-4">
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

                {/* Content with Underline */}
                <div className="flex-1 pt-1">
                  <p className="text-sm leading-7 text-gray-700 sm:text-base">
                    {reason}
                  </p>

                  {/* ============================================= */}
                  {/* ANIMATED UNDERLINE - Step by Step */}
                  {/* ============================================= */}
                  <motion.div
                    initial={{
                      width: 0,
                      opacity: 0,
                    }}
                    whileInView={{
                      width: "100%",
                      opacity: 1,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: 1.2,
                      delay: 0.3 + index * 0.5, // Sequential delay
                      ease: "easeInOut",
                    }}
                    className="mt-2 h-0.5 rounded-full bg-red-500"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyTresubMedia;
