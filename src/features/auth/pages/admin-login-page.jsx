import React from 'react';
import LoginForm from '../components/admin-login-form';
import Header from '../components/header';
import { useAuth } from '../hooks/use-auth-adminlogin';


const AdminLoginPage = () => {
    const {
        email,
        setEmail,
        password,
        setPassword,
        handleLogin,
        isLoading,
        showPassword,
        toggleShowPassword,
        errors,
        headerData,
    } = useAuth();

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
           
            <Header logoSrc={headerData.logoSrc} 
                         companyName={headerData.companyName}
                         />

            {/* Main Content */}
            <main className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden">
                        {/* Image Section */}
                        <div className="md:w-1/2 bg-sidebarBg flex items-center justify-center p-4 md:p-8">
                            <img
                                src={headerData.logoSrc}
                                alt="Admin Dashboard"
                                className="max-h-full md:max-h-96 object-cover rounded-full shadow-md transition-transform duration-500 ease-in-out transform hover:scale-105"
                                style={{ maxHeight: '100%' }}
                            />
                        </div>

                        {/* Form Section */}
                        <div className="md:w-1/2 flex items-center justify-center p-4 md:p-8">
                            <LoginForm
                                email={email}
                                setEmail={setEmail}
                                password={password}
                                setPassword={setPassword}
                                handleAdminLoginFormSubmit={handleLogin}
                                isLoading={isLoading}
                                showPassword={showPassword}
                                toggleShowPassword={toggleShowPassword}
                                errors={errors}
                            />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminLoginPage;