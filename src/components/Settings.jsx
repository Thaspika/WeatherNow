
import { useState } from "react";

const Settings = ({ unit, setUnit, autoLocation, handleAutoLocation }) => {
  const [defaultCity, setDefaultCity] = useState(
    localStorage.getItem("defaultWeatherCity") || ""
  );

  const [savedMessage, setSavedMessage] = useState("");

  const saveDefaultCity = () => {
    if (!defaultCity.trim()) {
      localStorage.removeItem("defaultWeatherCity");
      setDefaultCity("");
      setSavedMessage("Default city removed successfully!");
      return;
    }

    localStorage.setItem("defaultWeatherCity", defaultCity.trim());
    setSavedMessage("Default city saved successfully!");
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Settings
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          Customize your WeatherNow experience.
        </p>
      </div>

      {/* Temperature Preferences */}
      <div className="bg-[#0d1d38] border border-white/10 rounded-3xl p-6">

        <h2 className="text-lg font-semibold text-white mb-2">
          🌡️ Temperature Preferences
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Choose your preferred temperature unit.
        </p>

        <div className="flex gap-4">

          <button
            onClick={() => setUnit("C")}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
              unit === "C"
                ? "bg-blue-500 text-white"
                : "bg-white/5 text-gray-300 border border-white/10"
            }`}
          >
            °C Celsius
          </button>

          <button
            onClick={() => setUnit("F")}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
              unit === "F"
                ? "bg-blue-500 text-white"
                : "bg-white/5 text-gray-300 border border-white/10"
            }`}
          >
            °F Fahrenheit
          </button>

        </div>

        <p className="text-gray-400 text-sm mt-5">
          Selected unit: {unit === "C" ? "Celsius (°C)" : "Fahrenheit (°F)"}
        </p>

      </div>

      {/* Default City */}
      <div className="bg-[#0d1d38] border border-white/10 rounded-3xl p-6">

        <h2 className="text-lg font-semibold text-white mb-2">
          📍 Default Place
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Set the place you want WeatherNow to load automatically.
        </p>

        <input
          type="text"
          value={defaultCity}
          onChange={(e) => setDefaultCity(e.target.value)}
          placeholder="Enter the place name"
          className="w-full px-4 py-2.5 rounded-lg bg-[#102344] border border-white/10 text-sm text-white placeholder-gray-400 outline-none focus:border-blue-400"
        />

        <button
          onClick={saveDefaultCity}
          className="mt-4 px-5 py-2.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold transition"
        >
          Save Default Place
        </button>

        {savedMessage && (
          <p className="text-green-400 text-sm mt-4">
            {savedMessage}
          </p>
        )}

      </div>

      {/* Location Preferences - Separate Card */}
      <div className="bg-[#0d1d38] border border-white/10 rounded-3xl p-6">

        <h2 className="text-lg font-semibold text-white mb-2">
          📍 Location Preferences
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Choose how WeatherNow gets your location.
        </p>

        <div className="flex items-center justify-between gap-4">

          <div>
            <p className="text-white text-sm font-semibold">
              Automatic Location
            </p>

            <p className="text-gray-400 text-sm mt-1">
              Use your device's current location.
            </p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">

            <input
              type="checkbox"
              checked={autoLocation}
              onChange={(e) => handleAutoLocation(e.target.checked)}
              className="sr-only peer"
            />

            <div className="w-12 h-6 bg-gray-600 rounded-full peer peer-checked:bg-blue-500 transition"></div>

            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-6"></div>

          </label>

        </div>

        <p className="text-blue-300 text-sm mt-5">
          When disabled, your saved default location will be used.
        </p>

      </div>

    </div>
  );
};

export default Settings;
