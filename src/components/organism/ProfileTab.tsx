import { useState } from "react";

const PROFILE_URL = "https://slothui.com/";
const MAX_BIO = 300;

export default function ProfileTab() {
  const [username, setUsername] = useState("slothUI Official");
  const [profileId, setProfileId] = useState("X_AE_A-22");
  const [bio, setBio] = useState(
    "slothUI is the one and only design system for intelligent, lazy gen Z people. It's the most perfect design tool for procrastinators."
  );
  const [avatar, setAvatar] = useState<string | null>("/vite.svg");
  const [dragActive, setDragActive] = useState(false);

  const handleBioChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= MAX_BIO) setBio(e.target.value);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setAvatar(URL.createObjectURL(e.dataTransfer.files[0]));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-8">
      {/* Tab Navigation */}
      <div className="flex space-x-6 border-b mb-8 pb-2 text-lg font-semibold">
        {[
          "Details",
          "Personal",
          "Account",
          "Profile",
          "Security",
          "Appearance",
          "API",
        ].map((tab) => (
          <span
            key={tab}
            className={`cursor-pointer pb-2 ${
              tab === "Details"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500 hover:text-blue-600"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      {/* Profile Details Section */}
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold mb-2">Profile Details</h3>
          <p className="text-gray-500 mb-4">
            You can change your profile details here seamlessly.
          </p>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">
              Public Profile
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border rounded px-4 py-2 w-64 font-semibold"
                placeholder="Username"
              />
              <span className="text-xs text-gray-400">
                This is the main profile that will be visible for everyone
              </span>
            </div>
            <div className="flex items-center mt-2 space-x-2">
              <span className="text-gray-500">{PROFILE_URL}</span>
              <input
                type="text"
                value={profileId}
                onChange={(e) => setProfileId(e.target.value)}
                className="border rounded px-4 py-2 w-40 font-mono"
                placeholder="Profile ID"
              />
            </div>
            <button className="text-blue-600 text-xs mt-1">View Details</button>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">
              Bio Description
            </label>
            <textarea
              value={bio}
              onChange={handleBioChange}
              rows={3}
              className="border rounded px-4 py-2 w-full resize-none"
              placeholder="This will be your main story. Keep it very, very long"
              maxLength={MAX_BIO}
            />
            <div className="text-xs text-gray-400 text-right mt-1">
              {bio.length}/{MAX_BIO}
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-center">
              <label className="block text-sm font-medium mb-1">
                Profile Picture
              </label>
              <img
                src={avatar || "/vite.svg"}
                alt="Avatar"
                className="w-16 h-16 rounded-full border-2 border-blue-500 object-cover mb-2"
              />
              <button className="text-blue-600 text-xs">View Details</button>
            </div>
            <div
              className={`flex-1 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
                dragActive ? "border-blue-600 bg-blue-50" : "border-gray-300"
              }`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
            >
              <label htmlFor="avatar-upload" className="block cursor-pointer">
                <span className="text-lg font-semibold text-gray-600">
                  Click here to upload your file or drag.
                </span>
                <div className="mt-2 text-xs text-gray-400">
                  Supported Format: SVG, JPG, PNG (10mb each)
                </div>
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </label>
              <div className="mt-2 flex justify-center">
                <span className="inline-block bg-gray-100 rounded-full px-2 py-1 text-xs font-semibold text-gray-500">
                  PNG
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
