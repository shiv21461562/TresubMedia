import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import aboutImg from "../../assets/aboutCard.png";

import { fadeInUp, fadeInLeft, fadeInRight } from "./animations";

export default function WhoWeAre() {
  const [aboutRef, aboutInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [imageRef, imageInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      ref={aboutRef}
      initial="hidden"
      animate={aboutInView ? "visible" : "hidden"}
      className="py-24 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div variants={fadeInLeft} className="order-2 lg:order-1">
         {/* Label */}
{/* Label */}
<motion.div
  variants={fadeInUp}
  className="
    flex
    items-center
    justify-center
    sm:justify-start
    gap-4
    sm:gap-5
  "
>
  {/* Left Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-600" />

  {/* Text */}
  <span
    className="
      text-red-600
      text-[11px] sm:text-xs
      font-semibold
      uppercase
      tracking-[0.2em] sm:tracking-[0.24em]
      whitespace-nowrap
    "
  >
    Who We Are
  </span>

  {/* Right Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
</motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mt-6 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:px-0 sm:text-left lg:text-4xl"
            >
              Empowering Industries
              <br />
              Through{" "}
              <span className="font-extrabold text-red-600">
                Trusted Journalism
              </span>
            </motion.h2>

      <motion.p
  variants={fadeInUp}
  className="
    mt-6
    max-w-xl
    text-left
    text-[15px]
    sm:text-base
    font-normal
    leading-7
    text-gray-700
    sm:font-normal
  "
>
  Tresub Media is the parent company behind Electrical Mirror,
  Renewable Mirror and Construction Mirror — three media brands,
  each dedicated to a specific industry — and ETES, PowerPax and
  RePax India — three event platforms serving the electrical, power
  and renewable energy sectors. Together, these brands and events
  form one connected business ecosystem.
</motion.p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            ref={imageRef}
            variants={fadeInRight}
            className="order-1 lg:order-2"
          >
            <div className="relative">
              {/* Decorative Elements */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={
                  imageInView
                    ? {
                        opacity: 1,
                        scale: 1,
                      }
                    : {}
                }
                transition={{
                  delay: 0.3,
                  duration: 0.5,
                }}
                className="absolute -top-8 -right-8 w-40 h-40 rounded-3xl bg-red-100/50 -z-10"
              />

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={
                  imageInView
                    ? {
                        opacity: 1,
                        scale: 1,
                      }
                    : {}
                }
                transition={{
                  delay: 0.5,
                  duration: 0.5,
                }}
                className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-red-50 -z-10"
              />

              {/* Main Image */}
              <motion.div
                whileHover={{
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="relative rounded-3xl overflow-hidden shadow-2xl"
              >
                <motion.img
                  initial={{
                    opacity: 0,
                    scale: 1.1,
                  }}
                  animate={
                    imageInView
                      ? {
                          opacity: 1,
                          scale: 1,
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  src={aboutImg}
                  alt="Tresub Media"
                  className="w-full h-auto max-h-[500px] object-contain object-center"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              </motion.div>

             

            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
