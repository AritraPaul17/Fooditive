import React from 'react'
import MainLoader from '../helpers/MainLoader'
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { port } from '../utils/backendapi';
import FoodCard from './FoodCard';

const CategoryFood = () => {

    const { query } = useParams();

    const [categoryFoods, setCategoryFoods] = useState([])
    const [isFetchingFoods, setIsFetchingFoods] = useState(false);

    const getCategoryFoods = async () => {
        try {
            setIsFetchingFoods(true);
            const url = `${port}/api/auth/searchfood/category/${query}`
            let response = await fetch(url, {
                method: "GET",
            })
            response = await response.json();
            if (!response.success) {
                return;
            }
            setCategoryFoods(response.data);

        } catch (err) {
            console.log(err.message);
        } finally {
            setIsFetchingFoods(false);
        }
    }

    useEffect(() => {
        getCategoryFoods();
    }, [])

    return (
        <div className='w-full h-full mb-3 overflow-y-auto'>
            <h1 className='text-4xl font-semibold my-3 px-4'>
                {query}
            </h1>
            {!isFetchingFoods ? <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-x-hidden p-3 md:p-4'>
                {categoryFoods?.map(food => <FoodCard key={food._id} item={food} />)}
            </div>
                :
                 <div className='h-full w-full'><MainLoader /></div>
            }
        </div>
    )
}

export default CategoryFood
