import React from 'react'
import { useAppContext } from '../context/AppContext'
import { useParams, useNavigate } from 'react-router-dom'
import { category as categories } from '../assets/assets'

const ProductCategory = () => {

  const { products } = useAppContext()
  const { category } = useParams()
  const navigate = useNavigate();

  const searchCategory = categories.find(
    (item) => (item.path || "").toLowerCase() === category?.toLowerCase()
  )

  const filterProducts = (products || []).filter(
    (product) =>
      (product.category || "").toLowerCase() === category?.toLowerCase()
  )

  return (
    <div className='mt-16'>
      {searchCategory && (
        <div className='flex flex-col items-end m-wax'>
          <p className='text-2xl font-medium'>
            {searchCategory.text.toUpperCase()}
          </p>
          <div className='w-16 h-0.5 bg-primary rounded-full'></div>
        </div>
      )}
    </div>
  )
}

export default ProductCategory