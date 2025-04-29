import React from 'react';
import { User, Mail, Lock, Phone, MapPin, Home, UserPlus, AlertCircle } from 'lucide-react';

const RegisterForm = ({
  formData,
  handleChange,
  handleSubmit,
  isLoading,
  errors = {}
}) => {
  return (
    <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">User Register Form</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            Username
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User size={18} className="sidebarHoverBg" />
            </div>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              className={`pl-10 w-full rounded-xl p-3 border ${errors?.username ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Choose a username"
              required
            />
            {errors?.username && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <AlertCircle size={18} className="text-red-500" />
              </div>
            )}
          </div>
          {errors?.username && (
            <p className="mt-1 text-sm text-red-600">{errors.username}</p>
          )}
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail size={18} className="sidebarHoverBg" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={`pl-10 w-full p-3 rounded-xl border ${errors?.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Enter your email"
              required
            />
            {errors?.email && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <AlertCircle size={18} className="text-red-500" />
              </div>
            )}
          </div>
          {errors?.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock size={18} className="sidebarHoverBg" />
            </div>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className={`pl-10 w-full p-3 rounded-xl border ${errors?.password ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Create a password"
              required
            />
            {errors?.password && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <AlertCircle size={18} className="text-red-500" />
              </div>
            )}
          </div>
          {errors?.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="contact">
            Contact Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone size={18} className="sidebarHoverBg" />
            </div>
            <input
              id="contact"
              name="contact"
              type="tel"
              value={formData.contact}
              onChange={handleChange}
              className={`pl-10 w-full p-3 rounded-xl border ${errors?.contact ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Enter your contact number"
              required
            />
            {errors?.contact && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <AlertCircle size={18} className="text-red-500" />
              </div>
            )}
          </div>
          {errors?.contact && (
            <p className="mt-1 text-sm text-red-600">{errors.contact}</p>
          )}
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">
            Address
          </label>
          <div className="relative">
            <div className="absolute top-3 left-3 pointer-events-none">
              <Home size={18} className="sidebarHoverBg" />
            </div>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`pl-10 w-full p-3 rounded-xl border ${errors?.address ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Enter your address"
              rows="3"
              required
            />
            {errors?.address && (
              <div className="absolute top-3 right-3 pointer-events-none">
                <AlertCircle size={18} className="text-red-500" />
              </div>
            )}
          </div>
          {errors?.address && (
            <p className="mt-1 text-sm text-red-600">{errors.address}</p>
          )}
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="pincode">
            Pincode
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin size={18} className="sidebarHoverBg" />
            </div>
            <input
              id="pincode"
              name="pincode"
              type="text"
              value={formData.pincode}
              onChange={handleChange}
              className={`pl-10 w-full p-3 rounded-xl border ${errors?.pincode ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Enter your pincode"
              required
            />
            {errors?.pincode && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <AlertCircle size={18} className="text-red-500" />
              </div>
            )}
          </div>
          {errors?.pincode && (
            <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>
          )}
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className=" relative w-full flex justify-center bg-sidebarHoverBg text-white px-5 py-2 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center gap-2"
        >
          {isLoading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Registering...
            </span>
          ) : (
            <>
              <UserPlus size={18}  className="text-white group-hover:text-sidebarIcon transition-colors duration-200" />
              <span className="font-semibold text-lg">Register</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
