import React from "react";
import UserInfo from "../components/organism/UserInfo";

const AdminPanel: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-white dark:bg-gray-900 p-0 m-0">
      <UserInfo />
    </div>
  );
};

export default AdminPanel;
