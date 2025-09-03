import { useContext } from 'react'

import { CartContext } from '../contexts/CartContext';

const CartCard = ({ item }) => {
  const { updateQuantity, removeItem } = useContext(CartContext);

  return (
    <div>
      <div key={item?.id} className="flex items-center justify-between border-b py-4">
        <div className="flex items-center space-x-4">
          <img src={item?.foodItem?.imageUrl} alt={item?.foodItem?.name} className="w-20 h-24 object-cover rounded-md" />
          <div>
            <p className="text-sm text-gray-500">FOOD</p>
            <h2 className="text-lg font-medium">{item?.foodItem?.name}</h2>
            <p className="text-sm text-gray-500">{item?.foodItem?.isVeg ? "Veg" : "Non-veg"}</p>
            <div className="flex items-center mt-2 space-x-2">
              <button onClick={() => updateQuantity(item?.foodItem?._id, -1)} className="px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded cursor-pointer">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item?.foodItem?._id, 1)} className="px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded cursor-pointer">+</button>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-sm">x {item?.quantity} =</p>
          <p className="text-lg font-semibold">${item?.foodItem?.price * item?.quantity}</p>
          <button onClick={() => removeItem(item?.foodItem?._id)} className="text-red-500 text-sm mt-2 hover:underline cursor-pointer">
            × Remove
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartCard
