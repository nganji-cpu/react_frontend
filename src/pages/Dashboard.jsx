import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import ChartComponent from "../components/ChartComponent";
import CircleStats from "../components/CircleStats";

function Dashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [view, setView] = useState("grid");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex min-h-screen transition-all duration-500">

        <Sidebar 
          collapsed={collapsed} 
          setCollapsed={setCollapsed} 
          darkMode={darkMode}
        />

        <div className={`flex-1 p-6 transition-all duration-500
          ${darkMode ? "bg-pink-900" : "bg-pink-50"}
        `}>
          
          <Header 
            view={view}
            setView={setView}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <div className={`mt-6 grid gap-4 transition-all duration-500
            ${view === "grid" ? "grid-cols-3" : "grid-cols-1"}
          `}>
            <Card title="Users" value="1,200" />
            <Card title="Revenue" value="$8,540" />
            <Card title="Orders" value="320" />
          </div>

          <div className="mt-8">
            <ChartComponent />
          </div>

          <div className="mt-10">
            <CircleStats view={view} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;