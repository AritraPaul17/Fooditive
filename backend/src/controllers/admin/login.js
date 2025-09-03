const bcryptjs = require('bcryptjs');

// files importing
const generateToken = require('../../helpers/token');
const Admin = require('../../database/models/adminmodel');

const login = async (req,res)=>{
    const {email,password} = req.body;
    try{
        if(!email || !password){
            return res.status(401).send({
                success:false,
                message:"Please fill all the field."
            })
        }
        //finding user
        const admin = await Admin.findOne({email});
        if(!admin){
            return res.status(401).send({
                success: false,
                message:"Incorrect Email / Password.",
            })
        }
        //matching password
        const checkPassword = await bcryptjs.compare(password, admin.password);
        if (!checkPassword) {
            return res.status(401).send({
                success: false,
                message: "Incorrect Email / Password."
            })
        }
        
        const token = await generateToken(user._id,res);
        
        return res.status(201).send(
            {
                success: true,
                message:"successfully logged in.",
                data:admin,
                authtoken:token
            }
        )
    }
    catch(err){
        return res.status(501).send({
            success: false,
            message:err.message,
            data:err
        })
    }
}

module.exports = login;