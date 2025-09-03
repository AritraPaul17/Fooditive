const jwt = require('jsonwebtoken');

const generateToken = async (id,res)=>{

    const token = jwt.sign({id}, process.env.JWT_SECRET_KEY,{
        expiresIn:"15d"
    })
    return token;
}
module.exports = generateToken;