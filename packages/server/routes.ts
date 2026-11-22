import express from 'express';
import type { Request, Response } from 'express';
import { chatController } from './controllers/chat.controller';

const router = express.Router();

router.post('/chat', chatController.sendMessage);

router.use(express.json());
const port = process.env.PORT || 3000;

router.get('/', (req: Request, res: Response) => {
   res.send('Hello World');
});

router.post('/api/chat', chatController.sendMessage);

export default router;
