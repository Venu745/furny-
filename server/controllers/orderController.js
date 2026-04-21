
import Order from "../models/Order.js";
import Product from "../models/product.js"; 
import User from "../models/User.js";
import Stripe from "stripe";
import Address from "../models/Address.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);


 export const placeOrderCOD = async (req, res) => {
  try {
    const userId = req.userId;
    const { items, address } = req.body;

    if (!address || !items?.length) {
      return res.json({ success: false, message: "Invalid data" });
    }

    let amount = 0;

    const safeItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (product) {
        const qty = item.quantity || 1; // ✅ FIX

        safeItems.push({
          product: item.product,
          quantity: qty,
          price: product.offerPrice,
        });

        amount += product.offerPrice * qty;
      }
    }

    amount += Math.floor(amount * 0.02);
     await Order.create({
  user: userId,
  items: safeItems,
  totalAmount: amount,
  address,
  paymentType: "COD",
  isPaid: false,
});
    

    await User.findByIdAndUpdate(userId, {
      cartItems: {},
    });

    res.json({ success: true });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const buildSafeItems = (items) => {
  return items.map((item) => ({
    product: item.product,
    quantity: item.quantity || 1, // ✅ FIX
  }));
};

//  place order STRIPE : /api/order/stripe

export const placeOrderStripe = async (req, res) => {
  try {
    const userId = req.userId;
    const { items, address } = req.body;
    const origin = req.headers.origin || "http://localhost:5173";

    if (!address || !items.length) {
      return res.json({ success: false, message: "Invalid data" });
    }

    let productData = [];
    let amount = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (product) {
        productData.push({
          name: product.name,
          price: product.offerPrice,
          quantity: item.quantity || 1,
        });

        amount += product.offerPrice * (item.quantity || 1);
      }
    }

    amount += Math.floor(amount * 0.02);
   const safeItems = buildSafeItems(items);
    const order = await Order.create({
      userId,
      items: safeItems, // ✅ FIXED
      amount,
      address,
      paymentType: "Online",
      isPaid: false,
    });

    const session = await stripe.checkout.sessions.create({
      line_items: productData.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: { name: item.name },
          unit_amount: Math.floor(item.price * 100),
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `${origin}/loader?next=my-orders`,
      cancel_url: `${origin}/cart`,
      metadata: {
        orderId: order._id.toString(),
        userId,
      },
    });

    res.json({ success: true, url: session.url });

  } catch (error) {
    console.log("STRIPE ERROR:", error);
    res.json({ success: false, message: error.message });
  }
};


export const stripeWebhooks = async (request , response) => {
   

   
const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);
    const sig = request.headers['stripe-signature'];
    let event;

    try{
        event = stripeInstance.webhooks.constructEvent(
            request.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        )
    }catch(error){
           response.status(400).send(`Webhook Error: ${error.message}`)
    }
    // Handel the event
   switch(event.type){
    case "payment_intent.succeeded" : {
         const paymentIntent = event.data.object;
         const paymentIntentId = paymentIntent.id;
        //   Getting Session Metadata

        const session = await stripeInstance.checkout.list({
            payment_intent : paymentIntentId,
        });
        const { orderId, userId}  = session.data[0].metadata;
        // mark payment as paid
        await Order.findByIdAndUpdate(orderId, {isPaid: true})
        // Clear User  cart
        await User.findByIdAndUpdate(userId, {cartItems: {}})
    }
        case "payment_intent.succeeded" :  {
            const paymentIntent = event.data.object;
         const paymentIntentId = paymentIntent.id;
        //   Getting Session Metadata

        const session = await stripe.checkout.sessions.list({
            payment_intent : paymentIntentId,
        });
        const { orderId}  = session.data[0].metadata;
        await Order.findByIdAndDelete(orderId);
         break ;
        }
       
        default:
            console.error(`Unhandled event type ${event.type}`)
            break;
   }
     response.json({recived: true})
}


//  Get Order by User Id : /api/prder/user

export const getUserOrder = async (req, res) => {
  try {
    const userId = req.userId;

    const orders = await Order.find({
      user: userId
    })
      .populate("items.product address user")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


//  Get All Orders ( for admin) : /api/order/admin

export const getAllOrder = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("items.product address user")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};