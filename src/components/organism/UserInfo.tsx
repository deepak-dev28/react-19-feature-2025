import React, { useState, useEffect } from "react";
import Modal from "../../components/atoms/Modal";
import { useNavigate } from "react-router-dom";
import { FaUserEdit, FaTrash, FaPlus } from "react-icons/fa";
import type { User } from "../../store/types";
import { getAllUsersFromLocalStorage } from "../../modules/userHelpers";
import AddUserModal from "../molecule/AddUserModal";
import EditUserModal from "../molecule/EditUserModal";

const UserInfo: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [editUserId, setEditUserId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<User>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState<User>({
    id: "",
    name: "",
    email: "",
    password: "",
    isAdmin: false,
    loginTime: new Date().toISOString(),
    phone: "",
    address: "",
    status: "Active",
    photo: "",
  });
  const roles = ["Admin", "User", "Sales Admin"];
  const statuses = ["Active", "Inactive"];
  const navigate = useNavigate();

  useEffect(() => {
    try {
      let loadedUsers = getAllUsersFromLocalStorage();
      if (!Array.isArray(loadedUsers)) loadedUsers = [];
      if (loadedUsers.length === 0) {
        const defaultAdmin: User = {
          id: "user-default-admin",
          name: "Default Admin",
          email: "admin@example.com",
          password: "admin123",
          isAdmin: true,
          loginTime: new Date().toISOString(),
          phone: "",
          address: "",
          status: "Active",
          photo: "",
        };
        loadedUsers = [defaultAdmin];
        localStorage.setItem("user-logins", JSON.stringify(loadedUsers));
      }
      setUsers(loadedUsers);
    } catch {
      setUsers([]);
    }
  }, []);

  function handleDelete(id: string) {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    localStorage.setItem("user-logins", JSON.stringify(updated));
    setEditUserId(null);
    setConfirmDeleteId(null);
    const currentUser = JSON.parse(
      localStorage.getItem("last-login-email") || '""'
    );
    const deletedUser = users.find((u) => u.id === id);
    if (deletedUser && deletedUser.email === currentUser) {
      localStorage.removeItem("last-login-email");
      localStorage.removeItem("last-login-password");
      localStorage.removeItem("last-login-time");
      navigate("/login");
    }
  }

  function handleEdit(id: string) {
    setEditUserId(id);
    const user = users.find((u) => u.id === id);
    setEditData(user || {});
  }

  function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    const updated = users.map((u) =>
      u.id === editUserId ? { ...u, ...editData } : u
    );
    setUsers(updated);
    localStorage.setItem("user-logins", JSON.stringify(updated));
    setEditUserId(null);
  }

  function handleAddUser(e: React.FormEvent) {
    e.preventDefault();
    if (!newUser.name || !newUser.email || !newUser.password) return;
    const id = "user-" + Date.now();
    const userObj: User = {
      id,
      name: newUser.name,
      email: newUser.email,
      password: newUser.password,
      isAdmin: newUser.role === "Admin",
      loginTime: new Date().toISOString(),
      phone: newUser.phone,
      address: newUser.address,
      status: newUser.status,
      photo: "",
    };
    const updated = [userObj, ...users];
    setUsers(updated);
    localStorage.setItem("user-logins", JSON.stringify(updated));
    setShowAddModal(false);
    setNewUser({
      id: "",
      name: "",
      email: "",
      password: "",
      isAdmin: false,
      loginTime: new Date().toISOString(),
      phone: "",
      address: "",
      status: "Active",
      photo: "",
    });
  }

  function handleRoleChange(id: string, role: string) {
    const updated = users.map((u) =>
      u.id === id ? { ...u, isAdmin: role === "Admin" } : u
    );
    setUsers(updated);
    localStorage.setItem("user-logins", JSON.stringify(updated));
  }

  function handleStatusChange(id: string, status: string) {
    const updated = users.map((u) => (u.id === id ? { ...u, status } : u));
    setUsers(updated);
    localStorage.setItem("user-logins", JSON.stringify(updated));
  }

  if (!users.length)
    return (
      <div className="text-red-500">
        No users found. Please add a user.
        <br />
        <pre>
          {JSON.stringify(localStorage.getItem("user-logins"), null, 2)}
        </pre>
      </div>
    );

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          User Management
        </h2>
        <button
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 font-bold hover:scale-105 transition-transform"
          onClick={() => setShowAddModal(true)}
        >
          <FaPlus /> Add User
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl shadow-xl">
        <table className="min-w-full bg-white dark:bg-gray-900 rounded-2xl">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Avatar
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Name
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Email
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Role
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Status
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Phone
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Address
              </th>
              <th className="py-4 px-6 text-left text-lg font-semibold text-gray-700 dark:text-gray-200">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-blue-50 dark:hover:bg-gray-800 transition border-b border-gray-100 dark:border-gray-800"
              >
                <td className="py-3 px-6">
                  <img
                    src={user.photo || "/vite.svg"}
                    alt="avatar"
                    className="w-12 h-12 rounded-full border-2 border-blue-400 shadow"
                  />
                </td>
                <td className="py-3 px-6 font-semibold text-lg">{user.name}</td>
                <td className="py-3 px-6 text-base">{user.email}</td>
                <td className="py-3 px-6">
                  <select
                    value={user.isAdmin ? "Admin" : "User"}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="border rounded px-3 py-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-semibold"
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3 px-6">
                  <select
                    value={user.status || "Active"}
                    onChange={(e) =>
                      handleStatusChange(user.id, e.target.value)
                    }
                    className="border rounded px-3 py-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-semibold"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3 px-6 text-base">{user.phone || "-"}</td>
                <td className="py-3 px-6 text-base">{user.address || "-"}</td>
                <td className="py-3 px-6 flex gap-3">
                  <button
                    className="text-blue-600 bg-blue-100 hover:bg-blue-200 rounded-full p-2 shadow"
                    onClick={() => handleEdit(user.id)}
                    title="Edit"
                  >
                    <FaUserEdit />
                  </button>
                  <button
                    className="text-red-600 bg-red-100 hover:bg-red-200 rounded-full p-2 shadow"
                    onClick={() => setConfirmDeleteId(user.id)}
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Add User Modal */}
      <AddUserModal
        show={showAddModal}
        roles={roles}
        statuses={statuses}
        newUser={newUser}
        setNewUser={setNewUser}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddUser}
      />
      {/* Edit User Modal */}
      <EditUserModal
        show={!!editUserId}
        statuses={statuses}
        editData={editData}
        setEditData={setEditData}
        onClose={() => setEditUserId(null)}
        onSubmit={handleUpdate}
      />
      {/* Confirm Delete Modal remains inline */}
      {confirmDeleteId && (
        <Modal onClose={() => setConfirmDeleteId(null)}>
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-red-600">Confirm Delete</h3>
            <p>
              Are you sure you want to delete this user? This action cannot be
              undone.
            </p>
            <div className="flex gap-4 justify-end">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setConfirmDeleteId(null)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded"
                onClick={() => {
                  handleDelete(confirmDeleteId!);
                  setConfirmDeleteId(null);
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default UserInfo;
