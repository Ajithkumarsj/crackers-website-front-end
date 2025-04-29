import React from 'react';
import DataTable from 'react-data-table-component';
import { FileText } from 'lucide-react';
import { useReports } from '../hooks/use-report';

const ReportTable = () => {
  const {
    reports,
  
    searchTerm,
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
      name: 'Report Name',
      selector: row => row.reportName,
      sortable: true,
    },
    {
      name: 'Date',
      selector: row => row.date,
      sortable: true,
    },
    {
      name: 'Status',
      selector: row => row.status,
      sortable: true,
      cell: row => (
        <div className={`status-badge status-${row.status.toLowerCase().replace(' ', '-')}`}>
          {row.status}
        </div>
      ),
    },
    {
      name: 'Type',
      selector: row => row.type,
      sortable: true,
    },
    {
      name: 'Created By',
      selector: row => row.createdBy,
      sortable: true,
    },
    {
      name: 'Actions',
      cell: (row) => (
        <button
          className="text-green-700 hover:text-green-900 transition"
          onClick={() => generateRowPDF(row)}
        >
          <FileText size={18} />
         
        </button>
      ),
      ignoreRowClick: true,
   
    },
  ];


  if (error) {
    return <div className="error-message text-red-500">{error}</div>;
  }

  const customStyles = {
    rows: {
      style: {
        minHeight: "60px",
      },
    },
    headCells: {
      style: {
        fontSize: '16px',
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
      },
    },
  };

  const noDataComponent = (
    <div className="p-4 text-center">
      No reports found
    </div>
  );

  const progressComponent = (
    <div className="p-4 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      <p className="mt-2">Loading reports...</p>
    </div>
  );

  return (

    <div className="mt-8 bg-white p-4 rounded-md shadow-lg max-w-full overflow-x-auto">
      {/* Data Table */}
      <DataTable
        columns={columns}
        data={reports}
        pagination
        paginationPerPage={5}
        paginationRowsPerPageOptions={[5, 10, 50, 100]}
        striped
        persistTableHead
        customStyles={customStyles}
        highlightOnHover
        pointerOnHover
        progressComponent={progressComponent}
        noDataComponent={noDataComponent}
        responsive
        fixedHeader
        fixedHeaderScrollHeight="300px"
        subHeader
        subHeaderComponent={
          <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="w-full flex justify-end ">
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                />
             
            </div>
          </div>
        }
      />
    </div>
  );
};

export default ReportTable;
