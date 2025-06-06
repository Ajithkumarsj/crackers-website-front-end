import React from 'react';
import DataTable from "react-data-table-component";
import { useOrder } from '../hooks/use-order-hook';
import ProductModal from './product-model';
import { FileText, Eye } from "lucide-react";

const OrderTable = () => {
    const { orders, loading, error, setSelectedOrder, downloadPDF, searchTerm,
        setSearchTerm } = useOrder();

    const columns = [
        {
            name: "Name",
            selector: (row) => row.username,
            sortable: true
        },
        {
            name: "Email",
            selector: (row) => row.email,
            sortable: true
        },
        {
            name: "Contact",
            selector: (row) => row.contact,
            sortable: true
        },
        {
            name: "Address",
            selector: (row) => `${row.address}, ${row.city}, ${row.state}`,
            sortable: true
        },
        {
            name: "Amount",
            selector: (row) => `₹${row.total_price}`,
            sortable: true
        },
        {
            name: "Status",
            cell: (row) => (
                <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${row.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : row.status === "canceled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                >
                    {row.status === "confirmed"
                        ? "Confirmed"
                        : row.status === "canceled"
                            ? "Canceled"
                            : "Pending"}
                </span>
            ),
            sortable: true,
        },
        {
            name: "Products",
            cell: (row) => (
                <button
                   className="text-blue-700 hover:text-green-900 transition"
                    onClick={() => setSelectedOrder(row)}
                    title="View Products"
                >
                    <Eye className="w-4 h-4" />

                </button>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
        },
        {
            name: "PDF",
            cell: (row) => (
                <button
                    className="text-green-700 hover:text-green-900 transition"
                    onClick={() => downloadPDF(row)}
                    title="Download PDF"
                >
                    <FileText className="w-4 h-4" />

                </button>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
        },
    ];

   if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="text-red-800 font-medium">Error loading reports</div>
        <div className="text-red-600 text-sm mt-1">{error}</div>
      </div>
    );
  }
    const customStyles = {
        rows: {
            style: {
                minHeight: "60px",
            },
        },
        headCells: {
            style: {
                fontSize: '14px',
                fontWeight: 'bold',
                justifyContent: 'center',
                paddingLeft: '8px',
                paddingRight: '8px',
                backgroundColor: "#374151",
                color: "white",
                display: 'flex',
            },
        },
        cells: {
            style: {
                justifyContent: 'center',
                display: 'flex',
                paddingLeft: '8px',
                paddingRight: '8px',
                fontSize: '13px',
            },
        },
    };

    const noDataComponent = (
        <div className="p-8 text-center">
            <div className="text-gray-500 text-lg">No orders found</div>
            <div className="text-gray-400 text-sm mt-1">
                Try adjusting your date range or search criteria
            </div>
        </div>
    );

    const progressComponent = (
        <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading order reports...</p>
        </div>
    );
    return (
        <div className="mt-8 bg-white p-4 rounded-md shadow-lg w-full overflow-x-auto">
            <DataTable
                columns={columns}
                data={orders}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15, 20]}
                highlightOnHover
                striped
                responsive
                progressPending={loading}
                customStyles={customStyles}
                persistTableHead
                progressComponent={progressComponent}
                noDataComponent={noDataComponent}
                fixedHeader
                fixedHeaderScrollHeight="400px"
                subHeader
                subHeaderComponent={
                    <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">

                        </div>
                        <div className="w-full flex justify-end">
                            <input
                                type="text"
                                placeholder="Search orders..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full sm:w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                }
            />
            <ProductModal />
        </div>
    );
};

export default OrderTable;
