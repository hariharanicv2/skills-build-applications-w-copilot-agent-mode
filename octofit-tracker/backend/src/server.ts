import { startServer } from './app.js';

void startServer()
  .then(({ server }) => {
    const address = server.address();
    if (typeof address === 'object' && address) {
      console.log(`OctoFit API listening on port ${address.port}`);
    }
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
