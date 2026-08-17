import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function FinalCTA() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#07152f] px-5 py-9 sm:px-12 lg:px-16 lg:py-14 text-white"
        >
          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-red-600/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            {/* Content */}
            <div className="max-w-3xl text-center lg:text-left">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-red-400">
                Let&apos;s Work Together
              </span>

              <h2 className="mt-3 px-4 text-left font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-white sm:px-0 sm:text-4xl lg:text-5xl">
                Build Visibility.
                <br />
                Create Real Business Connections.
              </h2>

              <p className="mt-4 max-w-2xl mx-auto lg:mx-0 text-xs sm:text-base leading-6 sm:leading-7 text-gray-300">
                Whether you want to advertise, sponsor an event, exhibit, or
                explore a partnership with Tresub Media, our team is ready to
                discuss the right opportunity for your business.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex shrink-0 flex-col items-center gap-2.5 sm:flex-row lg:flex-col xl:flex-row">

              {/* Talk to Our Team */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/contact"
                  className="
                    block
                    rounded-full
                    bg-red-600
                    px-5 sm:px-7
                    py-2.5 sm:py-3.5
                    text-center
                    text-xs sm:text-sm
                    font-bold
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-[#07152f]
                  "
                >
                  Talk to Our Team →
                </Link>
              </motion.div>

              {/* Request Media Kit */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/media-kit"
                  className="
                    block
                    rounded-full
                    border
                    border-white/20
                    bg-white/5
                    px-5 sm:px-7
                    py-2.5 sm:py-3.5
                    text-center
                    text-xs sm:text-sm
                    font-bold
                    text-white
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-[#07152f]
                  "
                >
                  Request Media Kit
                </Link>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTA;