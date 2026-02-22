import { Router } from 'express';
import CatApiService from '../services/catApiService';

export default function makeBreedsRouter(catService: CatApiService) {
  const router = Router();

  router.get('/', async (req, res) => {
    const breeds = await catService.getBreeds();
    res.json(breeds);
  });

  router.get('/:breed_id', async (req, res) => {
    const { breed_id } = req.params;
    const breeds = await catService.getBreeds();
    const match = breeds.find((b: any) => b.id === breed_id);
    if (!match) return res.status(404).json({ message: 'Breed not found' });
    res.json(match);
  });

  router.get('/search', async (req, res) => {
    const q = String(req.query.q || '');
    const results = await catService.searchBreeds(q);
    res.json(results);
  });

  return router;
}
