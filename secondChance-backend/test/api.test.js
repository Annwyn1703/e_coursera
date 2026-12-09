process.env.JWT_SECRET = 'test-only-secret-123456789';

const { ObjectId } = require('mongodb');
const jwt = require('jsonwebtoken');
const sinon = require('sinon');
const request = require('supertest');
const dbModule = require('../models/db');

const items = new Map();
const users = new Map();
const itemCollection = {
    find: (query = {}) => ({ toArray: async () => [...items.values()].filter((item) => Object.entries(query).every(([key, value]) => {
        if (value && value.$regex) return new RegExp(value.$regex, value.$options).test(item[key]);
        if (value && value.$lte !== undefined) return item[key] <= value.$lte;
        return item[key] === value;
    })) }),
    findOne: async (query) => items.get(query.id) || null,
    insertOne: async (item) => { items.set(item.id, item); return { insertedId: item.id }; },
    updateOne: async (query, update) => { items.set(query.id, { ...items.get(query.id), ...update.$set }); return { modifiedCount: 1 }; },
    deleteOne: async (query) => ({ deletedCount: items.delete(query.id) ? 1 : 0 }),
};
const userCollection = {
    findOne: async (query) => [...users.values()].find((user) => user.email === query.email || user._id.toString() === query._id?.toString()) || null,
    insertOne: async (user) => { user._id = new ObjectId(); users.set(user._id.toString(), user); return { insertedId: user._id }; },
    findOneAndUpdate: async (query, update) => {
        const user = users.get(query._id.toString());
        if (!user) return null;
        Object.assign(user, update.$set);
        return user;
    },
};

sinon.stub(dbModule, 'connectToDatabase').resolves({ collection: (name) => name === 'users' ? userCollection : itemCollection });
const { app } = require('../app');
let server;
let api;

before((done) => {
    server = app.listen(0, '127.0.0.1', () => {
        api = request(server);
        done();
    });
});

after((done) => server.close(done));

describe('SecondChance API', () => {
    beforeEach(() => { items.clear(); users.clear(); });

    it('lists items, fetches by ID, and filters by category', async () => {
        items.set('one', { id: 'one', name: 'Desk', category: 'Office', age_years: 2 });
        items.set('two', { id: 'two', name: 'Lamp', category: 'Living', age_years: 1 });
        const list = await api.get('/api/secondchance/items').expect(200);
        expect(list.body).to.have.length(2);
        await api.get('/api/secondchance/items/one').expect(200).expect(({ body }) => expect(body.name).to.equal('Desk'));
        await api.get('/api/secondchance/search?category=Office').expect(200).expect(({ body }) => expect(body.map((item) => item.id)).to.deep.equal(['one']));
        await api.get('/api/secondchance/items/missing').expect(404);
    });

    it('registers, logs in, and updates a profile using a signed JWT', async () => {
        const registration = await api.post('/api/auth/register').send({ firstName: 'Casey', lastName: 'Jones', email: 'CASEY@example.com', password: 'correct horse battery' }).expect(201);
        expect(registration.body.authtoken).to.be.a('string');
        const login = await api.post('/api/auth/login').send({ email: 'casey@example.com', password: 'correct horse battery' }).expect(200);
        const update = await api.put('/api/auth/update').set('Authorization', `Bearer ${login.body.authtoken}`).send({ name: 'Casey Lee' }).expect(200);
        expect(update.body.name).to.equal('Casey Lee');
        await api.post('/api/auth/login').send({ email: 'casey@example.com', password: 'wrong password' }).expect(401);
    });

    it('requires authentication for upload and deletes only the authenticated owner item', async () => {
        await api.post('/api/secondchance/items').expect(401);
        const subject = new ObjectId().toString();
        const token = jwt.sign({ sub: subject }, process.env.JWT_SECRET);
        const created = await api.post('/api/secondchance/items').set('Authorization', `Bearer ${token}`)
            .field('name', 'Test chair').field('category', 'Office').field('condition', 'Like New').field('zipcode', '10001').field('age_days', '12')
            .attach('file', Buffer.from('test image bytes'), { filename: 'chair.png', contentType: 'image/png' }).expect(201);
        expect(created.body.image).to.match(/^\/images\/uploads\/[a-f0-9-]+\.png$/);
        await api.delete(`/api/secondchance/items/${created.body.id}`).set('Authorization', `Bearer ${token}`).expect(200);
        expect(items.has(created.body.id)).to.equal(false);
    });
});

const { expect } = require('chai');
