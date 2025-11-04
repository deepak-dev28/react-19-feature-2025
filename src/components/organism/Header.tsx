import { useCallback, useId, useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../hooks/useAuth";
import Dropdown from "../atoms/Dropdown";
import { UserCircle, LogOut, KeyRound, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import ProfileModal from "../molecule/ProfileModal";
import type { User } from "../../store/types";

export default function Header({
  toggleSidebar,
}: {
  toggleSidebar: () => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, updateUser } = useAuth();
  const uniqueId = useId();
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleToggleTheme = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  const getInitials = (name?: string, email?: string) => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();
    }
    if (email) {
      return email[0].toUpperCase();
    }
    return <UserCircle />;
  };

  const handleSaveProfile = (updatedInfo: Partial<User>) => {
    updateUser(updatedInfo);
    setShowProfileModal(false);
  };

  const dropdownContent = (
    <div className="py-1">
      <button
        onClick={() => setShowProfileModal(true)}
        className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
      >
        <UserCircle className="mr-3" /> Edit Profile
      </button>
      <Link
        to="/reset-password"
        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
      >
        <KeyRound className="mr-3" /> Change Password
      </Link>
      <button
        onClick={handleLogout}
        className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
      >
        <LogOut className="mr-3" /> Logout
      </button>
    </div>
  );

  return (
    <>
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
            className="bg-gray-200 dark:bg-gray-700 rounded-full p-2 font-semibold text-gray-800 dark:text-gray-200 shadow hover:bg-blue-100 dark:hover:bg-blue-900 transition"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Sun /> : <Moon />}
          </button>
          {user && (
            <div className="flex items-center space-x-4">
              <Dropdown content={dropdownContent}>
                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-gray-800 dark:text-gray-200 font-bold cursor-pointer">
                  {getInitials(user.name, user.email)}
                </div>
              </Dropdown>
            </div>
          )}
        </div>
      </header>
      {user && (
        <ProfileModal
          show={showProfileModal}
          user={user as User}
          onClose={() => setShowProfileModal(false)}
          onSave={handleSaveProfile}
        />
      )}
    </>
  );
}
