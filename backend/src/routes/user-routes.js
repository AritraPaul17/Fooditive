const express = require('express');

const signup = require('../controllers/authusers/signup');
const login = require('../controllers/authusers/login');
const protectRoute = require('../middleware/protect_route');
const getUser = require('../controllers/authusers/getUser');


const router = express.Router();

// http://localhost:5001/api/auth/...

router.post('/signup',signup)
router.post('/login',login)
router.get('/getuser',protectRoute,getUser)


module.exports = router;