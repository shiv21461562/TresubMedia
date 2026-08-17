import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AboutCTA() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden bg-[#07111f] py-16 sm:py-20 md:py-24"
    >
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Badge */}
  {/* Label */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.2 }}
  className="
    flex
    items-center
    justify-center
    gap-4
    sm:gap-5
  "
>
  {/* Left Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-500" />

  {/* Text */}
  <span
    className="
      text-red-500
      text-xs sm:text-sm
      font-semibold
      uppercase
      tracking-[0.2em] sm:tracking-[0.24em]
      whitespace-nowrap
    "
  >
    Join Our Community
  </span>

  {/* Right Line */}
  <span className="h-[2px] w-10 sm:w-16 bg-red-500" />
</motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-4 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:mt-6 sm:px-0 sm:text-4xl md:text-5xl"
        >
          Stay Updated With
          <span className="font-extrabold text-red-500">
            {" "}
            Trusted News
          </span>
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-6 sm:leading-7 md:leading-8"
        >
          Get breaking news, renewable energy insights, business trends and
          exclusive industry updates delivered with speed and accuracy.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-7 sm:mt-10 flex justify-center"
        >
          <Link
            to="/contact"
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 sm:px-8 sm:py-4 rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25"
          >
            Contact Us
          </Link>
        </motion.div>

      </div>
    </motion.section>
  );
}