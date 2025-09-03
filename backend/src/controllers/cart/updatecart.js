const Cart = require("../../database/models/cartmodel");

const updateCart = async (req, res) => {
    const userDetails = req.userDetails;
    const foodItems = req.body;
    try {
        
        let data = await Cart.findOneAndUpdate({ customer: userDetails._id }, {
            $set: { items: foodItems  }
        });
        return res.status(201).send(
            {
                success: true,
                message: "Cart items changed.",
                data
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

module.exports = updateCart;