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
    <section className="relative overflow-hidden bg-[#f8fafc] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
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
          className="grid items-end gap-8 lg:grid-cols-2"
        >
          <div>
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

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
              Helping Businesses Build Visibility & Relationships
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-gray-600 lg:ml-auto sm:text-base">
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
              whileHover={{
                y: -8,
                scale: 1.015,
              }}
              className="group relative"
            >

              {/* ================================================= */}
              {/* ANIMATED RED BORDER */}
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
                {/* Soft background glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-32
                    w-32
                    rounded-full
                    bg-red-500/5
                    blur-3xl
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="relative z-10">

                  {/* ================= TOP ================= */}
                  <div className="flex items-center justify-between">

                    <motion.span
                      whileHover={{
                        scale: 1.08,
                        rotate: 3,
                      }}
                      className="
                        flex
                        h-10
                        w-10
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
                      {service.number}
                    </motion.span>

                    <motion.span
                      whileHover={{
                        x: 4,
                        y: -4,
                      }}
                      className="
                        text-lg
                        text-gray-200
                        transition-colors
                        duration-300
                        group-hover:text-red-500
                      "
                    >
                      ↗
                    </motion.span>
                  </div>

                  {/* ================= TITLE ================= */}
                  <h3
                    className="
                      mt-6
                      text-lg
                      font-bold
                      text-[#111827]
                      transition-colors
                      duration-300
                      group-hover:text-red-600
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