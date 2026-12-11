// import { ArrowUpRight } from "lucide-react";
// import RightImg from "../../assets/events/RightImg.png";
// import Reveal from "./Reveal";

// export default function EventsHero() {
//   return (
//     <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 border-b border-slate-100 overflow-hidden">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
//           {/* LEFT */}
//           <Reveal className="max-w-xl">
//             <h1 className="mt-4 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:px-0 sm:text-4xl md:text-5xl lg:text-5xl md:text-left">
//               Events that bring
//               <span className="block font-extrabold text-red-600">
//                 industries together.
//               </span>
//             </h1>

//             <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg md:text-xl text-slate-500 leading-[1.75] sm:leading-relaxed max-w-[340px] sm:max-w-none mx-auto sm:mx-0">
//               Tresub Media organises industry-focused events that bring
//               businesses and professionals together in person &mdash; platforms
//               for networking, knowledge exchange, business development, product
//               showcasing, brand visibility and industry engagement.
//             </p>

//             <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-8 text-sm font-semibold">
//               <a
//                 href="/contact"
//                 className="ml-8 sm:ml-0 inline-flex items-center bg-slate-900 text-white px-4 py-2 sm:px-5 sm:py-3 rounded-full hover:bg-red-600 transition-colors duration-300"
//               >
//                 Get in Touch
//               </a>

//               <a
//                 href="#event-platforms"
//                 className="ml-4 sm:ml-0 inline-flex items-center text-red-600 border border-red-600 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 text-xs sm:text-sm"
//               >
//                 Explore Events
//               </a>
//             </div>
//           </Reveal>

//           {/* RIGHT IMAGE */}
//           <Reveal delay={150} className="relative">
//             <div className="absolute -inset-4 bg-red-50 rounded-[2rem] -z-10 hidden md:block" />

//             <img
//               src={RightImg}
//               alt="Tresub Media event — audience and speaker on stage"
//               className="w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[460px] object-cover rounded-3xl shadow-xl"
//             />
//           </Reveal>
//         </div>
//       </div>
//     </section>
//   );
// }




import { ArrowUpRight, MoveDownRight } from "lucide-react";
import RightImg from "../../assets/events/RightImg.png";
import Reveal from "./Reveal";

export default function EventsHero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden border-b border-white/[0.08] bg-[#07111f] px-5 pb-20 pt-32 text-white sm:px-8 md:min-h-[108svh] md:pb-24 md:pt-32 lg:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-600/[0.14] blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.10] blur-[130px]" />
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/[0.035] blur-[150px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <Reveal className="relative z-10 mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-[2px] w-8 bg-red-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-red-400 sm:text-[11px]">
                Events & Experiences
              </span>
            </div>

            {/* Heading */}
            <p className="font-[Poppins] text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.13] tracking-[-0.045em] text-white">
              Events that bring
              <span className="mt-1 block font-extrabold text-red-500">
                industries together.
              </span>
            </p>

            {/* Accent Line */}
            <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-red-600 to-red-400 lg:mx-0" />

            {/* Description */}
            <p className="mx-auto mt-6 max-w-[520px] text-[13px] font-semibold leading-[1.9] text-slate-400 sm:text-[15px] lg:mx-0">
              Tresub Media organises industry-focused events that bring
              businesses and professionals together in person &mdash; platforms
              for networking, knowledge exchange, business development, product
              showcasing, brand visibility and industry engagement.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">

              <a
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-red-600 px-5 py-3 text-[12px] font-semibold text-white shadow-[0_8px_25px_rgba(229,9,25,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-red-500 hover:shadow-[0_15px_35px_rgba(229,9,25,0.35)]"
              >
                Get in Touch
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={15} />
                </span>
              </a>

              <a
                href="#event-platforms"
                className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-[12px] font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:bg-red-500/10 hover:text-white"
              >
                Explore Events
                <MoveDownRight
                  size={15}
                  className="text-red-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>

            </div>

            {/* Bottom Detail */}
            <div className="mt-10 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-red-500/70" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Creating meaningful industry connections
              </span>
            </div>
          </Reveal>

          {/* RIGHT IMAGE - 3D DESIGN */}
          <Reveal
            delay={150}
            className="relative mx-auto w-full max-w-[650px] lg:mx-0"
          >

            {/* Ambient Glow */}
            <div className="absolute -inset-10 rounded-[40px] bg-red-500/[0.12] blur-[65px]" />

            {/* Back 3D Layer */}
            <div className="absolute inset-4 translate-x-4 translate-y-5 rotate-2 rounded-[28px] border border-red-500/20 bg-gradient-to-br from-red-500/10 to-[#101d30] shadow-2xl" />

            {/* Middle Layer */}
            <div className="absolute inset-2 -translate-x-1 translate-y-2 -rotate-1 rounded-[25px] border border-white/10 bg-[#132238] shadow-xl" />

            {/* Main 3D Frame */}
            <div
              className="group relative rounded-[24px] border border-white/15 bg-gradient-to-br from-white/[0.13] via-[#14243a] to-[#07111f] p-2 shadow-[0_35px_90px_rgba(0,0,0,0.55)] transition-all duration-700 ease-out hover:-translate-y-2 hover:rotate-y-2 hover:rotate-x-1 hover:shadow-[0_45px_100px_rgba(0,0,0,0.65)] sm:p-3"
              style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
            >

              {/* Image */}
              <div className="relative overflow-hidden rounded-[17px] border border-white/10">
                <img
                  src={RightImg}
                  alt="Tresub Media event — audience and speaker on stage"
                  className="h-[320px] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06] sm:h-[420px] md:h-[480px] lg:h-[520px]"
                />

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111f]/65 via-transparent to-[#07111f]/15" />

                {/* Light Reflection */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-transparent opacity-70" />

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-400 to-transparent" />
              </div>

              {/* Frame Highlights */}
              <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/10" />
            </div>

            {/* Decorative Corners */}
            <div className="absolute -right-3 -top-3 h-16 w-16 rounded-tr-[22px] border-r-2 border-t-2 border-red-500/70" />
            <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-bl-[22px] border-b-2 border-l-2 border-red-500/50" />

            {/* Small Decorative Light */}
            <div className="absolute -right-5 bottom-16 h-3 w-3 rounded-full bg-red-500 shadow-[0_0_25px_rgba(239,68,68,0.9)]" />

          </Reveal>
        </div>
      </div>
    </section>
  );
}
