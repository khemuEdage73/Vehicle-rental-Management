import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { AppDispatch, RootState } from "../../redux/store";
import {
  register as registerUser,
  clearError,
} from "../../redux/slices/authSlice";

interface RegisterFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state: RootState) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const onSubmit = async (data: RegisterFormData) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...registerData } = data;

    const resultAction = await dispatch(registerUser(registerData));

    if (registerUser.fulfilled.match(resultAction)) {
      navigate("/login", {
        state: {
          registrationSuccess: true,
        },
      });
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
        <div className="grid min-h-[680px] md:grid-cols-2">
          {/* =====================================================
              LEFT BRANDING SECTION
          ====================================================== */}

          <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-slate-900 p-10 text-white">
            {/* Decorative circle */}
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

                  <p className="text-xs text-slate-400">Bike Rental</p>
                </div>
              </div>

              {/* Main message */}
              <div className="mt-28 max-w-sm">
                <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-400">
                  Ready to hit the road?
                </p>

                <h1 className="text-4xl font-bold leading-tight">
                  Your next ride is just a few clicks away.
                </h1>

                <p className="mt-5 leading-7 text-slate-400">
                  Create your account, explore our bikes, choose your dates, and
                  get ready for your next journey.
                </p>
              </div>
            </div>

            {/* Benefits */}
            <div className="relative z-10 flex items-center gap-6 text-sm">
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

          {/* =====================================================
              RIGHT REGISTER SECTION
          ====================================================== */}

          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
            <div className="w-full max-w-md">
              {/* Mobile Logo */}
              <div className="mb-8 flex items-center gap-3 md:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
                  VR
                </div>

                <div>
                  <p className="font-semibold text-slate-900">VehicleRent</p>

                  <p className="text-xs text-slate-500">Bike Rental</p>
                </div>
              </div>

              {/* Header */}
              <div className="mb-8">
                <p className="mb-2 text-sm font-medium text-blue-600">
                  Get started
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  Create your account
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Sign up to discover and book your perfect ride.
                </p>
              </div>

              {/* =================================================
                  API ERROR
              ================================================== */}

              {error && (
                <div className="mb-6 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <span>{error}</span>

                  <button
                    type="button"
                    onClick={() => dispatch(clearError())}
                    className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xl font-semibold leading-none text-red-600 transition hover:bg-red-100 hover:text-red-800"
                    aria-label="Close error"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* =================================================
                  FORM
              ================================================== */}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Full name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 ${
                      errors.name
                        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                        : "border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    }`}
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                  />

                  {errors.name && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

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

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Phone number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter your 10-digit phone number"
                    autoComplete="tel"
                    inputMode="numeric"
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 ${
                      errors.phone
                        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                        : "border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    }`}
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Enter a valid 10-digit phone number",
                      },
                    })}
                  />

                  {errors.phone && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      autoComplete="new-password"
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

                  <p className="mt-2 text-xs text-slate-400">
                    Password must contain at least 6 characters.
                  </p>
                </div>
                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Confirm password
                  </label>

                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-20 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 ${
                        errors.confirmPassword
                          ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                          : "border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      }`}
                      {...register("confirmPassword", {
                        required: "Please confirm your password",

                        validate: (value, formValues) =>
                          value === formValues.password ||
                          "Passwords do not match",
                      })}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {errors.confirmPassword && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {/* Register Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-blue-300"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Creating account...
                    </>
                  ) : (
                    "Create account"
                  )}
                </button>
              </form>

              {/* Login */}
              <p className="mt-8 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                >
                  Sign in
                </Link>
              </p>

              {/* Footer */}
              <p className="mt-8 text-center text-xs text-slate-400">
                © 2026 VehicleRent. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
