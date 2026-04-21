
import React, { useEffect, useState } from "react";
import logo from "../assets/furnylogo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { IoCart } from "react-icons/io5";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const {
    user,
    setUser,
    setShowUserLogin,
    setSearchQuery,
    searchQuery,
    getCartCount,
    axios
  } = useAppContext();

  const logout =  async () => {
   try{
      const { data} = await axios.get('/api/user/logout');
      if(data.success){
        toast.success(data.message)
        setUser(null);
        navigate('/')
      }else{
           toast.success(data.message)
      }
   }catch(error){
            toast.success(error.message)
   }
     setUser(null);
    setShowMenu(false);
  };

  useEffect(() => {
    if (searchQuery && searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  return (
    <nav className="flex items-center justify-between px-4 sm:px-6 py-4 border-b bg-white">
      
      {/* Logo */}
      <NavLink to="/">
        <img src={logo} className="h-10 sm:h-12" alt="Furny Logo" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {/* Search */}
        <div className="hidden lg:flex items-center border px-3 rounded-full">
          <input
            value={searchQuery || ""}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 bg-transparent outline-none"
            type="text"
            placeholder="Search products"
          />
        </div>

        {/* Cart */}
        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <IoCart className="text-2xl" />
          <span className="absolute -top-2 -right-3 text-xs text-white bg-gray-800 w-[18px] h-[18px] rounded-full flex items-center justify-center">
            {getCartCount()}
          </span>
        </div>

        {/* User */}
        {!user ? (
          <button onClick={() => setShowUserLogin(true)}>Login</button>
        ) : (
          <div className="relative">
            <FaUserCircle
              className="text-xl cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            />

            {showMenu && (
              <div className="absolute right-0 mt-3 w-40 bg-white shadow border rounded flex flex-col">
                <NavLink
                  to="/orders"
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  Orders
                </NavLink>
                <button
                  onClick={logout}
                  className="text-left px-4 py-2 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Right Icons */}
      <div className="flex items-center gap-4 sm:hidden">
        {/* Cart icon (mobile visible) */}
        <div
          onClick={() => navigate("/cart")}
          className="relative cursor-pointer"
        >
          <IoCart className="text-2xl" />
          <span className="absolute -top-2 -right-3 text-xs text-white bg-gray-800 w-[18px] h-[18px] rounded-full flex items-center justify-center">
            {getCartCount()}
          </span>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(true)}>
          <FaBars className="text-xl" />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed top-0 left-0 w-full h-full bg-white z-50 flex flex-col p-6 gap-6">
          
          {/* Close button */}
          <div className="flex justify-between items-center">
            <img src={logo} className="h-10" alt="logo" />
            <FaTimes
              className="text-xl cursor-pointer"
              onClick={() => setOpen(false)}
            />
          </div>

          <NavLink onClick={() => setOpen(false)} to="/">
            Home
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/products">
            Products
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact">
            Contact
          </NavLink>

          {/* Search (mobile) */}
          <input
            value={searchQuery || ""}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border px-3 py-2 rounded"
            type="text"
            placeholder="Search products"
          />

          {!user ? (
            <button onClick={() => setShowUserLogin(true)}>Login</button>
          ) : (
            <>
              <NavLink to="/orders" onClick={() => setOpen(false)}>
                Orders
              </NavLink>
              <button onClick={logout}>Logout</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;