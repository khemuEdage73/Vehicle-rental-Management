import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import Loader from "../../components/common/Loader";
import { getAllBookings, type Booking } from "../../api/booking.api";

const AdminBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const response = await getAllBookings();

      setBookings(response.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to fetch bookings.",
        );
      } else {
        toast.error("Unable to fetch bookings.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBookings();
  }, []);

  const getStatusClass = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Confirmed":
        return "bg-blue-100 text-blue-700";
      case "Active":
        return "bg-green-100 text-green-700";
      case "Completed":
        return "bg-slate-100 text-slate-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Manage Bookings</h1>

          <p className="mt-2 text-sm text-slate-500">
            View and manage all vehicle rental bookings.
          </p>
        </div>

        {/* Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Bookings</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {bookings.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Pending</p>
            <p className="mt-2 text-2xl font-bold text-yellow-600">
              {
                bookings.filter(
                  (booking) => booking.bookingStatus === "Pending",
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Active</p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              {
                bookings.filter((booking) => booking.bookingStatus === "Active")
                  .length
              }
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Completed</p>
            <p className="mt-2 text-2xl font-bold text-blue-600">
              {
                bookings.filter(
                  (booking) => booking.bookingStatus === "Completed",
                ).length
              }
            </p>
          </div>
        </div>

        {/* Bookings */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-900">
              All Bookings
            </h2>
          </div>

          {bookings.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-slate-500">No bookings found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead className="bg-slate-50">
                  <tr className="text-left text-sm text-slate-500">
                    <th className="px-6 py-4 font-medium">Booking</th>
                    <th className="px-6 py-4 font-medium">Customer</th>
                    <th className="px-6 py-4 font-medium">Vehicle</th>
                    <th className="px-6 py-4 font-medium">Rental Period</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {bookings.map((booking) => (
                    <tr
                      key={booking._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-900">
                          {booking.bookingNumber}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {booking.paymentStatus}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-medium text-slate-900">
                          {booking.user.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {booking.user.email}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {booking.user.phone}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-medium text-slate-900">
                          {booking.vehicle.basicInfo.brand}{" "}
                          {booking.vehicle.basicInfo.model}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {booking.vehicle.basicInfo.registrationNumber}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        <p>
                          {new Date(booking.pickupDate).toLocaleDateString()}
                        </p>

                        <p className="mt-1">
                          {new Date(
                            booking.expectedReturnDate,
                          ).toLocaleDateString()}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-900">
                          ₹{booking.charges.totalAmount.toLocaleString("en-IN")}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {booking.rentalDays}{" "}
                          {booking.rentalDays === 1 ? "day" : "days"}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                            booking.bookingStatus,
                          )}`}
                        >
                          {booking.bookingStatus}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/bookings/${booking._id}`)
                          }
                          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
