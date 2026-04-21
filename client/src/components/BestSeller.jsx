import React from 'react'
import ProductCard from './ProductCard'
import { useAppContext } from '../context/AppContext'

const BestSeller = () => {

  const { products } = useAppContext()

  // get best seller products safely
  const bestSellers = products?.filter((product) => product.bestSeller) || [];

  return (
    <div className='mt-6 w-full px-4'>

      <p className='text-2xl md:text-3xl font-medium mb-4'>
        Best Seller
      </p>

      <div className='flex flex-col md:flex-row gap-6 md:gap-5 md:overflow-x-auto'>

        {bestSellers.map((product, index) => (
          <div
            key={index}
            className='w-full md:min-h-[340px] scale-105 md:scale-100'
          >
            <ProductCard product={product} />
          </div>
        ))}

      </div>

    </div>
  )
}

export default BestSeller