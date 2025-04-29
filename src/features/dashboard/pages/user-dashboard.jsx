import React from 'react';
import { useAuthUser } from '../../auth/hooks/user-hook';

const UserDashboard = () => {
  const { user } = useAuthUser();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Welcome to Your Dashboard</h1>
        
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <h2 className="text-xl font-semibold text-blue-800 mb-2">User Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 font-medium">Username:</p>
              <p className="text-gray-800">{user?.username || 'N/A'}</p>
            </div>
            <div>
              <p className="text-gray-600 font-medium">Email:</p>
              <p className="text-gray-800">{user?.email || 'N/A'}</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800 mb-2">Profile</h3>
            <p className="text-gray-700">Update your profile information</p>
            <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors">
              Edit Profile
            </button>
          </div>
      
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
