import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";   // ✅ import
import "react-toastify/dist/ReactToastify.css";   // ✅ import CSS
import Home from './Home';
import Veg from './Veg';
import Nonveg from './nonveg';
import Biriyani from './biriyani';
import Milkshakes from './milkshakes';
import Icecreams from './icecreams';
import Cart from './Cart';
import Orders from './Orders';
import AboutUs from './AboutUs';
import ContactUs from './Contact';
import Drinks from './Drinks';
import './App.css';

function App() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="logo">
          <h1>Biryani Bliss 🍲</h1>
        </div>
        <div className="links">
          <Link to="/home">🏠 Home</Link>
          <Link to="/veg">🥦 Veg</Link>
          <Link to="/nonveg">🍗 Non-Veg</Link>
          <Link to="/milkshakes">🥛 Milkshakes</Link>
          <Link to="/biriyani">🍛 Biriyani</Link>
          <Link to="/icecreams">🍨 Ice Creams</Link>
          <Link to="/Drinks">🍹 Drinks</Link>

          <Link to="/cart" className="cart-link">
            🛍️ Cart
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          <Link to="/orders">🛒 Orders</Link>
          <Link to="/aboutus">ℹ️ About Us</Link>
          <Link to="/contactus">📞 Contact Us</Link>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/milkshakes" element={<Milkshakes />} />
          <Route path="/biriyani" element={<Biriyani />} />
          <Route path="/icecreams" element={<Icecreams />} />
          <Route path="/Drinks" element={<Drinks />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contactus" element={<ContactUs />} />
        </Routes>
      </main>

      {/* ✅ Toast Container should be here once */}
      <ToastContainer position="top-center" autoClose={2000} />
    </BrowserRouter>
  );
}

export default App;
















































// import React from 'react';
// import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
// import Home from './Home';
// import Veg from './veg';
// import Nonveg from './NonVeg';
// import Biriyani from './Biriyani';
// import Milkshakes from './milkshakes';
// import Icecreams from './icecreams';
// import Cart from './Cart';
// import Orders from './Orders';
// import AboutUs from './AboutUs';
// import ContactUs from './Contact';
// import './App.css';

// function App() {
//   return (
//     <BrowserRouter>
//       <nav className="navbar">
//         <div className="logo">
//           <h1>Biryani Bliss 🍲</h1>
//         </div>
//         <div className="links">
//           <Link to="/home">🏠 Home</Link>
//           <Link to="/veg">🥦 Veg</Link>
//           <Link to="/nonveg">🍗 Non-Veg</Link>
//           <Link to="/milkshakes">🥛 Milkshakes</Link>
//           <Link to="/biriyani">🍛 Biriyani</Link>
//           <Link to="/icecreams">🍨 Ice Creams</Link>
//           <Link to="/cart">🛍️ Cart</Link>
//           <Link to="/orders">🛒 Orders</Link>
//           <Link to="/aboutus">ℹ️ About Us</Link>
//           <Link to="/contactus">📞 Contact Us</Link>
//         </div>
//       </nav>

//       <main className="main-content">
//         <Routes>
//           <Route path="/home" element={<Home />} />
//           <Route path="/veg" element={<Veg />} />
//           <Route path="/nonveg" element={<Nonveg />} />
//           <Route path="/milkshakes" element={<Milkshakes />} />
//           <Route path="/biriyani" element={<Biriyani />} />
//           <Route path="/icecreams" element={<Icecreams />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/orders" element={<Orders />} />
//           <Route path="/aboutus" element={<AboutUs />} />
//           <Route path="/contactus" element={<ContactUs />} />
//         </Routes>
//       </main>
//     </BrowserRouter>
//   );
// }

// export default App;
