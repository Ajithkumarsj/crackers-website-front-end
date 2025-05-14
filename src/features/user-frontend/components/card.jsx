// import React from "react";
// import { useCart } from "../../../features/user-frontend/contexts/card-context";

// const CartDrawer = ({ isOpen, onClose }) => {
//   const { cartItems, increaseQty, decreaseQty, removeFromCart, totalAmount } =
//     useCart();

//   if (!isOpen) return null;

//   return (
//     <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg z-50 p-4 overflow-y-auto">
//       <h2 className="text-xl font-bold mb-4">Your Cart</h2>
//       <button onClick={onClose} className="text-red-500 mb-4">Close</button>

//       {cartItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <>
//           {cartItems.map((item) => (
//             <div key={item.id} className="mb-4 border-b pb-2">
//               <p className="font-semibold">{item.productName}</p>
//               <p className="text-sm text-gray-600">{item.category}</p>
//               <p className="text-sm text-gray-700">
//                 ₹{item.offerPrice} x {item.quantity} = ₹
//                 {item.offerPrice * item.quantity}
//               </p>
//               <div className="flex space-x-2 mt-2">
//                 <button
//                   onClick={() => decreaseQty(item.id)}
//                   className="px-2 bg-gray-300 rounded"
//                 >
//                   -
//                 </button>
//                 <span>{item.quantity}</span>
//                 <button
//                   onClick={() => increaseQty(item.id)}
//                   className="px-2 bg-gray-300 rounded"
//                 >
//                   +
//                 </button>
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="ml-auto text-red-600 text-sm"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//           <div className="mt-4 font-bold">Total: ₹{totalAmount}</div>
//         </>
//       )}
//     </div>
//   );
// };

// export default CartDrawer;
