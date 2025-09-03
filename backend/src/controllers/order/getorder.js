const Order = require("../../database/models/ordermodel");

const getOrder = async (req, res) => {
    const userDetails = req.userDetails;
    try {
        const data = await Order.find().populate('customer').populate('items.foodItem');
        return res.status(201).send(
            {
                success: true,
                message: "Order fetched successfully.",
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

module.exports = getOrder;