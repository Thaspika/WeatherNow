
import { useState } from "react";
import { useWeather } from "../context/WeatherContext";

const SearchBar = () => {
  const [searchCity, setSearchCity] = useState("");

  const { fetchWeather, loading } = useWeather();

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchCity.trim()) {
      fetchWeather(searchCity.trim());
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex flex-col sm:flex-row gap-3 w-full"
    >
      <input
        type="text"
        placeholder="Search for a location..."
        value={searchCity}
        onChange={(e) => setSearchCity(e.target.value)}
        className="flex-1 min-w-0 px-6 py-4 rounded-2xl outline-none bg-[#102344] border border-white/10 text-white placeholder-gray-400 focus:border-blue-400 transition"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 text-white px-7 py-4 rounded-2xl font-semibold transition disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
};

export default SearchBar;
