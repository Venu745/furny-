import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const AllProducts = () => {

  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (searchQuery && searchQuery.length > 0) {
      setFilteredProducts(
        (products || []).filter((product) =>
          (product?.name || "")
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredProducts(products || []);
    }
  }, [products, searchQuery]);

  return (
      <div className="mt-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto min-h-screen">

  <div className="flex flex-col items-center">
    <p className="text-2xl font-medium uppercase">All Products</p>
    <div className="w-16 h-0.5 bg-gray-700 rounded-full mt-1"></div>
  </div>

  <div className="mt-6 grid gap-6 
    grid-cols-[repeat(auto-fill,minmax(220px,1fr))]
  ">
    {filteredProducts
      .filter((product) => product?.inStock)
      .map((product) => (
        <ProductCard
          key={product._id || product.id}
          product={product}
        />
      ))}
  </div>

</div>
   
  );
};

export default AllProducts;