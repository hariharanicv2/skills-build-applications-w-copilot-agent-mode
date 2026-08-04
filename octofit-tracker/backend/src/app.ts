import cors from 'cors';
import dotenv from 'dotenv';
import express, { type Express } from 'express';
import { connectToDatabase } from './config/database.js';
import { createUserRouter } from './routes/users.js';
import { createTeamRouter } from './routes/teams.js';
import { createActivityRouter } from './routes/activities.js';
import { createLeaderboardRouter } from './routes/leaderboard.js';
import { createWorkoutRouter } from './routes/workouts.js';

dotenv.config();

export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend' });
  });

  app.get('/api', (_req, res) => {
    res.json({ message: 'OctoFit Tracker API is ready.' });
  });

  app.use('/api/users', createUserRouter());
  app.use('/api/teams', createTeamRouter());
  app.use('/api/activities', createActivityRouter());
  app.use('/api/leaderboard', createLeaderboardRouter());
  app.use('/api/workouts', createWorkoutRouter());

  return app;
}

export async function startServer() {
  const app = createApp();
  const port = Number(process.env.PORT ?? 8000);

  await connectToDatabase();

  return new Promise<{ app: Express; server: any }>((resolve) => {
    const server = app.listen(port, () => {
      resolve({ app, server });
    });
  });
}
