import {
  ActionRowBuilder,
  ButtonBuilder,
  EmbedBuilder,
  type SendableChannels,
  type User,
} from "discord.js";
import { honoClient } from "../lib/hono";
import ChoicesButton from "../components/ChoicesButtont";

export async function sendToAI(
  user: User,
  content: string,
  channel: SendableChannels
) {
  await channel.sendTyping();

  const res = await honoClient.ai.$post({
    json: {
      userId: user.id,
      displayName: user.username,
      userMessage: content,
    },
  });
  const data = await res.json();
  if (data.reply) {
    if (data.isCreatedConversation) {
      // 会話履歴がリセットされたことを通知
      const embed = new EmbedBuilder()
        .setTitle("新しい会話が始まりました！")
        .setDescription(
          "これまでの会話内容はリセットされました。今日起こったことについて話しましょう！"
        );
      await user.send({ embeds: [embed] });
    }

    let components = [];
    if (data.choices && data.choices.length > 0) {
      const buttons = data.choices.slice(0, 3).map((choice: string) =>
        ChoicesButton.component(
          {
            label: choice,
          },
          [choice]
        )
      );
      const row = new ActionRowBuilder<ButtonBuilder>().addComponents(buttons);
      components.push(row);
    }

    let embeds = [];
    if (data.diary) {
      const diaryEmbed = new EmbedBuilder()
        .setTitle("📔" + data.diary.title)
        .setDescription(data.diary.content);
      embeds.push(diaryEmbed);
    }

    if (data.save_diary) {
      const saveDiaryEmbed = new EmbedBuilder().setTitle(
        "✅ 日記が保存されました"
      );
      embeds.push(saveDiaryEmbed);
    }

    await user.send({
      content: data.reply,
      components: components,
      embeds: embeds,
    });
  } else {
    await user.send("⚠️ エラーが発生しました。");
  }
}
