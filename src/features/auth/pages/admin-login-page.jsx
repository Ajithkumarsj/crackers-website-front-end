import React, { useState, useEffect } from 'react';
import LoginForm from '../components/admin-login-form';
import Header from '../components/header';
import { useAuth } from '../hooks/use-auth-adminlogin';
import { useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
    const [imgError, setImgError] = useState(false);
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
        isAuthenticated, // Added isAuthenticated
        user, // Added user
    } = useAuth();
    const navigate = useNavigate();

    console.log('AdminLoginPage headerData:', headerData);

    useEffect(() => {
        if (isAuthenticated) {
            const redirectPath = user?.role === 'superadmin' ? '/dashboard' : '/dashboard';
            navigate(redirectPath, { replace: true });
        }
    }, [isAuthenticated, user, navigate]);

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <Header
                logoSrc={headerData?.logoSrc}
                companyName={headerData?.companyName || 'Default Company Name'}
            />

            {/* Main Content */}
            <main className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden">
                        {/* Image Section */}
                        <div className="md:w-1/2 bg-sidebarHoverBg flex items-center justify-center p-4 md:p-8">
                            {headerData?.logoSrc && !imgError ? (
                                <img
                                    src={headerData.logoSrc}
                                    alt="Admin Dashboard"
                                    className="max-h-full md:max-h-96 object-cover rounded-full shadow-md transition-transform duration-500 ease-in-out transform hover:scale-105"
                                    style={{ maxHeight: '100%' }}
                                    onError={() => {
                                        console.error('Error loading image section logo');
                                        setImgError(true);
                                    }}
                                />
                            ) : (
                                <div className="h-64 w-64 bg-gray-300 rounded-full flex items-center justify-center">
                                    <span className="text-gray-600 text-lg font-medium">Merit Crackers</span>
                                </div>
                            )}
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