import React, { useContext } from 'react'
import { AdminFoodContext } from '../contexts/AdminFoodContext';
import AdminFoodCard from './AdminFoodCard';

const Allfood = () => {

  const { foods, fetchingFoods } = useContext(AdminFoodContext);

  return (
    <div className='h-full w-full'>
      <h1 className='h-20 text-4xl font-semibold p-6 '>All Foods</h1>
    <hr/>
      {foods.length===0 ? <div className='text-3xl'> No food items to show. </div> :
        <div className='h-[calc(100%-5rem)] w-full  p-6 overflow-y-auto grid grid-cols-4 gap-8'>
          {
            foods?.map((food)=>{
              return (
                <AdminFoodCard key={food._id} food={food}/>
              )
            })
          }
      </div>
      }

    </div>
  )
}

export default Allfood
