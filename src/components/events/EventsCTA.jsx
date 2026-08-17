import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function EventsCTA() {
  return (
    <section className="px-6 pb-20 md:pb-24">
      <div className="max-w-7xl mx-auto">

        <Reveal>

          <div className="rounded-3xl bg-slate-900 px-8 py-12 md:px-14 md:py-16 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-8">

            <div>

              <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
                Partner With Us
              </p>

              <h2 className="mt-4 font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-white md:text-4xl">
                Want to be part of our next event?
              </h2>

              <p className="text-slate-400 mt-4 max-w-xl">
                Connect with TRESUB Media to explore partnerships,
                sponsorships and event opportunities.
              </p>

            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-full font-semibold hover:bg-red-600 hover:text-white transition-colors duration-300 whitespace-nowrap"
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </Reveal>

      </div>
    </section>
  );
}