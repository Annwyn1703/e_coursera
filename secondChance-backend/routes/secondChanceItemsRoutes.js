const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { randomUUID } = require('crypto');
const { ObjectId } = require('mongodb');
const { connectToDatabase } = require('../models/db');
const authenticate = require('../middleware/authenticate');

const router = express.Router();
const directoryPath = path.join(__dirname, '../public/images/uploads');
fs.mkdirSync(directoryPath, { recursive: true });

const upload = multer({
    storage: multer.diskStorage({
        destination: directoryPath,
        filename: (req, file, cb) => cb(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const extensions = { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'], 'image/gif': ['.gif'], 'image/webp': ['.webp'] };
        cb(null, Boolean(extensions[file.mimetype]?.includes(path.extname(file.originalname).toLowerCase())));
    },
});

const itemsCollection = async () => (await connectToDatabase()).collection('secondChanceItems');
const parseAge = (value) => {
    const ageDays = Number(value);
    return Number.isFinite(ageDays) && ageDays >= 0 ? ageDays : null;
};

router.get('/', async (req, res, next) => {
    try {
        res.json(await (await itemsCollection()).find({}).toArray());
    } catch (error) {
        next(error);
    }
});

router.post('/', authenticate, upload.single('file'), async (req, res, next) => {
    let uploadedPath;
    try {
        if (!req.file) return res.status(400).json({ error: 'An image file is required' });
        uploadedPath = req.file.path;
        const name = String(req.body.name || '').trim();
        const ageDays = parseAge(req.body.age_days);
        if (!name || !req.body.category || !req.body.condition || ageDays === null) {
            await fs.promises.unlink(uploadedPath);
            return res.status(400).json({ error: 'Name, category, condition, and a valid age in days are required' });
        }

        const item = {
            id: new ObjectId().toString(),
            name,
            category: String(req.body.category).trim(),
            condition: String(req.body.condition).trim(),
            posted_by: req.user.sub,
            zipcode: String(req.body.zipcode || '').trim(),
            date_added: Math.floor(Date.now() / 1000),
            age_days: ageDays,
            age_years: Number((ageDays / 365).toFixed(2)),
            description: String(req.body.description || '').trim(),
            image: `/images/uploads/${req.file.filename}`,
            comments: [],
        };
        await (await itemsCollection()).insertOne(item);
        res.status(201).json(item);
    } catch (error) {
        if (uploadedPath) await fs.promises.unlink(uploadedPath).catch(() => {});
        next(error);
    }
});

router.get('/:id', async (req, res, next) => {
    try {
        const item = await (await itemsCollection()).findOne({ id: req.params.id });
        if (!item) return res.status(404).json({ error: 'Item not found' });
        res.json(item);
    } catch (error) {
        next(error);
    }
});

router.put('/:id', authenticate, async (req, res, next) => {
    try {
        const allowed = ['name', 'category', 'condition', 'zipcode', 'description'];
        const changes = Object.fromEntries(allowed.filter((key) => req.body[key] !== undefined).map((key) => [key, String(req.body[key]).trim()]));
        if (!Object.keys(changes).length) return res.status(400).json({ error: 'No editable fields provided' });
        const collection = await itemsCollection();
        const item = await collection.findOne({ id: req.params.id });
        if (!item) return res.status(404).json({ error: 'Item not found' });
        if (item.posted_by !== req.user.sub) return res.status(403).json({ error: 'You can only update your own items' });
        await collection.updateOne({ id: req.params.id }, { $set: changes });
        res.json({ ...item, ...changes });
    } catch (error) {
        next(error);
    }
});

router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        const collection = await itemsCollection();
        const item = await collection.findOne({ id: req.params.id });
        if (!item) return res.status(404).json({ error: 'Item not found' });
        if (item.posted_by !== req.user.sub) return res.status(403).json({ error: 'You can only delete your own items' });
        await collection.deleteOne({ id: req.params.id });
        if (item.image && item.image.startsWith('/images/')) {
            await fs.promises.unlink(path.join(directoryPath, path.basename(item.image))).catch(() => {});
        }
        res.status(200).json({ message: 'Item deleted' });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
