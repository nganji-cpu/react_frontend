import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function ChartComponent() {
  const data = [
    { name: "Jan", performance: 60 },
    { name: "Feb", performance: 75 },
    { name: "Mar", performance: 80 },
    { name: "Apr", performance: 70 },
    { name: "May", performance: 90 },
  ];

  return (
    <div className="bg-white dark:bg-pink-900 p-6 rounded-xl shadow-md mt-10 
                    hover:shadow-2xl transition-all duration-500 ease-in-out">

      <h2 className="text-xl font-bold text-pink-600 dark:text-white mb-4 
                     tracking-wide animate-pulse">
        Monthly Performance 📊
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="performance"
            fill="url(#colorGradient)"
            radius={[8, 8, 0, 0]}
            animationDuration={1500}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ec4899" stopOpacity={0.9}/>
              <stop offset="95%" stopColor="#be185d" stopOpacity={0.7}/>
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ChartComponent;