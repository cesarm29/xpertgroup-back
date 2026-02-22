import { Router } from 'express';
import CatApiService from '../services/catApiService';

export default function makeImagesRouter(catService: CatApiService) {
  const router = Router();

  router.get('/bybreed', async (req, res) => {
    const breed_id = String(req.query.breed_id || '');
    if (!breed_id) return res.status(400).json({ message: 'breed_id required' });
    const images = await catService.getImagesByBreed(breed_id);
    res.json(images);
  });

  return router;
}
