import { createContext, useContext, useEffect, useState } from "react";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [orders, setOrders] = useState([]);

  const [addresses, setAddresses] = useState([]);

  const fetchAddresses = async () => {
    try {
      const { data } = await axios.post("/api/address/get", {
        userId: user._id,
      });

      if (data.success) {
        setAddresses(data.addresses);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch Admin states

  const fetchAdmin = async () => {
    try {
      const { data } = await axios.get("/api/admin/is-auth");
      if (data.success) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    } catch (error) {
      setIsAdmin(false);
    }
  };

  //  Fetch User Auth Status
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      if (data.success) {
        setUser(data.user);
        setCartItems(data.user.cartItems || {});
      }
    } catch (error) {
      setUser(null);
    }
  };

  // fetch all products
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // add product to cart
  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }

    setCartItems(cartData);
    toast.success("Added to Cart");
  };

  // update cart quantity
    const updateCartItem = (itemId, quantity) => {
  setCartItems(prev => ({
    ...prev,
    [itemId]: quantity
  }));
   toast.success("Cart updated");
};
  
  
  // remove from cart
  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      cartData[itemId] -= 1;

      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }

    setCartItems(cartData);
    toast.success("Removed from cart");
  };


  // get cart items cahrt
   
  const getCartCount = () => {
  return Object.values(cartItems || {}).reduce(
    (acc, qty) => acc + (Number(qty) || 0),
    0
  );
};



 

  //  get cart total amount
   
  const getCartAmount = () => {
  let total = 0;

  for (const id in cartItems) {
    const product = products.find(p => p._id === id);

    if (product) {
      total += product.offerPrice * cartItems[id];
    }
  }

  return total;
};


  useEffect(() => {
    fetchAdmin();
    fetchUser();
    fetchProducts();
  }, []);

  // update Database Cart Items

  useEffect(() => {
    const updateCart = async () => {
      try {
        const { data } = await axios.post("/api/cart/update", { cartItems });
        if (!data.success) {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    };
    if (user) {
      updateCart();
    }
  }, [cartItems]);

  const value = {
    user,
    setUser,
    isAdmin,
    setIsAdmin,
    showUserLogin,
    setShowUserLogin,
    products,
    cartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    searchQuery,
    setSearchQuery,
    getCartAmount,
    getCartCount,
    axios,
    fetchProducts,
    setCartItems,
    orders,
    setOrders,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};

export const dummyOrders = [
  {
    _id: "ORD001",
    user: "Rahul Sharma",
    items: [{ name: "Wooden Chair", quantity: 2, price: 1200 }],
    amount: 2400,
    address: "Hyderabad, Telangana",
    status: "Delivered",
    date: "2026-03-20",
  },
  {
    _id: "ORD002",
    user: "Priya Verma",
    items: [{ name: "Office Table", quantity: 1, price: 3500 }],
    amount: 3500,
    address: "Bangalore, Karnataka",
    status: "Processing",
    date: "2026-03-22",
  },
  {
    _id: "ORD003",
    user: "Amit Kumar",
    items: [{ name: "Sofa Set", quantity: 1, price: 12000 }],
    amount: 12000,
    address: "Chennai, Tamil Nadu",
    status: "Shipped",
    date: "2026-03-23",
  },
  {
    _id: "ORD004",
    user: "Sneha Reddy",
    items: [{ name: "Bed Frame", quantity: 1, price: 8000 }],
    amount: 8000,
    address: "Hyderabad, Telangana",
    status: "Out for Delivery",
    date: "2026-03-24",
  },
  {
    _id: "ORD005",
    user: "Arjun Patel",
    items: [{ name: "Dining Table", quantity: 1, price: 9500 }],
    amount: 9500,
    address: "Mumbai, Maharashtra",
    status: "Cancelled",
    date: "2026-03-25",
  },
];
