import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {useForm} from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"

import { AppDispatch, RootState } from "../../redux/store";
import {register} from "../../redux/slices/authSlice"

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  phone: string;
}

const Register = () => {
   const [showPassword, setShowPassword] = useState(false);

   const dispatch = useDispatch<AppDispatch>()
   const navigate = useNavigate();

  const {loading, error, success} = useSelector((state: RootState) =>
    state.auth
  );


   const {
     register : registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>();


  const onSubmit = async(data: RegisterFormData) => {
   const resultAction = await dispatch(register(data));

    if (register.fulfilled.match(resultAction)) {
      navigate("/login");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* header */}
         <div className="text-center mb-8">
             <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>
          <p className="text-gray-500 mt-2">
            Vehicle Rental Management System
          </p>  
         </div>

          {/* API Error */}
        {error && (
          <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mb-5 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-600">
            Registration successful
          </div>
        )}
         <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name  */}
          <div className="mb-5">
           <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              className={`w-full px-4 py-3 border rounded-lg outline-none ${
                errors.name
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
              {...registerField("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
            />
             {errors.name && (
              <p className="text-sm text-red-500 mt-1">
                {errors.name.message}
              </p>
            )}
            </div>

            {/* Email  */}
            <div className="mb-5">
              <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className={`w-full px-4 py-3 border rounded-lg outline-none ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
              {...registerField("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
             {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
            </div>
            {/* Phone  */}
            <div className="mb-5">
               <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Phone
            </label>  
            <input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              className={`w-full px-4 py-3 border rounded-lg outline-none ${
                errors.phone
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
              {...registerField("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">
                {errors.phone.message}
              </p>
            )}
            </div>
             {/* Password */}
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className={`w-full px-4 py-3 pr-16 border rounded-lg outline-none ${
                  errors.password
                    ? "border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }`}
                {...registerField("password", {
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
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
          >
              {loading ? (
    <>
      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Registering...
    </>
  ) : (
    "Register"
  )}
            
          </button>
         </form>
         {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register
