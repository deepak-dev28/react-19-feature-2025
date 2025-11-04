import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const MailIcon = () => (
  <svg
    className="w-8 h-8 text-blue-500 mb-2"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    sessionStorage.setItem("reset-email", email);
    await new Promise((res) => setTimeout(res, 1000));
    setSuccess("A verification code has been sent to your email address.");
    setTimeout(() => navigate("/otp-verification"), 1200);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-300">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center border border-blue-200">
        <MailIcon />
        <h2 className="text-3xl font-extrabold mb-2 text-blue-700 text-center">
          Forgot Password
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Enter your registered email address to receive a verification code.
        </p>
        <div className="w-full mb-6">
          <div className="bg-blue-50 rounded px-4 py-3 mb-4 text-blue-700 text-sm border border-blue-200">
            <strong>Instructions:</strong>
            <ul className="list-disc ml-5 mt-2">
              <li>
                Enter your email and click <b>Send Code</b>.
              </li>
              <li>Check your inbox and spam folder for the code.</li>
              <li>Do not share your code with anyone.</li>
              <li>
                If you do not receive the code, try again or contact support.
              </li>
            </ul>
          </div>
        </div>
        <form onSubmit={handleSendCode} className="w-full flex flex-col gap-4">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-blue-700 mb-1"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-blue-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 rounded-lg shadow hover:bg-blue-700 transition"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Code"}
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
            className="text-blue-600 hover:underline text-sm font-semibold"
            onClick={() => navigate("/login")}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
