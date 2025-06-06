import React, { createContext, useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import jsPDF from 'jspdf';
import { fetchOrdersByDate } from '../services/order-report';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { useHeaderContext } from '../../app-settings/contexts/app-settings-context';

export const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [startDate, setStartDate] = useState(format(new Date(new Date().setDate(new Date().getDate() - 30)), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get company header info
  const headerCtx = useHeaderContext();
  const headers = headerCtx?.headers || [];
  const company = headers.length > 0 ? headers[0] : {};

  // Fetch reports from API
  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const orders = await fetchOrdersByDate(startDate, endDate);
      const transformedData = orders.map((order, index) => ({
        id: index + 1,
        username: order.username,
        email: order.email,
        city: order.city,
        state: order.state,
        pincode: order.pincode,
        totalPrice: order.total_price,
        status: order.status,
        createdAt: format(new Date(order.created_at), 'yyyy-MM-dd'),
        originalOrder: order
      }));
      setReports(transformedData);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch reports');
      setLoading(false);
      setReports([]);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  useEffect(() => {
    if (reports.length > 0) {
      const filtered = reports.filter(report => {
        const matchesSearch = searchTerm === '' ||
          Object.values(report).some(value =>
            value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
          );
        return matchesSearch;
      });
      setFilteredReports(filtered);
    } else {
      setFilteredReports([]);
    }
  }, [reports, searchTerm]);

  // Helper to load image as base64 for PDF
  const getImageBase64 = (url) =>
    new Promise((resolve) => {
      if (!url) {
        console.log('No logo URL provided');
        return resolve(null);
      }
      
      const img = new window.Image();
      img.setAttribute('crossOrigin', 'anonymous');
      
      img.onload = function () {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          const base64 = canvas.toDataURL('image/png');
          console.log('Logo loaded successfully');
          resolve(base64);
        } catch (error) {
          console.error('Error converting image to base64:', error);
          resolve(null);
        }
      };
      
      img.onerror = function (error) {
        console.error('Error loading logo image:', error);
        resolve(null);
      };
      
      // Add timestamp to prevent caching issues
      const separator = url.includes('?') ? '&' : '?';
      img.src = `${url}${separator}t=${Date.now()}`;
    });

  // Generate PDF for a single order with logo and styled header
 const generateRowPDF = async (report) => {
  try {
    const doc = new jsPDF();
    let y = 20;
    const x = 14;
    const pageWidth = doc.internal.pageSize.getWidth();

    // --- Fetch logo and title from app settings context ---
    // Use logoUrl or logo, and appTitle or title
    const logoUrl = company.logoUrl || company.logo || '';
    const title = company.appTitle || company.title || "Company Report";

    // Header section with logo and company title
    let logoWidth = 0;
    let logoHeight = 0;

    // Add company logo (left side)
    if (logoUrl) {
      const logoBase64 = await getImageBase64(logoUrl);
      if (logoBase64) {
        logoWidth = 30;
        logoHeight = 30;
        doc.addImage(logoBase64, 'PNG', x, y, logoWidth, logoHeight);
      }
    }

    // Add company title (center-right)
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(40, 40, 40);
    const titleX = logoWidth > 0 ? x + logoWidth + 10 : x;
    doc.text(title, titleX, y + 20);

    // Add horizontal line
    y += logoHeight > 0 ? logoHeight + 10 : 35;
    doc.setDrawColor(200, 200, 200);
    doc.line(x, y, pageWidth - x, y);
    y += 10;

    // Card 1: Personal Information
    const card1Height = 8 + 5 * 14 + 8; // 5 lines, 14px each, 8px top/bottom padding
    doc.setFillColor(230, 240, 255); // Light blue background
    doc.roundedRect(x, y, 182, card1Height, 3, 3, 'F');
    doc.setDrawColor(100, 150, 255);
    doc.setLineWidth(0.5);
    doc.roundedRect(x, y, 182, card1Height, 3, 3, 'S');

    // Card 1 title
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(30, 30, 30);
    doc.text('Personal Information', x + 8, y + 14);

    // Card 1 content with consistent spacing and padding
    doc.setFontSize(11);
    const card1Data = [
      ['Report ID:', report.id],
      ['Name:', report.username],
      ['Email:', report.email],
      ['City:', report.city],
      ['State:', report.state]
    ];
    let lineY = y + 24;
    card1Data.forEach(([label, value]) => {
      doc.setFont(undefined, 'bold');
      doc.setTextColor(60, 60, 60);
      doc.text(label, x + 12, lineY);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(80, 80, 80);
      doc.text(String(value || 'N/A'), x + 55, lineY);
      lineY += 14; // More space between lines
    });

    y += card1Height + 10; // Move below first card, with extra space

    // Card 2: Order Details
    const card2Height = 8 + 4 * 14 + 8; // 4 lines, 14px each, 8px top/bottom padding
    doc.setFillColor(240, 255, 230); // Light green background
    doc.roundedRect(x, y, 182, card2Height, 3, 3, 'F');
    doc.setDrawColor(100, 200, 100);
    doc.setLineWidth(0.5);
    doc.roundedRect(x, y, 182, card2Height, 3, 3, 'S');

    // Card 2 title
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(30, 30, 30);
    doc.text('Order Details', x + 8, y + 14);

    // Card 2 content with consistent spacing and padding
    doc.setFontSize(11);
    const getStatusText = (status) => {
      if (!status) return 'Pending';
      const statusLower = status.toLowerCase();
      if (statusLower === 'confirmed') return 'Confirmed';
      if (statusLower === 'cancelled' || statusLower === 'canceled') return 'Cancelled';
      return 'Pending';
    };

    const card2Data = [
      ['PinCode:', report.pincode],
      ['Status:', getStatusText(report.status)],
      ['Total Amount:', `₹${report.totalPrice || 0}`],
      ['Order Date:', report.createdAt]
    ];
    lineY = y + 24;
    card2Data.forEach(([label, value]) => {
      doc.setFont(undefined, 'bold');
      doc.setTextColor(60, 60, 60);
      doc.text(label, x + 12, lineY);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(80, 80, 80);
      doc.text(String(value || 'N/A'), x + 55, lineY);
      lineY += 14; // More space between lines
    });

    // Footer
    y += card2Height + 10;
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Generated on: ${format(new Date(), 'yyyy-MM-dd HH:mm:ss')}`, x, y);

    // Save the PDF
    doc.save(`report_${report.id}_${report.username || 'unknown'}.pdf`);
    console.log('PDF generated successfully');
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};

  // Generate styled Excel for all filtered data
  const generateFullExcel = () => {
    const wsData = [
      [
        "ID",
        "Username",
        "Email",
        "City",
        "State",
        "Pincode",
        "Total Price",
        "Status",
        "Order Date"
      ],
      ...filteredReports.map(report => [
        report.id,
        report.username,
        report.email,
        report.city,
        report.state,
        report.pincode,
        report.totalPrice,
        report.status,
        report.createdAt
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    ws['!cols'] = [
      { wch: 5 },   // ID
      { wch: 18 },  // Username
      { wch: 28 },  // Email
      { wch: 14 },  // City
      { wch: 14 },  // State
      { wch: 10 },  // Pincode
      { wch: 14 },  // Total Price
      { wch: 12 },  // Status
      { wch: 16 },  // Order Date
    ];

    // Bold header row
    const range = XLSX.utils.decode_range(ws['!ref']);
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const cell = ws[XLSX.utils.encode_cell({ r: 0, c: C })];
      if (cell) cell.s = { font: { bold: true } };
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Order Reports");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array", cellStyles: true });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, `order_reports_${startDate}_to_${endDate}.xlsx`);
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
        generateFullExcel,
        fetchReports
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};
