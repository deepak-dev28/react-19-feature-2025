import React, { useState, useEffect, type FormEvent } from "react";
import { Search, ChevronUp, ChevronDown, Edit } from "lucide-react";
import type { User } from "../../store/types";
import { getUsers } from "../../modules/userHelpers";
import AddUserModal from "../molecule/AddUserModal";
import EditUserModal from "../molecule/EditUserModal";

const UserInfo: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState<Partial<User>>({
    name: "",
    email: "",
    password: "",
    role: "User",
    status: "Active",
    phone: "",
    address: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortOrder, setSortOrder] = useState("Ascending");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState("userId");

  const handleSetNewUser = (user: Partial<User>) => {
    setNewUser(user);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
  };

  const handleUpdateUser = (updatedUser: Partial<User>) => {
    const updatedUsers = users.map((user) =>
      user.id === updatedUser.id ? { ...user, ...updatedUser } : user
    );
    setUsers(updatedUsers as User[]);
    localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
    setEditingUser(null);
  };

  const handleAddUserSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newUserWithId: User = {
      ...newUser,
      id: `user-${Date.now()}`,
      userId: `VE${(users.length + 1).toString().padStart(3, "0")}`,
      age: newUser.age || 0, // Ensure age is saved correctly
      gender: newUser.gender || "Other", // Ensure gender is saved correctly
      loginTime: new Date().toISOString(),
    } as User;
    const updatedUsers = [...users, newUserWithId];
    setUsers(updatedUsers);
    localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
    setShowAddModal(false);
    setNewUser({
      name: "",
      email: "",
      password: "",
      role: "User",
      status: "Active",
      phone: "",
      address: "",
      age: 0, // Reset age to default number
      gender: undefined, // Reset gender to undefined
    });
  };

  useEffect(() => {
    try {
      let loadedUsers: User[] = getUsers();
      if (!Array.isArray(loadedUsers)) loadedUsers = [];

      // Ensure all users have the necessary fields
      const updatedUsers = loadedUsers.map((user, index) => ({
        ...user,
        userId: user.userId || `VE${(index + 1).toString().padStart(3, "0")}`,
        age: user.age || 0,
        gender: user.gender || "Other",
      }));
      localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
    } catch {
      setUsers([]);
    }
  }, []);

  const handleStatusToggle = (userId: string) => {
    const updatedUsers = users.map((user) => {
      if (user.id === userId) {
        return {
          ...user,
          status: user.status === "Active" ? "Inactive" : "Active",
        };
      }
      return user;
    });
    setUsers(updatedUsers as User[]); // Explicitly cast to User[]
    localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
  };

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortOrder(sortOrder === "Ascending" ? "Descending" : "Ascending");
    } else {
      setSortColumn(column);
      setSortOrder("Ascending");
    }
  };

  const filteredUsers = users
    .filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.userId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = a[sortColumn as keyof User];
      const bValue = b[sortColumn as keyof User];

      if (aValue === undefined || bValue === undefined) return 0;

      if (sortOrder === "Ascending") {
        return String(aValue).localeCompare(String(bValue));
      } else {
        return String(bValue).localeCompare(String(aValue));
      }
    });

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);

  const SortableHeader = ({
    column,
    label,
  }: {
    column: string;
    label: string;
  }) => (
    <th
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center">
        {label}
        {sortColumn === column &&
          (sortOrder === "Ascending" ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          ))}
      </div>
    </th>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">User Management</h1>
      <div className="flex justify-between items-center mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg w-80"
          />
        </div>
      </div>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <SortableHeader column="userId" label="User ID" />
              <SortableHeader column="name" label="Name" />
              <SortableHeader column="email" label="Email" />
              <SortableHeader column="age" label="Age" />
              <SortableHeader column="gender" label="Gender" />
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <button className="font-medium uppercase">
                  Disable/Enable
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedUsers.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                  {user.userId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {user.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.age ? user.age.toString() : "N/A"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.gender || "N/A"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={user.status === "Active"}
                      onChange={() => handleStatusToggle(user.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-teal-600"></div>
                  </label>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleEditUser(user)}
                    className="text-indigo-600 hover:text-indigo-900 flex items-center"
                  >
                    <Edit size={16} className="mr-1" />
                    Update Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center">
          <span className="mr-2 text-sm text-gray-700">Rows per page:</span>
          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border rounded-lg px-2 py-1"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border rounded-lg px-2 py-1 ml-4"
          >
            <option value="Ascending">Ascending</option>
            <option value="Descending">Descending</option>
          </select>
        </div>
        <div className="flex items-center">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
          >
            &lt;
          </button>
          <span className="px-3 py-1">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
          >
            &gt;
          </button>
        </div>
      </div>
      <AddUserModal
        show={showAddModal}
        newUser={newUser as User}
        setNewUser={handleSetNewUser}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddUserSubmit}
      />
      {editingUser && (
        <EditUserModal
          show={!!editingUser}
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleUpdateUser}
        />
      )}
    </div>
  );
};

export default UserInfo;
