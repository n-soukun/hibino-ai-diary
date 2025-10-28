import { createConversation } from "./createConversation";
import { getLatestConversationByUserId } from "./getLatestConversationByUserId";

export async function createOrFoundActiveConversation(
  userId: string,
  systemPrompt: string
) {
  let conversation = await getLatestConversationByUserId(userId);
  let isCreatedConversation = false;

  // 12時間以上前の会話は無効とする
  const oneDayAgo = new Date(Date.now() - 12 * 60 * 60 * 1000);
  if (conversation && conversation.createdAt < oneDayAgo) {
    conversation = null;
  }

  if (!conversation) {
    conversation = await createConversation(userId, systemPrompt);
    isCreatedConversation = true;
  }

  return {
    conversation,
    isCreatedConversation,
  };
}
