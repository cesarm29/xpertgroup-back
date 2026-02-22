import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import makeBreedsRouter from './controllers/breedsController';
import makeImagesRouter from './controllers/imagesController';
import makeUsersRouter from './controllers/usersController';
import CatApiService from './services/catApiService';
import UserService from './services/userService';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const catService = new CatApiService(process.env.CAT_API_KEY);
const userService = new UserService();

app.use('/breeds', makeBreedsRouter(catService));
app.use('/images', makeImagesRouter(catService));
app.use('/users', makeUsersRouter(userService));

// Swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3000;

async function start() {
  const mongoUri = process.env.MONGO_URI;
  if (mongoUri) {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
  } else {
    console.warn('MONGO_URI not set; skipping Mongo connect');
  }

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});

export default app;
