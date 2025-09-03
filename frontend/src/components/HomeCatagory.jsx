import React from 'react'
import { Link } from 'react-router-dom'

import starter from '../assets/food-catagory/starter.png'
import dessert from '../assets/food-catagory/dessert.png'
import main from '../assets/food-catagory/main.jpg'

const catagories = [
    { name: "Starter", image: starter, value: "starter" },
    { name: "Main Course", image: main, value: "main" },
    { name: "Dessert", image: dessert, value: "dessert" },

]
const HomeCatagory = () => {

    return (
        <div className='w-full p-4'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl px-2 font-bold mb-4'>Food Catagory</h1>
            <div className='grid grid-cols-1 sm:grid-cols-3 p-4 gap-10 cursor'>
                {catagories.map((catagory, ind) => {
                    return (
                        <Link to={`/search/category/${catagory.value}`}
                        key={ind} 
                        className='h-40 sm:h-60 md:h-80 w-full group relative overflow-hidden bg-white object-cover rounded-xl'>
                            <img src={catagory.image} alt='main' className='h-full w-full rounded-xl' />
                            <div className="w-full h-full rounded-xl bg-gray-900 opacity-80 absolute top-0 md:top-82 group-hover:top-0 duration-400 grid place-content-center text-xl md:text-3xl text-white">
                                {catagory.name}
                            </div>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

export default HomeCatagory
