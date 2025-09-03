const Cart = require("../../database/models/cartmodel");
const Order = require("../../database/models/ordermodel");

const placeOrder = async (req, res) => {
    const userDetails = req.userDetails;
    const { items, totalPrice, deliveryAddress } = req.body;

    try {
        if (!totalPrice || !deliveryAddress || !items) {
            return res.status(400).send(
                {
                    success: false,
                    message: "Please fill all credentials.",
                }
            )
        }
        if(items.length===0){
            return res.status(400).send(
                {
                    success: false,
                    message: "Your cart is empty.",
                    data,
                }
            )
        }
        
        const orderDetails = new Order({
            customer: userDetails._id,
            items,
            deliveryAddress,
            totalPrice,
        })

        // deleting user's cart from database
        const deletedCart = await Cart.findOneAndUpdate({ customer: userDetails._id }, {
            $set: { items: []  }
        });
        
        const data = await orderDetails.save();
        return res.status(201).send(
            {
                success: true,
                message: "Order placed successfully.",
                data,
            }
        )

    } catch (err) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: err
        })
    }

}

module.exports = placeOrder;