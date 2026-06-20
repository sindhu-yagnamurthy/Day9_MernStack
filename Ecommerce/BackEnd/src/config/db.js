const { MongoClient } = require('mongodb');

let db;

const connectToDB = async () => {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db(process.env.DB_NAME);
    console.log('Connected to MongoDB');
};

const getDB = () => {
    return db;
}

module.exports = { connectToDB, getDB };