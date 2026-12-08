import { useWeather } from "../context/WeatherContext";

const Favorites = ({ favorites, removeFavorite, goToHome }) => {
    const { fetchWeather } = useWeather();

    return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-3">
        ♥ Favorite Places
      </h1>

      <p className="text-gray-400 mb-8">
        Your saved weather information.
      </p>

        {favorites.length === 0 ? (
          <div className="min-h-[350px] flex flex-col items-center justify-center text-center bg-[#0d1d38] border border-white/10 rounded-3xl p-8">
           
            <h2 className="text-2xl font-bold text-white mb-3">
              No Favorite Places Yet
            </h2>

            <p className="text-gray-400 max-w-md leading-7 mb-7">
              You haven't saved any places yet. Explore the weather
              and add your favorite locations to keep them close.
            </p>

            <button
              onClick={goToHome}
              className="bg-blue-500 hover:bg-blue-600 text-white px-7 py-3 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1"
            >
              Explore Weather →
            </button>

          </div>
        ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {favorites.map((item) => (
            <div
              key={item.name}
              className="bg-[#0d1d38] border border-white/10 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-[#122746] hover:shadow-lg hover:shadow-blue-500/10"

            >

              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">
                  📍 {item.name}
                </h2>

                <button
                    onClick={() => removeFavorite(item.name)}
                    className="text-red-400 hover:text-red-300 font-semibold transition"
                >
                    Remove
                </button>
              </div>

              {item.temperature !== undefined ? (
                <>
                  <div className="flex items-center gap-4 mt-6">
                    <p className="text-5xl font-bold text-white">
                      {Math.round(item.temperature)}°C
                    </p>

                    <p className="text-4xl">
                      {item.weatherCode === 0
                        ? "☀️"
                        : item.weatherCode <= 3
                        ? "☁️"
                        : "🌧️"}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">

                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-gray-400 text-sm">
                        Feels Like
                      </p>
                      <p className="text-white font-bold text-lg">
                        {Math.round(item.feelsLike)}°C
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-gray-400 text-sm">
                        Humidity
                      </p>
                      <p className="text-white font-bold text-lg">
                        {item.humidity}%
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-xl p-4 col-span-2">
                      <p className="text-gray-400 text-sm">
                        Wind Speed
                      </p>
                      <p className="text-white font-bold text-lg">
                        {item.windSpeed} km/h
                      </p>
                    </div>

                  </div>
                </>
              ) : (
                <p className="text-gray-400 mt-5">
                  Search this place again to save its weather details.
                </p>
              )}

              <button
                onClick={() => {
                    fetchWeather(item.name);
                    goToHome();
                }}
                className="mt-5 w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold transition"
              >
                View Current Weather
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Favorites;
