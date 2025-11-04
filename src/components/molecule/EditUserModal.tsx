import React from "react";
import type { User } from "../../store/types";

interface EditUserModalProps {
  show: boolean;
  statuses: string[];
  editData: Partial<User>;
  setEditData: (data: Partial<User>) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({
  show,
  statuses,
  editData,
  setEditData,
  onClose,
  onSubmit,
}) => {
  if (!show) return null;
  function handleEditChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  }
  return (
    <div>
      {/* ...existing Modal code... */}
      <form onSubmit={onSubmit} className="space-y-4">
        <h3 className="text-xl font-bold mb-2">Edit User</h3>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={editData.name || ""}
          onChange={handleEditChange}
          className="w-full border rounded px-3 py-2"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={editData.email || ""}
          onChange={handleEditChange}
          className="w-full border rounded px-3 py-2"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={editData.phone || ""}
          onChange={handleEditChange}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={editData.address || ""}
          onChange={handleEditChange}
          className="w-full border rounded px-3 py-2"
        />
        <select
          name="status"
          value={editData.status || "Active"}
          onChange={handleEditChange}
          className="w-full border rounded px-3 py-2"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUserModal;
