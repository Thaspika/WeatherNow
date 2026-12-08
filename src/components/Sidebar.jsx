
const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: "Home", icon: "🏠" },
    { name: "Favorites", icon: "♥" },
    { name: "Settings", icon: "⚙" },
    { name: "About", icon: "ⓘ" },
  ];

  return (
    <aside className="w-full lg:w-64 lg:h-screen lg:shrink-0 lg:overflow-y-auto bg-[#08172f] border-b lg:border-b-0 lg:border-r border-white/10 p-6 flex flex-col">
      
      <h1 className="text-2xl font-bold text-white mb-8 lg:mb-16">
        ☁ Weather<span className="text-blue-400">Now</span>
      </h1>

      <nav className="flex flex-row lg:flex-col gap-3 overflow-x-auto">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`text-left px-5 py-3 rounded-xl font-semibold whitespace-nowrap transition ${
              activePage === item.name
                ? "bg-blue-500/20 text-blue-400"
                : "text-gray-300 hover:bg-white/10"
            }`}
          >
            {item.icon} {item.name}
          </button>
        ))}
      </nav>

      <div className="hidden lg:block mt-auto pt-10 text-center">
        <p className="text-4xl mb-3">🌤️</p>
        <p className="text-gray-400 text-sm">
          Better Weather,
          <br />
          Brighter Day
        </p>
      </div>

    </aside>
  );
};

export default Sidebar;
