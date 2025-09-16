import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart, updateQuantity } from "./store";
import Discount from "./Discount";
import { toast } from "react-toastify";   // ✅ Import toast
import "react-toastify/dist/ReactToastify.css";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // ✅ Increase quantity
  const handleIncrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        category: item.category,
        quantity: item.quantity + 1,
      })
    );
    toast.success(`➕ ${item.name} quantity increased`);
  };

  // ✅ Decrease quantity
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          category: item.category,
          quantity: item.quantity - 1,
        })
      );
      toast.info(`➖ ${item.name} quantity decreased`);
    } else {
      dispatch(removeFromCart({ id: item.id, category: item.category }));
      toast.error(`🗑️ ${item.name} removed from cart`);
    }
  };

  // ✅ Remove item
  const handleRemove = (item) => {
    dispatch(removeFromCart({ id: item.id, category: item.category }));
    toast.error(`🗑️ ${item.name} removed from cart`);
  };

  // ✅ Clear cart
  const handleClear = () => {
    dispatch(clearCart());
    toast.warn("🛒 Cart cleared!");
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1 className="cart-title">
        🛍️ Your Cart{" "}
        {cartItems.length > 0 && (
          <span className="cart-badge">{totalQuantity}</span>
        )}
      </h1>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty</p>
      ) : (
        <div className="cart-layout">
          {/* Left side: items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-card" key={`${item.category}-${item.id}`}>
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="cart-details">
                  <h5 className="cart-name">{item.name}</h5>
                  <p className="cart-price">₹{item.price}</p>

                  <div className="cart-quantity">
                    <button onClick={() => handleDecrease(item)}>➖</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleIncrease(item)}>➕</button>
                  </div>

                  <p className="cart-subtotal">
                    Subtotal: ₹{item.price * item.quantity}
                  </p>

                  <button
                    className="btn-remove"
                    onClick={() => handleRemove(item)}
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right side: summary */}
          <div className="cart-summary">
            <h2>Order Summary :</h2>
            <p>Total Items: {totalQuantity}</p>
            <p>Subtotal: ₹{totalPrice.toFixed(2)}</p>

            {/* ✅ Discount Component */}
            <Discount totalPrice={totalPrice} />

            <button className="btn-clear" onClick={handleClear}>
              🗑️ Clear Cart
            </button>

            <button className="btn-checkout">✅ Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;










































































































// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { removeFromCart, clearCart, updateQuantity } from "./store";
// import "./Cart.css";

// function Cart() {
//   const cartItems = useSelector((state) => state.cart.items);
//   const dispatch = useDispatch();

//   const handleIncrease = (item) => {
//     dispatch(
//       updateQuantity({
//         id: item.id,
//         category: item.category,
//         quantity: item.quantity + 1,
//       })
//     );
//   };

//   const handleDecrease = (item) => {
//     if (item.quantity > 1) {
//       dispatch(
//         updateQuantity({
//           id: item.id,
//           category: item.category,
//           quantity: item.quantity - 1,
//         })
//       );
//     }
//   };

//   const totalPrice = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const totalQuantity = cartItems.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   return (
//     <div className="cart-container">
//       <h1 className="cart-title">
//         🛍️ Your Cart{""}
//         {cartItems.length > 0 && (
//           <span className="cart-badge">{totalQuantity}</span>
//         )}
//       </h1>

//       {cartItems.length === 0 ? (
//         <p className="cart-empty">Your cart is empty</p>
//       ) : (
//         <div className="cart-layout">
//           {/* Left side: items */}
//           <div className="cart-items">
//             {cartItems.map((item) => (
//               <div className="cart-card" key={`${item.category}-${item.id}`}>
//                 <img src={item.image} alt={item.name} className="cart-img" />
//                 <div className="cart-details">
//                   <h5 className="cart-name">{item.name}</h5>
//                   <p className="cart-price">₹{item.price}</p>

//                   <div className="cart-quantity">
//                     <button onClick={() => handleDecrease(item)}>➖</button>
//                     <span>{item.quantity}</span>
//                     <button onClick={() => handleIncrease(item)}>➕</button>
//                   </div>

//                   <p className="cart-subtotal">
//                     Subtotal: ₹{item.price * item.quantity}
//                   </p>

//                   <button
//                     className="btn-remove"
//                     onClick={() =>
//                       dispatch(
//                         removeFromCart({
//                           id: item.id,
//                           category: item.category,
//                         })
//                       )
//                     }
//                   >
//                     ❌ Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Right side: summary */}
//           <div className="cart-summary">
//             <h2>Order Summary :</h2>
//             <p>Total Items: {totalQuantity}</p>
//             <p>Total Price: ₹{totalPrice}</p>

//             <button
//               className="btn-clear"
//               onClick={() => dispatch(clearCart())}
//             >
//               🗑️ Clear Cart
//             </button>

//             <button className="btn-checkout">✅ Proceed to Checkout</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cart;











































































































// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { removeFromCart, clearCart, updateQuantity } from "./store";
// import "./Cart.css";

// function Cart() {
//   const cartItems = useSelector((state) => state.cart.items);
//   const dispatch = useDispatch();

//   const handleIncrease = (item) => {
//     dispatch(updateQuantity({ id: item.id, category: item.category, quantity: item.quantity + 1 }));
//   };

//   const handleDecrease = (item) => {
//     if (item.quantity > 1) {
//       dispatch(updateQuantity({ id: item.id, category: item.category, quantity: item.quantity - 1 }));
//     }
//   };

//   const totalPrice = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const totalQuantity = cartItems.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   return (
//     <div className="cart-container">
//       <h1 className="cart-title">
//         🛍️ Your Cart
//         {cartItems.length > 0 && <span className="cart-badge">{totalQuantity}</span>}
//       </h1>

//       {cartItems.length === 0 ? (
//         <p className="cart-empty">Your cart is empty</p>
//       ) : (
//         <>
//           <div className="cart-grid">
//             {cartItems.map((item) => (
//               <div className="cart-card" key={`${item.category}-${item.id}`}>
//                 <img src={item.image} alt={item.name} className="cart-img" />
//                 <div className="cart-details">
//                   <h5 className="cart-name">{item.name}</h5>
//                   <p className="cart-price">₹{item.price}</p>

//                   <div className="cart-quantity">
//                     <button onClick={() => handleDecrease(item)}>➖</button>
//                     <span>{item.quantity}</span>
//                     <button onClick={() => handleIncrease(item)}>➕</button>
//                   </div>

//                   <p className="cart-subtotal">Subtotal: ₹{item.price * item.quantity}</p>

//                   <button
//                     className="btn-remove"
//                     onClick={() => dispatch(removeFromCart({ id: item.id, category: item.category }))}
//                   >
//                     ❌ Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-footer">
//             <h2>Total Price: ₹{totalPrice}</h2>
//             <button className="btn-clear" onClick={() => dispatch(clearCart())}>
//               🗑️ Clear Cart
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;
