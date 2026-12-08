
const About = () => {
  return (
    <div className="space-y-10">

      {/* Introduction Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#12345b] to-[#245b91] p-8 md:p-12">

        <div className="relative z-10 max-w-2xl">

          <p className="text-blue-200 font-semibold tracking-widest uppercase text-sm mb-4">
            About Weather
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Understanding Our Weather
          </h1>

          <p className="text-blue-100 text-lg mt-5 leading-8">
            Discover the atmosphere that shapes our everyday lives.
            Explore weather conditions, changing seasons and the
            science behind weather forecasting.
          </p>

        </div>

        <div className="absolute right-5 bottom-2 text-8xl opacity-20">
          🌤️
        </div>
   
      </section>

      {/* The World Around Us */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        {/* Visual */}
        <div className="min-h-[280px] rounded-3xl bg-gradient-to-br from-[#163d64] via-[#245b83] to-[#10243e] flex items-center justify-center overflow-hidden">
          <div className="text-center">
            <div className="text-8xl mb-4">🌍</div>
            <p className="text-blue-200 text-lg font-medium">
              A World of Changing Weather
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="py-4">
          <p className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3">
            Weather and Nature
          </p>

          <h2 className="text-3xl font-bold text-white mb-5">
            The World Around Us
          </h2>

          <p className="text-gray-300 leading-8">
            Weather is an important part of our everyday lives.
            From sunny mornings to rainy evenings, atmospheric
            conditions influence how we travel, work, grow food
            and experience the natural world.
          </p>

          <p className="text-gray-400 leading-8 mt-4">
            Every day, the atmosphere changes through the movement
            of air, variations in temperature, humidity and rainfall.
            Understanding these changes helps us prepare for
            different weather conditions.
          </p>
        </div>
      
      </section>

      {/* The Elements That Shape Weather */}
      <section className="space-y-6">

        <div className="max-w-2xl">
          <p className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3">
            Understanding the Atmosphere
          </p>

          <h2 className="text-3xl font-bold text-white mb-4">
            The Elements That Shape Weather
          </h2>

          <p className="text-gray-300 leading-8">
            Weather is influenced by several atmospheric elements.
            Together, they determine the conditions we experience
            from one day to another.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-4xl mb-4">🌡️</div>
            <h3 className="text-white text-xl font-semibold mb-2">
              Temperature
            </h3>
            <p className="text-gray-400 leading-7 text-sm">
              Measures how hot or cold the air is.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-4xl mb-4">💧</div>
            <h3 className="text-white text-xl font-semibold mb-2">
              Humidity
            </h3>
            <p className="text-gray-400 leading-7 text-sm">
              Describes the amount of water vapour in the air.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-4xl mb-4">💨</div>
            <h3 className="text-white text-xl font-semibold mb-2">
              Wind
            </h3>
            <p className="text-gray-400 leading-7 text-sm">
              Describes the movement of air around us.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-4xl mb-4">🌧️</div>
            <h3 className="text-white text-xl font-semibold mb-2">
              Rainfall
            </h3>
            <p className="text-gray-400 leading-7 text-sm">
              Represents water falling from clouds as rain.
            </p>
          </div>

        </div>
      
      </section>

      {/* Importance of Weather Forecasting */}
      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#102b49] to-[#0b1b30] p-8 md:p-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          <div>
            <p className="text-blue-400 uppercase tracking-widest text-sm font-semibold mb-3">
              Looking Ahead
            </p>

            <h2 className="text-3xl font-bold text-white mb-5">
              The Importance of Weather Forecasting
            </h2>

            <p className="text-gray-300 leading-8">
              Weather forecasting helps us understand upcoming
              atmospheric conditions. It allows people to plan
              their daily activities, prepare for changing weather
              and stay informed about possible severe conditions.
            </p>

            <p className="text-gray-400 leading-8 mt-4">
              Modern forecasts use weather observations, satellites,
              weather stations and computer models to predict
              changes in the atmosphere.
            </p>
          </div>

          <div className="flex items-center justify-center min-h-[220px]">
            <div className="text-center">
              <div className="text-8xl mb-4">🛰️</div>
              <p className="text-blue-200 font-medium text-lg">
                Observing. Understanding. Predicting.
              </p>
            </div>
          </div>

        </div>
      
      </section>

      {/* About Page Footer */}
      <footer className="border-t border-white/10 pt-7 pb-4">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <div>
            <h3 className="text-xl font-bold text-white">
              ☁️ Weather<span className="text-blue-400">Now</span>
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Better Weather, Brighter Day.
            </p>
          </div>

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} WeatherNow. All rights reserved.
          </p>

        </div>

      </footer>

    </div>

  );
};

export default About;
