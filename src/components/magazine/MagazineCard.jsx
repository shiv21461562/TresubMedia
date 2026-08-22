import React from "react";

import magazine1 from "../../assets/magazine4.jpeg";
import magazine2 from "../../assets/magazine1.jpeg";
import magazine3 from "../../assets/magazine3.jpeg";

const magazines = [
  {
    name: "Electrical Mirror",

    image: magazine1,
    description:
      "Electrical Mirror brings the latest news, industry developments, technology updates and expert insights from the electrical and power sector.",
    website: "https://electricalmirror.net/",
  },
  {
    name: "Renewable Mirror",

    image: magazine3,
    description:
      "Renewable Mirror delivers the latest insights, projects, technologies and developments from the renewable and clean energy sector.",
    website: "https://www.renewablemirror.com/",
  },
  {
    name: "Construction Mirror",

    image: magazine2,
    description:
      "Construction Mirror covers important developments, projects, innovations and trends shaping the construction and infrastructure industry.",
    website: "https://constructionmirror.com/",
  },
];

const MagazineCard = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-white">
        {/* Soft background accents */}
        <div className="pointer-events-none absolute right-[-120px] top-[-150px] h-[200px] w-[400px] rounded-full bg-red-50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-[-180px] left-[-120px] h-[350px] w-[350px] rounded-full bg-gray-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 pt-28 pb-6 sm:px-8 sm:pt-28 sm:pb-8 lg:px-10 lg:pt-38 lg:pb-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Section Label */}
            <div className="mb-7 flex items-center justify-center gap-6 sm:gap-10">
              <span className="h-[2px] w-20 bg-red-500 sm:w-36" />

              <span className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.3em] text-red-600 sm:text-base">
                Our Publications
              </span>

              <span className="h-[2px] w-20 bg-red-500 sm:w-36" />
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold tracking-[-0.04em] text-[#101827] sm:text-5xl md:text-6xl">
              Monthly <span className="text-red-600">Magazines</span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#526079] sm:text-lg">
              Explore our industry-focused magazines bringing you the latest
              news, insights, developments and stories.
            </p>
          </div>
        </div>
      </section>

      {/* ================= MAGAZINES ================= */}
      <section className="bg-[#f8fafc] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {magazines.map((magazine) => (
              <a
                key={magazine.name}
                href={magazine.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${magazine.name} website`}
                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-red-100 hover:shadow-xl"
              >
                {/* ================= IMAGE ================= */}
                <div className="relative flex h-[390px] items-center justify-center overflow-hidden bg-gradient-to-b from-white to-gray-100 p-6 sm:h-[430px]">
                  {/* Image Background Glow */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-50 blur-3xl" />
                  </div>

                  <img
                    src={magazine.image}
                    alt={magazine.name}
                    className="relative z-10 h-full w-full object-contain drop-shadow-lg transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* ================= CONTENT ================= */}
                <div className="px-6 py-7 text-center">
                  {/* Short Name */}
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                    {magazine.shortName}
                  </span>

                  {/* Magazine Name */}
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#101827] transition-colors duration-300 group-hover:text-red-500">
                    {magazine.name}
                  </h2>

                  {/* Accent */}
                  <div className="mx-auto mt-4 h-[3px] w-10 rounded-full bg-red-500 transition-all duration-300 group-hover:w-16" />

                  {/* Description */}
                  <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-gray-500">
                    {magazine.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default MagazineCard;
