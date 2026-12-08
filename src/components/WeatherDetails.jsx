const WeatherDetails = ({ weather }) => {
  const current = weather.current;
  const daily = weather.daily;

  const formatTime = (time) => {
    return time.split("T")[1].slice(0, 5);
  };

  const details = [
    {
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: "💧",
    },
    {
      title: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      icon: "🌬️",
    },
    {
      title: "Pressure",
      value: `${current.pressure_msl} hPa`,
      icon: "🌡️",
    },
    {
      title: "Rain Probability",
      value: `${daily.precipitation_probability_max[0]}%`,
      icon: "🌧️",
    },
    {
      title: "Sunrise",
      value: formatTime(daily.sunrise[0]),
      icon: "🌅",
    },
    {
      title: "Sunset",
      value: formatTime(daily.sunset[0]),
      icon: "🌇",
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">

      {details.map((item) => (
        <div
          key={item.title}
          className="bg-white/5 backdrop-blur-lg border border-white/10 p-7 rounded-2xl text-center shadow-lg hover:bg-white/10 hover:border-blue-400/40 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
        >
          <p className="text-4xl mb-2">
            {item.icon}
          </p>

          <h3 className="text-slate-300 mt-2 text-sm font-medium tracking-wide">
            {item.title}
          </h3>

          <p className="text-2xl font-bold text-white mt-3">
            {item.value}
          </p>
        </div>
      ))}

    </div>
  );
};

export default WeatherDetails;