const express = require('express');
const router = express.Router();

const RestaurantController = require('../controllers/restaurant.controller')

router.get('/', RestaurantController.getRestaurants);
router.get('/:id', RestaurantController.getRestaurantsById);

module.exports = router;
