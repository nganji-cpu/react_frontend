import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Sidebar({ collapsed, setCollapsed, darkMode }) {
  const [active, setActive] = useState("Dashboard");
  const navigate = useNavigate();

  const handleNavigation = (item) => {
    setActive(item);

    if (item === "Dashboard") navigate("/");
    if (item === "Assignments") navigate("/assignments");
    if (item === "Profile") navigate("/profile");
    if (item === "PowerPoint") navigate("/powerpoint");
  };

  return (
    <div
      className={`
        ${collapsed ? "w-20" : "w-64"}
        p-5 shadow-xl transition-all duration-500
        ${darkMode ? "bg-black text-white" : "bg-pink-600 text-white"}
      `}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`
          mb-6 px-3 py-1 rounded-lg transition-all duration-300
          ${darkMode 
            ? "bg-gray-700 hover:bg-gray-600" 
            : "bg-white text-pink-600 hover:scale-105"}
        `}
      >
        {collapsed ? ">>" : "<<"}
      </button>

      {!collapsed && (
        <ul className="space-y-4">
          {["Dashboard", "Assignments", "PowerPoint", "Profile"].map(
            (item) => (
              <li
                key={item}
                onClick={() => handleNavigation(item)}
                className={`
                  p-2 rounded-lg cursor-pointer transition-all duration-300
                  ${
                    active === item
                      ? darkMode
                        ? "bg-gray-800 scale-105"
                        : "bg-pink-800 scale-105"
                      : darkMode
                        ? "hover:bg-gray-700 hover:translate-x-1"
                        : "hover:bg-pink-700 hover:translate-x-1"
                  }
                `}
              >
                {item}
              </li>
            )
          )}
        </ul>
      )}
    </div>
  );
}

export default Sidebar;