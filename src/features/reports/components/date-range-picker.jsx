import React from 'react';
import { Calendar } from 'lucide-react';

const DateRangePicker = ({ startDate, endDate, onStartDateChange, onEndDateChange, disabled = false }) => {
  return (
    <div className="date-range-picker flex flex-col md:flex-row md:space-x-4">
      <div className="date-input-container flex flex-col mb-4 md:mb-0">
        <label htmlFor="start-date" className="mb-2 font-medium text-gray-700">
          Start Date
        </label>
        <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
          <Calendar size={18} className="mr-2 text-gray-400" />
          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            disabled={disabled}
            className="flex-1 outline-none disabled:bg-gray-50 disabled:cursor-not-allowed"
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
            onChange={(e) => onEndDateChange(e.target.value)}
            disabled={disabled}
            className="flex-1 outline-none disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
