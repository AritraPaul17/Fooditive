const jwt = require('jsonwebtoken');
const User = require('../database/models/usermodel');

const protectRoute = async (req, res, next) => {
    try {
        const token = req.header("token");

        if (!token) {
            return res.status(201).send({ success: false, message: "Please login....." })
        }
        if (token == undefined) {
            return res.status(201).send({ success: false, message: "Please login....." })
        }

        const tokenDetails = jwt.verify(token, process.env.JWT_SECRET_KEY);
        
        if (!tokenDetails) {
            return res.status(401).send({ success: false, message: "Please login." })
        }

        const userDetails = await User.findById(tokenDetails.id).select("-password");
        if (!userDetails) {
            return res.status(401).send({ success: false, message: "Please login first." })
        }

        req.userDetails = userDetails;
        next();
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            return res.status(401).send({ success: false, message: "Token expired. Please login again." });
        } else if (err.name === "JsonWebTokenError") {
            return res.status(401).send({ success: false, message: "Invalid token. Please login again." });
        } else {
            return res.status(500).send({ success: false, message: "Authentication failed." });
        }
    }
}

module.exports = protectRoute;