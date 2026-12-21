import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/Logo.png";
import Button from "./Button";

function NavBar() {
  return (
    <nav className="max-w-7xl mx-auto p-4 flex justify-between items-center gap-4">
      <Link to="/">
        <img src={Logo} alt="logo" className="w-40 h-auto" />
      </Link>
      <div className="flex justify-between gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-[#126B82] text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
              : "text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/doctor"
          className={({ isActive }) =>
            isActive
              ? "text-[#126B82] text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
              : "text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          }
        >
          Doctors
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-[#126B82] text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
              : "text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          }
        >
          About us
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "text-[#126B82] text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
              : "text-slate-700 text-sm cursor-pointer transition-all duration-300 hover:translate-y-1"
          }
        >
          Contact
        </NavLink>
      </div>
      <div className="flex justify-between gap-4">
        <Link to="/login">
          <Button varient="secondary">Log in</Button>
        </Link>
        <Link to="/signup">
          <Button>Create account</Button>
        </Link>
      </div>
    </nav>
  );
}
export default NavBar;
