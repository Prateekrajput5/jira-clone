import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout({ setIsAuth }) {
  const navigate = useNavigate();

  const logout = () => {
    setIsAuth(false);
    navigate("/");
  };

  return (
    <div className="h-screen flex">

      {/* SIDEBAR */}
      <div className="w-64 bg-white border-r p-5">

        <h2 className="text-xl font-bold mb-6">adon</h2>

        <nav className="space-y-3">

          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-black text-white" : "text-gray-600"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/dashboard/projects"
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-black text-white" : "text-gray-600"
              }`
            }
          >
            Projects
          </NavLink>

          <NavLink
            to="/dashboard/timelog"
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-black text-white" : "text-gray-600"
              }`
            }
          >
            Time Log
          </NavLink>

          <NavLink
            to="/dashboard/users"
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-black text-white" : "text-gray-600"
              }`
            }
          >
            Users
          </NavLink>

        </nav>

        <button
          onClick={logout}
          className="mt-10 w-full bg-red-500 text-white py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 bg-[#f5f6f8] p-6 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}