import express from 'express';
import rootRouter from './routes/index.js';

const app = express();
const PATH = '/api/v0';

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(PATH, rootRouter);
app.use(express.json());


export default app;
