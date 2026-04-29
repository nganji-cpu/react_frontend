function Header({ view, setView, darkMode, setDarkMode }) {
  return (
    <div className="flex justify-between items-center mb-6 
                    p-4 rounded-lg shadow-md
                    bg-white dark:bg-gray-800">

      <h1 className="text-3xl font-extrabold text-black dark:text-white tracking-wide">
        Dashboard
      </h1>

      <div className="flex gap-3">

        <button
          onClick={() => setView(view === "grid" ? "list" : "grid")}
          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-700 
                     text-white rounded-lg 
                     hover:scale-105 hover:shadow-lg 
                     transition-all duration-300
                     focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          {view === "grid" ? "List View" : "Grid View"}
        </button>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg 
                     hover:scale-105 hover:bg-gray-700 
                     transition-all duration-300
                     focus:outline-none focus:ring-2 focus:ring-white"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>
    </div>
  );
}

export default Header;