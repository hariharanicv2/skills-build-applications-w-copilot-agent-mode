import { Router } from 'express';
export function createActivityRouter() {
    const router = Router();
    const activities = [
        { id: '1', type: 'run', durationMinutes: 30, points: 120 },
        { id: '2', type: 'strength', durationMinutes: 45, points: 150 },
    ];
    router.get('/', (_req, res) => {
        res.json(activities);
    });
    router.post('/', (req, res) => {
        const activity = { id: String(activities.length + 1), ...req.body };
        activities.push(activity);
        res.status(201).json(activity);
    });
    return router;
}
