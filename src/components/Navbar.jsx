// Navbar.jsx
import { FaShoppingCart } from "react-icons/fa";
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cart  = useSelector((state) => state.cart);

  return (
    <nav className="bg-slate-900 text-white py-3">
      <div className="container mx-auto flex justify-between items-center px-4">
        
        {/* Logo + Brand */}
        <NavLink to="/" className="flex items-center space-x-2">
          <img src={logo} alt="logo" className="h-10 w-10" />
          <span className="font-bold text-lg">ShopEasy</span>
        </NavLink>

        {/* Links */}
        <div className="flex items-center space-x-6">
          <NavLink to="/" className="hover:underline">
            Home
          </NavLink>

          {/* Cart Icon with Badge */}
          <NavLink to="/cart" className="relative">
            <FaShoppingCart className="text-2xl" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
