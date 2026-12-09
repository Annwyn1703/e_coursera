const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const app = require('../index');

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, '127.0.0.1');
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));

test('returns sentiment for a sentence and rejects missing input', async () => {
    const positive = await fetch(`${baseUrl}/sentiment`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sentence: 'This is a wonderful and excellent item' }) });
    assert.equal(positive.status, 200);
    assert.equal((await positive.json()).sentiment, 'positive');

    const missing = await fetch(`${baseUrl}/sentiment`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sentence: ' ' }) });
    assert.equal(missing.status, 400);
});
