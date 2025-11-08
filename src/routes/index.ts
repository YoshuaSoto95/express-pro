import { Router } from 'express';
import { healthRouter } from './health';

export const api = Router();

api.use('/health', healthRouter);
// Aquí luego: api.use('/auth', authRouter), api.use('/users', usersRouter), etc.
