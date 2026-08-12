import React, { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Users,
  Layers,
  Megaphone,
  Handshake,
  Zap,
  Sun,
  Mic2,
} from "lucide-react";
import RightImg from "../assets/events/RightImg.png";

const eventPlatforms = [
  {
    icon: Zap,
    tag: "ETES",
    title: "Electrical & Power Industry Event",
    description:
      "Tresub Media's event platform for the electrical and power industry, bringing together businesses and professionals from across the sector for engagement, networking and business development.",
    points: [
      {
        label: "Who participates",
        text: "Manufacturers, OEMs, technology providers, EPC companies, consultants, contractors, engineers and procurement professionals",
      },
      {
        label: "Exhibitor opportunities",
        text: "Showcase products, technologies and solutions to a dedicated electrical and power industry audience",
      },
      {
        label: "Sponsorship",
        text: "Packages to increase visibility and association with the event",
      },
      {
        label: "Partnerships",
        text: "Knowledge, association and strategic partners are welcome",
      },
    ],
    link: "etesevent.com",
  },
  {
    icon: Sun,
    tag: "PowerPax",
    title: "Renewable Energy Expo",
    description:
      "Tresub Media's exhibition platform for the renewable energy industry, connecting businesses, technology providers and industry professionals through a dedicated expo experience.",
    points: [
      {
        label: "Who participates",
        text: "Renewable energy manufacturers, technology providers, EPC companies, project developers, consultants and investors",
      },
      {
        label: "Exhibition opportunities",
        text: "Dedicated exhibition space to showcase products and technologies",
      },
      {
        label: "Sponsorship",
        text: "Enhanced visibility and brand association across the expo",
      },
      {
        label: "Business networking",
        text: "Direct conversations between exhibitors, attendees and industry stakeholders",
      },
    ],
    link: "powerpaxindia.com",
  },
  {
    icon: Mic2,
    tag: "RePax India",
    title: "Renewable Energy Conference",
    description:
      "Tresub Media's conference platform for the renewable energy industry, created to bring together industry voices for structured knowledge exchange and dialogue.",
    points: [
      {
        label: "Audience",
        text: "Industry leaders, project developers, consultants, technology providers, investors and institutional stakeholders",
      },
      {
        label: "Speaking & participation",
        text: "Opportunities for industry leaders and experts",
      },
      {
        label: "Sponsorship",
        text: "Align your brand with a focused renewable energy conference audience",
      },
      {
        label: "Partnerships",
        text: "Knowledge, association and strategic partners are welcome",
      },
    ],
    link: "repaxindia.com",
  },
];

const mediaOfferings = [
  {
    icon: Layers,
    title: "Magazine Advertising",
    text: "Advertise within the print/digital magazine formats of our media brands",
  },
  {
    icon: Megaphone,
    title: "Digital Advertising",
    text: "Placements across our media brand websites and digital channels",
  },
  {
    icon: Layers,
    title: "Website Advertising",
    text: "Dedicated website advertising positions on our media brands",
  },
  {
    icon: Users,
    title: "Brand Features",
    text: "Featured coverage of your business, products or projects",
  },
  {
    icon: Mic2,
    title: "Executive / Leadership Visibility",
    text: "Profile opportunities for company leadership",
  },
  {
    icon: Zap,
    title: "Product & Technology Promotion",
    text: "Introduce and position new products or technologies",
  },
  {
    icon: CalendarDays,
    title: "Event Sponsorship",
    text: "Sponsorship packages across ETES, PowerPax and RePax India",
  },
  {
    icon: MapPin,
    title: "Exhibition Opportunities",
    text: "Exhibition space at our event platforms",
  },
  {
    icon: Handshake,
    title: "Integrated Media + Event Campaigns",
    text: "Combined campaigns spanning media brands and events",
  },
];

const partnershipTypes = [
  {
    title: "Media Partnerships",
    text: "Collaborations that extend the reach of our media brands or a partner's own media presence",
  },
  {
    title: "Event Partnerships",
    text: "Collaboration on the planning, promotion or delivery of our event platforms",
  },
  {
    title: "Exhibition Partnerships",
    text: "Partnerships focused on exhibitor engagement and exhibition experience",
  },
  {
    title: "Knowledge Partnerships",
    text: "Collaboration with organisations contributing expertise, research or industry insight",
  },
  {
    title: "Technology Partnerships",
    text: "Partnerships with technology providers supporting our media or event platforms",
  },
  {
    title: "Industry Association Partnerships",
    text: "Collaboration with associations representing our industries of focus",
  },
  {
    title: "Strategic Partnerships",
    text: "Broader collaborations aligned with Tresub Media's long-term direction",
  },
];

