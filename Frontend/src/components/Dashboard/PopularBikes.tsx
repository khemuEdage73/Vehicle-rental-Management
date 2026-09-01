import { Link } from "react-router-dom";

interface Bike {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  transmission: string;
  mileage: string;
}

const bikes: Bike[] = [
  {
    id: 1,
    name: "Royal Enfield Classic 350",
    category: "Cruiser",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85",
    transmission: "Manual",
    mileage: "35 km/l",
  },
  {
    id: 2,
    name: "Yamaha MT-15",
    category: "Sports",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
    transmission: "Manual",
    mileage: "48 km/l",
  },
  {
    id: 3,
    name: "Honda Activa 6G",
    category: "Scooter",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1558980394-0c7f2c9c8c0b?auto=format&fit=crop&w=900&q=85",
    transmission: "Automatic",
    mileage: "50 km/l",
  },
];

const PopularBikes = () => {
  return (
    <section className="bg-slate-50 px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Explore our fleet
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Popular bikes
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Find the perfect bike for your next trip. Choose from our
              most popular rides.
            </p>
          </div>

          <Link
            to="/vehicles"
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            View all bikes →
          </Link>
        </div>

        {/* Bikes */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => (
            <div
              key={bike.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Category */}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                  {bike.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">

                <h3 className="text-lg font-bold text-slate-900">
                  {bike.name}
                </h3>

                {/* Specifications */}
                <div className="mt-4 flex items-center gap-5 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    ⚙️ {bike.transmission}
                  </span>

                  <span className="flex items-center gap-1.5">
                    ⛽ {bike.mileage}
                  </span>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-5">

                  <div>
                    <span className="text-2xl font-bold text-slate-900">
                      ₹{bike.price}
                    </span>

                    <span className="ml-1 text-sm text-slate-500">
                      / day
                    </span>
                  </div>

                  <Link
                    to={`/vehicles/${bike.id}`}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    View Bike
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularBikes;