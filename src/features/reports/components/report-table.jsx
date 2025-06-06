import React from 'react';
import DataTable from 'react-data-table-component';
import { FileText } from 'lucide-react';
import { useReports } from '../hooks/use-report';

const ReportTable = () => {
  const {
    reports,     
    searchTerm,
    loading,
    error,       
    setSearchTerm,
    generateRowPDF,
  } = useReports();

  const columns = [
    {
      name: 'ID',
      selector: row => row.id,
      sortable: true,
      width: '80px',
    },
    {
      name: 'Username',
      selector: row => row.username,
      sortable: true,
    },
    {
      name: 'Email',
      selector: row => row.email,
      sortable: true,
    },
    {
      name: 'City',
      selector: row => row.city,
      sortable: true,
    },
    {
      name: 'State',
      selector: row => row.state,
      sortable: true,
    },
    {
      name: 'Pincode',
      selector: row => row.pincode,
      sortable: true,
    },
    {
      name: 'Total Price',
      selector: row => row.totalPrice,
      sortable: true,
      cell: row => `₹${row.totalPrice}`,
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
      name: 'Order Date',
      selector: row => row.createdAt,
      sortable: true,
    },
    {
      name: 'Actions',
      cell: (row) => (
        <button
          className="text-green-700 hover:text-green-900 transition"
          onClick={() => generateRowPDF(row)}
          title="Download PDF"
        >
          <FileText size={18} />                 
        </button>
      ),
      ignoreRowClick: true,       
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
    <div className="mt-8 bg-white p-4 rounded-md shadow-lg max-w-full overflow-x-auto">
      <DataTable
        columns={columns}
        data={reports}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[5, 10, 25, 50, 100]}
        striped
        persistTableHead
        customStyles={customStyles}
        highlightOnHover
        pointerOnHover
        progressPending={loading}
        progressComponent={progressComponent}
        noDataComponent={noDataComponent}
        responsive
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
    </div>
  );
};

export default ReportTable;
