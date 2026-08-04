import { pathToFileURL } from 'node:url';
import { startServer } from './app.js';
export function getApiBaseUrl() {
    const codespaceName = process.env.CODESPACE_NAME;
    return codespaceName
        ? `https://${codespaceName}-8000.app.github.dev`
        : 'http://localhost:8000';
}
async function main() {
    try {
        const { server } = await startServer();
        const address = server.address();
        if (typeof address === 'object' && address) {
            const apiBaseUrl = getApiBaseUrl();
            console.log(`OctoFit API listening on port ${address.port}`);
            console.log(`API base URL: ${apiBaseUrl}`);
        }
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    void main();
}
