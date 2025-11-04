import { useId } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useState } from "react";
import ProfileTab from "../components/organism/ProfileTab";
import ProfileDetails from "../components/personal/ProfileDetails";
import PasswordSettings from "../components/personal/PasswordSettings";
import TeamSettings from "../components/personal/TeamSettings";
import BillingSettings from "../components/personal/BillingSettings";

const TABS = [
  "My details",
  "Profile",
  "Password",
  "Team",
  "Billings",
  // Add more tabs as needed
];

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const uniqueId = useId();
  const [activeTab, setActiveTab] = useState("My details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [oldPassword, setOldPassword] = useState("");
  const [password, setPassword] = useState("");
  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    email: true,
    sms: false,
    push: true,
  });
  const [message, setMessage] = useState("");
  const [isOldPasswordVerified, setIsOldPasswordVerified] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleNotificationsChange = (type: string) => {
    setNotifications((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("Settings updated successfully!");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <section id={uniqueId} className="max-w-4xl mx-auto py-8 space-y-8">
      <h2 className="text-4xl font-bold text-center mb-6 text-blue-700 dark:text-blue-300">
        Settings
      </h2>
      {/* Tab Navigation */}
      <div className="flex space-x-2 justify-center mb-8">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded font-semibold transition-all ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {/* Tab Content */}
      {activeTab === "My details" && (
        <div className="flex justify-center">
          <div className="w-full max-w-xl rounded-3xl shadow-xl p-8 flex flex-col items-center relative bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
            <div className="absolute top-4 right-4">
              <span className="inline-block px-3 py-1 bg-white/80 rounded-full text-xs font-bold text-gray-700 shadow">
                Admin
              </span>
            </div>
            <div className="relative mb-4">
              <div className="w-36 h-36 rounded-full border-4 border-white flex items-center justify-center overflow-hidden">
                <img
                  src={avatar || "/vite.svg"}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                className="absolute bottom-4 right-8 bg-blue-600 text-white rounded-full px-4 py-1 shadow hover:bg-blue-700 transition"
                style={{ transform: "translateY(50%)" }}
                onClick={() =>
                  document.getElementById("avatar-upload")?.click()
                }
              >
                Edit
              </button>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-white drop-shadow text-center">
              {name || "max limit"}
            </h2>
            <div className="mt-4 space-y-2 w-full max-w-md text-white text-lg">
              <p>Email: {email || "max@gmail.com"}</p>
              <p>Phone: {"9876543210"}</p>
              <p>Address: {"shcemo 149"}</p>
              <p>Status: {"active"}</p>
              <p>Description: N/A</p>
            </div>
          </div>
        </div>
      )}
      {activeTab === "Profile" && <ProfileDetails />}
      {activeTab === "Password" && <PasswordSettings />}
      {activeTab === "Team" && <TeamSettings />}
      {activeTab === "Billings" && <BillingSettings />}
      {message && (
        <div className="text-center text-green-600 font-semibold mt-4">
          {message}
        </div>
      )}
    </section>
  );
}
