import { useCart } from '../../user-frontend/contexts/card-context';
import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserAuthContext } from '../../../features/auth/contexts/user-context'; 
import Swal from 'sweetalert2';
import { createOrder } from '../services/order-service'



const useCurrentUser = () => {
    const { user, loading } = useContext(UserAuthContext);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (user) {
      setCurrentUser(user);
    } else {
      const savedUser = JSON.parse(localStorage.getItem('currentUser'));
      if (savedUser) {
        setCurrentUser(savedUser); 
      }
    }
  }, [user]);

  return { currentUser, loading };
};

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { currentUser, loading } = useCurrentUser();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    contact: '', 
  });

  const [addressDetails, setAddressDetails] = useState({
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        username: currentUser.username || '',
        email: currentUser.email || '',
        contact: currentUser.contact || '', 
      });

      setAddressDetails((prev) => ({
        ...prev,
        address: currentUser.address || '',
        pincode: currentUser.pincode || '',
      }));

      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddressDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async () => {
    const { address, city, state, pincode } = addressDetails;

    if (!address || !city || !state || !pincode) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Address',
        text: 'Please fill all address fields before placing the order.',
      });
      return;
    }

    try {
      const orderData = {
        user_id: currentUser?.id,
        username: formData.username,
        email: formData.email,
        contact: formData.contact,
        address,
        city,
        state,
        pincode,
        cart_items: cartItems,
        total_price: getCartTotal(),
      };

      const res = await createOrder(orderData);

      if (res.success) {
        Swal.fire({
          icon: 'success',
          title: 'Order Placed Successfully!',
          text: 'Thank you for your purchase.',
          confirmButtonText: 'Go to Home',
        }).then((result) => {
          if (result.isConfirmed) {
            clearCart();
            navigate('/');
          }
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Order Failed',
          text: res.message || 'Something went wrong.',
        });
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Order Failed',
        text: err?.response?.data?.message || err.message || 'Something went wrong.',
      });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }
 
   return (
     <div className="p-8 max-w-4xl mx-auto">
       <h2 className="text-2xl font-bold mb-6">Checkout</h2>
 
       {/* User Info */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
         <div>
           <label className="block mb-1 font-medium">Full Name</label>
           <input
             type="text"
             value={formData.username}
             readOnly
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
 
         <div>
           <label className="block mb-1 font-medium">Email</label>
           <input
             type="email"
             value={formData.email}
             readOnly
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
 
         <div>
           <label className="block mb-1 font-medium">Contact</label>
           <input
             type="text"
             value={formData.contact}
             readOnly
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
 
         {/* Address Form */}
         <div>
           <label className="block mb-1 font-medium">Address</label>
           <input
             type="text"
             name="address"
             value={addressDetails.address}
             onChange={handleInputChange}
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
         <div>
           <label className="block mb-1 font-medium">City</label>
           <input
             type="text"
             name="city"
             value={addressDetails.city}
             onChange={handleInputChange}
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
         <div>
           <label className="block mb-1 font-medium">State</label>
           <input
             type="text"
             name="state"
             value={addressDetails.state}
             onChange={handleInputChange}
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
         <div>
           <label className="block mb-1 font-medium">Pincode</label>
           <input
             type="text"
             name="pincode"
             value={addressDetails.pincode}
             onChange={handleInputChange}
             className="border px-4 py-2 rounded w-full bg-gray-100"
           />
         </div>
       </div>
 
       {/* Order Summary */}
       <div className="border border-gray-300 rounded p-4 mb-6">
         <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
         <table className="w-full text-sm table-auto border-collapse">
           <thead className="bg-gray-100">
             <tr>
               <th className="border px-2 py-1 text-left">Product</th>
               <th className="border px-2 py-1 text-center">Qty</th>
               <th className="border px-2 py-1 text-center">Price</th>
               <th className="border px-2 py-1 text-center">Total</th>
             </tr>
           </thead>
           <tbody>
             {cartItems.map((item) => (
               <tr key={item.id}>
                 <td className="border px-2 py-1">{item.productName}</td>
                 <td className="border px-2 py-1 text-center">{item.quantity}</td>
                 <td className="border px-2 py-1 text-center">₹{item.offerPrice}</td>
                 <td className="border px-2 py-1 text-center">
                   ₹{item.offerPrice * item.quantity}
                 </td>
               </tr>
             ))}
             <tr className="font-bold">
               <td colSpan="3" className="border px-2 py-1 text-right">
                 Total:
               </td>
               <td className="border px-2 py-1 text-center">₹{getCartTotal()}</td>
             </tr>
           </tbody>
         </table>
       </div>
 
       {/* Place Order */}
       <div className="text-center">
         <button
     onClick={handlePlaceOrder}
     className="w-full py-2 bg-green-600 text-white rounded-lg text-lg font-semibold hover:bg-green-700 transition-all"
   >
     Place Order
   </button> 
       </div>
     </div>
   );
 };
 

export default CheckoutPage;
