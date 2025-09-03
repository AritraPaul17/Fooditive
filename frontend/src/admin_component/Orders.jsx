import React, { useContext, useEffect, useState } from 'react'
import { AdminFoodContext } from '../contexts/AdminFoodContext';
import { GiCancel } from "react-icons/gi";
import Ordercard from './Ordercard';


const Orders = () => {

    const [items, setItems] = useState(null)
    const [address, setAddress] = useState(null)
    
    const { orders, setOrders, allOrders } = useContext(AdminFoodContext);

    useEffect(()=>{
        setOrders(allOrders.filter(item => item.orderStatus !== 'Delivered'));
    },[allOrders])

    return (
        <div className='h-full w-full relative' >
            <h1 className='h-20 text-4xl font-semibold p-6 '>All Orders</h1>
            <hr />
            {orders.length === 0 ?
                <div className='text-3xl'> No orders to show. </div>
                :
                <div className='h-[calc(100%-6rem)] w-full p-4 overflow-y-auto'>
                    {
                        orders.map((order, ind) => {
                            return (
                                <Ordercard key={ind} order={order} setItems={setItems} setAddress={setAddress} />
                            )
                        })
                    }
                </div>
            }

            {items ? <CartCard items={items} address={address} setItems={setItems} setAddress={setAddress} /> : null}

        </div>
    )
}

const CartCard = ({ items, address, setItems, setAddress }) => {

    const close = () => {
        setItems(null)
        setAddress(null)
    }

    return (
        <div className='w-full h-full backdrop-blur-sm absolute top-0 left-0 p-4 flex justify-center items-center'>

            <div className='h-max w-[70%] bg-white text-gray-900 p-6 relative rounded-xl'>

                <button className='text-2xl p-1 rounded-full absolute top-1 right-1 cursor-pointer hover:bg-red-600 hover:text-gray-100'
                    onClick={close}
                >
                    <GiCancel />
                </button>

                <h4 className='text-2xl font-semibold my-3'>Foods :</h4>
                <hr />
                <table className="w-full border-gray-200 text-lg text-left overflow-y-auto">
                    <thead className=" text-md uppercase">
                        <tr>
                            <th>name</th>
                            <th>type</th>
                            <th>Quantity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, ind) => {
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
                    <div className='flex justify-between mb-3'>
                        <p>{address?.description}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Orders
