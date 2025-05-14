import React, { useState } from "react";
import { CirclePlus } from "lucide-react";
import UserTable from "../components/user-table";
import UserForm from "../components/user-form";
import { useAuth } from "../../auth/hooks/use-auth-adminlogin";

const UserTablePage = () => {
  const [showModal, setShowModal] = useState(false);
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">User Management</h1>
        {/* Only show the button if the user is NOT an admin */}
        {user?.role !== "admin" && (
          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 bg-sidebarHoverBg text-white hover:text-sidebarIcon"
          >
            <CirclePlus className="transition-colors duration-200 text-white group-hover:text-sidebarIcon" />
            <span className="font-semibold text-lg">Add User & Admin</span>
          </button>
        )}
      </div>

      <UserTable />

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full h-[60vh] overflow-y-auto">
            <UserForm onClose={() => setShowModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTablePage;