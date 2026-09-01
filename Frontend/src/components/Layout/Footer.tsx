import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

const Footer = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/dashboard" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                VR
              </div>

              <div>
                <h2 className="text-lg font-bold">VehicleRent</h2>

                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                  Bike Rentals
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              Your trusted platform for convenient, affordable and reliable bike
              rentals. Choose your ride and enjoy the journey.
            </p>

            <div className="mt-6 flex gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-500">
                f
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-500">
                X
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-500">
                in
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-500">
                ◎
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/dashboard"
                  className="text-sm text-slate-400 transition hover:text-blue-500"
                >
                  Browse Bikes
                </Link>
              </li>
              {user ? (
                <>
                  <li>
                    <Link
                      to="/bookings"
                      className="text-sm text-slate-400 transition hover:text-blue-500"
                    >
                      My Bookings
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/profile"
                      className="text-sm text-slate-400 transition hover:text-blue-500"
                    >
                      My Profile
                    </Link>
                  </li>
                </>
              ) : (
                <li>
                  <Link
                    to="/login"
                    className="text-sm text-slate-400 transition hover:text-blue-500"
                  >
                    Login
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Support
            </h3>

            <ul className="mt-5 space-y-4">
              <li>
                <p className="text-xs text-slate-500">Need help?</p>

                <p className="mt-1 text-sm text-slate-300">
                  support@vehiclerent.com
                </p>
              </li>

              <li>
                <p className="text-xs text-slate-500">Phone</p>

                <p className="mt-1 text-sm text-slate-300">+91 98765 43210</p>
              </li>

              <li>
                <p className="text-xs text-slate-500">Availability</p>

                <p className="mt-1 text-sm text-slate-300">
                  24/7 Customer Support
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-slate-800 pt-6">
          <div className="flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} VehicleRent. All rights reserved.
            </p>

            <div className="flex gap-6">
              <button className="transition hover:text-slate-300">
                Privacy Policy
              </button>

              <button className="transition hover:text-slate-300">
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
