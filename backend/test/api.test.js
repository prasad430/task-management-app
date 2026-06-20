/**
 * Lightweight integration test for the CRUD endpoints.
 * Uses Node's built-in http + assert (no extra test framework needed).
 * Run with:  npm test   (server is imported, started on a test port)
 */

const assert = require('assert');
const http = require('http');

const app = require('../server');

const server = app.listen(0); // random free port
const PORT = server.address().port;
const BASE = `http://127.0.0.1:${PORT}`;

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(
      `${BASE}${path}`,
      {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('end', () =>
          resolve({ status: res.statusCode, body: raw ? JSON.parse(raw) : null })
        );
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  try {
    // GET /tasks
    let res = await request('GET', '/tasks');
    assert.strictEqual(res.status, 200, 'GET /tasks should return 200');
    assert.ok(Array.isArray(res.body), 'GET /tasks should return an array');
    console.log('✓ GET /tasks');

    // POST /tasks
    res = await request('POST', '/tasks', {
      title: 'Test task',
      description: 'created by test',
      priority: 'high',
    });
    assert.strictEqual(res.status, 201, 'POST /tasks should return 201');
    assert.strictEqual(res.body.title, 'Test task');
    assert.strictEqual(res.body.completed, false);
    const id = res.body.id;
    console.log('✓ POST /tasks');

    // POST validation error
    res = await request('POST', '/tasks', { title: '' });
    assert.strictEqual(res.status, 400, 'POST with empty title should return 400');
    console.log('✓ POST /tasks validation');

    // PUT /tasks/:id
    res = await request('PUT', `/tasks/${id}`, { completed: true });
    assert.strictEqual(res.status, 200, 'PUT /tasks/:id should return 200');
    assert.strictEqual(res.body.completed, true);
    console.log('✓ PUT /tasks/:id');

    // GET /tasks/:id
    res = await request('GET', `/tasks/${id}`);
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.id, id);
    console.log('✓ GET /tasks/:id');

    // DELETE /tasks/:id
    res = await request('DELETE', `/tasks/${id}`);
    assert.strictEqual(res.status, 200, 'DELETE /tasks/:id should return 200');
    console.log('✓ DELETE /tasks/:id');

    // 404 after delete
    res = await request('GET', `/tasks/${id}`);
    assert.strictEqual(res.status, 404, 'GET deleted task should return 404');
    console.log('✓ 404 after delete');

    console.log('\nAll API tests passed ✅');
    server.close();
    process.exit(0);
  } catch (err) {
    console.error('\n❌ Test failed:', err.message);
    server.close();
    process.exit(1);
  }
})();
