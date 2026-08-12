import { motion } from "framer-motion";

function WhatWeDo() {
  const services = [
    {
      number: "01",
      title: "Industry Media",
      description:
        "Specialised media platforms built around specific industries and professional audiences.",
    },
    {
      number: "02",
      title: "Digital Media",
      description:
        "Digital platforms that help businesses stay visible and connected with their target audience.",
    },
    {
      number: "03",
      title: "Advertising",
      description:
        "Targeted advertising opportunities across our specialised media brands and platforms.",
    },
    {
      number: "04",
      title: "Brand Visibility",
      description:
        "Build awareness and strengthen your brand presence within relevant industry communities.",
    },
    {
      number: "05",
      title: "Exhibitions",
      description:
        "Exhibition opportunities that put businesses directly in front of industry professionals.",
    },
    {
      number: "06",
      title: "Conferences",
      description:
        "Industry-focused conferences designed around knowledge exchange and business engagement.",
    },
    {
      number: "07",
      title: "Sponsorships",
      description:
        "Sponsorship opportunities that help brands create stronger visibility and engagement.",
    },
    {
      number: "08",
      title: "Partnerships",
      description:
        "Flexible partnerships spanning media, events and industry engagement.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-center"
        >
          <motion.span
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
            className="
              inline-flex
              rounded-full
              bg-red-50
              px-4
              py-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.14em]
              text-red-600
            "
          >
            What We Do
          </motion.span>

  <h2 className="mx-auto mt-5 max-w-3xl px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:text-3xl lg:px-0 lg:text-4xl">
  Helping Businesses{" "}
  <span className="font-extrabold">
    Build Visibility
  </span>{" "}
  & Relationships
</h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            We help industry businesses build visibility and business
            relationships through media, digital platforms and
            business-focused events.
          </p>
        </motion.div>

        {/* ================= SERVICES ================= */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative cursor-pointer"
            >
              {/* ================================================= */}
              {/* ANIMATED BORDER */}
              {/* ================================================= */}
              <svg
                className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <motion.rect
                  x="1"
                  y="1"
                  width="98"
                  height="98"
                  rx="5"
                  ry="5"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="0.7"
                  vectorEffect="non-scaling-stroke"
                  pathLength="1"
                  initial={{
                    pathLength: 0,
                    opacity: 0,
                  }}
                  whileInView={{
                    pathLength: 1,
                    opacity: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    pathLength: {
                      duration: 1.1,
                      delay: 0.8 + index * 1.25,
                      ease: "easeInOut",
                    },
                    opacity: {
                      duration: 0.2,
                      delay: 0.8 + index * 1.25,
                    },
                  }}
                />
              </svg>

              {/* ================= CARD ================= */}
              <div
                className="
                  relative
                  min-h-[280px]
                  overflow-hidden
                  rounded-2xl
                  border
                  border-gray-100
                  bg-white
                  p-6
                  shadow-sm
                  transition-all
                  duration-500
                  group-hover:border-red-500
                  group-hover:shadow-xl
                "
              >
                {/* ================================================= */}
                {/* LEFT-TO-RIGHT DARK BACKGROUND ANIMATION */}
                {/* ================================================= */}
                <div
                  className="
                    absolute
                    inset-0
                    z-0
                    bg-gradient-to-r
                    from-gray-900
                    via-gray-800
                    to-gray-900
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(0.65,0,0.35,1)]
                    -translate-x-full
                    group-hover:translate-x-0
                  "
                />

                {/* White overlay that slides away */}
                <div
                  className="
                    absolute
                    inset-0
                    z-0
                    bg-white
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(0.65,0,0.35,1)]
                    translate-x-0
                    group-hover:translate-x-full
                  "
                />

                {/* ================= CONTENT ================= */}
                <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
                  {/* ================= NUMBER ================= */}
                  <motion.span
                    whileHover={{
                      scale: 1.08,
                      rotate: 3,
                    }}
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                      bg-red-50
                      text-xs
                      font-bold
                      text-red-600
                      transition-all
                      duration-300
                      group-hover:bg-white/10
                      group-hover:text-white
                    "
                  >
                    {service.number}
                  </motion.span>

                  {/* ================= TITLE ================= */}
                  <h3
                    className="
                      mt-5
                      text-lg
                      font-bold
                      text-[#111827]
                      transition-colors
                      duration-300
                      group-hover:text-white
                    "
                  >
                    {service.title}
                  </h3>

                  {/* ================= DESCRIPTION ================= */}
                  <p
                    className="
                      mt-3
                      text-sm
                      leading-6
                      text-gray-600
                      transition-colors
                      duration-300
                      group-hover:text-gray-300
                    "
                  >
                    {service.description}
                  </p>

                  {/* ================= BOTTOM ACCENT ================= */}
                  <motion.div
                    initial={{
                      width: 32,
                    }}
                    whileHover={{
                      width: 56,
                    }}
                    className="
                      mt-5
                      h-1
                      rounded-full
                      bg-red-500
                      transition-all
                      duration-300
                      group-hover:bg-red-400
                      group-hover:w-14
                    "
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

export default WhatWeDo;