import { NavLink } from "react-router";
import { ThemeToggle } from "./ThemeToggle";

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "font-semibold text-brand border-b-2 border-brand pb-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    : "text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand";

export function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 dark:bg-gray-900 dark:border-gray-700">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <NavLink
          to="/"
          end
          className="text-xl font-bold text-gray-900 dark:text-white"
        >
         
        </NavLink>

        <div className="flex items-center gap-6">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/projects" className={navClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
