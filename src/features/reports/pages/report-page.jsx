import React from 'react';
import { Calendar, Download } from 'lucide-react';
import { useReports } from '../hooks/use-report';
import ReportTable from '../components/report-table';

const ReportsPage = () => {
  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    generateFullPDF,
  } = useReports();

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
      <h1 className="text-2xl font-bold mb-6">Reports</h1>

      {/* Filters and Button Row */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 space-y-4 md:space-y-0">
        {/* Date Range Picker */}
        <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-4 sm:space-y-0">
          <div className="date-input-container flex flex-col">
            <label htmlFor="start-date" className="mb-1 font-medium">
              Start Date
            </label>
            <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-2">
              <Calendar size={18} className="mr-2" />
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
            <label htmlFor="end-date" className="mb-1 font-medium">
              End Date
            </label>
            <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-2">
              <Calendar size={18} className="mr-2" />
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
          <div className="w-full flex justify-center md:justify-end">
            <button
                className="bg-sidebarHoverBg text-white px-5 py-2 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center gap-2"
                onClick={generateFullPDF}
            >
                <Download size={18} className="text-white group-hover:text-sidebarIcon transition-colors duration-200" />
                <span className="font-semibold text-lg">Generate Full Report</span>
            </button>
            </div>

      </div>

      {/* Report Table */}
      <ReportTable />
    </div>
  );
};

export default ReportsPage;
