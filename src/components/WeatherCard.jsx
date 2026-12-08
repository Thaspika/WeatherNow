
const WeatherCard = ({ weather, city, convertTemp, unit }) => {
  const current = weather.current;

  const getWeatherInfo = (code) => {
    if (code === 0) return { condition: "Clear Sky", icon: "☀️" };
    if ([1, 2].includes(code)) return { condition: "Partly Cloudy", icon: "🌤️" };
    if (code === 3) return { condition: "Overcast", icon: "☁️" };
    if ([45, 48].includes(code)) return { condition: "Foggy", icon: "🌫️" };
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
      return { condition: "Rainy", icon: "🌧️" };
    if ([71, 73, 75, 77, 85, 86].includes(code))
      return { condition: "Snowy", icon: "❄️" };
    if ([95, 96, 99].includes(code))
      return { condition: "Thunderstorm", icon: "⛈️" };

    return { condition: "Weather Update", icon: "🌤️" };
  };

  const weatherInfo = getWeatherInfo(current.weather_code);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#142d52] to-[#0d1d38] border border-white/10 rounded-3xl p-8 shadow-xl">

      <div className="absolute w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -top-20 -right-10"></div>

      <div className="relative z-10">
        <p className="text-blue-300 text-sm font-semibold mb-2">
          CURRENT WEATHER
        </p>

        <h2 className="text-3xl font-bold text-white">
          {city}
        </h2>

        <p className="text-gray-400 mt-2">
          Feels like {convertTemp(current.apparent_temperature)}°{unit}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-6">

          <div>
            <h1 className="text-7xl font-bold text-white">
              {convertTemp(current.temperature_2m)}°
            </h1>

            <p className="text-xl text-blue-200 mt-3">
              {weatherInfo.condition}
            </p>
          </div>

          <div className="text-center">
            <span className="text-8xl">
              {weatherInfo.icon}
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WeatherCard;
