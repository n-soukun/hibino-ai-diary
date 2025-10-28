import { prisma } from "../../lib/prisma";

export async function createConversation(
  userId: string,
  startSystemPrompt: string
) {
  const conversation = prisma.conversation.create({
    data: {
      userId: userId,
      title: new Date().toISOString(),
      messages: {
        create: [
          {
            role: "SYSTEM",
            content: startSystemPrompt,
          },
        ],
      },
    },
  });

  return conversation;
}
