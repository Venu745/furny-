import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import { useLocation } from "react-router-dom";
import { useAppContext } from "./context/AppContext";
import Login from "./components/Login";
import AllProducts from "./pages/AllProducts";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import ProductCategory from "./pages/ProductCategory";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import AddAddress from "./pages/AddAddress";
import { orders } from "./assets/assets";
import MyOrders from "./pages/MyOrders";
import AdminLogin from "./components/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AddProducts from "./pages/admin/AddProducts";
import Orders from "./pages/admin/Orders";
import { Navigate } from "react-router-dom";
import ProductList from "./pages/admin/ProductList";
import Loader from "./components/Loader";

export default function App() {
  const location = useLocation();
  const isAdminPath = location.pathname.includes("/admin");
  const { showUserLogin, isAdmin } = useAppContext();
  return (
    <div className="text-default min-h-screen text-gray-700 bg-white">
      {isAdminPath ? null : <Navbar />}
      {showUserLogin ? <Login /> : null}

      <Toaster />

      <div
        className={`${isAdminPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/products/:category/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/loader" element={<Loader />} />
          <Route path="/orders" element={<MyOrders />} />


          {/*  admin */}
          
            <Route path="/admin/login" element={<AdminLogin />} />

       <Route
            path="/admin"
            element={isAdmin ? <AdminLayout /> : <Navigate to="/admin/login" />}
             >
               <Route index element={<AddProducts />} />
               <Route path="product-list" element={<ProductList />} />
              <Route path="orders" element={<Orders />} />
        </Route>
          

        </Routes>
      </div>
      {!isAdminPath && <Footer />}
    </div>
  );
}
