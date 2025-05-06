import React from "react";
import AppSettingsForm from "../components/app-settings-form";

import useAppSettings from "../hooks/use-app-settings";


export default function AppSettingsPage() {
  const {  loading, error } = useAppSettings();

  
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto mt-10 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <p className="text-gray-500">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto mt-10 px-4">
        <div className="bg-red-50 p-8 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-red-700">Error</h2>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }


  return (
   <div className="max-w-5xl mx-auto mt-10 space-y-6 px-4">
         <h1 className="text-2xl font-bold text-left">Company Settings</h1>
     
         <div className="w-full bg-white p-4 shadow rounded-lg min-h-[400px]">
           <AppSettingsForm />
         </div>
       </div>
  );
}
