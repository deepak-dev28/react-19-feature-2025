export default function TeamSettings() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-8">
      <h3 className="text-xl font-bold mb-2">Team Settings</h3>
      <p className="text-gray-500 mb-4">
        Manage your team members and permissions here.
      </p>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-semibold">John Doe</span>
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
            Admin
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold">Jane Smith</span>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
            Member
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold">Add new member</span>
          <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
            Invite
          </button>
        </div>
      </div>
    </div>
  );
}
