import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getMyBookings,
  type Booking,
  cancelBooking,
} from "../../api/booking.api";
import { toast } from "react-toastify";
import Loader from "../../components/common/Loader";
import axios from "axios";

type BookingFilter =
  | "All"
  | "Pending"
  | "Confirmed"
  | "Active"
  | "Completed"
  | "Cancelled";

const MyBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [activeFilter, setActiveFilter] = useState<BookingFilter>("All");

  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      const response = await getMyBookings();
      setBookings(response.data);
    } catch {
      toast.error("Unable to load your bookings.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchBookings();
  }, []);

  const filteredBookings =
    activeFilter === "All"
      ? bookings
      : bookings.filter((booking) => booking.bookingStatus === activeFilter);

  const filters: BookingFilter[] = [
    "All",
    "Pending",
    "Confirmed",
    "Active",
    "Completed",
    "Cancelled",
  ];

  const getBookingCount = (filter: BookingFilter) => {
    if (filter === "All") {
      return bookings.length;
    }

    return bookings.filter((booking) => booking.bookingStatus === filter)
      .length;
  };

  const handleCancelBooking = async () => {
    if (!bookingToCancel) {
      return;
    }

    try {
      setIsCancelling(true);

      await cancelBooking(bookingToCancel);

      toast.success("Booking cancelled successfully.");

      setBookingToCancel(null);

      await fetchBookings();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to cancel booking.",
        );
      } else {
        toast.error("Unable to cancel booking.");
      }
    } finally {
      setIsCancelling(false);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My Bookings
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage and track your vehicle rentals
            </p>
          </div>

          <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-slate-900">
                No bookings yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                You haven't made any vehicle bookings yet.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            My Bookings
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and track your vehicle rentals
          </p>
        </div>
        {/* filter buttons */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {filter}

              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-semibold ${
                  activeFilter === filter
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {getBookingCount(filter)}
              </span>
            </button>
          ))}
        </div>
        {/* bookings */}
        {filteredBookings.length === 0 ? (
          <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="px-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl">
                📋
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                No {activeFilter.toLowerCase()} bookings
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                You don't have any bookings with this status.
              </p>

              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className="mt-5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                View All Bookings
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Top section */}
                <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Booking Number
                    </p>

                    <p className="mt-1 text-lg font-bold tracking-tight text-slate-900">
                      {booking.bookingNumber}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Booking Status
                    </p>

                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        booking.bookingStatus === "Pending"
                          ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                          : booking.bookingStatus === "Confirmed"
                            ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                            : booking.bookingStatus === "Active"
                              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                              : booking.bookingStatus === "Completed"
                                ? "bg-green-50 text-green-700 ring-1 ring-green-200"
                                : booking.bookingStatus === "Cancelled"
                                  ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                                  : "bg-slate-50 text-slate-700 ring-1 ring-slate-200"
                      }`}
                    >
                      {booking.bookingStatus}
                    </span>
                  </div>
                </div>

                {/* Main details */}
                <div className="px-6 py-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {/* Vehicle */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Vehicle
                      </p>

                      {booking.vehicle ? (
                        <div className="mt-2">
                          <p className="font-semibold text-slate-900">
                            {booking.vehicle.basicInfo.brand}{" "}
                            {booking.vehicle.basicInfo.model}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {booking.vehicle.basicInfo.variant}
                          </p>

                          <p className="mt-1 text-xs font-medium text-slate-400">
                            {booking.vehicle.basicInfo.registrationNumber}
                          </p>
                        </div>
                      ) : (
                        <div className="mt-2">
                          <p className="font-semibold text-slate-700">
                            Vehicle unavailable
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            This vehicle is no longer available in the system.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Pickup Location */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Pickup Location
                      </p>

                      <div className="mt-2">
                        <p className="font-semibold text-slate-900">
                          {booking.pickupLocation.name}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {booking.pickupLocation.city}
                        </p>
                      </div>
                    </div>

                    {/* Pickup */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Pickup
                      </p>

                      <div className="mt-2">
                        <p className="font-semibold text-slate-900">
                          {new Date(booking.pickupDate).toLocaleDateString()}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {new Date(booking.pickupDate).toLocaleTimeString([], {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Return */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Return
                      </p>

                      <div className="mt-2">
                        <p className="font-semibold text-slate-900">
                          {new Date(
                            booking.expectedReturnDate,
                          ).toLocaleDateString()}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {new Date(
                            booking.expectedReturnDate,
                          ).toLocaleTimeString([], {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom section */}
                  <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-10">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                          Rental Duration
                        </p>

                        <p className="mt-1 font-semibold text-slate-900">
                          {booking.rentalDays}{" "}
                          {booking.rentalDays === 1 ? "Day" : "Days"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                          Payment
                        </p>

                        <p className="mt-1 font-semibold text-slate-900">
                          {booking.paymentStatus}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Total Amount
                      </p>

                      <p className="mt-1 text-xl font-bold text-slate-900">
                        ₹{booking.charges.totalAmount.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => navigate(`/my-bookings/${booking._id}`)}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        View Details
                      </button>

                      {(booking.bookingStatus === "Pending" || booking.bookingStatus === "Confirmed") && (
                        <button
                          type="button"
                          onClick={() => setBookingToCancel(booking._id)}
                          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {bookingToCancel !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900">
              Cancel Booking?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to cancel this booking? This action cannot
              be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setBookingToCancel(null)}
                disabled={isCancelling}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Keep Booking
              </button>

              <button
                type="button"
                onClick={() => void handleCancelBooking()}
                disabled={isCancelling}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isCancelling ? "Cancelling..." : "Cancel Booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
