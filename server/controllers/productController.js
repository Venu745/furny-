import { v2 as cloudinary} from 'cloudinary'
import Product from '../models/product.js'





// addproduct : /api/product/add-product
  
export const addProduct = async (req, res) => {
  try {
      let productData = typeof req.body.productData === 'string' ? JSON.parse(req.body.productData) : req.body.productData;
  

    const images = req.files || [];

    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: 'image'
        });
        return result.secure_url;
      })
    );

    await Product.create({ ...productData, image: imagesUrl });

    res.json({ success: true, message: 'Product Added' });

  } catch (error) {
    console.log("ERROR:", error); // 👈 IMPORTANT
    res.json({ success: false, message: error.message });
  }
};




//  get product : /api/product/add




export const productList = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};




//  get single  product : /api/product/id

export const productById = async (req, res) => {
    try{
    const {id} = req.body
    const product = await Product.findById(id)
    res.json({success: true, product})
    }catch(error){
       console.log(error.message);
       res.json({ success: false, message: error.message})
    }
}
//  Change   product  in stock : /api/product/stock

// export const changeStock = async (req, res) => {
//      try{
//       const {id, inStock} = req.body
//       await Product.findByIdAndUpdate(id, {inStock})
//       res.json({success: true,message: 'stock Updated'})
//      }catch(error){
//        console.log(error.message);
//        res.json({ success: false, message: error.message})
//     }
     
// }

export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;

    if (!id) {
      return res.json({ success: false, message: "Product ID required" });
    }

    await Product.findByIdAndUpdate(id, { inStock });

    res.json({ success: true, message: "Stock Updated" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


// import { v2 as cloudinary } from "cloudinary";
// import Product from "../models/product.js";


// // ✅ ADD PRODUCT : /api/product/add-product
// export const addProduct = async (req, res) => {
//   try {
//     // ✅ parse safely
//     let productData =
//       typeof req.body.productData === "string"
//         ? JSON.parse(req.body.productData)
//         : req.body.productData;

//     const files = req.files || [];

//     // ✅ upload images
//     const images = await Promise.all(
//       files.map(async (file) => {
//         const result = await cloudinary.uploader.upload(file.path, {
//           resource_type: "image",
//         });
//         return result.secure_url;
//       })
//     );

//     // ✅ IMPORTANT: use "images" not "image"
//     const product = await Product.create({
//       ...productData,
//       images,
//     });

//     res.json({ success: true, product });

//   } catch (error) {
//     console.log("ADD PRODUCT ERROR:", error);
//     res.json({ success: false, message: error.message });
//   }
// };



// // ✅ GET ALL PRODUCTS : /api/product/list
// export const productList = async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.json({ success: true, products });

//   } catch (error) {
//     console.log("LIST ERROR:", error.message);
//     res.json({ success: false, message: error.message });
//   }
// };



// // ✅ GET SINGLE PRODUCT : /api/product/:id
// export const productById = async (req, res) => {
//   try {
//     const { id } = req.params;   // ✅ FIXED

//     if (!id) {
//       return res.json({ success: false, message: "Product ID missing" });
//     }

//     const product = await Product.findById(id);

//     if (!product) {
//       return res.json({ success: false, message: "Product not found" });
//     }

//     res.json({ success: true, product });

//   } catch (error) {
//     console.log("GET PRODUCT ERROR:", error.message);
//     res.json({ success: false, message: error.message });
//   }
// };



// // ✅ CHANGE STOCK : /api/product/stock
// export const changeStock = async (req, res) => {
//   try {
//     const { id, inStock } = req.body;

//     // 🔍 debug
//     console.log("REQ BODY:", req.body);

//     if (!id) {
//       return res.json({ success: false, message: "Product ID missing" });
//     }

//     await Product.findByIdAndUpdate(id, { inStock });

//     res.json({
//       success: true,
//       message: "Stock updated successfully",
//     });

//   } catch (error) {
//     console.log("STOCK ERROR:", error.message);
//     res.json({ success: false, message: error.message });
//   }
// };