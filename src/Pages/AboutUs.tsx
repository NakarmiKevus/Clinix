function AboutUs() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8 sm:px-8 sm:py-12 lg:px-20 2xl:px-0">
      <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
        <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em]">
          ABOUT CLINIX
        </p>

        <h1 className="min-w-0 font-manrope text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Healthcare should feel
          <span className="block font-playfair font-normal text-[#126B82]">
            human.
          </span>
        </h1>

        <p className="mb-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
          Clinix brings people, care teams, and everyday healthcare journeys
          together in one connected experience.
        </p>

        <div className="flex min-w-0 flex-col gap-6 rounded-xl border border-gray-200 px-4 py-5 sm:px-8 sm:py-8 lg:px-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-manrope text-xl font-semibold text-gray-900 sm:text-2xl">
              Our mission
            </h2>

            <p className="break-words text-sm leading-7 text-gray-500 sm:text-base">
              To make quality healthcare easier to access, easier to understand,
              and more connected at every stage of a patient's journey.
            </p>
          </div>

          <hr className="border-t border-neutral-200" />

          <div className="flex flex-col gap-2">
            <h2 className="font-manrope text-xl font-semibold text-gray-900 sm:text-2xl">
              Our vision
            </h2>

            <p className="break-words text-sm leading-7 text-gray-500 sm:text-base">
              A healthier community supported by compassionate people, clear
              information, and coordinated care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
