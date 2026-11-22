import type { Request, Response } from 'express';
import { chatService } from '../services/chat.service';
import { z } from 'zod';

//Implementation detail
const chatSchema = z.object({
   prompt: z
      .string()
      .min(1, 'Prompt is required')
      .max(1000, 'Prompt must be less than 1000 characters'),
   conversationId: z.string().uuid(),
});

//Public interface
export const chatController = {
   async sendMessage(req: Request, res: Response) {
      try {
         const { prompt, conversationId } = req.body;

         const parsed = chatSchema.safeParse(req.body);
         if (!parsed.success) {
            res.status(400).json({ error: parsed.error.message });
            return;
         }

         const response = await chatService.sendMessage(prompt, conversationId);
         res.json({ message: response.message });
      } catch (error) {
         console.error(error);
         res.status(500).json({ error: 'Failed to generate a response' });
      }
   },
};
