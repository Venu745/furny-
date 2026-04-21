import React from 'react'
import banner from '../assets/bottombanner.jpg'
import { features } from '../assets/assets'

const BottomBanner = () => {
  return (
    <div className='mt-10 relative'>

      <img src={banner} alt="banner" className='w-full hidden md:block' />
      <img src={banner} alt="banner" className='w-full md:hidden' />

      <div className='absolute inset-0 flex flex-col items-center md:items-end
        md:justify-center pt-16 md:pt-0 md:pr-24'>

        <div>
          <h1 className='text-2xl md:text-3xl font-semibold text-gray-800'>
            Why We Are the Best
          </h1>

          {/* {features.map((feature, index) => (
            <div key={index} className='flex items-center gap-4 mt-2'>
              <img 
                src={feature.icon} 
                alt={feature.title} 
                className='md:w-11 w-9 rounded-full' 
              />
              <h3 className='text-lg md:text-xl font-semibold'>
                {feature.title}
              </h3>
              <p className='text-gray-700 text-xs md:text-sm'>
                {feature.description}
              </p>
            </div>
          ))} */}

        </div>

      </div>
    </div>
  )
}

export default BottomBanner