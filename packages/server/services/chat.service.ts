import OpenAi from 'openai';
import { conversationRepository } from '../repositories/conversation.repository';

//Implementation detail
const client = new OpenAi({
   apiKey: process.env.OPENAI_API_KEY,
});

type ChatPesponse = {
   id: string;
   message: string;
};

//Public interface
//Laeky abstraction
export const chatService = {
   async sendMessage(
      prompt: string,
      conversationId: string
   ): Promise<ChatPesponse> {
      const response = await client.responses.create({
         model: 'gpt-6-luna',
         input: prompt,
         reasoning: { effort: 'none' },
         max_output_tokens: 500,
         previous_response_id:
            conversationRepository.getConversation(conversationId),
      });
      conversationRepository.setConversation(conversationId, response.id);
      return {
         id: response.id,
         message: response.output_text,
      };
   },
};
