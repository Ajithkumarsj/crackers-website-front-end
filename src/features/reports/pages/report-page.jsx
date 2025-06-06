import React from 'react';
import { Calendar, Download } from 'lucide-react';
import { useReports } from '../hooks/use-report';
import ReportTable from '../components/report-table';

const ReportsPage = () => {
  const {
    startDate,
    endDate,
    loading,
    reports,
    setStartDate,
    setEndDate,
    generateFullExcel, 
  } = useReports();

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Order Reports</h1>
      </div>

      {/* Filters and Button Row */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">
          {/* Date Range Picker */}
          <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-4 sm:space-y-0">
            <div className="date-input-container flex flex-col">
              <label htmlFor="start-date" className="mb-2 font-medium text-gray-700">
                Start Date
              </label>
              <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
                <Calendar size={18} className="mr-2 text-gray-400" />
                <input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="flex-1 outline-none"
                />
              </div>
            </div>
            <div className="date-input-container flex flex-col">
              <label htmlFor="end-date" className="mb-2 font-medium text-gray-700">
                End Date
              </label>
              <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
                <Calendar size={18} className="mr-2 text-gray-400" />
                <input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="flex-1 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Generate Report Button */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              className="bg-sidebarHoverBg text-white px-6 py-3 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={generateFullExcel}
              disabled={loading || reports.length === 0}
            >
              <Download size={18} className="text-white group-hover:text-sidebarIcon transition-colors duration-200" />
              <span className="font-semibold text-base">Export Full Excel</span>
            </button>
          </div>
        </div>
        
        {/* Summary Info */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span>Date Range: <span className="font-medium">{startDate}</span> to <span className="font-medium">{endDate}</span></span>
          </div>
        </div>
      </div>

      {/* Report Table */}
      <ReportTable />
    </div>
  );
};

export default ReportsPage;