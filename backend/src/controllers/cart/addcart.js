const Cart = require("../../database/models/cartmodel");

const addCart = async (req, res) => {
    const userDetails = req.userDetails;
    const { foodItem, quantity, price } = req.body;
    try {
        let userCart = await Cart.findOne({ customer: userDetails._id });
        if (!userCart) {
            let cart = new Cart({
                customer: userDetails._id,
                items: [],
                totalPrice: 0
            })
            userCart = await cart.save();
        }
        let data = await Cart.findOneAndUpdate({ customer: userDetails._id }, {
            $addToSet: {items : { foodItem, quantity, price }}
            // $set:{
            //     totalPrice: userCart.totalprice + price,
            //     updatedAt: Date.now,
            // }
        });        
        return res.status(201).send(
            {
                success: true,
                message: "Item added to cart.",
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

module.exports = addCart;