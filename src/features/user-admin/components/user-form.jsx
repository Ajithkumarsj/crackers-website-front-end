import React, { useContext, useState } from 'react';
import {
  User,
  Lock,
  Phone,
  MapPin,
  Mail,
  Building,
  X
} from 'lucide-react';
import { FetchUserContext } from '../contexts/fetch-user-context'; // Fixed import path
import Swal from 'sweetalert2';

const UserForm = ({ onClose }) => {
  const { formData, errors, handleChange, handleSubmit, isAddingUser } = useContext(FetchUserContext);

  const confirmClose = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "Any unsaved changes will be lost!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, close it!',
      cancelButtonText: 'No, keep editing'
    }).then((result) => {
      if (result.isConfirmed) {
        onClose();
      }
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full mx-auto relative h-[60vh] overflow-y-auto">
      <button
        onClick={confirmClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        aria-label="Close"
      >
        <X size={24} />
      </button>
      
      <h2 className="text-2xl font-bold mb-6 text-center">
        Add New {formData.role === 'admin' ? 'Admin' : 'User'}
      </h2>
      
      <form onSubmit={(e) => handleSubmit(e, onClose)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Role Selection - Full Width */}
          <div className="col-span-1 md:col-span-3">
          <label className="block text-sm font-bold text-gray-700 mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-60 p-2 border rounded-md border-gray-300"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          {/* Username */}
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="sidebarHoverBg" />
              </div>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`pl-10 w-full p-2 border rounded-md ${errors.username ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter username"
              />
            </div>
            {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
          </div>
          
          {/* Email */}
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="sidebarHoverBg" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`pl-10 w-full p-2 border rounded-md ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter email"
              />
            </div>
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>
          
          {/* Password */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="sidebarHoverBg" />
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`pl-10 w-full p-2 border rounded-md ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter password"
              />
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
          </div>
          
          {/* Contact */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Contact</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone size={18} className="sidebarHoverBg" />
              </div>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                className={`pl-10 w-full p-2 border rounded-md ${errors.contact ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter contact number"
              />
            </div>
            {errors.contact && <p className="mt-1 text-sm text-red-600">{errors.contact}</p>}
          </div>
          
          {/* Address */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Building size={18} className="sidebarHoverBg" />
              </div>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={`pl-10 w-full p-2 border rounded-md ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter address"
              />
            </div>
            
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
          </div>
          
           {/* Pincode */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Pincode</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin size={18} className="sidebarHoverBg" />
              </div>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                className={`pl-10 w-full p-2 border rounded-md ${errors.pincode ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter pincode"
              />
            </div>
            {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-6">
          <button
            type="button"
            onClick={confirmClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isAddingUser}
            className="bg-sidebarHoverBg text-white px-5 py-2 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center gap-2"
          >
            {isAddingUser ? 'Adding...' : 'Add User & Admin'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
