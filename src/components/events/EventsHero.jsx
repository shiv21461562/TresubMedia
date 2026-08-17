import { ArrowUpRight } from "lucide-react";
import RightImg from "../../assets/events/RightImg.png";
import Reveal from "./Reveal";

export default function EventsHero() {
  return (
    <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT */}
          <Reveal className="max-w-xl">
            <h1 className="mt-4 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:px-0 sm:text-4xl md:text-5xl lg:text-5xl md:text-left">
              Events that bring
              <span className="block font-extrabold text-red-600">
                industries together.
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg md:text-xl text-slate-500 leading-[1.75] sm:leading-relaxed max-w-[340px] sm:max-w-none mx-auto sm:mx-0">
              Tresub Media organises industry-focused events that bring
              businesses and professionals together in person &mdash; platforms
              for networking, knowledge exchange, business development, product
              showcasing, brand visibility and industry engagement.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-8 text-sm font-semibold">
              <a
                href="/contact"
                className="ml-8 sm:ml-0 inline-flex items-center bg-slate-900 text-white px-4 py-2 sm:px-5 sm:py-3 rounded-full hover:bg-red-600 transition-colors duration-300"
              >
                Get in Touch
              </a>

              <a
                href="#event-platforms"
                className="ml-4 sm:ml-0 inline-flex items-center text-red-600 border border-red-600 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 text-xs sm:text-sm"
              >
                Explore Events
              </a>
            </div>
          </Reveal>

          {/* RIGHT IMAGE */}
          <Reveal delay={150} className="relative">
            <div className="absolute -inset-4 bg-red-50 rounded-[2rem] -z-10 hidden md:block" />

            <img
              src={RightImg}
              alt="Tresub Media event — audience and speaker on stage"
              className="w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[460px] object-cover rounded-3xl shadow-xl"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
