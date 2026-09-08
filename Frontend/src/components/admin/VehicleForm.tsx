import { useEffect, useState, type FormEvent } from "react";
import { CreateVehiclePayload } from "../../api/vehicle.api";
import { toast } from "react-toastify";
import type {
  Category,
  Location,
  VehicleBasicInfo,
  VehiclePricing,
  VehicleSpecifications,
  VehicleType,
  FuelType,
  TransmissionType,
} from "../../types/vehicle.types";
import { getCategories } from "../../api/category.api";
import { getLocations } from "../../api/location.api";

interface VehicleSpecificationsForm {
  engineCC: string;
  fuelType: FuelType;
  mileage: string;
  seatingCapacity: string;
  transmission: TransmissionType;
}

interface VehiclePricingForm {
  pricePerDay: string;
  dailyKmLimit: string;
  extraKmCharge: string;
  lateReturnChargePerHour: string;
}

interface VehicleFormInitialData {
  basicInfo: VehicleBasicInfo;
  specifications: VehicleSpecifications;
  pricing: VehiclePricing;
  category: string;
  locations: string[];
}

interface VehicleFormProps {
  onSubmit: (data: CreateVehiclePayload) => Promise<void>;
  submitLabel?: string;
  initialData?: VehicleFormInitialData;
}

