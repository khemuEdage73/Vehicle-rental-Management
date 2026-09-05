import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { login, clearError } from "../../redux/slices/authSlice";
import Button from "../../components/common/Button";

interface LoginFormData {
  email: string;
  password: string;
}
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const [registrationSuccess, setRegistrationSuccess] = useState(
    Boolean(location.state?.registrationSuccess),
  );

  const { loading, error } = useSelector((state: RootState) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  useEffect(() => {
    if (location.state?.registrationSuccess) {
      navigate("/login", {
        replace: true,
        state: null,
      });
    }
  }, [location.state, navigate]);

  const onSubmit = async (data: LoginFormData) => {
    const resultAction = await dispatch(login(data));

    if (login.fulfilled.match(resultAction)) {
      navigate(from, { replace: true });
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        aria-label="Close login"
      >
        ✕
      </button>
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl border border-slate-200">
        <div className="grid min-h-[620px] md:grid-cols-2">
          {/* Left Branding Section */}
          <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-slate-900 p-10 text-white">
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20" />

            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-500/10" />

            <div className="relative z-10">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 font-bold text-lg">
                  VR
                </div>

                <div>
                  <h2 className="font-semibold tracking-wide">VehicleRent</h2>

                  <p className="text-xs text-slate-400">Management System</p>
                </div>
              </div>

              {/* Main content */}
              <div className="mt-28 max-w-sm">
                <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-400">
                  Your ride starts here
                </p>

                <h1 className="text-4xl font-bold leading-tight">
                  Find the perfect bike for your next journey.
                </h1>

                <p className="mt-5 leading-7 text-slate-400">
                  Explore our collection of bikes, choose your dates, book your
                  ride, and get ready to hit the road.
                </p>
              </div>
            </div>

            {/* Bottom information */}
            <div className="relative z-10 flex items-center gap-6 text-sm text-slate-400">
              <div>
                <p className="text-lg font-semibold text-white">✓ Easy</p>

                <p className="text-sm text-slate-400">Booking</p>
              </div>

              <div className="h-10 w-px bg-slate-700" />

              <div>
                <p className="text-lg font-semibold text-white">✓ Quality</p>

                <p className="text-sm text-slate-400">Bikes</p>
              </div>

              <div className="h-10 w-px bg-slate-700" />

              <div>
                <p className="text-lg font-semibold text-white">✓ Flexible</p>

                <p className="text-sm text-slate-400">Rentals</p>
              </div>
            </div>
          </div>

          {/* Login Section */}
          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
            <div className="w-full max-w-md">
              {/* Mobile Logo */}
              <div className="mb-8 flex items-center gap-3 md:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
                  VR
                </div>

                <div>
                  <p className="font-semibold text-slate-900">VehicleRent</p>

                  <p className="text-xs text-slate-500">Management System</p>
                </div>
              </div>

              {/* Header */}
              <div className="mb-8">
                <p className="mb-2 text-sm font-medium text-blue-600">
                  Welcome back
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  Sign in to your account
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Enter your credentials to access your dashboard.
                </p>
              </div>

              {/* Registration Success */}
              {registrationSuccess && (
                <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  <span>Registration successful. Please login.</span>

                  <button
                    type="button"
                    onClick={() => setRegistrationSuccess(false)}
                    className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-lg font-semibold text-emerald-600 transition hover:bg-emerald-100 hover:text-emerald-800"
                    aria-label="Close message"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* API Error */}
              {error && (
                <div className="mb-6 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <span>{error}</span>

                  <button
                    type="button"
                    onClick={() => dispatch(clearError())}
                    className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-lg font-semibold text-red-600 transition hover:bg-red-100 hover:text-red-800"
                    aria-label="Close error"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 ${
                      errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                        : "border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    }`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />

                  {errors.email && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Password
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-xs font-medium text-blue-600 transition hover:text-blue-700 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-20 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 ${
                        errors.password
                          ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                          : "border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      }`}
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                      })}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Login Button */}
                <Button type="submit" loading={loading} className="w-full">
                  Sign In
                </Button>
              </form>

              {/* Register */}
              <p className="mt-8 text-center text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                >
                  Create an account
                </Link>
              </p>

              {/* Footer */}
              <p className="mt-10 text-center text-xs text-slate-400">
                © 2026 VehicleRent. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
