import express from 'express';
import stripeRouter from './stripeRouter.ts';
import webhookRouter from './webhookRouter.ts';

const rootRouter = express.Router();
rootRouter.use('/stripe', stripeRouter);
rootRouter.use('/webhook', webhookRouter);

export default rootRouter;

