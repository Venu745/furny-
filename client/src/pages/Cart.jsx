
import React, { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Cart = () => {
  const navigate = useNavigate();

  const {
    products,
    cartItems,
    removeFromCart,
    updateCartItem,
    getCartCount,
    user,
    setCartItems,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [selectedAddress, setSelectedAddress] = useState(null);

  // BUILD CART 
  useEffect(() => {
    if (!products?.length) return;

    const temp = [];

    Object.keys(cartItems || {}).forEach((key) => {
      const product = products.find((p) => p._id === key);

      if (product) {
        const qty = Number(cartItems[key]) || 1;
        const price = Number(product.offerPrice) || 0;

        temp.push({
          ...product,
          quantity: qty,
          months: 1,
          fromDate: new Date().toISOString().split("T")[0],
          toDate: new Date().toISOString().split("T")[0],
          totalPrice: price * qty,
        });
      }
    });

    setCartArray(temp);
  }, [products, cartItems]);

  // TOTAL AMOUNT 
  const totalAmount = cartArray.reduce((acc, item) => {
    return acc + (Number(item.totalPrice) || 0);
  }, 0);

  // ADDRESS FETCH
  const getUserAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddresses(data.addresses);
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    if (user) getUserAddress();
  }, [user]);

  //  PLACE ORDER
  const placeOrder = async () => {
    try {
      if (!user) return toast.error("Login required");
      if (!selectedAddress?._id) return toast.error("Select address");

      const orderItems = cartArray.map((item) => ({
        product: item._id,
        quantity: item.quantity,
        months: item.months,
        fromDate: item.fromDate,
        toDate: item.toDate,
        totalPrice: item.totalPrice,
      }));

      const url =
        paymentOption === "COD" ? "/api/order/cod" : "/api/order/stripe";

      const { data } = await axios.post(
        url,
        {
          items: orderItems,
          address: selectedAddress._id,
        },
        { withCredentials: true }
      );

      if (data.success) {
        if (paymentOption === "COD") {
          toast.success("Order placed");
          setCartItems({});
          navigate("/my-orders");
        } else {
          window.location.replace(data.url);
        }
      }
    } catch (err) {
      console.log(err);
      toast.error("Order failed");
    }
  };

  return (
    <div className="mt-16 px-6 flex flex-col md:flex-row gap-10">
      {/* LEFT */}
      <div className="flex-1">
        <h1 className="text-3xl mb-6">Cart ({getCartCount()})</h1>

        {cartArray.map((item) => (
          <div key={item._id} className="border p-4 mb-4 flex gap-4">
            <img src={item.images?.[0]} className="w-24 h-24 border" />

            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>

              {/* MONTH SELECT */}
              <select
                value={item.months}
                onChange={(e) => {
                  const months = Number(e.target.value);
                  const price = Number(item.offerPrice) || 0;

                  const start = new Date();
                  const end = new Date(start);
                  end.setMonth(end.getMonth() + months);

                  const updated = {
                    ...item,
                    months,
                    fromDate: start.toISOString().split("T")[0],
                    toDate: end.toISOString().split("T")[0],
                    totalPrice: price * item.quantity * months,
                  };

                  updateCartItem(item._id, updated);
                }}
                className="border mt-2"
              >
                {[...Array(12)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} Month
                  </option>
                ))}
              </select>

              <p className="text-sm text-gray-500 mt-1">
                {item.fromDate} → {item.toDate}
              </p>

              <p className="font-bold mt-2">₹ {item.totalPrice}</p>
            </div>

            <button
              onClick={() => removeFromCart(item._id)}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={() => navigate("/products")}
          className="flex items-center gap-2 mt-6"
        >
          <FaArrowLeft /> Continue Shopping
        </button>
      </div>

      {/* RIGHT */}
      <div className="w-full max-w-[350px] bg-gray-100 p-5 border">
        <h2 className="text-xl font-medium">Summary</h2>

        <p className="mt-4 text-sm">Address</p>
        <p className="text-gray-500">
          {selectedAddress
            ? `${selectedAddress.street}, ${selectedAddress.city}`
            : "No address"}
        </p>

        <button
          onClick={() => navigate("/add-address")}
          className="text-blue-500 mt-2"
        >
          Add Address
        </button>

        <p className="mt-4 text-sm">Payment</p>

        <select
          onChange={(e) => setPaymentOption(e.target.value)}
          className="w-full p-2 border mt-2"
        >
          <option value="COD">Cash On Delivery</option>
          <option value="Online">Online Payment</option>
        </select>

        
        <div className="mt-4 font-bold">
          <p>Total: ₹ {totalAmount}</p>
        </div>

        <button
          onClick={placeOrder}
          className="w-full mt-4 py-2 bg-black text-white"
        >
          {paymentOption === "COD" ? "Place Order" : "Proceed to Payment"}
        </button>
      </div>
    </div>
  );
};

export default Cart;