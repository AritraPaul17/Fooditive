import React, { useContext, useState } from 'react'
import EditAddress from '../components/EditAddress'
import { PageContext } from '../contexts/PageContext'
import { UserContext } from '../contexts/UserContext'
import { FaRegHandPeace } from "react-icons/fa"
import { GiCancel } from "react-icons/gi";
import { SiTicktick } from 'react-icons/si'

const Profile = () => {

    const { showEditAddress } = useContext(PageContext);
    const { authUser, orders } = useContext(UserContext);

    const [showOrderDetails, setShowOrderDetails] = useState(false)
    const [items, setItems] = useState(null)
    const [address, setAddress] = useState(null)
    const [status, setStatus] = useState(null)

    const handleView = (orderItems, deliAdd, orderStatus) => {
        setItems(orderItems)
        setAddress(deliAdd)
        setStatus(orderStatus)
        setShowOrderDetails(true)
    }

    const close = () => {
        setItems(null)
        setAddress(null)
        setShowOrderDetails(false)
        setStatus(null)
    }

    return (
        <div className='h-full'>
            {showEditAddress && <div className='absolute w-screen h-screen top-0 left-0 z-30'><EditAddress /></div>}

            <div className='h-full w-full flex relative'>

                {/* left box */}
                <div className='w-full lg:w-3/5 h-full py-5 px-4 md:border-r-1'>
                    {/* name & email */}
                    <div className='h-18 flex flex-col gap-3 px-1 sm:px-6'>
                        <h3 className='text-cente text-lg md:text-3xl font-bold flex items-center gap-2'>Welcome Back ,<FaRegHandPeace /> {authUser.username} </h3>
                        <p className='text-sm'>Your registered Email : <span className='text-amber-300 inline'>{authUser.email}</span></p>
                    </div>

                    {/* orders history*/}
                    <div className='h-[calc(100%-4.5rem)] w-full px-1 sm:px-6'>
                        <h2 className='font-bold text-2xl sm:text-3xl mb-3'>Your Order History</h2>
                        {orders.length !== 0 ? <div className='h-[90%] w-full p-2 pt-4 overflow-y-auto border-t-1'>
                            {orders.map((order, ind) => {
                                return (
                                    <div key={ind} className='w-full h-max mb-3 border-1 rounded-xl p-3 relative'>

                                        <div className="flex mb-2 justify-between items-center">
                                            <h3 className='text-xs font-semibold text-amber-400'>
                                                Order Id: {order?._id}
                                            </h3>
                                            <p className={`text-xs font-semibold `}>
                                                status :
                                                <span className={`${order?.orderStatus==='Delivered' ? "text-[#1dce1df7]" :"text-[#0b40ee]"}`}>
                                                    <SiTicktick className='ml-2 mr-1 inline'/> 
                                                    {order?.orderStatus}
                                                </span>
                                            </p>
                                        </div>

                                        <div className='flex justify-between items-center text-xs sm:text-base'>
                                            <div>
                                                <p>Total Price - ₹ {order?.totalPrice}/-</p>
                                                <p>Payment Status - {order?.paymentStatus}</p>
                                                <p>Payment Method - {order?.paymentMethod}</p>
                                            </div>

                                            <div className='hover:text-blue-500 cursor-pointer hover:underline'
                                                onClick={() => handleView(order?.items, order?.deliveryAddress, order?.orderStatus)}
                                            >
                                                <p>view details</p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                            :
                            <div className='text-lg'>No order items to show</div>
                        }
                    </div>
                </div>


                {/* right */}

                <div className={`w-full lg:w-2/5 h-full bg-gray-800 p-4 z-10 absolute md:static ${showOrderDetails ? "" : "hidden"}  md:flex`} >
                    <div className='h-min max-h-full w-full bg-white text-gray-900 p-6 relative rounded-xl overflow-y-auto'>

                        <button className='text-2xl p-1 rounded-full absolute top-1 right-1 cursor-pointer hover:bg-red-600 hover:text-gray-100'
                            onClick={close}
                        >
                            <GiCancel />
                        </button>

                        <div className='text-lg'>
                            <h4 className='text-xl font-semibold my-3'>Order Status : 
                                {status && <p className={`${status==='Delivered' ? "text-[#1dce1df7]" :"text-[#0b40ee]"} inline`}> 
                                    <SiTicktick className='ml-3 mr-2 inline'/> 
                                    {status}
                                    </p>}
                            </h4>
                            {/* <ul className="steps">
                                <li className="step step-primary">Confirmed</li>
                                <li className="step step-primary">Preparing</li>
                                <li className="step step-primary">Out for delivery</li>
                                <li className="step">Delivered</li>
                            </ul> */}
                        </div>

                        <h4 className='text-2xl font-semibold mb-3'>Foods :</h4>
                        <hr />
                        <table className="w-full border-gray-200 text-base sm:text-lg text-left overflow-y-auto">
                            <thead className=" text-md uppercase">
                                <tr>
                                    <th>name</th>
                                    <th>type</th>
                                    <th>Quantity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items?.map((item, ind) => {
                                    return (
                                        <tr key={ind}>
                                            <td>{item?.foodItem?.name}</td>
                                            <td>{item?.foodItem?.isVeg ? "Veg" : "Non-Veg"}</td>
                                            <td>{item?.quantity}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>

                        <div className='w-full mt-4'>
                            <h4 className='text-2xl font-semibold my-2'>Address :</h4>
                            <hr />
                            <div className='flex justify-between mb-3'>
                                <p>House No. - {address?.houseNo}</p>
                                <p>City - {address?.city}</p>
                            </div>
                            <div className='flex justify-between mb-3'>
                                <p>Pincode - {address?.pinCode}</p>
                                <p>State - {address?.state}</p>
                            </div>
                            <div className=''>
                                <p className='text-xl font-semibold'>Description - </p>
                                <p>{address?.description}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Profile
