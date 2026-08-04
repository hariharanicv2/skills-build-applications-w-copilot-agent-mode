import { Router } from 'express';
export function createWorkoutRouter() {
    const router = Router();
    const workouts = [
        { id: '1', title: 'Morning run', intensity: 'moderate' },
        { id: '2', title: 'Core circuit', intensity: 'high' },
    ];
    router.get('/', (_req, res) => {
        res.json(workouts);
    });
    router.post('/', (req, res) => {
        const workout = { id: String(workouts.length + 1), ...req.body };
        workouts.push(workout);
        res.status(201).json(workout);
    });
    return router;
}
