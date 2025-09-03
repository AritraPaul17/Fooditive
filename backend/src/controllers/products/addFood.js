const Food = require("../../database/models/foodmodel");

const addFood = async (req, res) => {
    const userDetails = req.userDetails;
    const foodDetails = req.body;    
    try {
        const isAdmin = userDetails.role === "Admin" ? true : false;
        if (!isAdmin) {
            return res.status(401).send({
                success: false,
                message: "You are not an admin",
                data: {}
            })
        }
        const food = new Food({
            ...foodDetails,
            createdAt: Date.now()
        })
        const data = await food.save();
        return res.status(201).send({
            success: true,
            message: "Food is uploaded",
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

module.exports = addFood;