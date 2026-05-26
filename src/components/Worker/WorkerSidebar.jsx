import { NavLink } from "react-router-dom";

export default function WorkerSidebar() {
  const linkClass = "block px-3 py-2 rounded-lg";

  return (
    <div className="w-64 bg-gray-900 text-white p-5 h-screen">
      <h1 className="text-lg font-bold mb-6">Worker Panel</h1>

      <ul className="space-y-3">
        
        <NavLink to="/worker" end
          className={({ isActive }) =>
            isActive
              ? `${linkClass} bg-green-500`
              : `${linkClass} hover:bg-gray-800`
          }
        >
          🏠 Dashboard
        </NavLink>

        <NavLink to="/worker/jobs"
          className={({ isActive }) =>
            isActive
              ? `${linkClass} bg-green-500`
              : `${linkClass} hover:bg-gray-800`
          }
        >
          📦 My Jobs
        </NavLink>

        <NavLink to="/worker/profile"
          className={({ isActive }) =>
            isActive
              ? `${linkClass} bg-green-500`
              : `${linkClass} hover:bg-gray-800`
          }
        >
          👤 Profile
        </NavLink>

        <button
          onClick={() => {
            localStorage.removeItem("workerToken");
            window.location.href = "/worker/login";
          }}
          className="text-red-400 mt-6"
        >
          Logout
        </button>

      </ul>
    </div>
  );
}