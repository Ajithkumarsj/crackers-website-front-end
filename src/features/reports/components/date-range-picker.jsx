import React from 'react';
import { Calendar } from 'lucide-react';

const DateRangePicker = ({ startDate, endDate, onStartDateChange, onEndDateChange }) => {
  return (
    <div className="date-range-picker flex flex-col md:flex-row md:space-x-4">
      <div className="date-input-container flex flex-col mb-4 md:mb-0">
        <label htmlFor="start-date" className="mb-1">Start Date</label>
        <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-2">
          <Calendar size={18} className="mr-2" />
          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="flex-1 outline-none"
          />
        </div>
      </div>
      <div className="date-input-container flex flex-col">
        <label htmlFor="end-date" className="mb-1">End Date</label>
        <div className="input-with-icon flex items-center border border-gray-300 rounded-md p-2">
          <Calendar size={18} className="mr-2" />
          <input
            id="end-date"
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="flex-1 outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
