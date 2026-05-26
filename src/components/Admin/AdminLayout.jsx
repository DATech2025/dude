import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass =
    "block px-3 py-2 rounded-lg transition-all duration-200";

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen">

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-gray-900 text-white p-4 flex justify-between items-center z-50">
        <h1 className="font-bold">Admin</h1>
        <button onClick={() => setIsOpen(true)}>☰</button>
      </div>

      {/* Overlay (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:static top-0 left-0 h-full w-64 bg-gray-900 text-white p-5 z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <h1 className="text-xl font-bold mb-6">Admin Panel</h1>

        <ul className="space-y-3">

          <li>
            <NavLink
              to="/admin"
              end
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              📊 Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/workers"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              👷 Workers
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/approval"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              ✅ Approvals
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
      <div className="flex-1 bg-gray-100 overflow-y-auto pt-16 md:pt-0">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;