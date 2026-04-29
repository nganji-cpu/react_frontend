function Card({ title, value }) {
  const isPercentage = value.includes("%");

  return (
    <div
      className="bg-white dark:bg-pink-900 
                 border-l-4 border-pink-600 
                 p-6 rounded-xl shadow-md 
                 hover:shadow-2xl hover:-translate-y-2 
                 hover:scale-105
                 transition-all duration-500 ease-in-out
                 cursor-pointer"
    >
      <h2 className="text-xl font-semibold text-pink-600 dark:text-pink-200 mb-2 transition-colors duration-300">
        {title}
      </h2>

      <p className="text-gray-700 dark:text-white text-lg font-bold tracking-wide">
        {value}
      </p>

      {isPercentage && (
        <div className="mt-3 bg-pink-200 h-2 rounded overflow-hidden">
          <div
            className="bg-gradient-to-r from-pink-500 to-pink-700 h-2 rounded transition-all duration-1000 ease-out"
            style={{ width: value }}
          ></div>
        </div>
      )}
    </div>
  );
}

export default Card;