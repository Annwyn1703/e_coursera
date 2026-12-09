require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const { MongoClient } = require('mongodb');
const { docs } = require('./secondChanceItems.json');

async function loadData() {
    if (!process.env.MONGO_URL) throw new Error('MONGO_URL is required');
    const client = new MongoClient(process.env.MONGO_URL);
    const dbName = process.env.MONGO_DB || 'secondChance';
    const collectionName = process.env.MONGO_COLLECTION || 'secondChanceItems';

    try {
        await client.connect();
        const collection = client.db(dbName).collection(collectionName);
        const existing = await collection.distinct('id', { id: { $in: docs.map((item) => item.id) } });
        const existingIds = new Set(existing);
        const missing = docs.filter((item) => !existingIds.has(item.id));
        if (missing.length) await collection.insertMany(missing);
        const count = await collection.countDocuments();
        console.log(`Import complete. Inserted ${missing.length} of ${docs.length} seed documents; collection count: ${count}.`);
        return { insertedCount: missing.length, seedCount: docs.length, collectionCount: count };
    } finally {
        await client.close();
    }
}

if (require.main === module) {
    loadData().catch((error) => {
        console.error('MongoDB import failed:', error.message);
        process.exitCode = 1;
    });
}

module.exports = { loadData };
