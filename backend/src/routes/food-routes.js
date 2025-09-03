const express = require('express');
const addFood = require('../controllers/products/addFood');
const protectRoute = require('../middleware/protect_route');
const getFood = require('../controllers/products/getFood');
const deleteFood = require('../controllers/products/deleteFood');

const { searchFood, searchByType, searchByCategory } = require('../controllers/products/seachFood');
const getHomeFood = require('../controllers/products/getHomeFoods');
// const searchByType = require('../controllers/products/seachFood');
// const searchByCategory = require('../controllers/products/seachFood');


const router = express.Router();

router.post('/addfood',protectRoute,addFood);
router.get('/getfoods',getFood);
router.get('/gethomefoods',getHomeFood);

router.get('/searchfood/:query',searchFood);
router.get('/searchfood/category/:query',searchByCategory);
router.get('/searchfood/type/:query',searchByType);

router.delete('/deletefood/:id',protectRoute,deleteFood);

module.exports = router;