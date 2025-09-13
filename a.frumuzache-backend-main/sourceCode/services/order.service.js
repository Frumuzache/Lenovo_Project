const { ObjectId, ReturnDocument } = require('mongodb');
const DatabaseService = require ('./database.service')

const Constants = { 
    collectionName: 'orders'
};

const OrderService = {
    getAll: async (query) => {
        let {limit, offset } = query;

        if(!limit){
            limit = 10;
        }

        if(!offset){
            offset = 0;
        }

        const ordersCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const orders = await ordersCollection.find({}).toArray();
        return orders;
    },

    getById: async (params) => {
        let id = params.id;

        const ordersCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const order = await ordersCollection.findOne( {_id: ObjectId.createFromHexString(id)} );

        return order;
    },

    create: async (orderData) => {
        const ordersCollection = await DatabaseService.goToCollection(Constants.collectionName);
        await ordersCollection.insertOne(orderData);

        return orderData;
    },

    delete: async (params) => {
        let id = params.id
        const ordersCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const result = await ordersCollection.deleteOne({_id: ObjectId.createFromHexString(id)});

        return result;
    },

    updateStatus: async (params, deliveryStatus) => {
        let id = params.id
        const ordersCollection = await DatabaseService.goToCollection(Constants.collectionName);

        const result = await ordersCollection.findOneAndUpdate
            ({_id: ObjectId.createFromHexString(id)}, 
            {$set: deliveryStatus},
            {returnDocument: 'after', projection: {_id: 0}})

        return result
    }
}

module.exports = OrderService