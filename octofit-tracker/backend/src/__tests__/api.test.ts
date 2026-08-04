import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';

function startTestServer() {
  const app = createApp();
  return new Promise<{ server: any; port: number }>((resolve) => {
    const server = app.listen(0, () => {
      const address = server.address();
      if (typeof address === 'object' && address) {
        resolve({ server, port: address.port });
      }
    });
  });
}

test('health endpoint responds with ok', async () => {
  const { server, port } = await startTestServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, 'ok');
  } finally {
    server.close();
  }
});

test('users endpoint returns a list', async () => {
  const { server, port } = await startTestServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/users`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body));
  } finally {
    server.close();
  }
});
