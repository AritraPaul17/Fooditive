const Cart = require("../../database/models/cartmodel");

const getCart = async (req, res) => {
    const userDetails = req.userDetails;
    try {
        let userCart = await Cart.findOne({ customer: userDetails._id }).populate('items.foodItem');
        if (!userCart) {
            return res.status(201).send(
            {
                success: false,
                message: "cart not found.",
            }
        )
        }       
        return res.status(201).send(
            {
                success: true,
                message: "Cart items.",
                data:userCart,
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

module.exports = getCart;