import productBG from "../../assets/productBG7.png";

export default function ProductsHero({ loaded, features }) {
  return (
    <section className="relative w-full min-h-[500px] sm:min-h-[550px] md:min-h-[600px] lg:min-h-[650px] bg-black overflow-hidden">
      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 w-full h-full flex items-center justify-end">
        <img
          src={productBG}
          alt="Tresub Media Products"
          className="
            h-full
            w-auto
            object-contain
            opacity-100
            mr-0
            sm:mr-2
            md:mr-4
            lg:mr-8
          "
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/85 sm:bg-black/40 md:bg-black/20 lg:bg-transparent" />
      </div>

      {/* ================= CONTENT ================= */}

      <div
        className="
          relative
          z-10
          w-full
          max-w-[1600px]
          mx-auto
          px-4
          sm:px-6
          lg:px-16
          flex
          items-end
          sm:items-center
          min-h-[500px]
          sm:min-h-[550px]
          md:min-h-[600px]
          lg:min-h-[650px]
          pt-28
          sm:pt-16
          md:pt-20
          lg:pt-24
          pb-8
          sm:pb-0
        "
      >
        <div className="max-w-full sm:max-w-xl lg:max-w-[550px] text-left">
          {/* ================= BADGE ================= */}

          <span
            className={`
              block
              w-fit
              mx-auto
              lg:mx-0
              mt-4
              lg:mt-12
              bg-red-600
              text-white
              text-[10px]
              sm:text-xs
              font-bold
              tracking-[0.18em]
              px-4
              sm:px-5
              py-2
              sm:py-2.5
              rounded-md
              transition-all
              duration-700
              ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }
            `}
          >
            OUR PRODUCTS
          </span>

          {/* ================= HEADING ================= */}

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
            className={`
              mt-4
              sm:mt-6
              pb-4
              mb-4
              sm:mb-6
              text-2xl
              sm:text-4xl
              md:text-5xl
              lg:text-5xl
              font-bold
              tracking-tight
              text-white
              leading-[1.05]
              text-center
              lg:text-left
              whitespace-nowrap
              transition-all
              duration-700
              delay-150
              ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }
            `}
          >
            News Insights <span className="text-red-500">Impact</span>
          </h1>

          {/* ================= DESCRIPTION ================= */}

          <p
            className={`
              mt-4
              sm:mt-6
              text-sm
              sm:text-base
              md:text-lg
              text-gray-200
              leading-relaxed
              max-w-full
              sm:max-w-lg
              transition-all
              duration-700
              delay-300
              ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }
            `}
          >
            Tresub Media delivers trusted journalism and industry intelligence
            through diverse platforms that inform, engage and empower
            professionals across sectors.
          </p>

          {/* ================= DIVIDER ================= */}

          <div
            className={`
              mt-5
              sm:mt-7
              w-16
              sm:w-20
              h-1
              bg-red-600
              rounded-full
              transition-all
              duration-700
              delay-400
              ${
                loaded
                  ? "opacity-100 scale-x-100"
                  : "opacity-0 scale-x-0 origin-left"
              }
            `}
          />

          {/* ================= FEATURES ================= */}

          <div
            className={`
              mt-5
              sm:mt-7
              space-y-3
              sm:space-y-4
              pb-4
              sm:pb-0
              transition-all
              duration-700
              delay-500
              ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }
            `}
          >
            {/* Features will be passed from parent */}

            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start sm:items-center gap-2.5 sm:gap-4"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600 text-white shadow-lg shadow-red-900/30">
                  <Icon
                    size={14}
                    strokeWidth={2}
                    className="sm:w-[19px] sm:h-[19px]"
                  />
                </span>

                <div>
                  <h3 className="font-semibold text-white text-xs sm:text-base">
                    {title}
                  </h3>

                  <p className="mt-0.5 text-[11px] sm:text-sm text-gray-300 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= BOTTOM FADE ================= */}

      <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
