import axios from "axios";

// Centralized Axios instances
const geocodingApi = axios.create({
  baseURL: "https://geocoding-api.open-meteo.com/v1",
});

const weatherApi = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});

// 1. Get city coordinates
export const getCityCoordinates = async (city) => {
  const response = await geocodingApi.get("/search", {
    params: {
      name: city,
      count: 1,
      language: "en",
      format: "json",
    },
  });

  const results = response.data.results;

  if (!results || results.length === 0) {
    throw new Error("City not found. Please enter a valid city.");
  }

  return results[0];
};

// 2. Get weather information
export const getWeatherData = async (latitude, longitude) => {
  const response = await weatherApi.get("/forecast", {
    params: {
      latitude,
      longitude,

      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "weather_code",
        "wind_speed_10m",
        "pressure_msl",
        "wind_direction_10m",
        "visibility",
        "uv_index",
      ].join(","),

      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_probability_max",
        "sunrise",
        "sunset",
      ].join(","),

      timezone: "auto",
      forecast_days: 7,
    },
  });

  return response.data;
};