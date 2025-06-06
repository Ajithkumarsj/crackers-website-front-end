import React, { createContext, useState, useEffect } from 'react';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { getAllOrders, updateOrderStatus } from '../../user-frontend/services/order-service';
import { useHeaderContext } from '../../app-settings/contexts/app-settings-context';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    // Get company header info
    const headerCtx = useHeaderContext();
    const headers = headerCtx?.headers || [];
    const company = headers.length > 0 ? headers[0] : {};

    // Fetch orders from backend
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await getAllOrders();
                if (response.success) {
                    setOrders(response.orders);
                } else {
                    setError(response.message || 'Failed to fetch orders');
                }
            } catch (err) {
                setError(err.message || 'An error occurred while fetching orders');
                console.error('Error fetching orders:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const confirmOrder = async (orderId) => {
        try {
            const response = await updateOrderStatus(orderId, 'confirmed');
            if (response.success) {
                setOrders((prev) =>
                    prev.map((order) =>
                        order.id === orderId ? { ...order, status: "confirmed" } : order
                    )
                );
                setSelectedOrder((prev) =>
                    prev && prev.id === orderId ? { ...prev, status: "confirmed" } : prev
                );
            } else {
                setError(response.message || 'Failed to update order status');
            }
        } catch (err) {
            setError(err.message || 'An error occurred while updating order status');
            console.error('Error confirming order:', err);
        }
    };

    const cancelOrder = async (orderId) => {
        try {
            const response = await updateOrderStatus(orderId, 'canceled');
            if (response.success) {
                setOrders((prev) =>
                    prev.map((order) =>
                        order.id === orderId ? { ...order, status: "canceled" } : order
                    )
                );
                setSelectedOrder((prev) =>
                    prev && prev.id === orderId ? { ...prev, status: "canceled" } : prev
                );
            } else {
                setError(response.message || 'Failed to cancel order');
            }
        } catch (err) {
            setError(err.message || 'An error occurred while canceling order');
            console.error('Error canceling order:', err);
        }
    };

    // Filter orders based on search term
    // Filter orders based on search term
    useEffect(() => {
        if (orders.length > 0) {
            const filtered = orders.filter(order => {
                const matchesSearch = searchTerm === '' ||
                    Object.values(order).some(value =>
                        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
                    );
                return matchesSearch;
            });
            setFilteredOrders(filtered);
        } else {
            setFilteredOrders([]);
        }
    }, [orders, searchTerm]);

    // Helper to load image as base64 for PDF
    const getImageBase64 = (url) =>
        new Promise((resolve) => {
            if (!url) return resolve(null);
            const img = new window.Image();
            img.setAttribute('crossOrigin', 'anonymous');
            img.onload = function () {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                resolve(canvas.toDataURL('image/png'));
            };
            img.onerror = function () {
                resolve(null);
            };
            img.src = url;
        });

    // PDF for single order
    const downloadPDF = async (order) => {
        const doc = new jsPDF();
        let y = 15;
        let x = 14;
        let logoWidth = 0;

        // Add company logo (left)
        if (company.logo) {
            const logoBase64 = await getImageBase64(company.logo);
            if (logoBase64) {
                logoWidth = 24;
                doc.addImage(logoBase64, 'PNG', x, y, logoWidth, 24);
            }
        }

        // Add company title (right)
        doc.setFontSize(18);
        const title = company.title || "Company";
        doc.text(title, x + logoWidth + 90, y + 16, { align: "right" });

        y += 30;

        // Card 1: Order ID, Name, Email, Contact
        doc.setFillColor(230, 240, 255); // light blue
        doc.roundedRect(x, y, 180, 28, 3, 3, 'F');
        doc.setFontSize(12);
        doc.setTextColor(40, 40, 40);
        let card1 = [
            ["Order ID", order.id],
            ["Name", order.username],
            ["Email", order.email],
            ["Contact", order.contact]
        ];
        card1.forEach(([label, value], idx) => {
            doc.setFont(undefined, "bold");
            doc.text(`${label}:`, x + 4, y + 8 + idx * 5);
            doc.setFont(undefined, "normal");
            doc.text(String(value), x + 38, y + 8 + idx * 5);
        });

        y += 32;

        // Card 2: Address, Status, Total Amount
        doc.setFillColor(240, 255, 230); // light green
        doc.roundedRect(x, y, 180, 20, 3, 3, 'F');
        let rupee = "\u20B9";
        let card2 = [
            ["Address", `${order.address}, ${order.city}, ${order.state}, ${order.pincode}`],
            ["Status", order.status === "confirmed" ? "Confirmed" : order.status === "canceled" ? "Canceled" : "Pending"],
            ["Total Amount", `${rupee}${order.total_price ?? order.total}`]
        ];
        card2.forEach(([label, value], idx) => {
            doc.setFont(undefined, "bold");
            doc.text(`${label}:`, x + 4, y + 8 + idx * 4.5);
            doc.setFont(undefined, "normal");
            doc.text(String(value), x + 38, y + 8 + idx * 4.5);
        });

        y += 24;

        // Product Table
        const products = order.cart_items || order.items || [];
        autoTable(doc, {
            startY: y,
            head: [["Product Name", "Quantity", "Price", "Total"]],
            body: products.map((item) => [
                item.productName || item.product_name,
                item.quantity,
                `${rupee}${item.offerPrice != null ? item.offerPrice : item.price}`,
                `${rupee}${item.quantity * (item.offerPrice != null ? item.offerPrice : item.price)}`
            ]),
            theme: "grid",
            headStyles: { fillColor: [59, 130, 246], textColor: 255 },
            styles: { fontSize: 11 },
        });

        doc.save(`order_${order.username}_${order.id}.pdf`);
    };
    // PDF for all orders (one PDF per order)
    const downloadAllPDFs = () => {
        orders.forEach(downloadPDF);
    };

    // PDF for all orders in a table
    const downloadFullTablePDF = async () => {
        const doc = new jsPDF();
        let y = 15;
        let x = 14;
        let logoWidth = 0;

        // Add company logo (left)
        if (company.logo) {
            const logoBase64 = await getImageBase64(company.logo);
            if (logoBase64) {
                logoWidth = 24;
                doc.addImage(logoBase64, 'PNG', x, y, logoWidth, 24);
            }
        }

        // Add company title (right)
        doc.setFontSize(18);
        const title = company.title || "Company";
        doc.text(title, x + logoWidth + 90, y + 16, { align: "right" });

        y += 30;

        // Table header and body
        const head = [
            ["Order ID", "Name", "Email", "Contact", "Address", "Amount", "Status"]
        ];

        const body = orders.map(order => [
            order.id,
            order.username,
            order.email,
            order.contact,
            `${order.address}, ${order.city}, ${order.state}`,
            `₹${order.total_price ?? order.total}`,
            order.status === "confirmed" ? "Confirmed" : order.status === "canceled" ? "Canceled" : "Pending"
        ]);

        autoTable(doc, {
            startY: y,
            head,
            body,
            theme: "grid",
            headStyles: { fillColor: [59, 130, 246], textColor: 255 },
            styles: { fontSize: 10 },
        });

        doc.save("all_orders.pdf");
    };

    return (
        <OrderContext.Provider
            value={{
                orders,
                loading,
                error,
                selectedOrder,
                setSelectedOrder,
                confirmOrder,
                cancelOrder,
                downloadPDF,
                downloadAllPDFs,
                downloadFullTablePDF,
                filteredOrders,
                searchTerm,
                setSearchTerm
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};
