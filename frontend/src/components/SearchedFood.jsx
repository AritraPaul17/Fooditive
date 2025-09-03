import React, { useEffect, useState } from 'react'
import SearchBar from './SearchBar'
import { useParams } from 'react-router-dom'
import MainLoader from '../helpers/MainLoader';
import { toast } from 'react-toastify';
import { port } from '../utils/backendapi';
import FoodCard from './FoodCard';

const SearchedFood = () => {

    const { query } = useParams();

    const [searchedFoods, setSearchedFoods] = useState([]);
    const [isFetchingFoods, setIsFetchingFoods] = useState(true);
    const getSearchedFoods = async () => {
        try {
            setIsFetchingFoods(true);
            const url = `${port}/api/auth/searchfood/${query}`
            let response = await fetch(url, {
                method: "GET",
            })
            response = await response.json();
            if (!response.success) {
                return;
            }
            setSearchedFoods(response.data);

        } catch (err) {
            toast.error("some internal error occured.");
        } finally {
            setIsFetchingFoods(false);
        }
    }

    useEffect(() => {
        getSearchedFoods();
    }, [query])

    return (
        <div className='h-full w-full'>
            <SearchBar />
            <div className='w-full my-3'>
                <h1 className='w-full pl-4 text-2xl sm:text-3xl font-semibold'>Search result for : {query}</h1>
            </div>
            <div className='max-h-[calc(100%-8.5rem)] w-full overflow-x-hidden p-3 md:p-4 '>
                {
                    isFetchingFoods ? <div className='h-full w-full'><MainLoader /></div>
                        :
                        <div className='h-full w-full'>
                            {
                                searchedFoods.length===0 ?
                                <h2 className='text-4xl font-bold'>
                                    No food item found.
                                </h2>
                                :
                                <div className='h-full w-full overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-x-hidden '>
                                    {searchedFoods?.map(food => <FoodCard key={food._id} item={food} />)}
                                </div>
                            }

                        </div>
                }
            </div>
        </div>
    )
}

export default SearchedFood
