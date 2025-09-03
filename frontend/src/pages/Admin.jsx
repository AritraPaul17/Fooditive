import { useContext, useEffect } from 'react'

import { MdOutlineWavingHand } from "react-icons/md";

import { UserContext } from '../contexts/UserContext';
import { Link, Outlet } from 'react-router-dom';
import { AdminFoodContext } from '../contexts/AdminFoodContext';
import MainLoader from '../helpers/MainLoader';


const Admin = () => {
    const { authUser } = useContext(UserContext);
    const { getAllFoods, getOrders, foods, fetchingFoods } = useContext(AdminFoodContext);

    useEffect(() => {
        getAllFoods();
        getOrders();
    }, [])

    if (fetchingFoods && !foods) {
        return (
             <div className='h-full w-full'><MainLoader /></div>
        )
    }

    return (
        <div className='h-full w-full flex'>
            {/* ---left side---- */}
            <div className='h-full w-80 bg-gray-800 lg:w-80 shadow-2xl py-6 px-4'>
                <h2 className='text-2xl flex gap-1 items-center font-semibold'>Hi admin <MdOutlineWavingHand />, <b>{authUser?.username}</b></h2>

                <p className='text-md text-white p-2 bg-red-500 font-semibold mt-2 rounded-xl'>
                    <span className='mr-2 text-xl '>!</span> 
                    This page is visible to evryone(logged in user) to show the project.Only Admin can change through this pages.
                </p>
                <div className='flex flex-col gap-2 mt-5'>
                    <Link to={'/admin/'}
                        className='p-2 bg-gray-700 hover:bg-gray-100 hover:text-gray-800 rounded font-semibold'
                    >
                        All Food
                    </Link>
                    <Link to={'/admin/addproduct'}
                        className='p-2 bg-gray-700 hover:bg-gray-100 hover:text-gray-800 rounded font-semibold'
                    >
                        Add Food
                    </Link>
                    <Link to={'/admin/searchproduct'}
                        className='p-2 bg-gray-700 hover:bg-gray-100 hover:text-gray-800 rounded font-semibold'
                    >
                        Search Food
                    </Link>
                    <Link to={'/admin/orders'}
                        className='p-2 bg-gray-700 hover:bg-gray-100 hover:text-gray-800 rounded font-semibold'
                    >
                        Orders
                    </Link>
                    <Link to={'/admin/delivered'}
                        className='p-2 bg-gray-700 hover:bg-gray-100 hover:text-gray-800 rounded font-semibold'
                    >
                        Delivered
                    </Link>
                </div>
            </div>

            {/* ---right side---- */}
            <div className='h-full w-[calc(100vw-20rem)] lg:w-[calc(100vw-20rem)] '>
                <Outlet />
            </div>

        </div>
    )
}

export default Admin
