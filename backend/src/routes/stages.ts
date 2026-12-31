import { Router } from 'express';

export const stageOverviewRouter = Router();

const stages = [
  { stage: 1, name: 'Project setup', status: 'completed' },
  { stage: 2, name: 'Authentication', status: 'planned' },
  { stage: 3, name: 'User management', status: 'planned' },
  { stage: 4, name: 'Property management', status: 'planned' },
  { stage: 5, name: 'Buying and selling', status: 'planned' },
  { stage: 6, name: 'Rental management', status: 'planned' },
  { stage: 7, name: 'Search and discovery', status: 'planned' },
  { stage: 8, name: 'Verification', status: 'planned' },
  { stage: 9, name: 'Communication', status: 'planned' },
  { stage: 10, name: 'Payments', status: 'planned' },
  { stage: 11, name: 'Admin and reports', status: 'planned' },
  { stage: 12, name: 'Testing and deployment', status: 'planned' },
];

stageOverviewRouter.get('/', (_req, res) => {
  res.json({ stages });
});
