import React from 'react';
import Header from '../components/header';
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
    } = useAuthUser();
    const { headerData } = useAuth();

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Header */}
            <Header
                         logoSrc={headerData.logoSrc} 
                         companyName={headerData.companyName}
                         />

            {/* Main Content */}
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
                                    style={{ maxHeight: '70%' }}
                                />
                            </div>
                            <div className="bg-sidebarHoverBg text-center mt-8 space-y-4 p-6">
                                <h2 className="text-2xl font-bold text-white mb-2 transition-all duration-300 ease-in-out">
                                    {isLoginView ? 'Welcome Back!' : 'Join Our Community'}
                                </h2>
                                <p className="text-white text-base transition-all duration-300 ease-in-out">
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
                                        <div className="mt-6 text-center">
                                            <p className="text-sm text-gray-600">
                                                Don't have an account?{' '}
                                                <button
                                                    onClick={toggleView}
                                                    className="text-blue-600 hover:text-blue-800 font-medium"
                                                >
                                                    Register here
                                                </button>
                                            </p>
                                        </div>
                                    </>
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
    );
};

export default UserLoginPage;