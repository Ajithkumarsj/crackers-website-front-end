import React from 'react';
import { useOrder } from '../hooks/use-order-hook';
import { X } from 'lucide-react';

const ProductModal = () => {
    const { selectedOrder, setSelectedOrder, confirmOrder,cancelOrder } = useOrder();

    if (!selectedOrder) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Order Products</h3>
                    <button
                        onClick={() => setSelectedOrder(null)}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="mb-4">
                    <p className="text-gray-700">
                        <span className="font-semibold">Customer:</span> {selectedOrder.username}
                    </p>
                    <p className="text-gray-700">
                        <span className="font-semibold">Order ID:</span> {selectedOrder.id}
                    </p>
                    <p className="text-gray-700">
    <span className="font-semibold">Status:</span>{" "}
    <span
        className={`px-2 py-1 rounded text-xs font-semibold ${
            selectedOrder.status === "confirmed"
                ? "bg-green-100 text-green-700"
                : selectedOrder.status === "canceled"
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
        }`}
    >
        {selectedOrder.status === "confirmed"
            ? "Confirmed"
            : selectedOrder.status === "canceled"
            ? "Canceled"
            : "Pending"}
    </span>
</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Product
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Total
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
    {(selectedOrder.cart_items || selectedOrder.items || []).map((product, index) => (
        <tr key={index}>
            <td className="px-6 py-4 whitespace-nowrap">
                {product.productName || product.product_name}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                {product.quantity}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                ₹{product.offerPrice != null ? product.offerPrice : product.price}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                ₹{product.quantity * (product.offerPrice != null ? product.offerPrice : product.price)}
            </td>
        </tr>
    ))}
    <tr className="bg-gray-50 font-semibold">
        <td className="px-6 py-4" colSpan="3">
            Total Amount
        </td>
        <td className="px-6 py-4">
            ₹{selectedOrder.total_price ?? selectedOrder.total}
        </td>
    </tr>
</tbody>
                    </table>
                </div>

              <div className="mt-6 flex justify-end gap-2">
    <button
        onClick={() => confirmOrder(selectedOrder.id)}
        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
    >
        Confirm Order
    </button>
    <button
        onClick={() => cancelOrder(selectedOrder.id)}
        className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
    >
        Cancel Order
    </button>
    <button
        onClick={() => setSelectedOrder(null)}
        className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors"
    >
        Close
    </button>
</div>
            </div>
        </div>
    );
};

export default ProductModal;
