import { useEffect, useState } from "react";
import { getLocations } from "../../api/location.api";
import type { Location } from "../../types/vehicle.types";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import TimeSelect from "../bookings/TimeSelect";

const BikeSearch = () => {
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [dropoffDate, setDropoffDate] = useState("");
  const [dropoffTime, setDropoffTime] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);
  const [loadingLocations, setLoadingLocations] = useState(true);

  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const data = await getLocations();

        const activeLocations = data.filter((location) => location.isActive);

        setLocations(activeLocations);
      } catch (error) {
        console.error("Failed to fetch locations", error);
      } finally {
        setLoadingLocations(false);
      }
    };

    void fetchLocations();
  }, []);

  const handleSearch = () => {
    if (!location) {
      toast.error("Please select a pickup location.");
      return;
    }

    if (!pickupDate || !pickupTime) {
      toast.error("Please select pickup date and time.");
      return;
    }

    if (!dropoffDate || !dropoffTime) {
      toast.error("Please select return date and time.");
      return;
    }

    const pickupDateTime = new Date(`${pickupDate}T${pickupTime}`);

    const dropoffDateTime = new Date(`${dropoffDate}T${dropoffTime}`);

    if (dropoffDateTime <= pickupDateTime) {
      toast.error("Return date and time must be after pickup.");
      return;
    }

    const searchParams = new URLSearchParams({
      location,
      pickupDate,
      pickupTime,
      dropoffDate,
      dropoffTime,
    });

    navigate(`/vehicles?${searchParams.toString()}`);
  };

  return (
    <section className="relative z-20 -mt-8 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-5 shadow-xl shadow-slate-900/10 lg:p-6">
          {/* Heading */}
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Find your perfect ride
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Choose when and where you want to ride.
            </p>
          </div>

          {/* Search Fields */}
          <div className="grid gap-4 lg:grid-cols-6">
            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Pickup Location
              </label>

              <div className="relative">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  disabled={loadingLocations}
                  className="w-full rounded-xl border border-slate-300 
                  bg-white px-4 py-3 text-sm text-slate-800 outline-none 
                  transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                >
                  <option value="">
                    {loadingLocations
                      ? "Loading locations..."
                      : "Select pickup location"}
                  </option>

                  {locations.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name} - {item.city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pickup Date */}
            <div>
              <label
                htmlFor="pickupDate"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Pickup Date
              </label>

              <input
                id="pickupDate"
                type="date"
                value={pickupDate}
                min={today}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50
                 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 
                 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Pickup Time */}
            <div>
              <TimeSelect
                id="pickupTime"
                label="Pickup Time"
                value={pickupTime}
                onChange={setPickupTime}
              />
            </div>

            {/* Drop-off Date */}
            <div>
              <label
                htmlFor="dropoffDate"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Return Date
              </label>

              <input
                id="dropoffDate"
                type="date"
                value={dropoffDate}
                min={pickupDate || today}
                onChange={(e) => setDropoffDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <TimeSelect
                id="dropoffTime"
                label="Return Time"
                value={dropoffTime}
                onChange={setDropoffTime}
              />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleSearch}
                className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
              >
                Search Bikes
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BikeSearch;
