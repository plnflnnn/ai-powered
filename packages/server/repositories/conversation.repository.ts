//Implementation data
export const conversations = new Map<string, string>();

export const conversationRepository = {
   getConversation(conversationId: string) {
      return conversations.get(conversationId);
   },
   setConversation(conversationId: string, conversation: string) {
      conversations.set(conversationId, conversation);
   },
};
