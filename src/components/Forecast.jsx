
const Forecast = ({ weather, convertTemp, unit }) => {
  const daily = weather.daily;

  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if ([1, 2].includes(code)) return "🌤️";
    if (code === 3) return "☁️";
    if ([45, 48].includes(code)) return "🌫️";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
      return "🌧️";
    if ([71, 73, 75, 77, 85, 86].includes(code))
      return "❄️";
    if ([95, 96, 99].includes(code))
      return "⛈️";

    return "🌤️";
  };

  const getDay = (date, index) => {
    if (index === 0) return "Today";

    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
    });
  };

  return (
    <section className="bg-[#0d1d38] border border-white/10 rounded-3xl p-6">

      <h2 className="text-xl font-bold text-white mb-6">
        7-Day Forecast
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">

        {daily.time.map((date, index) => (
          <div
            key={date}
            className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center hover:bg-white/10 hover:-translate-y-1 transition"
          >
            <p className="text-gray-400 text-sm font-medium">
              {getDay(date, index)}
            </p>

            <p className="text-4xl my-4">
              {getWeatherIcon(daily.weather_code[index])}
            </p>

            <p className="text-white font-bold">
              {convertTemp(daily.temperature_2m_max[index])}°
            </p>

            <p className="text-gray-400 text-sm mt-1">
              {convertTemp(daily.temperature_2m_min[index])}°{unit}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Forecast;
