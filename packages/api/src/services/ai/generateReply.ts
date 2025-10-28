import { Role } from "../../generated/prisma";
import { openai } from "../../lib/openai";
import { prisma } from "../../lib/prisma";

function dbRoleToOpenAiRole(role: Role): "system" | "user" | "assistant" {
  switch (role) {
    case "SYSTEM":
      return "system";
    case "USER":
      return "user";
    case "ASSISTANT":
      return "assistant";
    default:
      throw new Error(`Unknown role: ${role}`);
  }
}

export async function generateReply(
  conversationId: string,
  content: string,
  role: "USER" | "SYSTEM" = "USER"
): Promise<string> {
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: { messages: true },
  });

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  // ChatGPTモデルを呼び出し
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini", // 安くて高速なGPT-4モデル
    messages: [
      ...conversation.messages.map((msg) => ({
        role: dbRoleToOpenAiRole(msg.role),
        content: msg.content,
      })),
      { role: dbRoleToOpenAiRole(role), content },
    ],
  });

  const reply =
    response.choices[0].message?.content ??
    "すみません、よくわかりませんでした。";

  // ユーザーのメッセージをDBに保存
  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      role,
      content,
    },
  });

  // 返信をDBに保存
  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      role: "ASSISTANT",
      content: reply,
    },
  });

  return reply;
}
