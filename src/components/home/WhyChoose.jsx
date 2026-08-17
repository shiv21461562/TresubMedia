import {
  ShieldCheck,
  Newspaper,
  BarChart3,
  Globe2,
  BadgeCheck,
  Clock3,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Journalism",
    desc: "Every story is carefully verified and fact-checked before publication to maintain credibility.",
  },
  {
    icon: Newspaper,
    title: "Fast News Updates",
    desc: "Get breaking news and important updates quickly without compromising on accuracy.",
  },
  {
    icon: BarChart3,
    title: "Expert Analysis",
    desc: "Beyond headlines, we provide meaningful insights from industry experts.",
  },
  {
    icon: Globe2,
    title: "Global Coverage",
    desc: "Stay connected with important developments from India and around the world.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Reporting",
    desc: "Independent journalism built on transparency, ethics and public trust.",
  },
  {
    icon: Clock3,
    title: "24×7 News Desk",
    desc: "Round-the-clock reporting ensures you never miss important stories.",
  },
];

function WhyChoose() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-red-50/30 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Label */}
          <div className="flex items-center justify-center gap-4 sm:gap-5">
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
              Why Choose Us
            </span>

            {/* Right Line */}
            <span className="h-[2px] w-10 sm:w-16 bg-red-600" />
          </div>

          <h2 className="mx-auto mt-5 px-4 text-center font-[Poppins] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:mt-6 sm:px-0 sm:text-3xl lg:text-4xl">
            Why Millions Trust{" "}
            <span className="font-extrabold text-red-600">Tresub Media</span>
          </h2>

          <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-slate-600 leading-6 sm:leading-8 max-w-2xl mx-auto px-2">
            We are committed to delivering fast, accurate and unbiased
            journalism that empowers readers with reliable information across
            Renewable Energy, Business, Technology and Global Affairs.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8 mt-10 sm:mt-14 lg:mt-16">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 lg:p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 ease-out cursor-default overflow-hidden text-center sm:text-left"
              >
                {/* Full dark overlay on hover - no gradient */}
                <div className="absolute inset-0 bg-slate-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>

                {/* subtle pattern overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48cGF0aCBkPSJNMzAgMTBhMjAgMjAgMCAwIDEtMjAgMjAgMjAgMjAgMCAwIDEtMjAtMjAgMjAgMjAgMCAwIDEgMjAtMjAgMjAgMjAgMCAwIDEgMjAgMjB6IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDMiLz48L3N2Zz4=')] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                {/* Content wrapper */}
                <div className="relative z-10">
                  {/* Icon */}

                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-r from-red-500 to-red-700 flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 mx-auto sm:mx-0 group-hover:rotate-6 group-hover:scale-105 transition-all duration-500 ease-out shadow-md group-hover:shadow-red-500/30">
                    <Icon size={24} className="text-white sm:hidden" />
                    <Icon
                      size={26}
                      className="text-white hidden sm:block lg:hidden"
                    />
                    <Icon size={30} className="text-white hidden lg:block" />
                  </div>

                  {/* Title */}

                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-white transition-colors duration-500">
                    {item.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 group-hover:text-white/90 transition-colors duration-500 leading-6 sm:leading-7">
                    {item.desc}
                  </p>

                  {/* Bottom Line */}

                  <div className="mt-5 sm:mt-6 w-12 h-1 rounded-full bg-red-500 group-hover:w-24 group-hover:bg-white transition-all duration-500 ease-out mx-auto sm:mx-0"></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
