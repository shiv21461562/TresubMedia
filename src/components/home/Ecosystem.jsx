import { motion } from "framer-motion";

function Ecosystem() {
  const ecosystemItems = [
    {
      number: "01",
      title: "Tresub Media",
      description:
        "The parent organisation bringing together specialised media brands and business-focused event platforms.",
    },
    {
      number: "02",
      title: "Our Media Brands",
      description:
        "Electrical Mirror, Renewable Mirror and Construction Mirror — our specialised industry media brands.",
    },
    {
      number: "03",
      title: "Our Event Platforms",
      description:
        "ETES, PowerPax and RePax India — platforms created for industry engagement, networking and business development.",
    },
    {
      number: "04",
      title: "Business Engagement",
      description:
        "Advertising, sponsorships, exhibitions and partnerships — the ways businesses engage with our ecosystem.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 45,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#f8fafc] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">

      {/* Soft background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-red-500/5 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Label */}
          <div className="mb-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-red-600 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-red-500" />
              </span>

              Our Ecosystem
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
            One Connected{" "}
            <span className="text-red-600">
              Business Ecosystem
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Tresub Media brings together media and events under one
            organised business ecosystem — each brand and platform
            focused on a specific industry, and each connected back to
            the same parent company.
          </p>
        </motion.div>

        {/* ================= CARDS ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {ecosystemItems.map((item) => (
            <motion.div
              key={item.number}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: {
                  duration: 0.3,
                  ease: "easeOut",
                },
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-[26px]
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
                transition-all
                duration-500
                hover:border-[#07152f]
                hover:bg-[#07152f]
                hover:shadow-2xl
                sm:p-7
              "
            >
              <div className="relative z-10">

                {/* Top */}
                <div className="flex items-center justify-between">

                  {/* Number */}
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className="
                      text-sm
                      font-extrabold
                      text-red-600
                      transition-colors
                      duration-500
                      group-hover:text-white
                    "
                  >
                    {item.number}
                  </motion.span>

              
                </div>


                {/* Title */}
                <h3
                  className="
                    mt-6
                    text-xl
                    font-bold
                    text-[#111827]
                    transition-colors
                    duration-500
                    group-hover:text-white
                  "
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    mt-4
                    text-sm
                    leading-6
                    text-gray-600
                    transition-colors
                    duration-500
                    group-hover:text-gray-300
                  "
                >
                  {item.description}
                </p>

                {/* Bottom */}
                <div className="mt-7 flex items-center justify-between">

               

                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

    

      </div>
    </section>
  );
}

export default Ecosystem;