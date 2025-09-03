const Cart = require("../../database/models/cartmodel");

const deleteCart = async(req,res)=>{
    const userDetails = req.userDetails;
    const { id } = req.params;
    try{

        let data = await Cart.findOneAndUpdate({ customer: userDetails._id }, {
            $pull: {items : { foodItem: id }}
        });        
        return res.status(201).send(
            {
                success: true,
                message: "Item deleted from cart.",
                data,
            }
        )

    }catch(err){
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: err
        })
    }
}

module.exports = deleteCart;