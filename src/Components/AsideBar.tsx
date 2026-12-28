import { NavLink } from "react-router-dom";
import type { AsideBarProps } from "../Types/Dashboard";

function AsideBar({ navigation }: AsideBarProps) {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-4">
      {/* Logo */}
      <h1 className="text-xl font-bold mb-8">Clinix</h1>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navigation.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg ${
                isActive
                  ? "bg-[#E7F3F5] text-teal-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            {item.logo}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AsideBar;
