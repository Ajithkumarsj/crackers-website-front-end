import React from 'react';
import { OrderProvider } from '../contexts/order-context';
import AdminOrderPage from './admin-order-page';
import { HeaderProvider } from '../../app-settings/contexts/app-settings-context';

const AdminOrderContent = () => {
    return (
        <HeaderProvider>
        <OrderProvider>
            <AdminOrderPage/>
        </OrderProvider>
        </HeaderProvider>
    );
};

export default AdminOrderContent;