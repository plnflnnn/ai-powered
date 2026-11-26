import express from 'express';
import type { Request, Response } from 'express';
import { chatController } from './controllers/chat.controller';
import { reviewController } from './controllers/review.controller';
const router = express.Router();

router.post('/chat', chatController.sendMessage);

router.use(express.json());
const port = process.env.PORT || 3000;

router.get('/', (req: Request, res: Response) => {
   res.send('Hello World');
});

router.post('/api/chat', chatController.sendMessage);

router.get('/api/products/:id/reviews', reviewController.getReviews);
router.post(
   '/api/products/:id/reviews/summarize',
   reviewController.summarizeReviews
);

export default router;
