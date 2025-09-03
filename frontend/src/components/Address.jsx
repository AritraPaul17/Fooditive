import React, { useState } from 'react'

import { localstorageName, port } from '../utils/backendapi';
import ButtonLoader from '../helpers/ButtonLoader'
import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { toast } from 'react-toastify';
import { UserContext } from '../contexts/UserContext';

const Address = ({ setShowAddress, setShowPayment }) => {

    const [isPlacingOrder, setIsPlacingOrder] = useState();

    const { deliveryAddress, setDeliveryAddress } = useContext(CartContext);

    const handleChange = (e) => {
        setDeliveryAddress({
            ...deliveryAddress,
            [e.target.name]: e.target.value
        })
    }

    const handleCheckOut = async (e) => {
        e.preventDefault();
        if(isNaN(Number(deliveryAddress.pinCode)) || Number(deliveryAddress.pinCode)<700000 ){
            toast.error("Enter valid pincode.");
            return;
        }
        setShowPayment(true);
        setShowAddress(false);
    }

    return (
        <div className='w-screen h-screen backdrop-blur-xs z-40 absolute top-0 left-0 flex justify-center items-center'>
            <div className='w-full sm:w-[60%] h-max px-6 py-2 bg-gray-950 rounded-xl'>

                <div className='w-full flex justify-between py-3 border-b-1 mb-2'>
                    <h2 className='text-xl md:text-2xl font-bold '> Enter Address </h2>
                </div>

                <form>
                    <div className='flex justify-between mb-1.5'>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>house No.:</h4>
                            <input
                                type='text'
                                name='houseNo'
                                value={deliveryAddress.houseNo}
                                onChange={handleChange}
                                className=' w-32 rounded-md px-2 py-1 font-semibold border-1 border-gray-100'
                                required
                            />
                        </div>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>Village/City:</h4>
                            <input
                                type='text'
                                name='city'
                                value={deliveryAddress.city}
                                onChange={handleChange}
                                className=' w-32 rounded-md px-2 py-1 font-semibold border-1 border-gray-100' required
                            />
                        </div>
                    </div>
                    <div className='flex justify-between '>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>Pincode:</h4>
                            <input
                                type='text'
                                name='pinCode'
                                value={deliveryAddress.pinCode}
                                onChange={handleChange}
                                className=' w-32 rounded-md px-2 py-1 font-semibold border-1 border-gray-100'
                                required
                            />
                        </div>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>State:</h4>
                            <input
                                type='text'
                                name='state'
                                value={deliveryAddress.state}
                                onChange={handleChange}
                                className=' w-32 rounded-md px-2 py-1 font-semibold border-1 border-gray-100'
                                required
                            />
                        </div>
                    </div>
                    <h4 className='font-bold mt-3 mb-1'>Description:</h4>
                    <textarea
                        name='description'
                        value={deliveryAddress.description}
                        maxLength={100}
                        onChange={handleChange}
                        className='w-full h-40 md:h-32  p-2 rounded-md border-1 border-gray-100 mb-3'
                        required
                    >

                    </textarea>

                    <div className='flex justify-end gap-1.5'>
                        <button
                            className='rounded-md px-2 py-1 cursor-pointer font-semibold duration-100 bg-emerald-600 text-white active:bg-gray-500'
                            onClick={handleCheckOut}
                            disabled={isPlacingOrder}
                        >
                            {isPlacingOrder ? <ButtonLoader /> : "Confirm"}
                        </button>

                        <button className='rounded-md px-2 py-1 cursor-pointer font-semibold duration-100 bg-red-700 text-white active:bg-gray-500' onClick={() => setShowAddress(false)}>
                            Cancel
                        </button>

                    </div>

                </form>

            </div>
        </div>
    )
}

export default Address
