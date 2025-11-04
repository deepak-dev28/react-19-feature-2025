import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../../assets/react.svg";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#2c5364] to-[#f7ff00] flex items-center justify-center relative overflow-hidden">
      {/* Animated floating shapes for luxury effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-tr from-yellow-400 via-pink-400 to-purple-600 rounded-full blur-2xl opacity-40"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-br from-blue-400 via-green-400 to-yellow-400 rounded-full blur-2xl opacity-40"
      />
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 backdrop-blur-2xl bg-white/10 dark:bg-gray-900/30 border border-white/30 rounded-3xl shadow-2xl p-12 max-w-3xl w-full mx-4"
      >
        <div className="flex flex-col items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-20 w-20 mb-6 drop-shadow-2xl"
          />
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg tracking-tight mb-4">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              AI Content Dashboard
            </span>
          </h1>
          <p className="text-lg text-gray-200 font-medium mb-8 text-center max-w-xl">
            Experience the future of content management with AI-powered
            insights, premium design, and seamless workflow. Elevate your
            productivity and creativity in a luxurious dashboard environment.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-600 text-white font-bold rounded-full shadow-lg text-xl transition-all hover:opacity-90"
            onClick={() => navigate("/modules")}
          >
            Get Started
          </motion.button>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ y: -8, scale: 1.03 }}
            className="bg-white/20 dark:bg-gray-800/40 rounded-2xl p-6 shadow-xl border border-white/20 backdrop-blur-lg"
          >
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">
              AI Analysis
            </h2>
            <p className="text-gray-100">
              Harness advanced AI to analyze, summarize, and optimize your
              content for maximum impact.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.03 }}
            className="bg-white/20 dark:bg-gray-800/40 rounded-2xl p-6 shadow-xl border border-white/20 backdrop-blur-lg"
          >
            <h2 className="text-2xl font-bold text-pink-400 mb-2">
              Premium Security
            </h2>
            <p className="text-gray-100">
              Your data is protected with enterprise-grade security and privacy
              features.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.03 }}
            className="bg-white/20 dark:bg-gray-800/40 rounded-2xl p-6 shadow-xl border border-white/20 backdrop-blur-lg"
          >
            <h2 className="text-2xl font-bold text-purple-400 mb-2">
              Elegant Design
            </h2>
            <p className="text-gray-100">
              Enjoy a visually stunning, intuitive interface crafted for a
              premium experience.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
