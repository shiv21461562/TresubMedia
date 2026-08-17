import { motion } from "framer-motion";
import emLogo from "../../assets/logo/em.webp";
import rmLogo from "../../assets/logo/rm.webp";
import cmLogo from "../../assets/logo/cm.png";

function MediaBrands() {
 const brands = [
  {
    shortName: "EM",
    logo: emLogo,
    name: "Electrical Mirror",
    industry: "Electrical & Power",
    description:
      "A media platform for the electrical and power industry, covering the businesses, technologies and people driving the sector.",
    website: "https://electricalmirror.net/",
  },
  {
    shortName: "RM",
    logo: rmLogo,
    name: "Renewable Mirror",
    industry: "Renewable & Clean Energy",
    description:
      "A media platform for the renewable and clean energy industry, connecting stakeholders across the energy transition.",
    website: "https://renewablemirror.com/",
  },
  {
    shortName: "CM",
    logo: cmLogo,
    name: "Construction Mirror",
    industry: "Construction & Infrastructure",
    description:
      "A media platform for the construction, equipment and infrastructure industry, serving contractors, developers and manufacturers.",
    website: "https://constructionmirror.com/",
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Label */}
    {/* Label */}
<motion.div
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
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
    Our Media Brands
  </span>

  {/* Right Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
</motion.div>

        {/* Heading */}
<h2 className="mx-auto mt-5 px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:mt-6 sm:px-0 sm:text-3xl lg:text-4xl">
  One Connected{" "}
  <span className="font-extrabold text-red-600">
    Business Ecosystem
  </span>
</h2>

          {/* Description */}
          <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
            Our specialised media brands connect businesses,
            professionals and industry leaders with relevant audiences
            across key sectors.
          </p>
        </motion.div>

        {/* ================= BRAND CARDS ================= */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {brands.map((brand, index) => {

            // First = Left
            // Second = Bottom
            // Third = Right
            const cardDirections = [
              { x: -120, y: 0 },
              { x: 0, y: 120 },
              { x: 120, y: 0 },
            ];

            return (
              <motion.div
                key={brand.name}
                initial={{
                  opacity: 0,
                  x: cardDirections[index].x,
                  y: cardDirections[index].y,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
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
                  border
                  border-gray-100
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:border-red-500
                  hover:shadow-xl
                "
              >

                {/* ================= TOP RED LINE ================= */}
                <div
                  className="
                    absolute
                    left-0
                    top-0
                    h-1
                    w-full
                    bg-gradient-to-r
                    from-red-500
                    to-red-300
                  "
                />

                {/* ================= TOP ================= */}
                <div className="flex items-center justify-between">

                  {/* Brand Logo */}
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                      rotate: 4,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      overflow-hidden
                      rounded-2xl
                      bg-[#07152f]
                      p-2
                    "
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-full w-full object-contain"
                    />
                  </motion.div>

                  {/* Media Badge */}
                  <motion.span
                    whileHover={{
                      scale: 1.05,
                    }}
                    className="
                      rounded-full
                      bg-red-50
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      text-red-600
                    "
                  >
                    Media
                  </motion.span>
                </div>

                {/* ================= TITLE ================= */}
                <h3
                  className="
                    mt-7
                    text-2xl
                    font-extrabold
                    text-[#111827]
                  "
                >
                  {brand.name}
                </h3>

                {/* ================= INDUSTRY ================= */}
                <p
                  className="
                    mt-2
                    text-sm
                    font-semibold
                    text-red-600
                  "
                >
                  {brand.industry}
                </p>

                {/* ================= DESCRIPTION ================= */}
                <p
                  className="
                    mt-5
                    text-sm
                    leading-7
                    text-gray-600
                  "
                >
                  {brand.description}
                </p>

                {/* ================= EXPLORE ================= */}
               <a
  href={brand.website}
  target="_blank"
  rel="noopener noreferrer"
  className="
    mt-7
    inline-flex
    items-center
    gap-2
    text-sm
    font-semibold
    text-[#111827]
    transition-colors
    duration-300
    hover:text-red-600
  "
>
  Explore Brand

  <motion.span
    whileHover={{ x: 6 }}
    transition={{ duration: 0.25 }}
    className="inline-block"
  >
    →
  </motion.span>
</a>

              </motion.div>
            );
          })}
        </div>

        {/* ================= INDUSTRIES ================= */}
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
            ease: "easeOut",
          }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          <motion.span
            whileHover={{
              y: -3,
              scale: 1.04,
            }}
            className="
              rounded-full
              border
              border-gray-200
              bg-gray-50
              px-5
              py-2
              text-sm
              text-gray-600
              transition-colors
              duration-300
              hover:border-red-200
              hover:text-red-600
            "
          >
            Electrical
          </motion.span>

          <motion.span
            whileHover={{
              y: -3,
              scale: 1.04,
            }}
            className="
              rounded-full
              border
              border-gray-200
              bg-gray-50
              px-5
              py-2
              text-sm
              text-gray-600
              transition-colors
              duration-300
              hover:border-red-200
              hover:text-red-600
            "
          >
            Renewable Energy
          </motion.span>

          <motion.span
            whileHover={{
              y: -3,
              scale: 1.04,
            }}
            className="
              rounded-full
              border
              border-gray-200
              bg-gray-50
              px-5
              py-2
              text-sm
              text-gray-600
              transition-colors
              duration-300
              hover:border-red-200
              hover:text-red-600
            "
          >
            Construction
          </motion.span>

          <motion.span
            whileHover={{
              y: -3,
              scale: 1.04,
            }}
            className="
              rounded-full
              border
              border-gray-200
              bg-gray-50
              px-5
              py-2
              text-sm
              text-gray-600
              transition-colors
              duration-300
              hover:border-red-200
              hover:text-red-600
            "
          >
            Infrastructure
          </motion.span>
        </motion.div>

      </div>
    </section>
  );
}

export default MediaBrands;
