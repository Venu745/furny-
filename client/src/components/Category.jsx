import React, { useRef } from 'react'
import { category } from '../assets/assets'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useNavigate } from 'react-router-dom';

const Categories = () => {

    const navigate = useNavigate(); 
    const scrollRef = useRef(null)

    const scrollLeft = () => {
        scrollRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }

    const scrollRight = () => {
        scrollRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }

  return (
    <div className='mt-16 relative'>

        <p className='text-2xl ml-10 md:text-3xl font-medium mb-6'>Categories</p>

        {/* Left Arrow */}
        <button 
        onClick={scrollLeft}
        className='absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-1'>
            <IoIosArrowBack size={20} />
        </button>

        {/* Categories Row */}
        <div
        ref={scrollRef}
        className='flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-8'
        >

            {category.map((category, index) => (
                <div
                key={index}
                className='group cursor-pointer min-w-[150px] h-[150px] border border-gray-300 rounded-lg flex flex-col justify-center items-center hover:border-black transition'
                style={{backgroundColor: category.bgColor}}
                onClick={() => {
                    navigate(`/products/${category.path.toLowerCase()}`)
                }}
                >

                    <img
                    src={category.image}
                    className='group-hover:scale-105 transition w-12 '
                    alt=""
                    />

                    <p className='text-xs font-medium mt-1 text-center'>
                        {category.text}
                    </p>

                </div>
            ))}

        </div>

        {/* Right Arrow */}
        <button 
        onClick={scrollRight}
        className='absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-1'>
            <IoIosArrowForward size={20} />
        </button>

    </div>
  )
}

export default Categories;