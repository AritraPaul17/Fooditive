import React from 'react'
import FoodCard from './FoodCard';
import { useState } from 'react';
import { port } from '../utils/backendapi';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import MainLoader from '../helpers/MainLoader';

const TypeFood = () => {

    const { query } = useParams();

    const [typeFoods, setTypeFoods] = useState([])
    const [isFetchingFoods, setIsFetchingFoods] = useState(false);

    const getTypeFoods = async () => {
        try {
            setIsFetchingFoods(true);
            const url = `${port}/api/auth/searchfood/type/${query}`
            let response = await fetch(url, {
                method: "GET",
            })
            response = await response.json();
            if (!response.success) {
                return;
            }
            setTypeFoods(response.data);

        } catch (err) {
            console.log(err.message);
        } finally {
            setIsFetchingFoods(false);
        }
    }

    useEffect(() => {
        getTypeFoods();
    }, [])

    return (
        <div className='w-full h-full mb-3 overflow-y-auto'>
            <h1 className='text-4xl font-semibold my-3 px-4'>
                {query === 'veg' ? "Veg" : "Non-Veg"}
            </h1>
            {!isFetchingFoods ? <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-x-hidden p-3 md:p-4'>
                {typeFoods?.map(food => <FoodCard key={food._id} item={food} />)}
            </div>
                :
                <div className='h-full w-full'><MainLoader /></div>
            }
        </div>
    )
}

export default TypeFood
