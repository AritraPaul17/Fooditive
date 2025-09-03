import React, { useContext, useEffect, useState } from "react";
import { AdminFoodContext } from "../contexts/AdminFoodContext";
import { GiCancel } from "react-icons/gi";
import { SiTicktick } from "react-icons/si";

const Delivered = () => {
  const [items, setItems] = useState(null);
  const [address, setAddress] = useState(null);

  const { delivered, setDelivered, allOrders } = useContext(AdminFoodContext);

  const handleView = (orderItems, deliAdd) => {
    setItems(orderItems);
    setAddress(deliAdd);
  };

  useEffect(() => {
    setDelivered(
      allOrders
        .filter((item) => item.orderStatus === "Delivered")
        .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt))
    );
  }, [allOrders]);

  return (
    <div className="h-full w-full relative">
      <h1 className="h-20 text-4xl font-semibold p-6 ">All Delivered Orders</h1>
      <hr />
      {delivered.length === 0 ? (
        <div className="text-3xl"> No orders to show. </div>
      ) : (
        <div className="h-[calc(100%-6rem)] w-full p-4 overflow-y-auto">
          {delivered.map((order, ind) => {
            return (
              <div
                key={ind}
                className="w-full h-max mb-3 border-1 rounded-xl p-3 relative"
              >
                <div className="flex mb-2">
                  <h3 className="text-xs pr-3 border-r-1 mr-3 font-semibold text-amber-400">
                    Order Id: {order?._id}
                  </h3>
                  <h3 className="text-xs pr-3 font-semibold text-amber-400 ">
                    Name: {order?.customer.username}
                  </h3>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p>Total Price - ₹ {order?.totalPrice}/-</p>
                    <p>Payment Status - {order?.paymentStatus}</p>
                    <p>Payment Method - {order?.paymentMethod}</p>
                  </div>

                  <div
                    className="hover:text-blue-500 cursor-pointer hover:underline"
                    onClick={() =>
                      handleView(order?.items, order?.deliveryAddress)
                    }
                  >
                    <p>view details</p>
                  </div>

                  <div>
                    <p>Order Status :</p>
                    <p className="text-[#0bee0b]">
                      <SiTicktick className="inline" /> {order?.orderStatus}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {items ? (
        <CartCard
          items={items}
          address={address}
          setItems={setItems}
          setAddress={setAddress}
        />
      ) : null}
    </div>
  );
};

const CartCard = ({ items, address, setItems, setAddress }) => {
  const close = () => {
    setItems(null);
    setAddress(null);
  };

  return (
    <div className="w-full h-full backdrop-blur-sm absolute top-0 left-0 p-4 flex justify-center items-center">
      <div className="h-max w-[70%] bg-white text-gray-900 p-6 relative rounded-xl">
        <button
          className="text-2xl p-1 rounded-full absolute top-1 right-1 cursor-pointer hover:bg-red-600 hover:text-gray-100"
          onClick={close}
        >
          <GiCancel />
        </button>

        <h4 className="text-2xl font-semibold my-3">Foods :</h4>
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
            {items?.map((item, ind) => {
              return (
                <tr key={ind}>
                  <td>{item?.foodItem?.name}</td>
                  <td>{item?.foodItem?.isVeg ? "Veg" : "Non-Veg"}</td>
                  <td>{item?.quantity}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="w-full mt-4">
          <h4 className="text-2xl font-semibold my-2">Address :</h4>
          <hr />
          <div className="flex justify-between mb-3">
            <p>House No. - {address.houseNo}</p>
            <p>City - {address.city}</p>
          </div>
          <div className="flex justify-between mb-3">
            <p>Pincode - {address.pinCode}</p>
            <p>State - {address.state}</p>
          </div>
          <div className="flex justify-between mb-3">
            <p>{address.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delivered;
