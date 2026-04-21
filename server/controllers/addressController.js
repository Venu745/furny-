
import Address from "../models/Address.js";

// ADD ADDRESS
export const addAddress = async (req, res) => {
  try {
    const userId = req.userId; 

    const newAddress = await Address.create({
      ...req.body,
      userId,
    });

    res.json({ success: true, address: newAddress });
  } catch (error) {
    console.log("ADD ERROR:", error);
    res.json({ success: false, message: error.message });
  }
};

// GET ADDRESS
export const getAddress = async (req, res) => {
  try {
    const userId = req.userId; 

    const addresses = await Address.find({ userId });

    res.json({ success: true, addresses });
  } catch (error) {
    console.log("GET ERROR:", error);
    res.json({ success: false, message: error.message });
  }
};