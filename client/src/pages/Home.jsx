
import React from 'react'
import MiniBanner from '../components/MiniBanner'
import Categories from '../components/Category'
import BestSeller from '../components/BestSeller'
import BottomBanner from '../components/BottomBanner'
import NewsLetter from '../components/NewsLetter'
import Features from '../components/Features'
import UserReview from '../components/Userreview'



const Home = () => {
  return (
    <div className='mt-10'>
       <MiniBanner />
       <Categories />
       <BestSeller />
       <BottomBanner />
       <NewsLetter />
       <Features />
       <UserReview />
       {/* <Footer /> */}
    </div>
  )
}

export default Home
