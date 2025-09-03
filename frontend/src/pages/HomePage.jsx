import React, { useContext } from 'react'

// file importing
import Hero from '../components/Hero'
import HomeFoods from '../components/HomeFoods'
import HomeCatagory from '../components/HomeCatagory'
import HomeFoodType from '../components/HomeFoodType'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'


const HomePage = () => {

  return (
    <div className='h-full w-full overflow-y-auto'>
      <SearchBar />
      <Hero />
      <HomeCatagory />
      <HomeFoodType />
      <div className='w-full px-4'><HomeFoods /></div>
      <Footer />
    </div>
  )
}

export default HomePage
