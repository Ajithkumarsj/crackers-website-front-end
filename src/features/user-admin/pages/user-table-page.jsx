import React from "react";
import { useFetchUser } from "../hooks/fetch-user-hooks";
import UserTable from "../components/user-table";

const UserTablePage = () => {
  const { searchTerm, handleSearch } = useFetchUser();
  
  return (

    <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
      <div className="flex justify-between items-center w-full">
        <h1 className="text-2xl font-bold">User Management</h1>
       
      </div>
      
      <UserTable />
    </div>
   
  );
};
 
export default UserTablePage;
