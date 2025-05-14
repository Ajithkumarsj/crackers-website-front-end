import React from 'react';
import { Mail, Lock, EyeOff, Eye, AlertCircle, LogIn } from 'lucide-react';

const AdminLoginForm = ({
    email,
    password,
    setEmail,
    setPassword,
    handleAdminLoginFormSubmit,
    isLoading,
    showPassword,
    toggleShowPassword,
    errors = {}
}) => {
    return (
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
            <div className="text-center">
                <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Admin Login</h2>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handleAdminLoginFormSubmit} noValidate>
                <div className="rounded-md shadow-sm space-y-4">
                    {/* Email Field */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email address
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-20">
                                <Mail size={20} className="sidebarHoverBg" />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`appearance-none rounded-xl relative block w-full
                                    px-3 py-3 pl-10 border
                                    ${errors?.email ? 'border-red-500' : 'border-gray-300'}
                                    placeholder-gray-500 text-gray-900 focus:outline-none
                                    focus:ring-indigo-500 focus:border-indigo-500 focus:z-10
                                    sm:text-sm`}
                                placeholder="Email address"
                            />
                            {errors?.email && (
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <AlertCircle size={20} className="text-red-500" />
                                </div>
                            )}
                        </div>
                        {errors?.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-20">
                                <Lock size={20} className="sidebarHoverBg" />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`appearance-none rounded-xl relative block w-full
                                    px-3 py-3 pl-10 pr-10 border
                                    ${errors?.password ? 'border-red-500' : 'border-gray-300'}
                                    placeholder-gray-500 text-gray-900 focus:outline-none
                                    focus:ring-indigo-500 focus:border-indigo-500 focus:z-10
                                    sm:text-sm`}
                                placeholder="Password"
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 pr-3 flex items-center z-10"
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleShowPassword();
                                }}
                                tabIndex="-1"
                            >
                                {showPassword ? (
                                    <EyeOff size={20} className="text-rose-500" />
                                ) : (
                                    <Eye size={20} className="sidebarHoverBg" />
                                )}
                            </button>
                        </div>
                        {errors?.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                    </div>
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="relative w-full flex justify-center bg-sidebarHoverBg text-white px-5 py-2 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center gap-2"
                    >
                        {isLoading ? (
                            <span className="flex items-center">
                                <svg
                                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    ></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                </svg>
                                Signing in...
                            </span>
                        ) : (
                            <>
                                <LogIn size={18} className="text-white group-hover:text-sidebarIcon transition-colors duration-200" />
                                <span className="font-semibold text-lg">Sign in</span>
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AdminLoginForm;