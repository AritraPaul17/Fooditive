const express = require('express');
const protectRoute = require('../middleware/protect_route');
const placeOrder = require('../controllers/order/placeorder');
const getOrder = require('../controllers/order/getorder');
const updateOrder = require('../controllers/order/updateorder');
const getUserOrder = require('../controllers/order/getuserorder');

const router = express.Router();

router.post('/placeorder',protectRoute,placeOrder);
router.get('/getorder',protectRoute,getOrder);
router.get('/getuserorder',protectRoute,getUserOrder);
router.post('/updateorder/:id',protectRoute,updateOrder);

module.exports = router;