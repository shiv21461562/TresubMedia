function BusinessOpportunities() {
  const opportunities = [
    {
      number: "01",
      title: "Advertising",
      text: "Reach relevant professional audiences through advertising across our specialised media brands.",
    },
    {
      number: "02",
      title: "Sponsorship",
      text: "Build stronger brand visibility through sponsorship opportunities at our industry events.",
    },
    {
      number: "03",
      title: "Exhibitions",
      text: "Meet businesses, professionals and decision makers through exhibition opportunities.",
    },
    {
      number: "04",
      title: "Partnerships",
      text: "Create broader partnerships spanning our media platforms and business events.",
    },
  ];

  return (
    <section className="bg-[#f8fafc] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="overflow-hidden rounded-[32px] bg-[#07152f] shadow-2xl">

          <div className="grid lg:grid-cols-2">

            {/* Left Content */}
            <div className="px-7 py-14 sm:px-12 lg:px-14">

              <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-red-400">
                Business Opportunities
              </span>

           <h2 className="mx-auto mt-6 px-4 text-left font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-white sm:px-0 sm:text-4xl">
  Find The Right Way To{" "}
  <span className="font-extrabold text-red-500">
    Work With Us
  </span>
</h2>

              <p className="mt-6 text-sm leading-7 text-gray-300 sm:text-base">
                Companies can work with Tresub Media in several ways —
                through advertising across our media brands, sponsorship
                or exhibition space at our events, or a broader
                partnership spanning media and events together.
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base">
                Our team works with each business to identify the right
                combination of platforms for their goals.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Talk To Our Team →
              </a>

            </div>

            {/* Right Cards */}
            <div className="grid bg-[#0b1b38] sm:grid-cols-2">

              {opportunities.map((item) => (
                <div
                  key={item.number}
                  className="border-b border-white/10 p-7 sm:border-r"
                >
                  <span className="text-xs font-bold text-red-400">
                    {item.number}
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {item.text}
                  </p>

                  <div className="mt-6 h-1 w-8 rounded-full bg-red-500" />
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default BusinessOpportunities;