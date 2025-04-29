import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useFetchUser } from '../hooks/fetch-user-hooks';

const UserTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { filteredUsers, isLoading, handleSearch } = useFetchUser(searchTerm);

  const columns = [
    {
      name: 'Username',
      selector: row => row.username || 'N/A',
      sortable: true,
    },
    {
      name: 'Email',
      selector: row => row.email || 'N/A',
      sortable: true,
    },
    {
      name: 'Role',
      selector: row => row.role || 'User',
      sortable: true,
    },
    {
      name: 'Address',
      selector: row => row.address || 'N/A',
      sortable: true,
    },
    {
      name: 'Contact',
      selector: row => row.contact || 'N/A',
      sortable: true,
    },
    
  ];

  const customStyles = {
    headCells: {
      style: {
        fontSize: '16px',
        fontWeight: 'bold',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        background: '#374151',
        display: 'flex',   
      },
    },
    cells: {
      style: {
        justifyContent: 'center',
        textAlign: 'center',
        display: 'flex',   
      },
    },
  };

  const noDataComponent = (
    <div className="p-4 text-center">No users found</div>
  );

  const progressComponent = (
    <div className="p-4 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      <p className="mt-2">Loading users...</p>
    </div>
  );

  return (
    <div className="bg-white p-2 rounded-lg shadow-lg max-w-full overflow-x-auto">
      <DataTable
        columns={columns}
        data={filteredUsers}
        pagination
        paginationPerPage={5}
        paginationRowsPerPageOptions={[5, 10, 50, 100]}
        striped
        persistTableHead
        progressPending={isLoading}
        progressComponent={progressComponent}
        noDataComponent={noDataComponent}
        customStyles={customStyles}
        responsive
        highlightOnHover
        pointerOnHover
        fixedHeader
        fixedHeaderScrollHeight="300px"
        subHeader
        subHeaderComponent={
          <div className="flex justify-end w-full">
            <input
              type="text"
              placeholder="Search users..."
             className="w-full sm:w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
              value={searchTerm}
              onChange={e => {
                setSearchTerm(e.target.value);
                handleSearch(e.target.value);
              }}
            />
          </div>
        }
      />
    </div>
  );
};

export default UserTable;
