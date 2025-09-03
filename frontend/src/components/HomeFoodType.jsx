import React from 'react'
import veg from '../assets/food-type/veg.png'
import nonVeg from '../assets/food-type/nonVeg.jpg'
import { Link } from 'react-router-dom'

const HomeFoodType = () => {
    return (
        <div>
            <div className='w-full p-4'>
                <h1 className='text-3xl sm:text-4xl md:text-5xl px-2 font-bold mb-4'>Food Catagory</h1>
                <div className='grid grid-cols-2 p-4 gap-5 sm:gap-15'>
                    <Link to={'/search/type/veg'}
                     className='h-40 sm:h-60 md:h-80 w-full bg-white rounded-xl group relative overflow-hidden object-cover'>
                        <img src={veg} alt='veg' className='h-full w-full rounded-xl' />
                        <div className="w-full h-full rounded-xl bg-gray-900 opacity-80 absolute top-0 md:top-82 group-hover:top-0 duration-500 grid place-content-center text-3xl text-white">
                            Veg
                        </div>
                    </Link>
                    <Link to={'/search/type/non-veg'}
                    className='h-40 sm:h-60 md:h-80 w-full bg-white rounded-xl group relative overflow-hidden object-cover'>
                        <img src={nonVeg} alt='non-veg' className='h-full w-full rounded-xl' />
                        <div className="w-full h-full rounded-xl bg-gray-900 opacity-80 absolute top-0 md:top-82 group-hover:top-0 duration-500 grid place-content-center text-3xl text-white">
                            Non-Veg
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HomeFoodType
