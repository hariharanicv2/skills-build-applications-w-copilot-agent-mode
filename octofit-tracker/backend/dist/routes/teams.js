import { Router } from 'express';
export function createTeamRouter() {
    const router = Router();
    const teams = [
        { id: '1', name: 'Aqua Hawks', points: 480 },
        { id: '2', name: 'Solar Striders', points: 430 },
    ];
    router.get('/', (_req, res) => {
        res.json(teams);
    });
    router.post('/', (req, res) => {
        const team = { id: String(teams.length + 1), ...req.body };
        teams.push(team);
        res.status(201).json(team);
    });
    return router;
}
