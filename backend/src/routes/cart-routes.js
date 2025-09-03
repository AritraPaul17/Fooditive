const express = require('express');
const addCart = require('../controllers/cart/addcart');
const protectRoute = require('../middleware/protect_route');
const getCart = require('../controllers/cart/getcart');
const deleteCart = require('../controllers/cart/deletecart');
const updateCart = require('../controllers/cart/updatecart');


const router = express.Router();


router.post('/addcart',protectRoute,addCart);
router.get('/getcart',protectRoute,getCart);
router.put('/deletecart/:id',protectRoute,deleteCart);
router.put('/updatecart',protectRoute,updateCart);

module.exports = router;