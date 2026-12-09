const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { ObjectId } = require('mongodb');
const { connectToDatabase } = require('../models/db');
const authenticate = require('../middleware/authenticate');

const router = express.Router();
const usersCollection = async () => (await connectToDatabase()).collection('users');
const userName = (user) => [user.firstName, user.lastName].filter(Boolean).join(' ');

function makeToken(user) {
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required');
    return jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '2h' });
}

router.post('/register', async (req, res, next) => {
    try {
        const firstName = String(req.body.firstName || '').trim();
        const lastName = String(req.body.lastName || '').trim();
        const email = String(req.body.email || '').trim().toLowerCase();
        const password = String(req.body.password || '');
        if (!firstName || !lastName || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
            return res.status(400).json({ error: 'Provide first name, last name, a valid email, and a password of at least 8 characters' });
        }

        const users = await usersCollection();
        if (await users.findOne({ email })) return res.status(409).json({ error: 'Email is already registered' });

        const user = { firstName, lastName, email, password: await bcrypt.hash(password, 12), createdAt: new Date() };
        const result = await users.insertOne(user);
        user._id = result.insertedId;
        const name = userName(user);
        res.status(201).json({ authtoken: makeToken(user), email, userEmail: email, userName: name, name });
    } catch (error) {
        next(error);
    }
});

router.post('/login', async (req, res, next) => {
    try {
        const email = String(req.body.email || '').trim().toLowerCase();
        const user = await (await usersCollection()).findOne({ email });
        if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const name = userName(user);
        res.json({ authtoken: makeToken(user), email, userEmail: email, userName: name, name });
    } catch (error) {
        next(error);
    }
});

router.put('/update', authenticate, async (req, res, next) => {
    try {
        if (!ObjectId.isValid(req.user.sub)) return res.status(401).json({ error: 'Invalid token subject' });
        const name = String(req.body.name || '').trim();
        if (!name) return res.status(400).json({ error: 'Name is required' });
        const [firstName, ...lastNames] = name.split(/\s+/);
        const lastName = lastNames.join(' ');
        const result = await (await usersCollection()).findOneAndUpdate(
            { _id: new ObjectId(req.user.sub) },
            { $set: { firstName, lastName } },
            { returnDocument: 'after', projection: { password: 0 } }
        );
        if (!result) return res.status(404).json({ error: 'User not found' });
        res.json({ name: userName(result), email: result.email });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
