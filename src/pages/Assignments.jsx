function Assignments() {
  const assignments = [
    { id: 1, title: "React Dashboard UI", status: "Completed", progress: 100 },
    { id: 2, title: "Tailwind Customization", status: "Pending", progress: 60 },
    { id: 3, title: "Responsive Design Testing", status: "Pending", progress: 40 },
  ];

  return (
    <div className="min-h-screen bg-pink-100 p-10 transition-all duration-500">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Assignments Overview
      </h1>

      <div className="space-y-6">
        {assignments.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl shadow-lg
                       hover:shadow-2xl hover:-translate-y-1
                       transition-all duration-500"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <span
                className={`px-3 py-1 rounded-full text-white text-sm
                  ${item.status === "Completed"
                    ? "bg-green-500"
                    : "bg-yellow-500"}`}
              >
                {item.status}
              </span>
            </div>

            <div className="bg-gray-200 h-3 rounded overflow-hidden">
              <div
                className="bg-pink-600 h-3 rounded transition-all duration-1000"
                style={{ width: `${item.progress}%` }}
              ></div>
            </div>

            <button className="mt-4 px-4 py-2 bg-pink-600 text-white rounded-lg
                               hover:scale-105 hover:bg-pink-700
                               transition-all duration-300">
              Submit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;