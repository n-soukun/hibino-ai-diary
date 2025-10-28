import { generateReply } from "../ai/generateReply";
import {
  jsonSystemPrompt,
  parseJsonPromptResponse,
} from "../../prompts/system/json";
import { createOrFoundActiveConversation } from "../conversation/createOrFoundActiveConversation";
import { createOrFoundUser } from "../user/createOrFoundUser";
import { saveDiary } from "../diary/saveDiary";

export interface HandleMessageReturn {
  isCreatedConversation: boolean;
  reply: string;
  choices: string[];
  diary: {
    title: string;
    content: string;
  } | null;
  show_diary: boolean;
  save_diary: boolean;
}

export async function handleDiscordMessage(
  discordUserId: string,
  username: string,
  messageContent: string
): Promise<HandleMessageReturn> {
  const user = await createOrFoundUser({
    discordId: discordUserId,
    username: username,
  });

  const { conversation, isCreatedConversation } =
    await createOrFoundActiveConversation(
      user.id,
      jsonSystemPrompt(user.username)
    );

  const rowReply = await generateReply(conversation.id, messageContent);
  const { reply, choices, diary, show_diary, save_diary } =
    parseJsonPromptResponse(rowReply);

  if (save_diary && diary) {
    // 今日の00:00のDateオブジェクトを作成
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    await saveDiary({
      userId: user.id,
      date: date,
      title: diary.title,
      content: diary.content,
    });
  }

  console.log({
    isCreatedConversation,
    reply,
    choices,
    diary,
    show_diary,
    save_diary,
  });

  return {
    isCreatedConversation,
    reply,
    choices,
    diary,
    show_diary,
    save_diary,
  };
}
