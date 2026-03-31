import { NavLink } from "react-router-dom";
import { Search, Bell, Settings } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center bg-white px-6 py-3 shadow">

      {/* LEFT */}
      <div className="flex items-center gap-6">

        <h1 className="font-bold text-xl">Omni</h1>

        <div className="flex gap-3 text-sm">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "bg-black text-white px-4 py-1 rounded-full"
                : "text-gray-500 px-3"
            }
          >
            Dashboard
          </NavLink>

          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/team">Team</NavLink>
          <NavLink to="/apps">Apps</NavLink>
          <NavLink to="/calendar">Calendar</NavLink>

        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
          <Search size={14} />
          <input className="ml-2 outline-none text-sm" placeholder="Search..." />
        </div>

        <Settings size={18} />
        <Bell size={18} />

        <div className="w-9 h-9 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
}