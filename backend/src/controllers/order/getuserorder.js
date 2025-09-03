const Order = require("../../database/models/ordermodel");

const getUserOrder = async(req,res)=>{
    const userDetails = req.userDetails;
        try {
            const data = await Order.find({customer:userDetails._id}).populate('items.foodItem');
            if(data.length===0){
                return res.status(201).send(
                {
                    success: true,
                    message: "No order to fetch.",
                    data,
                }
            )
            }
            return res.status(201).send(
                {
                    success: true,
                    message: "Order fetched successfully.",
                    data,
                }
            )
    
        } catch (err) {
            console.log(err.message)
            return res.status(501).send({
                success: false,
                message: "Some internal error occured.",
                data: err
            })
        }
}

module.exports = getUserOrder;