const DatabaseService = require ('./database.service')

const Constants = { 
    collectionName: 'restaurants'
};

const RestaurantService = {
    getAll: async (query) => {
        let {limit, offset } = query;

        if(!limit){
            limit = 10;
        }

        if(!offset){
            offset = 0;
        }

        const restaurantsCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const restaurants = await restaurantsCollection.find({}, { projection: { _id: 0 }, limit: parseInt(limit), skip: parseInt(limit) * parseInt(offset) }).toArray();
        return restaurants;
    },

    getByID: async(params) => {
        let id = params.id;

        const restaurantsCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const restaurant = await restaurantsCollection.findOne( {id: parseInt(id)} );

        return restaurant;
    }
}

module.exports = RestaurantService