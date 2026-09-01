import { useState } from "react";

const BikeSearch = () => {
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [dropoffDate, setDropoffDate] = useState("");
  const [dropoffTime] = useState("");

  const handleSearch = () => {
    console.log({
      location,
      pickupDate,
      pickupTime,
      dropoffDate,
      dropoffTime,
    });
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
          <div className="grid gap-4 lg:grid-cols-5">

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Pickup Location
              </label>

              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">
                  📍
                </span>

                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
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
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Pickup Time */}
            <div>
              <label
                htmlFor="pickupTime"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Pickup Time
              </label>

              <input
                id="pickupTime"
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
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
                onChange={(e) => setDropoffDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleSearch}
                className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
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