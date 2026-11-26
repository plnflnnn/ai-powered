import { llmClient } from '../llm/client';
import { conversationRepository } from '../repositories/conversation.repository';
import fs from 'fs';
import path from 'path';
import template from '../llm/prompts/chat.txt';

const parkInfo = fs.readFileSync(
   path.join(__dirname, '..', 'llm', 'prompts', 'WonderWorld.md'),
   'utf-8'
);
const instructions = template.replace('{{parkInfo}}', parkInfo);

type ChatResponse = {
   id: string;
   message: string;
};

//Public interface
//Laeky abstraction
export const chatService = {
   async sendMessage(
      prompt: string,
      conversationId: string
   ): Promise<ChatResponse> {
      const response = await llmClient.generateText({
         model: 'gpt-6-luna',
         prompt,
         instructions,
         reasoning: { effort: 'none' },
         maxTokens: 500,
         previousResponseId:
            conversationRepository.getConversation(conversationId),
      });

      conversationRepository.setConversation(conversationId, response.id);

      return {
         id: response.id,
         message: response.text,
      };
   },
};
