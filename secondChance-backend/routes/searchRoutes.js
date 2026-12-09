const express = require('express');
const { connectToDatabase } = require('../models/db');

const router = express.Router();
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res, next) => {
    try {
        const query = {};
        const name = String(req.query.name || '').trim();
        const category = String(req.query.category || '').trim();
        const condition = String(req.query.condition || '').trim();
        if (name) query.name = { $regex: escapeRegex(name), $options: 'i' };
        if (category) query.category = category;
        if (condition) query.condition = condition;
        if (req.query.age_years !== undefined && req.query.age_years !== '') {
            const ageYears = Number(req.query.age_years);
            if (!Number.isFinite(ageYears) || ageYears < 0) return res.status(400).json({ error: 'age_years must be a non-negative number' });
            query.age_years = { $lte: ageYears };
        }

        const db = await connectToDatabase();
        res.json(await db.collection('secondChanceItems').find(query).toArray());
    } catch (error) {
        next(error);
    }
});

module.exports = router;
