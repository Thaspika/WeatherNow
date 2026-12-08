
const WeatherHighlights = ({ weather }) => {
  const current = weather.current;

  const highlights = [
    {
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: "💧",
    },
    {
      title: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      icon: "💨",
    },
    {
      title: "Pressure",
      value: `${current.pressure_msl} hPa`,
      icon: "🌡️",
    },
    {
      title: "UV Index",
      value: current.uv_index,
      icon: "☀️",
    },
    {
      title: "Visibility",
      value: `${(current.visibility / 1000).toFixed(1)} km`,
      icon: "👁️",
    },
    {
      title: "Wind Direction",
      value: `${current.wind_direction_10m}°`,
      icon: "🧭",
    },
  ];

  return (
    <section className="bg-[#0d1d38] border border-white/10 rounded-3xl p-6">
      <h2 className="text-xl font-bold text-white mb-6">
        Today's Highlights
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition"
          >
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-400 text-sm">{item.title}</p>
              <span className="text-2xl">{item.icon}</span>
            </div>

            <p className="text-white text-xl font-bold">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeatherHighlights;
