import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { logger } from '../libs/logger';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: 'ValidationError', details: err.flatten() });
  }
  const msg = err instanceof Error ? err.message : 'Unknown error';
  logger.error({ err }, 'Unhandled error');
  return res.status(500).json({ error: 'InternalServerError', message: msg });
}
