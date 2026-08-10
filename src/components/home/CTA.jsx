import { motion } from "framer-motion";

function FinalCTA() {
  return (
    <section className="px-6 py-16 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[32px] bg-[#07152f] px-8 py-12 text-white sm:px-12 lg:px-16 lg:py-14"
        >
          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-red-600/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            {/* Content */}
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-red-400">
                Let&apos;s Work Together
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Build Visibility.
                <br />
                Create Real Business Connections.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                Whether you want to advertise, sponsor an event, exhibit,
                or explore a partnership with Tresub Media, our team is
                ready to discuss the right opportunity for your business.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="
                  rounded-full
                  bg-red-600
                  px-7
                  py-3.5
                  text-center
                  text-sm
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
              </motion.a>

              <motion.a
                href="/media-kit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="
                  rounded-full
                  border
                  border-white/20
                  bg-white/5
                  px-7
                  py-3.5
                  text-center
                  text-sm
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
              </motion.a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTA;