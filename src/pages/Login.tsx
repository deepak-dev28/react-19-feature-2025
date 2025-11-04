import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import ThemeToggleButton from "../components/atoms/ThemeToggleButton";
import { Eye, EyeOff } from "lucide-react";

const Login: React.FC = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }
    // Try to login
    const success = login("", form.email, false, form.password);
    if (success) {
      setError("");
      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-yellow-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="absolute top-4 right-4">
        <ThemeToggleButton />
      </div>
      <div className="flex w-full max-w-4xl shadow-xl rounded-2xl overflow-hidden bg-white dark:bg-gray-900">
        {/* Left: Login Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <div className="mb-8">
            <img src="/vite.svg" alt="Logo" className="h-10 mb-4" />
            <h2 className="text-3xl font-bold text-brown-700 dark:text-yellow-300 mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Sign in to your admin dashboard
            </p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-yellow-600"
                />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  Remember me
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-yellow-700 dark:text-yellow-400 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <button
              type="submit"
              className="w-full py-2 px-4 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center">
            <span className="text-gray-600 dark:text-gray-400">
              Don't have an account?
            </span>
            <a
              href="/register"
              className="ml-2 text-yellow-700 dark:text-yellow-400 font-semibold hover:underline"
            >
              Register
            </a>
          </div>
        </div>
        {/* Right: Illustration & Info */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-yellow-600 to-yellow-400 dark:from-yellow-900 dark:to-yellow-700 flex-col items-center justify-center p-8 relative">
          <img
            src="/vite.svg"
            alt="Dashboard Illustration"
            className="w-32 mb-6 drop-shadow-lg"
          />
          <h3 className="text-2xl font-bold text-white mb-2">
            Admin Dashboard
          </h3>
          <ul className="text-white/90 space-y-2 text-lg">
            <li>• Secure access</li>
            <li>• Real-time analytics</li>
            <li>• Modern UI/UX</li>
            <li>• Responsive design</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
