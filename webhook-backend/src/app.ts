import Express from 'express';
import type { Request, Response } from 'express';

const app = Express();

app.use(Express.json());

app.get('/', (_, res:Response) => {
    res.json("Server is live!");
})

app.post('/webhook', (req:Request, res:Response) => {
    res.json("Ejecutado correctamente el webhook");
})

export default app;
