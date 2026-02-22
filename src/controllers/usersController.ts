import { Router } from 'express';
import UserService from '../services/userService';
import auth from '../middleware/auth';

export default function makeUsersRouter(userService: UserService) {
  const router = Router();

  router.post('/login', async (req, res) => {
    const { email, password } = req.body as any;
    if (!email || !password) return res.status(400).json({ message: 'email and password required' });
    const result = await userService.login(String(email), String(password));
    if (!result) return res.status(401).json({ message: 'Invalid credentials' });
    res.json(result);
  });

  router.post('/register', async (req, res) => {
    const { email, password, name } = req.body as any;
    if (!email || !password) return res.status(400).json({ message: 'email and password required' });
    try {
      const result = await userService.register({ email: String(email), password: String(password), name: String(name || '') });
      res.status(201).json(result);
    } catch (err: any) {
      return res.status(400).json({ message: err.message || 'Error' });
    }
  });

  router.get('/', auth, async (req, res) => {
    const users = await userService.list();
    res.json(users);
  });

  router.get('/:id', auth, async (req, res) => {
    const { id } = req.params;
    const user = await userService.getById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  });

  router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
      const updated = await userService.update(id, req.body as any);
      res.json(updated);
    } catch (err: any) {
      if (err.message === 'Not found') return res.status(404).json({ message: 'User not found' });
      res.status(400).json({ message: err.message || 'Error' });
    }
  });

  router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
      const ok = await userService.delete(id);
      if (!ok) return res.status(404).json({ message: 'User not found' });
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: 'Error' });
    }
  });

  return router;
}
