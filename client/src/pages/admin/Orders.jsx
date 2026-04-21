import React, { useEffect } from "react";
import { FaBoxOpen } from "react-icons/fa";
import { useAppContext } from "/Furny/client/src/context/AppContext";
import toast from "react-hot-toast";
import axios from "axios";

const Orders = () => {
  const { orders, setOrders } = useAppContext();

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/admin", {
        withCredentials: true,
      });

      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll">
      <div className="md:p-10 p-4 space-y-4">
        <h2 className="text-lg font-medium">Orders List</h2>

        {orders?.map((order, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row justify-between gap-5 p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800"
          >
            {/* ITEMS */}
            <div className="flex gap-5">
              <FaBoxOpen className="w-12 h-12 opacity-60" />

              <div>
                {order.items?.map((item, i) => (
                  <p key={i} className="font-medium">
                    {item.product?.name}

                    {item.quantity > 1 && (
                      <span className="text-gray-500"> x {item.quantity}</span>
                    )}
                  </p>
                ))}
              </div>
            </div>

            {/* USER + ADDRESS */}
            <div className="text-sm md:text-base text-black/60">
              <p className="font-medium mb-1">
                {order.user?.name || "Unknown user"}
              </p>

              <p>
                {order.address?.street
                  ? `${order.address.street}, ${order.address.city}`
                  : "Address not loaded"}
              </p>
            </div>

            {/* AMOUNT */}
            <p className="font-medium text-lg my-auto text-black/70">
              ₹{order.totalAmount || 0}
            </p>

            {/* STATUS + DATE */}
            <div className="flex flex-col text-sm md:text-base text-black/60">
              <p>Status: {order.isPaid ? "Paid" : "Pending"}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;

