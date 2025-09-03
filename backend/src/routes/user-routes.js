const express = require('express');

const signup = require('../controllers/authusers/signup');
const login = require('../controllers/authusers/login');
const protectRoute = require('../middleware/protect_route');
const getUser = require('../controllers/authusers/getuser');


const router = express.Router();

// http://localhost:5001/api/auth/...

router.post('/signup',signup)
router.post('/login',login)
router.get('/getuser',protectRoute,getUser)

// router.post('/logout',protectRoute,logout);


// router.put('/setavatar',protectRoute,setAvatar);

// for getting all users
// router.get('/getalluser',protectRoute,getAllUser);

// for getting all freinds
// router.post('/addfriend',protectRoute,addFriend);
// router.get('/getfriends',protectRoute,getFriend);

module.exports = router;