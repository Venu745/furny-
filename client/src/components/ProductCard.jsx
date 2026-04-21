
import React, { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { IoCartOutline } from "react-icons/io5";
import { Navigate, useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {

  const { addToCart, removeFromCart, cartItems } = useAppContext();
  const navigate = useNavigate();

  return (
    <div    
     className=" border border-gray-400 rounded-md md:px-4 px-3 py-2 bg-white w-full md:min-w-[240px] md:max-w-[240px] ">

      <div     onClick={() => {
      if (!product?._id) return;
      navigate(`/products/${product.category}/${product._id}`);
    }} 
      className="group cursor-pointer flex items-center justify-center px-2">
        <img
          className="group-hover:scale-105 transition max-w-26 md:max-w-36"
          src={product.image[0]}
          alt={product.name}
        />
      </div>

      <div className="text-gray-500/60 text-sm">

        <p>{product.category}</p>

        <p className="text-gray-700 font-medium text-lg truncate w-full">
          {product.name}
        </p>

        <div className="flex items-end justify-between mt-3">

          <p className="md:text-xl text-base font-medium text-gray-900">
            ₹ {product.offerPrice}
            <span className="text-gray-500/60 md:text-sm text-xs line-through ml-1">
              ₹{product.price}
            </span>
          </p>

          <div className="text-gray-900">

            {!cartItems[product._id] ? (

              <button
                className="flex items-center justify-center gap-1 bg-gray-200 border border-black md:w-[80px] w-[64px] h-[34px] rounded text-gray-700 font-medium"
                onClick={(e) =>  {e.stopPropagation();
                   addToCart(product._id)}
                }
              >
                <IoCartOutline />
                Add
              </button>

            ) : (

              <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-gray-300 rounded select-none">

                <button
                  onClick={(e) => { e.stopPropagation() ;
                     removeFromCart(product._id)}}
                  className="cursor-pointer text-black text-md px-2 h-full"
                >
                  -
                </button>

                <span className="w-5 text-black text-center">
                 
                  {typeof cartItems[product._id] === "number"
                    ? cartItems[product._id]
                   : 0}
                </span>

                <button
                  onClick={() => addToCart(product._id)}
                  className="cursor-pointer text-black text-md px-2 h-full"
                >
                  +
                </button>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;