/* ----------------------------------------------------------------
   Reveal — fades + slides content up into place the moment it
   scrolls into view. Wrap any block with it; pass `delay` (ms) to
   stagger a group of siblings (cards, list items, etc).
----------------------------------------------------------------- */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionEyebrow({ children, center = false }) {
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

function Events() {
  return (
    <main className="bg-white min-h-screen text-slate-900">
      {/* HERO */}
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* LEFT: TEXT */}
            <Reveal className="max-w-xl">
            <h1 className="mt-4 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:px-0 sm:text-4xl md:text-5xl lg:text-5xl md:text-left">
  Events that bring
  <span className="block font-extrabold text-red-600">
    industries together.
  </span>
</h1>

              <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-500 leading-relaxed">
                Tresub Media organises industry-focused events that bring
                businesses and professionals together in person &mdash;
                platforms for networking, knowledge exchange, business
                development, product showcasing, brand visibility and industry
                engagement.
              </p>

            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-sm font-semibold">
  <a
    href="/contact"
    className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2.5 sm:px-5 sm:py-3 rounded-full hover:bg-red-600 transition-colors duration-300"
  >
    Get in Touch
    <ArrowUpRight size={14} />
  </a>

  <a
    href="#event-platforms"
    className="ml-1 sm:ml-0 inline-flex items-center gap-1 text-red-600 border border-red-600 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 self-center text-xs sm:text-sm"
  >
    Explore Events
    <ArrowUpRight size={13} />
  </a>
</div>
            </Reveal>

            {/* RIGHT: IMAGE */}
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

      {/* EVENT PLATFORMS */}

      <section id="event-platforms" className="px-6 py-20 md:py-24">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
            <SectionEyebrow center>Our Events</SectionEyebrow>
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {eventPlatforms.map((event, index) => {
              const Icon = event.icon;
              return (
                <Reveal key={index} delay={index * 120}>
                  <article className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/20 hover:border-slate-900 transition-all duration-300 flex flex-col h-full">
                    {/* SWEEP BACKGROUND (left -> right, dark, on hover) */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-slate-900 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out pointer-events-none"
                    />

                    {/* HEADER */}
                    <div className="relative p-6 pb-0 flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-red-50 group-hover:bg-white/10 flex items-center justify-center transition-colors duration-300">
                        <Icon
                          size={22}
                          className="text-red-600 group-hover:text-red-400 transition-colors duration-300"
                        />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-red-600 group-hover:text-red-400 transition-colors duration-300">
                        {event.tag}
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="relative p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold leading-tight text-slate-900 group-hover:text-white transition-colors duration-300">
                        {event.title}
                      </h3>

                      <p className="text-slate-500 group-hover:text-slate-300 mt-3 text-sm leading-relaxed transition-colors duration-300">
                        {event.description}
                      </p>

                      <ul className="mt-5 space-y-3 flex-1">
                        {event.points.map((point, i) => (
                          <li key={i} className="text-sm">
                            <span className="font-semibold text-slate-900 group-hover:text-white transition-colors duration-300">
                              {point.label}:
                            </span>{" "}
                            <span className="text-slate-500 group-hover:text-slate-300 transition-colors duration-300">
                              {point.text}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center gap-2 mt-6 text-sm text-slate-500 group-hover:text-slate-300 transition-colors duration-300">
                        <MapPin size={15} />
                        India
                      </div>

                      <a
                        href={`https://${event.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 flex items-center gap-2 font-semibold text-slate-900 group-hover:text-white transition-colors duration-300"
                      >
                        Explore {event.tag}
                        <ArrowUpRight
                          size={18}
                          className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                        />
                      </a>

                      <a
                        href={`https://${event.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-400 mt-1 hover:!text-red-400 transition-colors duration-300"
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

      {/* MEDIA & ADVERTISING */}
      <section className="px-6 py-16 md:py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mx-auto text-center mb-8 md:mb-14">
            <SectionEyebrow center>Media &amp; Advertising</SectionEyebrow>

        <h2 className="mt-3 font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#111827] sm:text-4xl md:text-5xl">
  Media &amp; Advertising
</h2>

            <p className="mt-4 md:mt-5 text-sm sm:text-base text-slate-500 leading-6 md:leading-relaxed">
              Tresub Media offers businesses a range of media and advertising
              opportunities across Electrical Mirror, Renewable Mirror and
              Construction Mirror, plus sponsorship and exhibition opportunities
              across our event platforms. Every option is designed to put your
              business in front of an industry-specific, relevant audience.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {mediaOfferings.map((offer, index) => {
              const Icon = offer.icon;

              return (
                <Reveal key={index} delay={(index % 3) * 100}>
                  <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-red-600 hover:-translate-y-1 transition-all duration-300 h-full">
                    <Icon size={20} className="text-red-600 mb-4" />

                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                      {offer.title}
                    </h3>

                    <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-6">
                      {offer.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Action Buttons */}
          <Reveal className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 md:gap-4 mt-10">
            <a
              href="/media-kit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-md shadow-red-600/20"
            >
              Request Media Kit
              <ArrowUpRight size={15} />
            </a>

            <a
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-md shadow-red-600/20"
            >
              Talk to Our Team
              <ArrowUpRight size={15} />
            </a>

            <a
              href="/advertise"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-md shadow-red-600/20"
            >
              Advertise With Us
              <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* PARTNERSHIPS */}
      <section className="px-6 py-20 md:py-24">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
            <SectionEyebrow center>Partnerships</SectionEyebrow>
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

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
            {partnershipTypes.map((partner, index) => (
              <Reveal key={index} delay={(index % 2) * 100}>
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

      {/* CTA */}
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

              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-full font-semibold hover:bg-red-600 hover:text-white transition-colors duration-300 whitespace-nowrap"
              >
                Get in Touch
                <ArrowUpRight size={18} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default Events;
