import { Router } from 'express';
export function createLeaderboardRouter() {
    const router = Router();
    const leaderboard = [
        { id: '1', name: 'Aqua Hawks', points: 480 },
        { id: '2', name: 'Solar Striders', points: 430 },
        { id: '3', name: 'North Stars', points: 410 },
    ];
    router.get('/', (_req, res) => {
        res.json(leaderboard);
    });
    return router;
}
