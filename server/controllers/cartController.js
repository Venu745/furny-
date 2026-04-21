

import User from "../models/User.js"

// ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const { userId, item } = req.body;

    const user = await User.findById(userId);
    let cart = user.cartItems || [];

    cart.push(item);

    await User.findByIdAndUpdate(userId, { cartItems: cart });

    res.json({ success: true, message: "Item added to cart" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// GET CART
export const getCart = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);

    res.json({ success: true, cartItems: user.cartItems });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// UPDATE CART
  export const updateCart = async (req, res) => {
  try {
    const userId = req.userId; //  from auth middleware
    const { cartItems } = req.body;

    await User.findByIdAndUpdate(userId, { cartItems });

    res.json({ success: true, message: "Cart Updated" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
