import { LogOut, ShoppingBag, UserRound, Search, Heart } from "lucide-react";
import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { MyWebsite } from "../context/MyContext";

const Navbar = () => {
  const { cartItems } = useContext(MyWebsite)
  const navigate = useNavigate()

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  return (
    <header className="w-full border-b border-[#dce7df] bg-white px-8 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        {/* logo */}
        <h1 className="text-3xl font-extrabold tracking-tight text-[#064e3b]">
          cartsy<span className="text-[#c49a55]">.</span>
        </h1>

        {/* navigation links */}
        <div className="flex items-center gap-2 rounded-full border border-[#dce7df] bg-[#f4f8f5] p-1">
          {[
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: "About", path: "/about" },
          ].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#064e3b] text-white shadow-sm"
                    : "text-[#63756b] hover:bg-white hover:text-[#064e3b]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* right actions */}
        <div className="flex items-center gap-3">
          {/* search */}
          <div className="flex items-center gap-2.5 rounded-full border border-[#dce7df] px-4 py-2.5 transition-all duration-200 focus-within:border-[#064e3b]">
            <Search size={17} className="text-[#52796f]" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-36 bg-transparent text-sm text-[#1c2924] outline-none placeholder:text-[#9aa9a0]"
            />
          </div>

          {/* wishlist */}
          <button className="rounded-full border border-[#dce7df] p-2.5 text-[#52796f] transition-all duration-200 hover:border-[#064e3b] hover:bg-[#f4f8f5] hover:text-[#064e3b]">
            <Heart size={19} strokeWidth={1.8} />
          </button>

          {/* profile */}
          <button className="flex items-center gap-2 rounded-full border border-[#dce7df] px-3.5 py-2.5 text-[#064e3b] transition-all duration-200 hover:bg-[#f4f8f5]">
            <UserRound size={18} strokeWidth={1.8} />
            <span className="text-sm font-semibold">Account</span>
          </button>

          {/* cart */}
          <button onClick={() => navigate("/cart")} className="group relative rounded-full bg-[#064e3b] p-3 text-white transition-all duration-200 hover:bg-[#0b6750]">
            <ShoppingBag size={19} strokeWidth={1.8} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#c49a55] text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>

          {/* logout */}
          <button className="rounded-full border border-[#dce7df] p-2.5 text-[#7b8982] transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-500">
            <LogOut size={18} strokeWidth={1.8} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
