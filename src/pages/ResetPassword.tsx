import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LockIcon = () => (
  <svg
    className="w-8 h-8 text-purple-500 mb-2"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 11V7a4 4 0 118 0v4m-8 0h8m-8 0v4m8-4v4m-8 0h8m-8 0v4m8-4v4"
    />
  </svg>
);

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const email = sessionStorage.getItem("reset-email") || "";

  const validatePassword = (password: string): string | null => {
    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number.";
    }
    if (!/[!@#$%^&*]/.test(password)) {
      return "Password must contain at least one special character (!@#$%^&*).";
    }
    return null;
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);
    const users = JSON.parse(
      localStorage.getItem("user-logins") || "[]"
    ) as Array<{ email: string; password: string }>;
    const idx = users.findIndex((u) => u.email === email);
    if (idx !== -1) {
      users[idx].password = password;
      localStorage.setItem("user-logins", JSON.stringify(users));
      setSuccess(
        "Password reset successful. You can now log in with your new password."
      );
      setTimeout(() => navigate("/login"), 1200);
    } else {
      setError("User not found.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-300">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center border border-purple-200">
        <LockIcon />
        <h2 className="text-3xl font-extrabold mb-2 text-purple-700 text-center">
          Reset Password
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Set a new password for your account.
        </p>
        <div className="w-full mb-6">
          <div className="bg-purple-50 rounded px-4 py-3 mb-4 text-purple-700 text-sm border border-purple-200">
            <strong>Instructions:</strong>
            <ul className="list-disc ml-5 mt-2">
              <li>Enter your new password and confirm it.</li>
              <li>Password must be at least 8 characters long.</li>
              <li>
                Must contain at least one uppercase and one lowercase letter.
              </li>
              <li>
                Must contain at least one number and one special character.
              </li>
            </ul>
          </div>
        </div>
        <form onSubmit={handleReset} className="w-full flex flex-col gap-4">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-purple-700 mb-1"
          >
            New Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border border-purple-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-purple-50"
          />
          <label
            htmlFor="confirmPassword"
            className="text-sm font-semibold text-purple-700 mb-1"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="border border-purple-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-purple-50"
          />
          <button
            type="submit"
            className="bg-purple-600 text-white font-bold py-2 rounded-lg shadow hover:bg-purple-700 transition"
            disabled={loading}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
          {error && (
            <div className="bg-red-100 text-red-700 rounded px-3 py-2 text-sm mt-2 border border-red-200">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 text-green-700 rounded px-3 py-2 text-sm mt-2 border border-green-200">
              {success}
            </div>
          )}
        </form>
        <div className="mt-6 w-full text-center">
          <button
            type="button"
            className="text-purple-600 hover:underline text-sm font-semibold"
            onClick={() => navigate("/login")}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
