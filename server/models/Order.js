
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
      quantity: Number,
      price: Number,
    },
  ],

  address: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Address",
  },

  totalAmount: Number,
  isPaid: Boolean,
  status: { type: String, default: "Pending" },

}, { timestamps: true });

const Order =
  mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;