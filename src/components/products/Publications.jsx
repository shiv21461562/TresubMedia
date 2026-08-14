import ProductCard from "./ProductCard";

export default function Publications({ products }) {
  return (
    <section
      id="publications"
      className="bg-black py-12 sm:py-16 md:py-24 relative overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] lg:w-[900px] h-[400px] sm:h-[600px] md:h-[800px] lg:h-[900px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ================= HEADING ================= */}

        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <span className="text-red-500 font-semibold tracking-[0.2em] text-[10px] sm:text-sm uppercase">
            Our Publications
          </span>

          <h2 className="mt-3 px-4 text-center font-[Poppins] text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-white sm:mt-4 sm:px-0 sm:text-4xl md:text-5xl">
            Trusted <span className="font-extrabold text-red-600">Across</span>{" "}
            Industries
          </h2>

          <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto px-4 sm:px-0">
            Tresub Media Hub connects professionals through industry-leading
            publications covering Renewable Energy, Electrical and Construction
            sectors.
          </p>
        </div>

        {/* ================= CARDS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {products.map((item, index) => (
            <ProductCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
