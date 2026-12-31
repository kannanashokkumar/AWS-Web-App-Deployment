import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'property-platform-api',
    stage: 1,
    timestamp: new Date().toISOString(),
  });
});
