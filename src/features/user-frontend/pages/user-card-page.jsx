import { useCart } from '../../user-frontend/contexts/card-context';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Minus, X } from 'lucide-react';

const CartPage = () => {
  const {
    cartItems,
    getCartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();
  const navigate = useNavigate();

  return (
    <div className="p-4 sm:p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center">Your cart is empty.</p>
      ) : (
        <>
          {/* Responsive Table Wrapper */}
          <div className="w-full overflow-x-auto border border-gray-300 rounded mb-6">
            <table className="min-w-full text-sm table-auto border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-2 md:px-4 py-2 text-left">Product Name</th>
                  <th className="border px-2 md:px-4 py-2">Quantity</th>
                  <th className="border px-2 md:px-4 py-2">Price</th>
                  <th className="border px-2 md:px-4 py-2">Total</th>
                  <th className="border px-2 md:px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td className="border px-2 md:px-4 py-2">{item.productName}</td>
                    <td className="border px-2 md:px-4 py-2 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="p-1 border rounded hover:bg-gray-100"
                        >
                          <Minus size={16} className="text-red-800" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="p-1 border rounded hover:bg-gray-100"
                        >
                          <Plus size={16} className="text-red-800" />
                        </button>
                      </div>
                    </td>
                    <td className="border px-2 md:px-4 py-2 text-center">₹{item.offerPrice}</td>
                    <td className="border px-2 md:px-4 py-2 text-center">
                      ₹{item.offerPrice * item.quantity}
                    </td>
                    <td className="border px-2 md:px-4 py-2 text-center">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Continue Shopping Button */}
          <div className="flex justify-between items-center mb-6">
            <Link to="/product">
              <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded">
                Continue Shopping
              </button>
            </Link>
          </div>

          {/* Cart Summary */}
          <div className="w-full md:w-1/3 ml-auto border border-gray-300 p-4 rounded">
            <h3 className="text-xl font-semibold mb-4">Cart Summary</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="py-2 font-semibold">Total:</td>
                  <td className="text-right font-bold">₹{getCartTotal()}</td>
                </tr>
              </tbody>
            </table>
            <button
              onClick={() => navigate('/checkout')}
              className="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
