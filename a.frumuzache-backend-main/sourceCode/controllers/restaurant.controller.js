const RestaurantService = require("../services/restaurant.service");
 // const DBService = require("../services/database.service");

const RestaurantController = {
    getRestaurants: async (req, res) => {
        const query = req.query;

        const restaurants = await RestaurantService.getAll(query);
        
        res.json(restaurants)
    },

    getRestaurantsById: async (req, res) => {
        const params = req.params;

        const restaurant = await RestaurantService.getByID(params);
        
        res.json(restaurant)
    },
}

module.exports = RestaurantController;
