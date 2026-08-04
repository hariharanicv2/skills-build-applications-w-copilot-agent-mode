import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';
import { getApiBaseUrl } from '../server.js';
function startTestServer() {
    const app = createApp();
    return new Promise((resolve) => {
        const server = app.listen(0, () => {
            const address = server.address();
            if (typeof address === 'object' && address) {
                resolve({ server, port: address.port });
            }
        });
    });
}
test('returns a Codespaces API URL when CODESPACE_NAME is set', () => {
    process.env.CODESPACE_NAME = 'octofit-demo';
    try {
        assert.equal(getApiBaseUrl(), 'https://octofit-demo-8000.app.github.dev');
    }
    finally {
        delete process.env.CODESPACE_NAME;
    }
});
test('falls back to localhost when CODESPACE_NAME is not set', () => {
    const originalValue = process.env.CODESPACE_NAME;
    delete process.env.CODESPACE_NAME;
    try {
        assert.equal(getApiBaseUrl(), 'http://localhost:8000');
    }
    finally {
        if (originalValue === undefined) {
            delete process.env.CODESPACE_NAME;
        }
        else {
            process.env.CODESPACE_NAME = originalValue;
        }
    }
});
test('health endpoint responds with ok', async () => {
    const { server, port } = await startTestServer();
    try {
        const response = await fetch(`http://127.0.0.1:${port}/api/health`);
        const body = await response.json();
        assert.equal(response.status, 200);
        assert.equal(body.status, 'ok');
    }
    finally {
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
    }
    finally {
        server.close();
    }
});
