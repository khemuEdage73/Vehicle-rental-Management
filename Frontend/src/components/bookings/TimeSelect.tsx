import { useState } from "react";

interface TimeSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const generateTimeOptions = () => {
  const options: { value: string; label: string }[] = [];

  for (let hour = 0; hour < 24; hour++) {
    for (let minutes = 0; minutes < 60; minutes += 30) {
      const value = `${String(hour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

      const period = hour >= 12 ? "PM" : "AM";
      const displayHour = hour % 12 || 12;

      const label = `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;

      options.push({
        value,
        label,
      });
    }
  }

  return options;
};

const timeOptions = generateTimeOptions();

const TimeSelect = ({
  id,
  label,
  value,
  onChange,
}: TimeSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = timeOptions.find(
    (option) => option.value === value,
  );

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="mt-2 flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-sm text-slate-800 outline-none transition hover:border-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
      >
        <span>
          {selectedOption ? selectedOption.label : "Select time"}
        </span>

        <span className="text-slate-400">⌄</span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
          {timeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 text-left text-sm transition hover:bg-slate-100 ${
                option.value === value
                  ? "bg-slate-100 font-semibold text-slate-900"
                  : "text-slate-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimeSelect;