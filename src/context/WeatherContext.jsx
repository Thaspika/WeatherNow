import { createContext, useContext, useState } from "react";
import {
  getCityCoordinates,
  getWeatherData,
} from "../services/weatherApi";

// Create Context
const WeatherContext = createContext();

// Context Provider
export const WeatherProvider = ({ children }) => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch weather for a city
  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");

      // Get city coordinates
      const location = await getCityCoordinates(cityName);

      // Get weather information
      const weatherData = await getWeatherData(
        location.latitude,
        location.longitude
      );

      setWeather(weatherData);
      setCity(location.name);

    } catch (err) {
        if (err.response) {
          setError("Unable to fetch weather data. Please try again.");
        } else if (err.message === "City not found. Please enter a valid city.") {
          setError(err.message);
        } else {
          setError("Network error. Please check your internet connection.");
        }

        setWeather(null);
      }
    finally {
      setLoading(false);
    }
  };

  // Fetch weather using current location coordinates
  const fetchWeatherByCoordinates = async (latitude, longitude) => {
    try {
      setLoading(true);
      setError("");

      const weatherData = await getWeatherData(latitude, longitude);

      setWeather(weatherData);
      setCity("My Location");

    } catch (err) {
      setError("Unable to fetch weather for your location.");
      setWeather(null);

    } finally {
      setLoading(false);
    }
  };

  return (
    <WeatherContext.Provider
      value={{
        weather,
        city,
        loading,
        error,
        fetchWeather,
        fetchWeatherByCoordinates,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

// Custom Hook
export const useWeather = () => {
  return useContext(WeatherContext);
};