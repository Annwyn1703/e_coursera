require('dotenv').config();
const { MongoClient } = require('mongodb');

let client;
let dbInstance;

async function connectToDatabase() {
    if (dbInstance) return dbInstance;
    if (!process.env.MONGO_URL) throw new Error('MONGO_URL is required');

    const nextClient = new MongoClient(process.env.MONGO_URL);
    await nextClient.connect();
    client = nextClient;
    dbInstance = client.db(process.env.MONGO_DB || 'secondChance');
    return dbInstance;
}

async function closeDatabase() {
    if (client) await client.close();
    client = undefined;
    dbInstance = undefined;
}

module.exports = { connectToDatabase, closeDatabase };
