import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

const FoodCard = ({ item }) => {

    const { addItem } = useContext(CartContext);

    return (
        <div className="card bg-neutral-700 shadow-2xl">
            <div className="p-1 h-40 md:h-52 relative overflow-hidden group">
                <img
                    src={item?.imageUrl}
                    alt="Shoes"
                    className='h-40 md:h-52 w-full rounded-t-xl z-10'
                />
                <div className="w-full h-52 rounded-t-lg bg-gray-900 opacity-80 absolute top-54 group-hover:top-1 duration-500 grid place-content-center p-4 text-white">
                        {/* A card component has a figure, a body part, and inside body there are title and actions parts. */}
                        {item.description}
                </div>
            </div>
            
            <div className="card-body p-3">
                <h2 className="card-title">
                    {item?.name}
                    <div className="badge badge-secondary">NEW</div>
                </h2>
                {/* <p>A card component has a figure, a body part, and inside body there are title and actions parts</p> */}
                <p className="font-bold text-md">Price- ₹ {item?.price}/-</p>
                <div className="card-actions justify-end">
                    <div className="badge text-xs sm:text-md p-1 sm:p-2 badge-outline">{item?.category}</div>
                    <div className="badge text-xs sm:text-md p-1 sm:p-2 badge-outline mb-1">{item?.isVeg ? "Veg" : "Non-veg"}</div>
                </div>
                <button className="bg-green-500 hover:bg-green-600 text-white px-3 md:px-4 py-2 text-sm rounded-md transition-colors cursor-pointer active:bg-green-700"
                    onClick={() => addItem(item)}
                >
                    Add to Cart
                </button>
            </div>
        </div>

    );
};

export default FoodCard;