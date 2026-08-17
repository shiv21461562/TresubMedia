import { motion } from "framer-motion";

function Events() {
  const events = [
    {
      number: "01",
      name: "ETES",
      type: "Electrical & Power Event",
      description:
        "A platform bringing together the electrical and power industry for engagement, networking and business development.",
    },
    {
      number: "02",
      name: "PowerPax",
      type: "Renewable Energy Expo",
      description:
        "A renewable energy expo connecting exhibitors, businesses and industry professionals.",
    },
    {
      number: "03",
      name: "RePax India",
      type: "Renewable Energy Conference",
      description:
        "A renewable energy conference focused on knowledge exchange and industry dialogue.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADING ================= */}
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
     {/* Label */}
<motion.div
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
  className="flex items-center justify-center gap-4 sm:gap-5"
>
  {/* Left Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-600" />

  {/* Text */}
  <span
    className="
      text-red-600
      text-xs sm:text-sm
      font-semibold
      uppercase
      tracking-[0.24em] sm:tracking-[0.28em]
      whitespace-nowrap
    "
  >
    Our Events
  </span>

  {/* Right Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
</motion.div>

         <h2 className="mx-auto mt-5 px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:mt-6 sm:px-0 sm:text-3xl lg:text-4xl">
  Events That Create Real Business Connections
</h2>
          <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
            Our event platforms bring together businesses,
            professionals and industry leaders for meaningful
            engagement, networking and business development.
          </p>
        </motion.div>

        {/* ================= EVENT CARDS ================= */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {events.map((event, index) => (
            <motion.div
              key={event.name}
              initial={{
                opacity: 0,
                y: 100,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                bg-[#07152f]
                p-8
                text-white
                shadow-lg
                transition-all
                duration-500
                hover:bg-white
                hover:shadow-2xl
              "
            >
              {/* ================= DECORATIVE CIRCLE ================= */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -right-16
                  -top-16
                  h-40
                  w-40
                  rounded-full
                  bg-red-600/10
                  blur-2xl
                  transition-all
                  duration-500
                  group-hover:bg-red-500/10
                "
              />

              <div className="relative z-10">

                {/* ================= TOP ================= */}
                <div className="flex items-center justify-between">

                  {/* Event Number */}
                  <motion.span
                    whileHover={{ x: 3 }}
                    className="
                      text-xs
                      font-bold
                      tracking-wider
                      text-red-400
                      transition-colors
                      duration-500
                      group-hover:text-red-600
                    "
                  >
                    EVENT {event.number}
                  </motion.span>

                  {/* Event Platform */}
                  <span
                    className="
                      rounded-full
                      border
                      border-white/10
                      bg-white/5
                      px-3
                      py-1
                      text-xs
                      text-gray-300
                      transition-all
                      duration-500
                      group-hover:border-gray-200
                      group-hover:bg-gray-50
                      group-hover:text-gray-600
                    "
                  >
                    Event Platform
                  </span>
                </div>

                {/* ================= EVENT NAME ================= */}
                <h3
                  className="
                    mt-8
                    text-3xl
                    font-extrabold
                    text-white
                    transition-colors
                    duration-500
                    group-hover:text-[#07152f]
                  "
                >
                  {event.name}
                </h3>

                {/* ================= TYPE ================= */}
                <p
                  className="
                    mt-2
                    text-sm
                    font-semibold
                    text-red-400
                    transition-colors
                    duration-500
                    group-hover:text-red-600
                  "
                >
                  {event.type}
                </p>

                {/* ================= DESCRIPTION ================= */}
                <p
                  className="
                    mt-5
                    text-sm
                    leading-7
                    text-gray-300
                    transition-colors
                    duration-500
                    group-hover:text-gray-600
                  "
                >
                  {event.description}
                </p>

                {/* ================= BUTTON ================= */}
                <div className="mt-8">
                  <motion.button
                    type="button"
                    whileHover={{
                      scale: 1.04,
                    }}
                    whileTap={{
                      scale: 0.97,
                    }}
                    className="
                      rounded-full
                      border
                      border-white/20
                      px-5
                      py-2.5
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-300
                      group-hover:border-[#07152f]/20
                      group-hover:text-[#07152f]
                      hover:bg-[#07152f]
                      hover:text-white
                    "
                  >
                    Explore Event →
                  </motion.button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= BOTTOM ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-500">
            Discover industry-focused platforms designed for
            engagement, networking and business growth.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Events;