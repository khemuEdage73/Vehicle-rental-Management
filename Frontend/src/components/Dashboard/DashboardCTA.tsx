import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import type { DashboardStats } from "../../api/dashboard.api";

interface HeroSectionProps {
  stats: DashboardStats | null;
}

const DashboardCTA = ({ stats }: HeroSectionProps) => {
  const user = useSelector((state: RootState) => state.auth.user);
  

  return (
    <section className="bg-slate-50 px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Statistics */}
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-2 lg:grid-cols-4">

          <div className="border-b border-slate-200 p-8 text-center sm:border-r lg:border-b-0">
            <p className="text-3xl font-bold text-blue-600">
              {stats ? `${stats.totalAvailableBikes}+` : "—"}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Bikes Available
            </p>
          </div>

          <div className="border-b border-slate-200 p-8 text-center lg:border-b-0 lg:border-r">
            <p className="text-3xl font-bold text-blue-600">
              {stats ? `${stats.totalCustomers}+` : "—"}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Happy Customers
            </p>
          </div>

          <div className="border-b border-slate-200 p-8 text-center sm:border-r sm:border-b-0 lg:border-r">
            <p className="text-3xl font-bold text-blue-600">
              {stats ? `${stats.totalLocations}+` : "—"}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Rental Locations
            </p>
          </div>

          <div className="p-8 text-center">
            <p className="text-3xl font-bold text-blue-600">
              24/7
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Customer Support
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="relative mt-12 overflow-hidden rounded-2xl bg-[#0F172A] px-6 py-12 text-center shadow-xl sm:px-12 lg:py-16">

          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Ready to ride?
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Your next adventure starts here.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Find a bike that fits your journey and get on the road
              today. Simple booking, flexible rentals and great rides.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

              <Link
                to="/vehicles"
                className="rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Browse Bikes
              </Link>

              {user && <Link
                to="/bookings"
                className="rounded-lg border border-slate-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-500 hover:text-blue-400"
              >
                View My Bookings
              </Link>}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DashboardCTA;