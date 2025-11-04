import React, { useState, useEffect } from "react";
import { getUsers } from "../../modules/userHelpers"; // Assuming this function exists
import AddUserModal from "../../components/molecule/AddUserModal";
import EditUserModal from "../../components/molecule/EditUserModal";
import { User } from "../../store/types";

const Dashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddUserModalOpen, setAddUserModalOpen] = useState(false);
  const [isEditUserModalOpen, setEditUserModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        let userList = await getUsers();
        if (userList.length === 0) {
          const defaultUsers: User[] = [
            {
              id: "user-1",
              userId: "VE001",
              name: "arpan desai",
              email: "arpandesai16@gmail.com",
              age: 34,
              gender: "Male",
              isAdmin: false,
              status: "Inactive",
              loginTime: new Date().toISOString(),
            },
            {
              id: "user-2",
              userId: "VE002",
              name: "Sahil Test",
              email: "sahiltest@yopmail.com",
              age: 24,
              gender: "Male",
              isAdmin: false,
              status: "Inactive",
              loginTime: new Date().toISOString(),
            },
            {
              id: "user-3",
              userId: "VE003",
              name: "Meghan Haley",
              email: "felipa29@gmail.com",
              age: 34,
              gender: "Male",
              isAdmin: false,
              status: "Inactive",
              loginTime: new Date().toISOString(),
            },
            {
              id: "user-4",
              userId: "VE004",
              name: "Ada Wolf",
              email: "lucienne77@hotmail.com",
              age: 34,
              gender: "Male",
              isAdmin: false,
              status: "Inactive",
              loginTime: new Date().toISOString(),
            },
            {
              id: "user-5",
              userId: "VE005",
              name: "Yvonne Schowalter",
              email: "alexandre.daugherty@hotmail.com",
              age: 34,
              gender: "Male",
              isAdmin: true,
              status: "Active",
              loginTime: new Date().toISOString(),
            },
          ];
          userList = defaultUsers;
          localStorage.setItem("user-logins", JSON.stringify(userList));
        }
        setUsers(userList);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleAddUser = (user: User) => {
    setUsers([...users, { ...user, id: `${users.length + 1}` }]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(
      users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((user) => user.id !== userId));
  };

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
    setUsers(updatedUsers);
    localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
  };

  const openEditModal = (user: User) => {
    setCurrentUser(user);
    setEditUserModalOpen(true);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">User Details</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                User ID
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Email
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Age
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Gender
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  {user.userId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  {user.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  {user.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  {user.age}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  {user.gender}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={user.status === "Active"}
                      onChange={() => handleStatusToggle(user.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:bg-blue-600"></div>
                  </label>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => openEditModal(user)}
                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user.id)}
                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-600 ml-4"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setAddUserModalOpen(false)}
        onAddUser={handleAddUser}
      />
      {isEditUserModalOpen && currentUser && (
        <EditUserModal
          isOpen={isEditUserModalOpen}
          onClose={() => setEditUserModalOpen(false)}
          user={currentUser}
          onUpdateUser={handleUpdateUser}
        />
      )}
    </div>
  );
};

export default Dashboard;
