import { Router } from 'express';
export function createUserRouter() {
    const router = Router();
    const users = [
        { id: '1', name: 'Maya', role: 'student' },
        { id: '2', name: 'Jordan', role: 'student' },
    ];
    router.get('/', (_req, res) => {
        res.json(users);
    });
    router.post('/', (req, res) => {
        const user = { id: String(users.length + 1), ...req.body };
        users.push(user);
        res.status(201).json(user);
    });
    return router;
}
