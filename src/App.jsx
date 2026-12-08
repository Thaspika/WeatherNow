
import { useState, useEffect } from "react";
import { useWeather } from "./context/WeatherContext";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import WeatherCard from "./components/WeatherCard";
import WeatherHighlights from "./components/WeatherHighlights";
import Forecast from "./components/Forecast";

import Favorites from "./components/Favorites";
import Settings from "./components/Settings";
import About from "./components/About";

function App() {
  const { weather, city, loading, error, fetchWeather, fetchWeatherByCoordinates } = useWeather();
  console.log("Weather API Data:", JSON.stringify(weather, null, 2));

  const [activePage, setActivePage] = useState("Home");
  const [unit, setUnit] = useState("C");
  const [autoLocation, setAutoLocation] = useState(
    localStorage.getItem("autoWeatherLocation") === "true"
  );

  const convertTemp = (temperature) => {
    if (unit === "F") {
      return Math.round((temperature * 9) / 5 + 32);
    }

    return Math.round(temperature);
  };
   
  const handleAutoLocation = (enabled) => {
    if (enabled) {
      if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setAutoLocation(true);
          localStorage.setItem("autoWeatherLocation", "true");

          fetchWeatherByCoordinates(
            position.coords.latitude,
            position.coords.longitude
          );
        },
        (error) => {
          setAutoLocation(false);
          localStorage.setItem("autoWeatherLocation", "false");

          alert(
            "Unable to access your location. Please check your browser location permission."
          );
        }
      );
    } else {
      setAutoLocation(false);
      localStorage.setItem("autoWeatherLocation", "false");

      const savedCity = localStorage.getItem("defaultWeatherCity");

      if (savedCity) {
        fetchWeather(savedCity);
      }
    }
  };

  const [favorites, setFavorites] = useState(() => {
    const saved = JSON.parse(
      localStorage.getItem("weatherFavorites") || "[]"
    );

    return saved.map((item) =>
      typeof item === "string" ? { name: item } : item
    );
  });

  useEffect(() => {
    localStorage.setItem("weatherFavorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const autoEnabled =
      localStorage.getItem("autoWeatherLocation") === "true";

    if (autoEnabled && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoordinates(
            position.coords.latitude,
            position.coords.longitude
          );
        },
        () => {
          setAutoLocation(false);
          localStorage.setItem("autoWeatherLocation", "false");

          const savedCity = localStorage.getItem("defaultWeatherCity");

          if (savedCity) {
            fetchWeather(savedCity);
          }
        }
      );
    } else {
      const savedCity = localStorage.getItem("defaultWeatherCity");

      if (savedCity) {
        fetchWeather(savedCity);
      }
    }
  }, []);

  const addFavorite = () => {
    if (!weather || !city) return;

    if (favorites.some((item) => item.name === city)) return;

    const favoriteData = {
      name: city,
      temperature: weather.current.temperature_2m,
      feelsLike: weather.current.apparent_temperature,
      humidity: weather.current.relative_humidity_2m,
      windSpeed: weather.current.wind_speed_10m,
      weatherCode: weather.current.weather_code,
    };

    setFavorites((previous) => [...previous, favoriteData]);
  };

  const removeFavorite = (cityName) => {
    setFavorites((previous) =>
      previous.filter((item) => item.name !== cityName)
    );
  };

  return (
  
    <div className="min-h-screen bg-[#071326] text-white lg:flex lg:h-screen lg:overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 lg:h-screen lg:overflow-y-auto">

        {/* Top Navbar */}
        {activePage === "Home" && (
          <Navbar />
        )}

        {activePage === "Home" && (
          <>
            {loading && (
              <div className="text-center py-16 text-blue-300 text-lg">
                Loading weather data...
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-400/20 text-red-300 p-4 rounded-xl mb-6">
                {error}
              </div>
            )}

            {!loading && weather && (
              <div className="space-y-8">

                <div className="flex justify-end">
                  
                  <button
                    onClick={addFavorite}
                    disabled={!city || favorites.some((item) => item.name === city)}
                    className="px-5 py-3 rounded-xl bg-pink-500/10 border border-pink-400/20 text-pink-300 hover:bg-pink-500/20 transition disabled:opacity-50"
                  >
                    ♥ {favorites.some((item) => item.name === city)
                      ? "Added to Favorites"
                      : "Add to Favorites"}
                  </button>

                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  <WeatherCard
                    weather={weather}
                    city={city}
                    convertTemp={convertTemp}
                    unit={unit}
                  />

                  <WeatherHighlights weather={weather} />
                </div>

                <Forecast
                  weather={weather}
                  convertTemp={convertTemp}
                  unit={unit}
                />
              </div>
            )}

            {!loading && !weather && !error && (
              <div className="text-center py-20">
                <p className="text-6xl mb-5">🌤️</p>
                <h2 className="text-2xl font-bold text-white">
                  Welcome to WeatherNow
                </h2>
                <p className="text-gray-400 mt-3">
                  Search for a place to see its weather information.
                </p>
              </div>
            )}
          </>
        )}

        {activePage === "Favorites" && (
          <Favorites
            favorites={favorites}
            removeFavorite={removeFavorite}
            goToHome={() => setActivePage("Home")}
          />
        )}

        {activePage === "Settings" && (
          <Settings
            unit={unit}
            setUnit={setUnit}
            autoLocation={autoLocation}
            handleAutoLocation={handleAutoLocation}
          />
        )}
        {activePage === "About" && <About />}

      </main>
    </div>
  );
}

export default App;
