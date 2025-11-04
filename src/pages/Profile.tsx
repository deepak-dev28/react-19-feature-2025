import { useEffect, useId, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import Modal from "../components/atoms/Modal";

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  description: string;
  photo: string;
  isAdmin: boolean;
};

export default function Profile() {
  const { user, login } = useAuth();
  const uniqueId = useId();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    status: user?.status || "",
    description: user?.description || "",
    photo: user?.photo || "",
    photoFile: null as File | null,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      // Always fetch latest user details from localStorage
      const users: User[] = JSON.parse(
        localStorage.getItem("user-logins") || "[]"
      );
      const current = users.find((u) => u.id === user.id);
      setFormData({
        name: current?.name || "",
        email: current?.email || "",
        phone: current?.phone || "",
        address: current?.address || "",
        status: current?.status || "",
        description: current?.description || "",
        photo: current?.photo || "",
        photoFile: null,
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, photoFile: file }));
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData((prev) => ({
          ...prev,
          photo: event.target?.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Update user in localStorage
    const users: User[] = JSON.parse(
      localStorage.getItem("user-logins") || "[]"
    );
    const updatedUsers = users.map((u) =>
      u.id === user?.id ? { ...u, ...formData } : u
    );
    localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
    // Update context
    login(formData.name, formData.email, user?.isAdmin || false);
    setIsModalOpen(false);
  };

  if (!user) {
    return <p className="p-4 text-red-600">User not logged in</p>;
  }

  return (
    <section id={uniqueId} className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl shadow-xl p-8 flex flex-col items-center relative">
        <div className="absolute top-4 right-4">
          <span className="inline-block px-3 py-1 bg-white/80 rounded-full text-xs font-bold text-gray-700 shadow">
            {user.isAdmin ? "Admin" : "User"}
          </span>
        </div>
        <div className="relative">
          <img
            src={formData.photo || "https://via.placeholder.com/150"}
            alt="Profile"
            className="w-36 h-36 rounded-full border-4 border-white shadow-lg object-cover"
          />
          <button
            onClick={() => setIsModalOpen(true)}
            className="absolute bottom-2 right-2 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700 transition"
            title="Edit Profile"
          >
            Edit
          </button>
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-white drop-shadow text-center">
          {formData.name}
        </h2>
        <div className="mt-4 space-y-2 w-full max-w-md">
          <p className="text-white/90 text-lg">
            Email: {formData.email || "N/A"}
          </p>
          <p className="text-white/90 text-lg">
            Phone: {formData.phone || "N/A"}
          </p>
          <p className="text-white/90 text-lg">
            Address: {formData.address || "N/A"}
          </p>
          <p className="text-white/90 text-lg">
            Status: {formData.status || "N/A"}
          </p>
          <p className="text-white/90 text-lg">
            Description: {formData.description || "N/A"}
          </p>
        </div>
      </div>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <form onSubmit={handleSubmit} className="space-y-6 p-4">
            <div className="flex flex-col items-center">
              <label className="block text-sm font-medium mb-2">Photo</label>
              <input
                type="file"
                name="photoFile"
                accept="image/*"
                onChange={handlePhotoChange}
                className="w-full p-2 border rounded mb-2"
              />
              {formData.photo && (
                <img
                  src={formData.photo}
                  alt="Preview"
                  className="w-24 h-24 rounded-full border-2 border-blue-500 object-cover"
                />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <input
                type="text"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded font-bold shadow hover:scale-105 transition"
            >
              Update Profile
            </button>
          </form>
        </Modal>
      )}
    </section>
  );
}
