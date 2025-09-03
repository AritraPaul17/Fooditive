import { useState, useContext } from 'react';
import { MdDeleteOutline } from "react-icons/md";
import { AdminFoodContext } from '../contexts/AdminFoodContext';

const AdminFoodCard = ({ food }) => {

    const [showRemove, setShowRemove] = useState(false);

    const {deleteFood} = useContext(AdminFoodContext);

    return (
        <div className="h-min card bg-neutral-700 shadow-2xl">
            <div className="p-1 h-44">
                <img
                    src={food?.imageUrl}
                    alt={food?.name}
                    className='h-full w-full rounded-t-xl'
                />

            </div>

            <div className="card-body p-3">
                <h2 className="card-title">
                    {food?.name}
                    <div className="badge badge-secondary">NEW</div>
                </h2>
                {/* <p>A card component has a figure, a body part, and inside body there are title and actions parts</p> */}
                <p className="font-bold text-md">Price- ₹ {food?.price}/-</p>
                <p>{food?.description}</p>
                <div className="card-actions justify-end">
                    <div className="badge badge-outline">{food?.category}</div>
                    <div className="badge badge-outline mb-1">{food?.isVeg ? "Veg" : "Non-veg"}</div>
                </div>
                {!showRemove ?
                    <div className='text-end'>
                        <button className="text-2xl p-2 hover:bg-gray-100 hover:text-black rounded-full cursor-pointer"
                            onClick={() => setShowRemove(true)}
                        >
                            <MdDeleteOutline />
                        </button>
                    </div>
                    :
                    <div className='w-full justify-end flex gap-1.5'>
                        <button className="btn btn-outline btn-error" onClick={() => setShowRemove(false)}>Cancel</button>
                        <button className="btn btn-outline btn-success" onClick={()=>deleteFood(food._id)}>Remove</button>
                    </div>
                }
            </div>
        </div>

    )
}

export default AdminFoodCard
