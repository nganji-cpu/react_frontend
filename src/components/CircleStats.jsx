function CircleStats({ view }) {
  const stats = [
    { id: 1, title: "Attendance", value: 92 },
    { id: 2, title: "Assignments", value: 85 },
    { id: 3, title: "Projects", value: 75 },
  ];

  return (
    <div
      className={`mt-10 ${
        view === "grid"
          ? "grid grid-cols-1 sm:grid-cols-3 gap-6"
          : "flex flex-col gap-6"
      }`}
    >
      {stats.map((item) => (
        <div
          key={item.id}
          className="bg-white dark:bg-pink-900 p-6 rounded-xl shadow-md 
          flex flex-col items-center justify-center
          hover:scale-110 hover:shadow-2xl
          transition-all duration-500 ease-in-out cursor-pointer"
        >
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-8 border-pink-200"></div>

            <div
              className="absolute inset-0 rounded-full border-8 border-pink-600 transition-all duration-1000 ease-out"
              style={{
                clipPath: `inset(${100 - item.value}% 0 0 0)`,
              }}
            ></div>

            <span className="text-xl font-bold text-pink-600 dark:text-white">
              {item.value}%
            </span>
          </div>

          <p className="mt-4 text-gray-600 dark:text-gray-300 font-medium tracking-wide">
            {item.title}
          </p>
        </div>
      ))}
    </div>
  );
}

export default CircleStats;