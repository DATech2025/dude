import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const WorkerLayout = () => {
  const linkClass =
    "block px-3 py-2 rounded-lg transition-all duration-200";

  const handleLogout = () => {
    localStorage.removeItem("workerToken");
    window.location.href = "/worker/login";
  };

  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">
        <h1 className="text-lg font-bold mb-6">Worker Panel</h1>

        <ul className="space-y-3">

          <li>
            <NavLink
              to="/worker"
              end
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-green-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              🏠 Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/worker/jobs"
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-green-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              📦 My Jobs
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/worker/profile"
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-green-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              👤 Profile
            </NavLink>
          </li>

          <button
            onClick={handleLogout}
            className="mt-10 text-red-400"
          >
            Logout
          </button>

        </ul>
      </div>

      {/* Page Content */}
      <div className="flex-1 bg-gray-100 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default WorkerLayout;