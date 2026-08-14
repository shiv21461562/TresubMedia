import { ArrowUpRight } from "lucide-react";

import Reveal from "./Reveal";
import { partnershipTypes } from "./data";

export default function Partnerships() {
  return (
    <section className="px-6 py-20 md:py-24">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <Reveal className="max-w-2xl mx-auto text-center mb-10 md:mb-14">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600 mb-4">
            Partnerships
          </p>

          <h2 className="mt-4 font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] md:text-4xl">
            Partnerships
          </h2>

          <p className="mt-5 text-slate-500 leading-relaxed">
            Tresub Media works with a range of organisations across media,
            events, exhibitions, knowledge, technology and industry
            associations. We welcome partnerships that add value for the
            industries we serve.
          </p>

        </Reveal>


        {/* Partnership List */}
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">

          {partnershipTypes.map((partner, index) => (
            <Reveal
              key={index}
              delay={(index % 2) * 100}
            >
              <div className="flex gap-4 border-b border-slate-100 pb-8 hover:border-red-300 transition-colors duration-300">

                <span className="text-red-600 font-bold text-lg leading-none mt-1">
                  &bull;
                </span>

                <div>

                  <h3 className="font-bold text-slate-900">
                    {partner.title}
                  </h3>

                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    {partner.text}
                  </p>

                </div>

              </div>
            </Reveal>
          ))}

        </div>


        {/* Button */}
        <Reveal className="flex justify-center">

          <a
            href="/partner"
            className="inline-flex items-center gap-2 mt-10 font-semibold text-slate-900 hover:text-red-600 transition-colors duration-300"
          >
            Become a Partner
            <ArrowUpRight size={18} />
          </a>

        </Reveal>

      </div>
    </section>
  );
}