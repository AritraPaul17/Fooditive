import React, { useContext } from 'react'
import { CartContext } from '../contexts/CartContext'
import { PageContext } from '../contexts/PageContext'

const EditAddress = () => {

    const { setShowEditAddress } = useContext(PageContext);

    return (
        <div className='w-screen h-screen bg-transparent backdrop-blur-md flex justify-center items-center'>
            <div className='w-full md:w-[65%] h-max mb-2 px-6 pb-2 bg-white rounded-xl'>

                <div className='w-full flex justify-between py-3'>
                    <h2 className='text-xl md:text-2xl font-bold'> Edit Address </h2>
                </div>

                <div>
                    <div className='flex justify-between mb-1.5'>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>house No.:</h4>
                            <input  className='bg-white w-32 rounded-md px-2 py-1 font-semibold border-2 border-black' />
                        </div>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>Village/City:</h4>
                            <input  className='bg-white w-32 rounded-md px-2 py-1 font-semibold border-2 border-black' />
                        </div>
                    </div>
                    <div className='flex justify-between '>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>Pincode:</h4>
                            <input className='bg-white w-32 rounded-md px-2 py-1 font-semibold border-2 border-black' />
                        </div>
                        <div>
                            <h4 className='font-bold w-32 md:w-40'>State:</h4>
                            <input className='bg-white w-32 rounded-md px-2 py-1 font-semibold border-2 border-black' />
                        </div>
                    </div>
                    <h4 className='font-bold mt-3 mb-1'>Description:</h4>
                    <textarea className='w-full h-28 md:h-24 bg-white  p-3 rounded-md border-2 border-black mb-3' ></textarea>

                    <div className='flex justify-end gap-1.5'>
                                <button className='rounded-md px-2 py-1 cursor-pointer font-semibold duration-100 bg-emerald-600 text-white active:bg-gray-500'>
                                    Confirm
                                </button>
                                
                                <button className='rounded-md px-2 py-1 cursor-pointer font-semibold duration-100 bg-red-700 text-white active:bg-gray-500' onClick={()=>setShowEditAddress(false)}>
                                    Cancel
                                </button>
                                
                            </div>

                </div>

            </div>
        </div>
    )
}

export default EditAddress
