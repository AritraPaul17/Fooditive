const Order = require("../../database/models/ordermodel");

const updateOrder = async (req, res) => {
    const userDetails = req.userDetails;
    const { id } = req.params;
    const { status } = req.body;
    try{
        const isAdmin = userDetails.role === "Admin" ? true : false;
        if (!isAdmin) {
            return res.status(401).send({
                success: false,
                message: "You are not an admin",
                data: {}
            })
        }
        if(!id){
            return res.status(401).send({
                success: false,
                message: "Send order id.",
                
            })
        }
        const data = await Order.updateOne({_id:id},{$set:{orderStatus:status}});
        return res.status(201).send(
            {
                success: true,
                message: "Order status updated.",
                data,
            }
        )

    } catch (error) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: error
        })
    }
}

module.exports = updateOrder;