const VehicleForm = ({
  onSubmit,
  submitLabel = "Add Vehicle",
  initialData,
}: VehicleFormProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [basicInfo, setBasicInfo] = useState<VehicleBasicInfo>(
    initialData?.basicInfo ?? {
      brand: "",
      model: "",
      variant: "",
      registrationNumber: "",
      vehicleType: "Bike",
      manufacturingYear: new Date().getFullYear(),
    },
  );

  const [specifications, setSpecifications] =
    useState<VehicleSpecificationsForm>({
      engineCC: initialData ? String(initialData.specifications.engineCC) : "",
      fuelType: initialData?.specifications.fuelType ?? "Petrol",
      transmission: initialData?.specifications.transmission ?? "Manual",
      mileage: initialData ? String(initialData.specifications.mileage) : "",
      seatingCapacity: initialData
        ? String(initialData.specifications.seatingCapacity)
        : "2",
    });

  const [pricing, setPricing] = useState<VehiclePricingForm>({
    pricePerDay: initialData ? String(initialData.pricing.pricePerDay) : "",
    dailyKmLimit: initialData ? String(initialData.pricing.dailyKmLimit) : "",
    extraKmCharge: initialData ? String(initialData.pricing.extraKmCharge) : "",
    lateReturnChargePerHour: initialData
      ? String(initialData.pricing.lateReturnChargePerHour)
      : "",
  });

  const [category, setCategory] = useState(initialData?.category ?? "");
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    initialData?.locations ?? [],
  );
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [images, setImages] = useState<File[]>([]);

  useEffect(() => {
    const fetchFormOptions = async () => {
      try {
        const [categoryData, locationData] = await Promise.all([
          getCategories(),
          getLocations(),
        ]);

        setCategories(categoryData.filter((item) => item.isActive));
        setLocations(locationData.filter((item) => item.isActive));
      } catch {
        // We'll add proper toast/error handling when we connect submission.
      } finally {
        setLoadingOptions(false);
      }
    };

    fetchFormOptions();
  }, []);

  const handleLocationChange = (locationId: string) => {
    setSelectedLocations((current) =>
      current.includes(locationId)
        ? current.filter((id) => id !== locationId)
        : [...current, locationId],
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!basicInfo.brand.trim()) {
      toast.error("Brand is required.");
      return;
    }

    if (!basicInfo.model.trim()) {
      toast.error("Model is required.");
      return;
    }

    if (!basicInfo.registrationNumber.trim()) {
      toast.error("Registration number is required.");
      return;
    }

    if (basicInfo.manufacturingYear < 2000) {
      toast.error("Please enter a valid manufacturing year.");
      return;
    }

    if (!specifications.engineCC || Number(specifications.engineCC) <= 0) {
      toast.error("Engine CC must be greater than 0.");
      return;
    }

    if (!specifications.mileage || Number(specifications.mileage) <= 0) {
      toast.error("Mileage must be greater than 0.");
      return;
    }

    if (
      !specifications.seatingCapacity ||
      Number(specifications.seatingCapacity) <= 0
    ) {
      toast.error("Seating capacity must be greater than 0.");
      return;
    }

    if (!pricing.pricePerDay || Number(pricing.pricePerDay) <= 0) {
      toast.error("Price per day must be greater than 0.");
      return;
    }

    if (!pricing.dailyKmLimit || Number(pricing.dailyKmLimit) <= 0) {
      toast.error("Daily KM limit must be greater than 0.");
      return;
    }

    if (pricing.extraKmCharge === "" || Number(pricing.extraKmCharge) < 0) {
      toast.error("Extra KM charge cannot be negative.");
      return;
    }

    if (
      pricing.lateReturnChargePerHour === "" ||
      Number(pricing.lateReturnChargePerHour) < 0
    ) {
      toast.error("Late return charge cannot be negative.");
      return;
    }

    if (!category) {
      toast.error("Please select a category.");
      return;
    }

    if (selectedLocations.length === 0) {
      toast.error("Please select at least one rental location.");
      return;
    }

    const vehicleSpecifications: VehicleSpecifications = {
      engineCC: Number(specifications.engineCC),
      fuelType: specifications.fuelType,
      transmission: specifications.transmission,
      mileage: Number(specifications.mileage),
      seatingCapacity: Number(specifications.seatingCapacity),
    };

    const vehiclePricing: VehiclePricing = {
      pricePerDay: Number(pricing.pricePerDay),
      dailyKmLimit: Number(pricing.dailyKmLimit),
      extraKmCharge: Number(pricing.extraKmCharge),
      lateReturnChargePerHour: Number(pricing.lateReturnChargePerHour),
    };

    setSubmitting(true);

    try {
      await onSubmit({
        basicInfo,
        specifications: vehicleSpecifications,
        pricing: vehiclePricing,
        category,
        locations: selectedLocations,
        images,
        status: "Available",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingOptions) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-slate-500">
          Loading categories and locations...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Basic Information
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-700">Brand</label>

            <input
              type="text"
              value={basicInfo.brand}
              onChange={(event) =>
                setBasicInfo({
                  ...basicInfo,
                  brand: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="Honda"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Model</label>

            <input
              type="text"
              value={basicInfo.model}
              onChange={(event) =>
                setBasicInfo({
                  ...basicInfo,
                  model: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="Activa 6G"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Variant
            </label>

            <input
              type="text"
              value={basicInfo.variant}
              onChange={(event) =>
                setBasicInfo({
                  ...basicInfo,
                  variant: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="Deluxe"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Registration Number
            </label>

            <input
              type="text"
              value={basicInfo.registrationNumber}
              onChange={(event) =>
                setBasicInfo({
                  ...basicInfo,
                  registrationNumber: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 uppercase outline-none focus:border-blue-500"
              placeholder="MH12AB1234"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Vehicle Type
            </label>

            <select
              value={basicInfo.vehicleType}
              onChange={(event) =>
                setBasicInfo({
                  ...basicInfo,
                  vehicleType: event.target.value as VehicleType,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500"
            >
              <option value="Bike">Bike</option>
              <option value="Scooter">Scooter</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Manufacturing Year
            </label>

            <input
              type="number"
              value={basicInfo.manufacturingYear}
              onChange={(event) =>
                setBasicInfo({
                  ...basicInfo,
                  manufacturingYear: Number(event.target.value),
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">Specifications</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Engine CC
            </label>

            <input
              type="number"
              value={specifications.engineCC}
              onChange={(event) =>
                setSpecifications({
                  ...specifications,
                  engineCC: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="110"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Fuel Type
            </label>

            <select
              value={specifications.fuelType}
              onChange={(event) =>
                setSpecifications({
                  ...specifications,
                  fuelType: event.target.value as FuelType,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500"
            >
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Transmission
            </label>

            <select
              value={specifications.transmission}
              onChange={(event) =>
                setSpecifications({
                  ...specifications,
                  transmission: event.target.value as TransmissionType,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500"
            >
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Mileage (km/l)
            </label>

            <input
              type="number"
              value={specifications.mileage}
              onChange={(event) =>
                setSpecifications({
                  ...specifications,
                  mileage: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="45"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Seating Capacity
            </label>

            <input
              type="number"
              value={specifications.seatingCapacity}
              onChange={(event) =>
                setSpecifications({
                  ...specifications,
                  seatingCapacity: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              min={1}
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">Pricing</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Price / Day
            </label>

            <input
              type="number"
              value={pricing.pricePerDay}
              onChange={(event) =>
                setPricing({
                  ...pricing,
                  pricePerDay: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="499"
              min={0}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Daily KM Limit
            </label>

            <input
              type="number"
              value={pricing.dailyKmLimit}
              onChange={(event) =>
                setPricing({
                  ...pricing,
                  dailyKmLimit: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="100"
              min={0}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Extra KM Charge
            </label>

            <input
              type="number"
              value={pricing.extraKmCharge}
              onChange={(event) =>
                setPricing({
                  ...pricing,
                  extraKmCharge: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="8"
              min={0}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Late Return / Hour
            </label>

            <input
              type="number"
              value={pricing.lateReturnChargePerHour}
              onChange={(event) =>
                setPricing({
                  ...pricing,
                  lateReturnChargePerHour: event.target.value,
                })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
              placeholder="100"
              min={0}
            />
          </div>
        </div>
      </section>

      {/* Category & Locations */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Rental Configuration
        </h2>

        <div className="mt-5 space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Category
            </label>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500"
            >
              <option value="">Select category</option>

              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700">
              Rental Locations
            </p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {locations.map((location) => (
                <label
                  key={location._id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-4 hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedLocations.includes(location._id)}
                    onChange={() => handleLocationChange(location._id)}
                    className="mt-1 h-4 w-4"
                  />

                  <span>
                    <span className="block text-sm font-medium text-slate-900">
                      {location.name}
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                      {location.city}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Submit */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-lg font-semibold text-slate-900">
          Vehicle Images
        </h2>

        <p className="mb-4 text-sm text-slate-500">
          Upload up to 5 images. Each image should be a maximum of 5 MB.
        </p>

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(event) => {
            const selectedFiles = Array.from(event.target.files ?? []);

            if (selectedFiles.length > 5) {
              alert("You can upload a maximum of 5 images.");
              return;
            }

            setImages(selectedFiles);
          }}
          className="block w-full rounded-lg border border-slate-300 p-2 text-sm"
        />

        {images.length > 0 && (
          <div className="mt-4 space-y-2">
            {images.map((image) => (
              <p
                key={`${image.name}-${image.lastModified}`}
                className="text-sm text-slate-600"
              >
                {image.name}
              </p>
            ))}
          </div>
        )}
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default VehicleForm;
