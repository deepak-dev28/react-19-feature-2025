import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const KeyIcon = () => (
  <svg
    className="w-8 h-8 text-green-500 mb-2"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 7a5 5 0 00-4.546 2.916A5 5 0 0015 17a5 5 0 000-10zm0 0V3m0 4h4m-4 0H7"
    />
  </svg>
);

const OTPVerification: React.FC = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    await new Promise((res) => setTimeout(res, 1000));
    if (otp === "123456") {
      setSuccess("OTP verified. Proceed to reset your password.");
      setTimeout(() => navigate("/reset-password"), 1200);
    } else {
      setError("Invalid OTP. Please check your email and try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-300">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center border border-green-200">
        <KeyIcon />
        <h2 className="text-3xl font-extrabold mb-2 text-green-700 text-center">
          OTP Verification
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Enter the 6-digit code sent to your email address.
        </p>
        <div className="w-full mb-6">
          <div className="bg-green-50 rounded px-4 py-3 mb-4 text-green-700 text-sm border border-green-200">
            <strong>Instructions:</strong>
            <ul className="list-disc ml-5 mt-2">
              <li>
                Enter the OTP and click <b>Verify</b>.
              </li>
              <li>Do not share your OTP with anyone.</li>
              <li>
                If you did not receive the OTP, go back and resend the code.
              </li>
              <li>Contact support if you face issues.</li>
            </ul>
          </div>
        </div>
        <form onSubmit={handleVerify} className="w-full flex flex-col gap-4">
          <label
            htmlFor="otp"
            className="text-sm font-semibold text-green-700 mb-1"
          >
            Enter OTP
          </label>
          <input
            id="otp"
            type="text"
            placeholder="6-digit code"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className="border border-green-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 bg-green-50"
            maxLength={6}
          />
          <button
            type="submit"
            className="bg-green-600 text-white font-bold py-2 rounded-lg shadow hover:bg-green-700 transition"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify"}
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
            className="text-green-600 hover:underline text-sm font-semibold"
            onClick={() => navigate("/forgot-password")}
          >
            ← Back to Forgot Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
