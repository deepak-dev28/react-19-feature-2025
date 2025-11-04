import { useCallback, useId } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";

export default function Header({
  toggleSidebar,
}: {
  toggleSidebar: () => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const uniqueId = useId();

  const handleToggleTheme = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  return (
    <header className="flex items-center justify-between bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 rounded-t-3xl shadow-xl sticky top-0 z-40">
      <button
        id={uniqueId}
        className="md:hidden text-gray-700 dark:text-gray-300 focus:outline-none"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
        Welcome, {user?.name ?? user?.email ?? "Guest"}
      </h1>
      <div className="flex items-center space-x-4">
        <button
          onClick={handleToggleTheme}
          className="bg-gray-200 dark:bg-gray-700 rounded px-4 py-2 font-semibold text-gray-800 dark:text-gray-200 shadow hover:bg-blue-100 dark:hover:bg-blue-900 transition"
          aria-label="Toggle theme"
        >
          {theme === "light" ? "🌞 Light" : "🌙 Dark"}
        </button>
        {user && (
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white rounded px-4 py-2 font-semibold shadow"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
