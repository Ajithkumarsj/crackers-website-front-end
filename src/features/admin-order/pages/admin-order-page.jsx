import React from 'react'
import OrderTable from '../components/order-table'
import { Download } from "lucide-react";
import { useOrder } from '../hooks/use-order-hook';

const AdminOrderPage = () => {
    const { downloadFullTablePDF } = useOrder();

    return (
        <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Orders Categories</h1>
                <button
                    onClick={downloadFullTablePDF}
                    className="bg-sidebarHoverBg text-white px-5 py-2 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center gap-2"
                >
                    <Download className="text-white group-hover:text-sidebarIcon transition-colors duration-200" />
                    <span className="font-semibold text-lg">Generate All PDF</span>
                </button>
            </div>
            <OrderTable />
        </div>
    );
}

export default AdminOrderPage;