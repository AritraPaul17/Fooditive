import React, { useContext, useRef, useState } from 'react'
import { FaRegEdit } from "react-icons/fa";
import { localstorageName, port } from '../utils/backendapi';
import { AdminFoodContext } from '../contexts/AdminFoodContext';
import { toast } from 'react-toastify';
import { UserContext } from '../contexts/UserContext';
import { SiTicktick } from 'react-icons/si';


const statusOptions = [
    { label: 'Preparing' }, { label: 'Out for Delivery' }, { label: 'Delivered' }
]

const Ordercard = ({ order, setItems, setAddress }) => {

    const [editOrderStatus, setEditOrderStatus] = useState(false)
    const status = useRef()

    const { setAllOrders } = useContext(AdminFoodContext);
    const { authUser } = useContext(UserContext);

    const handleView = (orderItems, deliAdd) => {
        setItems(orderItems)
        setAddress(deliAdd)
    }

    const updateOrder = async () => {
        const value = status.current.value;

        try {
            if (order.orderStatus == 'Out for Delivery' && value == 'Preparing') {
                toast.error("Order is already out for delivery.");
                return;
            }
            if (authUser.role !== 'Admin') {
                toast.error("You are not an admin");
                return;
            }
            const token = localStorage.getItem(localstorageName);
            const url = `${port}/api/auth/updateorder/${order._id}`
            let response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
                body: JSON.stringify({ status: value })
            })
            response = await response.json();
            if (!response.success) {
                toast.error(response.message);
                return;
            }
            toast.success(response.message);
            setAllOrders(prev =>
                prev.map(item =>
                    item._id === order._id
                        ? { ...item, orderStatus: value }
                        : item
                )
            );
        } catch (err) {
            toast.error(err.message);
        } finally {
            setEditOrderStatus(false)
        }
    }

    return (
        <div className='w-full h-max mb-3 border-1 rounded-xl p-3 relative'>

            {!editOrderStatus ? <div className='absolute top-2 right-2 p-1 hover:bg-white hover:text-black cursor-pointer' onClick={() => setEditOrderStatus(true)}>
                <FaRegEdit />
            </div>
                : ""
            }

            <div className="flex mb-2">
                <h3 className='text-xs pr-3 border-r-1 mr-3 font-semibold text-amber-400'>Order Id: {order?._id}</h3>
                <h3 className='text-xs pr-3 font-semibold text-amber-400 '>Name: {order?.customer?.username}</h3>
            </div>

            <div className='flex justify-between items-center'>
                <div>
                    <p>Total Price - ₹ {order?.totalPrice}/-</p>
                    <p>Payment Status - {order?.paymentStatus}</p>
                    <p>Payment Method - {order?.paymentMethod}</p>
                </div>

                <div className='hover:text-blue-500 cursor-pointer hover:underline'
                    onClick={() => handleView(order?.items, order?.deliveryAddress)}
                >
                    <p>view details</p>
                </div>

                <div>
                    <p>Order Status :</p>
                    <p className='text-[#2fe12f]'><SiTicktick className='inline'/>{order.orderStatus}</p>
                </div>

                <div>
                    <p>Change Status: </p>
                    <select className='p-1 border mt-1'
                        ref={status}
                        disabled={!editOrderStatus}
                    >
                        {
                            statusOptions.map((data) => {
                                return <option className='text-gray-800 border-1' key={data.label}>{data.label}</option>
                            })
                        }
                    </select>
                </div>
            </div>

            {editOrderStatus ? <div className='w-full justify-end flex gap-1.5 mt-2'>
                <button className="btn btn-outline btn-error p-1" onClick={() => setEditOrderStatus(false)}>Cancel</button>
                <button className="btn btn-outline btn-success p-1" onClick={updateOrder}>Update</button>
            </div>
                :
                ""
            }
        </div>
    )
}

export default Ordercard
