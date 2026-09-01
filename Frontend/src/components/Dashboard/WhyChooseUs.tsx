const features = [
  {
    icon: "🏍️",
    title: "Wide Range of Bikes",
    description:
      "Choose from scooters, cruisers, sports bikes and more to match your journey.",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    description:
      "Enjoy transparent and competitive rental prices with no unnecessary surprises.",
  },
  {
    icon: "⚡",
    title: "Easy & Fast Booking",
    description:
      "Find your bike, select your dates and complete your booking in just a few steps.",
  },
  {
    icon: "🛡️",
    title: "Reliable & Safe",
    description:
      "Our vehicles are maintained regularly so you can ride with confidence.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Why choose us
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need for a better ride
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base">
            We make bike rentals simple, convenient and reliable from
            the moment you choose your ride until you return it.
          </p>
        </div>

        {/* Features */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl transition group-hover:bg-blue-600">
                <span className="transition group-hover:grayscale">
                  {feature.icon}
                </span>
              </div>

              {/* Content */}
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;