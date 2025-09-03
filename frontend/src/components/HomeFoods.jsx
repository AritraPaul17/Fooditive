import React, { useContext, useEffect } from 'react'

// file importing
import FoodCard from '../components/FoodCard'
import { AdminFoodContext } from '../contexts/AdminFoodContext'
import { useState } from 'react'
import { port } from '../utils/backendapi'
import MainLoader from '../helpers/MainLoader'


const foodType = ["pizza", "rice", "Chicken"]

const HomeFoods = () => {

    const [homeFoods, setHomeFoods] = useState([])
    const [isFetchingFoods, setIsFetchingFoods] = useState(false);

    const getHomeFoods = async () => {
        try {
            setIsFetchingFoods(true);
            const url = `${port}/api/auth/gethomefoods`
            let response = await fetch(url, {
                method: "GET",
            })
            response = await response.json();
            if (!response.success) {
                return;
            }
            setHomeFoods(response.data);

        } catch (err) {
            console.log(err.message);
        } finally {
            setIsFetchingFoods(false);
        }
    }

    useEffect(() => {
        getHomeFoods();
    }, [])

    return (
        <div className='mb-8'>
            <h2 className='px-3 mb-4 text-4xl font-semibold'>Foods you may like</h2>
            {!isFetchingFoods ? <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-x-hidden p-3 md:p-4'>
                {homeFoods?.map(food => <FoodCard key={food._id} item={food} />)}
            </div>
            :
             <div className='h-full w-full'><MainLoader /></div>
            }
        </div>
    )
}

export default HomeFoods
