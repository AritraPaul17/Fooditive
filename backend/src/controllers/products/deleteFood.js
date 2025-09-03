const Food = require("../../database/models/foodmodel");

const deleteFood = async (req, res) => {
    const userDetails = req.userDetails;
    const { id } = req.params;
    try {
        const isAdmin = userDetails.role === "Admin" ? true : false;
        if (!isAdmin) {
            return res.status(401).send({
                success: false,
                message: "You are not an admin",
                data: {}
            })
        }
        if (!id) {
            return res.status(401).send({
                success: false,
                message: "Please send food id."
            })
        }
        const data = await Food.deleteOne({_id:id});
        
        return res.status(201).send({
            success: true,
            message: "Food is removed",
            data
        })

    } catch (error) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: error
        })
    }
}

module.exports = deleteFood;