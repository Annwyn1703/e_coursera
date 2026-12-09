require('dotenv').config();
const { MongoClient } = require('mongodb');

let connectedClient;
let dbInstance;

async function connectToDatabase() {
    if (dbInstance) return dbInstance;
    if (!process.env.MONGO_URL) throw new Error('MONGO_URL is required');

    const client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
    connectedClient = client;
    dbInstance = client.db(process.env.MONGO_DB || 'secondChance');
    return dbInstance;
}

async function closeDatabase() {
    if (connectedClient) await connectedClient.close();
    connectedClient = undefined;
    dbInstance = undefined;
}

module.exports = { connectToDatabase, closeDatabase };
