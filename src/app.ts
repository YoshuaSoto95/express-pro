import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { api } from './routes';
import { errorHandler } from './middlewares/error.middleware';
import { notFound } from './middlewares/notfound.middleware';

export function createApp() {
  const app = express();

  // Middlewares esenciales
  app.use(helmet());
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '1mb' }));

  // Rate limiting básico
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      max: 100,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  // Rutas
  app.use('/api', api);

  // 404 y errores
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
