const Food = require("../../database/models/foodmodel");

const searchFood = async (req, res) => {
    const {query} = req.params;
    
    try {
        if (!query) {
            return res.status(401).send({
                success: false,
                message: "Please send something to search."
            })
        }
        const foods = await Food.find({
            "$or": [
                { name: { '$regex': ".*"+query+".*", '$options': 'i' } },
                { category: { '$regex': query, '$options': 'i' } }
            ]
        })

        return res.status(201).send({
            success: true,
            message: "food sent",
            data:foods
        })

    } catch (error) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: error
        })
    }
}

const searchByCategory = async (req, res) => {
    const {query} = req.params;
    try {
        if (!query) {
            return res.status(401).send({
                success: false,
                message: "Please send something to search."
            })
        }
        const foods = await Food.find({ category:query})
        
        return res.status(201).send({
            success: true,
            message: "food sent",
            data:foods
        })

    } catch (error) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: error
        })
    }
}

const searchByType = async (req, res) => {
    const {query} = req.params;
    let isVeg = false;
    try {
        if (!query) {
            return res.status(401).send({
                success: false,
                message: "Please send something to search."
            })
        }
        if(query==="veg"){
            isVeg = true;
        }
        const foods = await Food.find({ isVeg })

        return res.status(201).send({
            success: true,
            message: "food sent",
            data:foods
        })

    } catch (error) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: error
        })
    }
}

module.exports = {searchFood, searchByCategory, searchByType};
// module.exports = searchByCategory;
// module.exports = searchByType;