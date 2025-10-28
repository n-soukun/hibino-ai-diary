import { prisma } from "../../lib/prisma";

export async function getLatestConversationByUserId(userId: string) {
  const conversation = await prisma.conversation.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return conversation || null;
}
