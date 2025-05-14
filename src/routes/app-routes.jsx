import React, { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import AdminLoginPage from '../features/auth/pages/admin-login-page';
import Dashboard from '../features/dashboard/pages/dashboard';
import UserDashboard from '../features/dashboard/pages/user-dashboard';
import MainLayout from '../common/pages/main-layout';
import ProtectedRoute from './protected-route';
import ProtectedUserRoute from './user-protected-route';
import UserLoginPage from '../features/auth/pages/user-login-page';
import UserTableContent from '../features/user-admin/pages/user-table-content';
import ProductPageContent from '../features/product/pages/product-page-content';
import CategoryPageContent from '../features/product-category/pages/category-page-content';
import ReportContent from '../features/reports/pages/report-content';
import { useAuth } from '../features/auth/hooks/use-auth-adminlogin';
import { useAuthUser } from '../features/auth/hooks/user-hook';
import AppSettingsPageContent from '../features/app-settings/pages/app-settings-content-page'
import MainPage from '../features/user-frontend/pages/user-main-page'
import ProductComponent from '../features/user-frontend/components/user-product';
import Layout from "../common/layouts/layouts";
const AppRoutes = () => {
    const { isAuthenticated: isAdminAuthenticated } = useAuth();
    const { isAuthenticated: isUserAuthenticated } = useAuthUser();
    const navigate = useNavigate();
    const location = useLocation();
    const hasNavigated = useRef(false);

  

    // Check for the last visited page on app load
    useEffect(() => {
        if (hasNavigated.current) return;
        const lastVisitedPage = localStorage.getItem('lastVisitedPage');
        const isAdminAuthPersisted = localStorage.getItem('adminToken');
        const isUserAuthPersisted = localStorage.getItem('userToken');

        // Navigate to the last visited page if the user is authenticated
        if ((isAdminAuthPersisted || isUserAuthPersisted) && lastVisitedPage) {
            hasNavigated.current = true;
            navigate(lastVisitedPage, { replace: true });
        }
    }, [navigate]);

    // Save the last visited page on route change
    useEffect(() => {
        if (isAdminAuthenticated || isUserAuthenticated) {
            localStorage.setItem('lastVisitedPage', location.pathname);
        }
    }, [location.pathname, isAdminAuthenticated, isUserAuthenticated]);

    

    return (
        <Routes>
            {/* User Route */}
            
              <Route path="/" element={<MainPage />} />
           
              <Route path="/login"
                    element={isUserAuthenticated ?  <Navigate to="/" replace />  : <UserLoginPage />}
                    />

                <Route path="/product" element={
                     <Layout><ProductComponent /></Layout>} />
                     
              <Route path="/product/:id" element={<ProductComponent />} />
            

            {/* Protected User Routes */}
            <Route element={<ProtectedUserRoute />}>
                <Route path="/" 
                element={<UserDashboard />} />
            </Route>
            
            {/* Admin Login Route */}
            <Route
                path="/admin/login"
                element={isAdminAuthenticated ? <Navigate to="/dashboard" replace /> : <AdminLoginPage />}
            />
            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute />}>
                <Route
                    path="/dashboard"
                    element={
                        <MainLayout>
                            <Dashboard />
                        </MainLayout>
                    }
                />
                
                <Route
                    path="/users"
                    element={
                        <MainLayout>
                            <UserTableContent />
                        </MainLayout>
                    }
                />
                <Route
                    path="/products"
                    element={
                        <MainLayout>
                            <ProductPageContent />
                        </MainLayout>
                    }
                />
                <Route
                    path="/categories"
                    element={
                        <MainLayout>
                            <CategoryPageContent />
                        </MainLayout>
                    }
                />
                <Route
                    path="/reports"
                    element={
                        <MainLayout>
                            <ReportContent />
                        </MainLayout>
                    }
                />
            </Route>

            <Route
                    path="/appsettings"
                    element={
                        <MainLayout>
                            <AppSettingsPageContent />
                        </MainLayout>
                    }
                />
        </Routes>
    );
};

export default AppRoutes;