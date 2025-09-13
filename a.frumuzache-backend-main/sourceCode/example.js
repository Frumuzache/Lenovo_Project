/*
 * Requires the MongoDB Node.js Driver
 * https://mongodb.github.io/node-mongodb-native
 */

const {MongoClient} = require('mongodb')


const test = async () => {
    const filter = {};
    const client = await MongoClient.connect(
   process.env.MONMONGO_CONNECTION_STRING
    );

    const coll = client.db('sample_mflix').collection('comments');
    const cursor = coll.find(filter);

    const result = await cursor.toArray();
    await client.close();

    console.log(result)
    return result 
}

test()