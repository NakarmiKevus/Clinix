import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "../assets/Logo.png";
import Button from "./Button";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="relative max-w-7xl mx-auto p-4">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={closeMenu}>
          <img src={Logo} alt="Clinix" className="h-auto w-28 sm:w-36" />
        </Link>

        <div className="hidden items-center gap-5 md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm cursor-pointer transition-colors duration-300 hover:text-[#126B82] ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `text-sm cursor-pointer transition-colors duration-300 hover:text-[#126B82] ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            Doctors
          </NavLink>
          <NavLink
            to="/aboutus"
            className={({ isActive }) =>
              `text-sm cursor-pointer transition-colors duration-300 hover:text-[#126B82] ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            About us
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-sm cursor-pointer transition-colors duration-300 hover:text-[#126B82] ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login">
            <Button varient="secondary">Log in</Button>
          </Link>
          <Link to="/signup">
            <Button>Create account</Button>
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-700 md:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute left-4 right-4 top-full z-50 flex flex-col gap-1 rounded-xl border border-gray-200 bg-white p-3 shadow-lg md:hidden">
          <NavLink
            to="/"
            onClick={closeMenu}
            end
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm hover:bg-slate-50 ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm hover:bg-slate-50 ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            Doctors
          </NavLink>
          <NavLink
            to="/aboutus"
            onClick={closeMenu}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm hover:bg-slate-50 ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            About us
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm hover:bg-slate-50 ${
                isActive ? "text-[#126B82]" : "text-slate-700"
              }`
            }
          >
            Contact
          </NavLink>
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
            <Link to="/login" onClick={closeMenu}>
              <Button
                varient="secondary"
                className="w-full border border-gray-200"
              >
                Log in
              </Button>
            </Link>
            <Link to="/signup" onClick={closeMenu}>
              <Button className="w-full">Create account</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
export default NavBar;
