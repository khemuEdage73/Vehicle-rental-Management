import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../redux/store";
import { useState } from "react";
import { logout } from "../../redux/slices/authSlice";

const Navbar = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-medium transition ${
      isActive ? "text-blue-600" : "text-white hover:text-blue-600"
    }`;

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/dashboard");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#0F172A] backdrop-blur">
      <div className="flex h-16 w-full items-center justify-between px-6 lg:px-10">
        {" "}
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm">
            VR
          </div>

          <div className="hidden sm:block">
            <p className="text-base font-bold leading-none text-white">
              VehicleRent
            </p>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Bike Rentals
            </p>
          </div>
        </Link>
        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/dashboard" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/vehicles" className={navLinkClass}>
            Browse Bikes
          </NavLink>

          {user?.role === "customer" && (
            <>
              <NavLink to="/my-bookings" className={navLinkClass}>
                My Bookings
              </NavLink>

              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
            </>
          )}

          {user?.role === "admin" && (
            <>
              <NavLink to="/admin/vehicles" className={navLinkClass}>
                Manage Vehicles
              </NavLink>

              <NavLink to="/admin/bookings" className={navLinkClass}>
                All Bookings
              </NavLink>

              <NavLink to="/admin/users" className={navLinkClass}>
                Users
              </NavLink>
            </>
          )}
        </nav>
        {/* Right Side */}
        {/* Right Side */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-100 hover:text-slate-900"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {/* Notification */}
              <button
                type="button"
                aria-label="Notifications"
                className="relative hidden h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 sm:flex"
              >
                <span className="text-lg">🔔</span>

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
              </button>

              {/* Profile */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition bg-slate-100 "
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="hidden text-left lg:block">
                    <p className="text-sm font-semibold text-black">
                      {user.name}
                    </p>

                    <p className="text-xs text-slate-400">{user.role}</p>
                  </div>
                </button>

                {/* Existing dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="text-sm font-semibold text-slate-800">
                        {user?.name || "User"}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-400">
                        {user?.email}
                      </p>
                    </div>

                    <div className="p-1">
                      {user.role === "customer" && (
                        <>
                          <Link
                            to="/profile"
                            onClick={() => setProfileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                          >
                            My Profile
                          </Link>

                          <Link
                            to="/my-bookings"
                            onClick={() => setProfileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                          >
                            My Bookings
                          </Link>
                        </>
                      )}

                      {user.role === "admin" && (
                        <>
                          <Link
                            to="/admin/vehicles"
                            onClick={() => setProfileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                          >
                            Manage Vehicles
                          </Link>

                          <Link
                            to="/admin/bookings"
                            onClick={() => setProfileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                          >
                            All Bookings
                          </Link>

                          <Link
                            to="/admin/users"
                            onClick={() => setProfileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                          >
                            Manage Users
                          </Link>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 transition hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
