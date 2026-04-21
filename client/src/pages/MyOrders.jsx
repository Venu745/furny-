

import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import ReviewModal from "../components/ReviewModal";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { axios, user } = useAppContext();

  const [showModal, setShowModal] = useState(false);
  const [lastProductId, setLastProductId] = useState(null);

  const fetchMyOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/user", {
        withCredentials: true
      });

      if (data.success) {
        setMyOrders(data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user) fetchMyOrders();
  }, [user]);

  return (
    <div className="mt-16 pb-16 max-w-5xl mx-auto">
      <p className="text-2xl font-medium mb-6">My Orders</p>

      {myOrders.length === 0 && (
        <p className="text-gray-500">No orders found</p>
      )}

      {myOrders.map((order) => (
        <div key={order._id} className="border p-4 mb-6 rounded">

          {/* HEADER */}
          <div className="flex justify-between mb-4">
            <div>
              <p>Order ID: {order._id}</p>
              <p>{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>

            <div className="text-right">
              <p className="font-bold">₹{order.amount}</p>
              <p>{order.isPaid ? "Paid" : "Pending"}</p>
            </div>
          </div>

          {/* ITEMS */}
          {order.items.map((item) => (
            <div key={item._id} className="flex gap-4 border-t pt-4">

              <img
                src={item.product?.image?.[0]}
                className="w-20 h-20 object-cover"
              />

              <div className="flex-1">
                <p>{item.product?.name}</p>
                <p>Qty: {item.quantity}</p>
                <p>₹{item.product?.offerPrice}</p>

                {order.isPaid && (
                  <button
                    onClick={() => {
                      setShowModal(true);
                      setLastProductId(item.product?._id);
                    }}
                    className="bg-black text-white px-3 py-1 mt-2"
                  >
                    Add Review
                  </button>
                )}
              </div>

              <p>
                ₹{item.product?.offerPrice * item.quantity}
              </p>

            </div>
          ))}
        </div>
      ))}

      {showModal && (
        <ReviewModal
          productId={lastProductId}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default MyOrders;