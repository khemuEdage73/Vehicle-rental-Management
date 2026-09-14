import { Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import AuthInitializer from "./components/auth/AuthInitializer";
import Vehicles from "./pages/vehicles/Vehicles";
import CustomerLayout from "./components/Layout/CustomerLayout";
import VehicleDetailsPage from "./pages/vehicles/VehicleDetailsPage";
import MyBookings from "./pages/bookings/MyBookings";
import ProtectedRoute from "./routes/ProtectedRoutes";
import BookingDetails from "./pages/bookings/BookingDetails";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminBookingDetails from "./pages/admin/AdminBookingDetails";
import AdminRoute from "./routes/AdminRoutes";
import AdminVehicles from "./pages/admin/AdminVehicles";
import AddVehicle from "./pages/admin/AddVehicle";
import EditVehicle from "./pages/admin/EditVehicle";
import AdminVehicleDetails from "./pages/admin/AdminVehicleDetails";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";

function App() {
  return (
    <>
      <AuthInitializer />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<CustomerLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/:id" element={<VehicleDetailsPage />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected routes  */}
          <Route element={<ProtectedRoute />}>
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/my-bookings/:id" element={<BookingDetails />} />
            <Route element={<AdminRoute />}>
              <Route path="/admin/bookings" element={<AdminBookings />} />
              <Route
                path="/admin/bookings/:id"
                element={<AdminBookingDetails />}
              />
              <Route path="/admin/vehicles" element={<AdminVehicles />} />
              <Route
                path="/admin/vehicles/addVehicle"
                element={<AddVehicle />}
              />
              <Route
                path="/admin/vehicles/:id"
                element={<AdminVehicleDetails />}
              />
              <Route
                path="/admin/vehicles/edit/:id"
                element={<EditVehicle />}
              />
            </Route>
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
