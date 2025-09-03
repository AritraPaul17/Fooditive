import React, { useContext } from 'react'
import { AdminFoodContext } from '../contexts/AdminFoodContext';
import AdminFoodCard from './AdminFoodCard';
import { FaSearch } from "react-icons/fa";
import MainLoader from '../helpers/MainLoader';
import { useState } from 'react';
import { port } from '../utils/backendapi';
import { toast } from 'react-toastify';

const Searchproduct = () => {

  const [query, setQuery] = useState("");
  const [foods, setFoods] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  const { fetchingFoods } = useContext(AdminFoodContext);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.length === 0) {
      return;
    }
    try {
      setIsSearching(true);
      const url = `${port}/api/auth/searchfood/${query}`;
      let response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      response = await response.json();
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      setFoods(response.data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSearching(false);
    }
  }

  if (fetchingFoods) {
    return <MainLoader />
  }

  return (
    <div className='h-full w-full' onSubmit={handleSearch}>
      <h1 className='h-16 text-4xl font-semibold p-6 mb-3'>Search Foods</h1>
      <form className='w-full h-11 mb-3 flex justify-center gap-0'>
        <input
          type='search'
          placeholder='text food name...'
          className='w-[50%] h-full outline-0 border border-r-0 border-gray-400 py-1 pl-6 pr-3 text-md rounded-l-3xl'
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
        />
        <button
          type='submit'
          // disabled={isSearching}
          className='h-full p-3 rounded-r-2xl bg-amber-400 text-xl text-white border-1 border-l-0 border-gray-400 cursor-pointer'>
          <FaSearch />
        </button>
      </form>


      {foods.length === 0 ? <div className='text-3xl mt-5 p-7'> No food items to show. </div> :
        <div className='h-[calc(100%-9rem)] w-full'>
          {isSearching ? <div className='h-full flex flex-col items-center justify-center'>
            <span className="loading loading-spin loading-5xl mb-2"></span>
            <p className='text-gray-800 font-semibold text-2xl'>Please Wait ...</p>
          </div>
            :
            <div className='h-full w-full p-5 overflow-y-auto grid grid-cols-4 gap-8'>
              {
                foods.map((food) => {
                  return (
                    <AdminFoodCard key={food._id} food={food} />
                  )
                })
              }
            </div>}
        </div>
      }
    </div>
  )
}

export default Searchproduct
