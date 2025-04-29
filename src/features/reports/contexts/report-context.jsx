import React, { createContext, useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; 

export const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [startDate, setStartDate] = useState(format(new Date(new Date().setDate(new Date().getDate() - 30)), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Mock data - replace with actual API call
  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      // Simulating API call
      setTimeout(() => {
        const mockData = Array.from({ length: 50 }, (_, index) => ({
          id: index + 1,
          reportName: `Report ${index + 1}`,
          date: format(new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 60))), 'yyyy-MM-dd'),
          status: ['Completed', 'Pending', 'In Progress'][Math.floor(Math.random() * 3)],
          type: ['Financial', 'Sales', 'Inventory', 'Customer'][Math.floor(Math.random() * 4)],
          createdBy: ['John Doe', 'Jane Smith', 'Robert Johnson'][Math.floor(Math.random() * 3)],
        }));
        setReports(mockData);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to fetch reports');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  // Filter reports based on date range and search term
  useEffect(() => {
    if (reports.length > 0) {
      const filtered = reports.filter(report => {
        const reportDate = new Date(report.date);
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const dateInRange = reportDate >= start && reportDate <= end;
        
        const matchesSearch = searchTerm === '' || 
          Object.values(report).some(value => 
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
          );
        
        return dateInRange && matchesSearch;
      });
      
      setFilteredReports(filtered);
    }
  }, [reports, startDate, endDate, searchTerm]);

  // Generate PDF for a single row
  const generateRowPDF = (row) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(`Report Details: ${row.reportName}`, 14, 22);
    
    doc.setFontSize(12);
    doc.text(`Date: ${row.date}`, 14, 32);
    doc.text(`Status: ${row.status}`, 14, 40);
    doc.text(`Type: ${row.type}`, 14, 48);
    doc.text(`Created By: ${row.createdBy}`, 14, 56);
    
    doc.save(`report_${row.id}.pdf`);
  };

  // Generate PDF for all filtered data

  
  const generateFullPDF = () => {
    const doc = new jsPDF();
  
    // Add title
    doc.setFontSize(18);
    doc.text(`Reports (${startDate} to ${endDate})`, 14, 22);
  
    // Define the columns for the table
    const tableColumn = ["ID", "Report Name", "Date", "Status", "Type", "Created By"];
    const tableRows =
  
  
    filteredReports.map(report => [
      
        report.id,
        report.reportName,
        report.date,
        report.status,
        report.type,
        report.createdBy
      
      
    ]);
  
    // Generate the table
    autoTable(doc,{
      head: [tableColumn],
      body: tableRows,
      startY: 30,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [66, 139, 202] },
    });
  
    doc.save('reports.pdf');
  };
  
  return (
    <ReportContext.Provider
      value={{
        reports: filteredReports,
        startDate,
        endDate,
        searchTerm,
        loading,
        error,
        setStartDate,
        setEndDate,
        setSearchTerm,
        generateRowPDF,
        generateFullPDF,
        fetchReports
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};
