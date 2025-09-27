import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './utils/db.js';
import petsRouter from './routes/pets.js';
import { notFound, errorHandler } from './middlewares/error.js';

dotenv.config();

const app = express();

// Basic security + logging + JSON parsing
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('tiny'));

// Health check
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// Routes
app.use('/pets', petsRouter);

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);

// Start server only after DB connects
const PORT = process.env.PORT || 8080;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`PetYosa API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });

export default app;
