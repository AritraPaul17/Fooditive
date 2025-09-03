import React, { useContext, useState } from 'react'

import CartCard from '../components/CartCard'
import { CartContext } from '../contexts/CartContext';
import Address from '../components/Address';
import MainLoader from '../helpers/MainLoader';
import PaymentPage from '../components/PaymentPage';


const CartPage = () => {

  const [showAddress, setShowAddress] = useState(false)
  const [showPayment, setShowPayment] = useState(false)

  const { items, subtotal, shipping, total, updateItem, isFetchingCart } = useContext(CartContext);

  const handleOrder = () => {
    if (items.length === 0) {
      return;
    }
    setShowAddress(true)
  }

  if (isFetchingCart) {
    return (
      <div className='h-full w-full'><MainLoader /></div>
    )
  }

  return (
    <div className='h-full'>
      <div className="h-full p-4 lg:p-8">
        <h1 className="font-bold text-xl md:text-3xl mb-4 lg:mb-6">Shopping Cart</h1>
        <div className="h-[92%] flex flex-col md:flex-row gap-3 md::gap-8 overflow-hidden">

          {/* Cart Items */}

          <div className="w-full md:w-2/3 h-[65%] md:min-h-full overflow-y-scroll border-1 rounded-xl p-4 shadow-lg">
            {
              items.length !== 0 ?
                items.map((item, ind) => <CartCard key={ind} item={item} />)
                :
                <p className='text-2xl'>There is no item in the cart.</p>
            }
          </div>

          {/* Summary */}
          <div className="w-full md:w-1/3 h-[35%] md:h-max rounded-xl border-1 py-2 px-4  md:py-4 shadow-sm overflow-y-auto md:overflow-hidden">
            <h2 className="text-lg font-semibold mb-0 md:mb-4">Summary</h2>
            <div className="flex justify-between py-1 md:py-2">
              <span>Subtotal</span>
              <span>₹ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-1 md:py-2">
              <span>Shipping</span>
              <span>₹ {shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 mt-2 font-bold text-lg">
              <span>Total</span>
              <span>₹ {total.toFixed(2)}</span>
            </div>

            <button className="mt-3 w-full cursor-pointer bg-green-500 text-white py-2 rounded-md hover:bg-green-600 active:bg-green-700 transition"
              onClick={updateItem}
            >
              Save Changes
            </button>

            <button className="mt-2 w-full cursor-pointer bg-black text-white py-2 rounded-md hover:bg-gray-800 active:bg-gray-900 transition"
              onClick={handleOrder}
            >
              Check Out
            </button>
          </div>

        </div>

      </div>

      {showAddress && <Address setShowAddress={setShowAddress} setShowPayment={setShowPayment} />}

      {showPayment && <PaymentPage setShowPayment={setShowPayment} />}

    </div>

  );
}

export default CartPage
