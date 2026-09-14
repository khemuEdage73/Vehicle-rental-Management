import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import type { DashboardStats } from "../../api/dashboard.api";

interface HeroSectionProps {
  stats: DashboardStats | null;
}

const HeroSection = ({ stats }: HeroSectionProps) => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <section className="relative overflow-hidden bg-[#0F172A]">
      {/* Background decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="max-w-xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Ride freedom. Ride more.
            </p>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              The best way
              <br />
              to <span className="text-blue-500">rent a bike</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
              Choose from a wide range of bikes and hit the road with ease.
              Affordable prices, flexible rentals and unforgettable journeys.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/vehicles"
                className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Explore Bikes
                <span className="text-lg">→</span>
              </Link>

              {user && <Link
                to="/my-bookings"
                className="inline-flex items-center rounded-lg border border-slate-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-500 hover:text-blue-400"
              >
                My Bookings
              </Link>}
            </div>

            {/* Trust points */}
            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="text-xl font-bold text-white">{stats ? `${stats.totalAvailableBikes}+` : "—"}</p>

                <p className="mt-1 text-sm text-slate-400">Bikes</p>
              </div>

              <div className="h-10 w-px bg-slate-700" />

              <div>
                <p className="text-xl font-bold text-white">{stats ? `${stats.totalCustomers}+` : "—"}</p>

                <p className="mt-1 text-sm text-slate-400">Happy Customers</p>
              </div>

              <div className="h-10 w-px bg-slate-700" />

              <div>
                <p className="text-xl font-bold text-white">{stats ? `${stats.totalLocations}+` : "—"}</p>

                <p className="mt-1 text-sm text-slate-400">Locations</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85"
              alt="Motorcycle available for rental"
              className="relative z-10 w-full max-w-xl rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
