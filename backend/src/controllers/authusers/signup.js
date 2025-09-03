const bcryptjs = require('bcryptjs');

// files importing
const User = require('../../database/models/usermodel');
const Cart = require('../../database/models/cartmodel');
const generateToken = require('../../helpers/token');


const signup = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        if (!username || !email || !password) {
            return res.status(401).send({
                success: false,
                message: "Please fill all the field."
            })
        }
        if (username.length < 3 || username.length > 16) {
            return res.status(401).send({
                success: false,
                message: "Username length should be atleast 3 & maximum 16."
            })
        }
        if (password.length < 4) {
            return res.status(401).send({
                success: false,
                message: "Password length should be more than 4."
            })
        }
        const sameEmailUser = await User.findOne({ email });
        if (sameEmailUser) {
            return res.status(401).send({
                success: false,
                message: "Email is already in use.",
            })
        }

        //hashing password
        const salt = await bcryptjs.genSalt(10);
        const hashPassword = await bcryptjs.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashPassword,
            role: "General"
        })

        if (newUser) {
            const token = await generateToken(newUser._id, res);
            const data = await newUser.save();

            // creating cart
            let cart = new Cart({
                customer: data._id,
                items: [],
                totalPrice:0
            })
            cart = await cart.save();

            return res.status(201).send(
                {
                    success: true,
                    message: "successfully registered.",
                    data,
                    authtoken: token
                }
            )
        }



        else {
            return res.status(501).send({
                success: false,
                message: "Some internal error occured.",
            })
        }
    }
    catch (err) {
        return res.status(501).send({
            success: false,
            message: "Some internal error occured.",
            data: err
        })
    }

}

module.exports = signup;