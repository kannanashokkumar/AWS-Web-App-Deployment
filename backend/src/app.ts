import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { healthRouter } from './routes/health';
import { stageOverviewRouter } from './routes/stages';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.frontendUrl, credentials: true }));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Routes
app.use('/api/health', healthRouter);
app.use('/api/stages', stageOverviewRouter);

// Future stage route mounts:
// Stage 2: app.use('/api/auth', authRouter);
// Stage 3: app.use('/api/users', userRouter);
// Stage 4-6: app.use('/api/properties', propertyRouter);
// Stage 5: app.use('/api/offers', offerRouter);
// Stage 6: app.use('/api/rentals', rentalRouter);
// Stage 8: app.use('/api/verifications', verificationRouter);
// Stage 9: app.use('/api/messages', messageRouter);
// Stage 10: app.use('/api/payments', paymentRouter);
// Stage 11: app.use('/api/admin', adminRouter);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({
    error: env.nodeEnv === 'production' ? 'Internal server error' : err.message,
  });
});
