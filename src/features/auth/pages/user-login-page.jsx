import React from 'react';
import Layout from '../../../common/layouts/layouts';
import RegisterForm from '../components/register-form';
import UserLogin from '../components/user-login';
import { useAuthUser } from '../hooks/user-hook';
import { useAuth } from '../hooks/use-auth-adminlogin';

const UserLoginPage = () => {
    const {
        email,
        setEmail,
        password,
        setPassword,
        handleUserLoginFormSubmit,
        isLoading,
        showPassword,
        toggleShowPassword,
        formData,
        handleRegisterFormChange,
        handleRegisterFormSubmit,
        errors,
        isLoginView,
        toggleView,
        isForgotPassword,
        setIsForgotPassword,
        forgotPasswordEmail,
        setForgotPasswordEmail,
        forgotPasswordMessage,
        handleForgotPasswordSubmit,
    } = useAuthUser();

    const { headerData } = useAuth();

    return (
        <Layout>
            <div className="min-h-screen flex flex-col bg-gray-50">
                <main className="flex-grow flex items-center justify-center p-4">
                    <div className="max-w-6xl w-full bg-white rounded-xl shadow-xl overflow-hidden">
                        <div className="flex flex-col md:flex-row">
                            {/* Image Section */}
                            <div
                                className={`w-full md:w-1/2 bg-sidebarHoverBg transition-all duration-500 ease-in-out ${
                                    isLoginView ? 'md:order-1' : 'md:order-2'
                                }`}
                            >
                                <div className="flex-grow flex items-center justify-center mt-4 p-4 md:p-8 h-64 md:h-auto">
                                    <img
                                        src={headerData.logoSrc}
                                        alt="User Dashboard"
                                        className="max-h-full md:max-h-72 object-cover rounded-full shadow-md transition-all duration-500 ease-in-out transform hover:scale-105"
                                    />
                                </div>
                                <div className="bg-sidebarHoverBg text-center mt-8 space-y-4 p-6">
                                    <h2 className="text-2xl font-bold text-white mb-2">
                                        {isLoginView ? 'Welcome Back!' : 'Join Our Community'}
                                    </h2>
                                    <p className="text-white text-base">
                                        {isLoginView
                                            ? 'Sign in to access your account and continue your journey with us.'
                                            : 'Create an account to get started and explore all our features.'}
                                    </p>
                                </div>
                            </div>

                            {/* Form Section */}
                            <div
                                className={`w-full md:w-1/2 py-12 px-8 transition-all duration-500 ease-in-out ${
                                    isLoginView ? 'md:order-2' : 'md:order-1'
                                }`}
                            >
                                <div className="transition-opacity duration-300 ease-in-out">
                                    {isLoginView ? (
                                        isForgotPassword ? (
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800 mb-4">
                                                    Reset Your Password
                                                </h3>
                                                <div className="mb-4">
                                                    <label className="block text-gray-700 text-sm font-bold mb-2">
                                                        Email Address
                                                    </label>
                                                    <input
                                                        type="email"
                                                        className="w-full px-3 py-2 border rounded"
                                                        placeholder="Enter your email"
                                                        value={forgotPasswordEmail}
                                                        onChange={(e) => setForgotPasswordEmail(e.target.value)}
                                                        aria-label="Forgot Password Email"
                                                    />
                                                </div>
                                                <button
                                                    onClick={handleForgotPasswordSubmit}
                                                    className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-300"
                                                    aria-label="Send Reset Link"
                                                >
                                                    Send Reset Link
                                                </button>
                                                {forgotPasswordMessage && (
                                                    <p className="mt-4 text-center text-green-600 font-medium">
                                                        {forgotPasswordMessage}
                                                    </p>
                                                )}
                                                <div className="mt-4 text-center">
                                                    <button
                                                        onClick={() => setIsForgotPassword(false)}
                                                        className="text-blue-600 hover:underline"
                                                        aria-label="Back to Login"
                                                    >
                                                        Back to Login
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <UserLogin
                                                    email={email}
                                                    setEmail={setEmail}
                                                    password={password}
                                                    setPassword={setPassword}
                                                    handleUserLoginFormSubmit={handleUserLoginFormSubmit}
                                                    isLoading={isLoading}
                                                    showPassword={showPassword}
                                                    toggleShowPassword={toggleShowPassword}
                                                    errors={errors}
                                                />
                                                <div className="mt-4 text-center">
                                                    <button
                                                        onClick={() => setIsForgotPassword(true)}
                                                        className="text-sm text-blue-600 font-semibold  hover:text-blue-800 transition duration-200"
                                                        aria-label="Forgot Password"
                                                    >
                                                        Forgot Password?
                                                    </button>
                                                </div>
                                                <div className="mt-6 text-center">
                                                    <p className="text-sm text-gray-600">
                                                        Don&apos;t have an account?{' '}
                                                        <button
                                                            onClick={toggleView}
                                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                                            aria-label="Register"
                                                        >
                                                            Register here
                                                        </button>
                                                    </p>
                                                </div>
                                            </>
                                        )
                                    ) : (
                                        <>
                                            <RegisterForm
                                                formData={formData}
                                                handleChange={handleRegisterFormChange}
                                                handleSubmit={handleRegisterFormSubmit}
                                                isLoading={isLoading}
                                                errors={errors}
                                            />
                                            <div className="mt-6 text-center">
                                                <p className="text-sm text-gray-600">
                                                    Already have an account?{' '}
                                                    <button
                                                        onClick={toggleView}
                                                        className="text-blue-600 hover:text-blue-800 font-medium"
                                                        aria-label="Login"
                                                    >
                                                        Login here
                                                    </button>
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </Layout>
    );
};

export default UserLoginPage;
