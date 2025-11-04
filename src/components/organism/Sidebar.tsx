import { useId } from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}) {
  const uniqueId = useId();

  return (
    <aside
      id={uniqueId}
      className={`fixed inset-y-0 left-0 ${
        sidebarOpen ? "w-full" : "w-64"
      } bg-gradient-to-b from-orange-100 to-yellow-200 dark:bg-gradient-to-b dark:from-indigo-700 dark:to-purple-900 border-r border-orange-200 dark:border-indigo-800 p-4 transform ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform md:translate-x-0 md:static md:flex-shrink-0 z-50`}
    >
      <button
        className="absolute top-4 right-4 text-gray-700 dark:text-gray-300 md:hidden"
        onClick={() => setSidebarOpen(false)}
        aria-label="Close sidebar"
      >
        ✕
      </button>
      <h2 className="text-2xl font-bold mb-6 text-orange-700 dark:text-purple-200 drop-shadow">
        AI Content Dashboard
      </h2>
      <nav className="flex flex-col space-y-2">
        <NavLink
          to="/"
          className={({ isActive }) => navLinkClass(isActive)}
          onClick={() => setSidebarOpen(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/history"
          className={({ isActive }) => navLinkClass(isActive)}
          onClick={() => setSidebarOpen(false)}
        >
          History
        </NavLink>
        {/* Profile link removed */}
        <NavLink
          to="/settings"
          className={({ isActive }) => navLinkClass(isActive)}
          onClick={() => setSidebarOpen(false)}
        >
          Settings
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) => navLinkClass(isActive)}
          onClick={() => setSidebarOpen(false)}
        >
          Admin Panel
        </NavLink>
      </nav>
    </aside>
  );
}

function navLinkClass(isActive: boolean) {
  return (
    "block px-3 py-2 rounded transition-all font-semibold hover:bg-orange-200 dark:hover:bg-purple-800 " +
    (isActive
      ? "bg-gradient-to-r from-orange-400 to-yellow-400 dark:from-indigo-700 dark:to-purple-700 text-white shadow"
      : "text-gray-800 dark:text-gray-200")
  );
}
