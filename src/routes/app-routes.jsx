import React, { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';

import AdminLoginPage from '../features/auth/pages/admin-login-page';
import Dashboard from '../features/dashboard/pages/dashboard-content';
import UserDashboard from '../features/dashboard/pages/user-dashboard';
import MainLayout from '../common/pages/main-layout';
import ProtectedRoute from './protected-route';
import ProtectedUserRoute from './user-protected-route';
import UserLoginPage from '../features/auth/pages/user-login-page';
import UserTableContent from '../features/user-admin/pages/user-table-content';
import ProductPageContent from '../features/product/pages/product-page-content';
import CategoryPageContent from '../features/product-category/pages/category-page-content';
import ReportContent from '../features/reports/pages/report-content';
import AppSettingsPageContent from '../features/app-settings/pages/app-settings-content-page';
import AdminOrderContent from '../features/admin-order/pages/admin-order-content';

import MainPage from '../features/user-frontend/pages/user-main-page';
import ProductComponent from '../features/user-frontend/components/user-product';
import CartPage from '../features/user-frontend/pages/user-card-page';
import CheckoutPage from '../features/user-frontend/pages/user-checkout-page';
import Layout from "../common/layouts/layouts";
import Profile from "../features/user-admin/components/user-profile"
import { useAuth } from '../features/auth/hooks/use-auth-adminlogin';
import { useAuthUser } from '../features/auth/hooks/user-hook';
import { CartProvider } from '../features/user-frontend/contexts/card-context';
import ResetPassword from "../features/auth/components/reset-password";
import ChangePassword from '../features/user-admin/components/userchange-password'; 
import AdminUpdateForm from '../features/auth/components/admin-profile'; 
import AdminChangePassword from '../features/auth/components/admin-change-password'; 

const AppRoutes = () => {
  const { isAuthenticated: isAdminAuthenticated } = useAuth();
  const { isAuthenticated: isUserAuthenticated } = useAuthUser();
  const navigate = useNavigate();
  const location = useLocation();
  const hasNavigated = useRef(false);

  useEffect(() => {
    if (hasNavigated.current) return;
    const lastVisitedPage = localStorage.getItem('lastVisitedPage');
    const isAdminAuthPersisted = localStorage.getItem('adminToken');
    const isUserAuthPersisted = localStorage.getItem('userToken');

    if ((isAdminAuthPersisted || isUserAuthPersisted) && lastVisitedPage) {
      hasNavigated.current = true;
      navigate(lastVisitedPage, { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (isAdminAuthenticated || isUserAuthenticated) {
      localStorage.setItem('lastVisitedPage', location.pathname);
    }
  }, [location.pathname, isAdminAuthenticated, isUserAuthenticated]);

  return (
    <CartProvider>
      <Routes>
        {/* Public User Routes */}
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={isUserAuthenticated ? <Navigate to="/" replace /> : <UserLoginPage />} />
        
        <Route path="/product" element={<Layout><ProductComponent /></Layout>} />
        <Route path="/product/:id" element={<ProductComponent />} />
        <Route path="/cart" element={<Layout><CartPage /></Layout>} />
        
        <Route path="/reset-password/:token" element={<ResetPassword />} />
       <Route path="/profile" element={<Layout><Profile /></Layout>} />
        <Route path="/checkout" element={
          <Layout>
            <CheckoutPage />
           </Layout>
        } />
        <Route path="/userchange-password/:id" element={<Layout><ChangePassword /></Layout>} />

        {/* Protected User Routes */}
        <Route element={<ProtectedUserRoute />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
        </Route>

        {/* Admin Login */}
        <Route
          path="/admin/login"
          element={isAdminAuthenticated ? <Navigate to="/dashboard" replace /> : <AdminLoginPage />}
        />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/users" element={<MainLayout><UserTableContent /></MainLayout>} />
          <Route path="/products" element={<MainLayout><ProductPageContent /></MainLayout>} />
          <Route path="/categories" element={<MainLayout><CategoryPageContent /></MainLayout>} />
          <Route path="/reports" element={<MainLayout><ReportContent /></MainLayout>} />
          <Route path="/adminprofile" element={<MainLayout>< AdminUpdateForm/></MainLayout>} />
          <Route path="/appsettings" element={<MainLayout><AppSettingsPageContent /></MainLayout>} />
          <Route path="/admin-change-password/:id" element={<MainLayout>< AdminChangePassword/></MainLayout>} />
          <Route path="/orders" element={<MainLayout><AdminOrderContent /></MainLayout>} />
        </Route>
      </Routes>
    </CartProvider>
  );
};

export default AppRoutes;
