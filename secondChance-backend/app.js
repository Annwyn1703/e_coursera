require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const pinoHttp = require('pino-http');
const logger = require('./logger');
const { connectToDatabase } = require('./models/db');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(pinoHttp({ logger }));
app.use('/images', express.static(path.join(__dirname, 'public/images')));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/secondchance/items', require('./routes/secondChanceItemsRoutes'));
app.use('/api/secondchance/search', require('./routes/searchRoutes'));

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../secondChance-frontend/public/home.html')));

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    logger.error({ err }, 'Request failed');
    const status = err.status || (err.code === 'LIMIT_FILE_SIZE' ? 413 : 500);
    res.status(status).json({ error: status === 500 ? 'Internal Server Error' : err.message });
});

async function start() {
    await connectToDatabase();
    const port = Number(process.env.PORT || 3060);
    return app.listen(port, () => logger.info(`SecondChance API listening on ${port}`));
}

if (require.main === module) {
    start().catch((error) => {
        logger.error({ err: error }, 'Failed to start SecondChance API');
        process.exitCode = 1;
    });
}

module.exports = { app, start };
