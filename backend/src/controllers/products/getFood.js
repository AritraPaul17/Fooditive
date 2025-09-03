const Food = require("../../database/models/foodmodel")

const getFood = async(req,res)=>{
    try{
        const food = await Food.find();
        return res.status(201).send({
            success: true,
            message: "food sent",
            data:food
        })
    }catch(error){
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: error
        })
    }
}

module.exports = getFood