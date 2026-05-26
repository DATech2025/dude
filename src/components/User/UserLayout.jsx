import { Outlet, NavLink, useNavigate } from "react-router-dom";

const UserLayout = () => {
  const navigate = useNavigate();

  const linkClass =
    "block px-3 py-2 rounded-lg transition-all duration-200";

  const logout = () => {
    localStorage.removeItem("userToken");
    navigate("/user/login");
  };

  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">

        <h1 className="text-xl font-bold mb-6">User Panel</h1>

        <ul className="space-y-3">

          <li>
            <NavLink
              to="/user"
              end
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              🏠 Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/user/bookings"
              className={({ isActive }) =>
                `${linkClass} ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`
              }
            >
              📦 My Bookings
            </NavLink>
          </li>

        </ul>

        {/* Logout */}
        <button
          onClick={logout}
          className="mt-10 text-red-400 hover:text-red-300"
        >
          🚪 Logout
        </button>

      </div>

      {/* Content */}
      <div className="flex-1 bg-gray-100 p-5 overflow-y-auto">
        <Outlet />
      </div>

    </div>
  );
};

export default UserLayout;