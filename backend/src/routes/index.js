import express from 'express';
import stripeRouter from './stripeRouter.js';
import webhookRouter from './webhookRouter.js';

const rootRouter = express.Router();
rootRouter.use('/stripe', stripeRouter);
rootRouter.use('/webhook', webhookRouter);

export default rootRouter;

