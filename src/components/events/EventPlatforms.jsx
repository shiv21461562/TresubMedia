import {
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import Reveal from "./Reveal";
import { eventPlatforms } from "./data";


// ================= SECTION EYEBROW =================

function SectionEyebrow({
  children,
  center = false,
}) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.25em] text-red-600 mb-4 ${
        center ? "text-center" : ""
      }`}
    >
      {children}
    </p>
  );
}


// ================= EVENT PLATFORMS =================

export default function EventPlatforms() {
  return (
    <section
      id="event-platforms"
      className="px-6 py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* ================= HEADING ================= */}

        <Reveal className="max-w-2xl mx-auto text-center mb-10 md:mb-14">

          <SectionEyebrow center>
            Our Events
          </SectionEyebrow>

          <h2 className="mt-4 font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] md:text-4xl">
            Event Platforms
          </h2>

          <p className="mt-5 text-slate-500 leading-relaxed">
            Three dedicated platforms &mdash; each built for a different part
            of how the electrical, power and renewable energy industries
            connect, exhibit and exchange ideas.
          </p>

          <span className="inline-block mt-4 text-sm text-slate-400">
            India &middot; 2026
          </span>

        </Reveal>


        {/* ================= EVENT CARDS ================= */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">

          {eventPlatforms.map((event, index) => {
            const Icon = event.icon;

            return (
              <Reveal
                key={index}
                delay={index * 120}
              >
                <article
                  className="
                    group
                    relative
                    bg-white
                    border
                    border-slate-200
                    rounded-2xl
                    overflow-hidden
                    hover:-translate-y-1
                    hover:shadow-2xl
                    hover:shadow-slate-900/20
                    hover:border-slate-900
                    transition-all
                    duration-300
                    flex
                    flex-col
                    h-full
                  "
                >

                  {/* ================= SWEEP BACKGROUND ================= */}

                  <span
                    aria-hidden="true"
                    className="
                      absolute
                      inset-0
                      bg-slate-900
                      origin-left
                      scale-x-0
                      group-hover:scale-x-100
                      transition-transform
                      duration-500
                      ease-out
                      pointer-events-none
                    "
                  />


                  {/* ================= HEADER ================= */}

                  <div className="relative p-6 pb-0 flex items-center justify-between">

                    <div
                      className="
                        w-12
                        h-12
                        rounded-xl
                        bg-red-50
                        group-hover:bg-white/10
                        flex
                        items-center
                        justify-center
                        transition-colors
                        duration-300
                      "
                    >
                      <Icon
                        size={22}
                        className="
                          text-red-600
                          group-hover:text-red-400
                          transition-colors
                          duration-300
                        "
                      />
                    </div>

                    <span
                      className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-widest
                        text-red-600
                        group-hover:text-red-400
                        transition-colors
                        duration-300
                      "
                    >
                      {event.tag}
                    </span>

                  </div>


                  {/* ================= CONTENT ================= */}

                  <div className="relative p-6 flex flex-col flex-1">

                    {/* Title */}

                    <h3
                      className="
                        text-xl
                        font-bold
                        leading-tight
                        text-slate-900
                        group-hover:text-white
                        transition-colors
                        duration-300
                      "
                    >
                      {event.title}
                    </h3>


                    {/* Description */}

                    <p
                      className="
                        text-slate-500
                        group-hover:text-slate-300
                        mt-3
                        text-sm
                        leading-relaxed
                        transition-colors
                        duration-300
                      "
                    >
                      {event.description}
                    </p>


                    {/* ================= POINTS ================= */}

                    <ul className="mt-5 space-y-3 flex-1">

                      {event.points.map((point, i) => (
                        <li
                          key={i}
                          className="text-sm"
                        >

                          <span
                            className="
                              font-semibold
                              text-slate-900
                              group-hover:text-white
                              transition-colors
                              duration-300
                            "
                          >
                            {point.label}:
                          </span>{" "}

                          <span
                            className="
                              text-slate-500
                              group-hover:text-slate-300
                              transition-colors
                              duration-300
                            "
                          >
                            {point.text}
                          </span>

                        </li>
                      ))}

                    </ul>


                    {/* ================= LOCATION ================= */}

                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        mt-6
                        text-sm
                        text-slate-500
                        group-hover:text-slate-300
                        transition-colors
                        duration-300
                      "
                    >
                      <MapPin size={15} />
                      India
                    </div>


                    {/* ================= EXPLORE ================= */}

                    <a
                      href={`https://${event.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        mt-6
                        flex
                        items-center
                        gap-2
                        font-semibold
                        text-slate-900
                        group-hover:text-white
                        transition-colors
                        duration-300
                      "
                    >
                      Explore {event.tag}

                      <ArrowUpRight
                        size={18}
                        className="
                          group-hover:translate-x-1
                          group-hover:-translate-y-1
                          transition-transform
                          duration-300
                        "
                      />
                    </a>


                    {/* ================= WEBSITE ================= */}

                    <a
                      href={`https://${event.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-xs
                        text-slate-400
                        mt-1
                        hover:!text-red-400
                        transition-colors
                        duration-300
                      "
                    >
                      {event.link}
                    </a>

                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
}