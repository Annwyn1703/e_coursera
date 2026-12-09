require('dotenv').config();
const express = require('express');
const natural = require('natural');
const logger = require('./logger');

const app = express();
app.use(express.json({ limit: '32kb' }));
const analyzer = new natural.SentimentAnalyzer('English', natural.PorterStemmer, 'afinn');

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.post('/sentiment', (req, res) => {
    const sentence = typeof req.body.sentence === 'string' ? req.body.sentence.trim() : '';
    if (!sentence) return res.status(400).json({ error: 'No sentence provided' });
    if (sentence.length > 5000) return res.status(413).json({ error: 'Sentence is too long' });

    try {
        const sentimentScore = analyzer.getSentiment(sentence.split(/\s+/));
        const sentiment = sentimentScore > 0 ? 'positive' : sentimentScore < 0 ? 'negative' : 'neutral';
        logger.info(`Sentiment analysis result: ${sentimentScore}`);
        res.json({ sentimentScore, sentiment });
    } catch (error) {
        logger.error({ err: error }, 'Error performing sentiment analysis');
        res.status(500).json({ message: 'Error performing sentiment analysis' });
    }
});

if (require.main === module) {
    const port = Number(process.env.PORT || 3061);
    app.listen(port, () => logger.info(`Sentiment service listening on ${port}`));
}

module.exports = app;
