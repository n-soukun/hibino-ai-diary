import { ActionRowBuilder, ButtonBuilder, type Client } from "discord.js";
import { honoClient } from "../lib/hono";
import ChoicesButton from "../components/ChoicesButtont";

export async function checkReminder(client: Client) {
  const res = await honoClient.reminders.$get();

  const data = await res.json();

  for (const reminder of data.reminders) {
    // 日付は2025年1月1日に固定
    const now = new Date();
    const time = new Date(2025, 0, 1, now.getHours(), now.getMinutes(), 0, 0);

    // リマインダーの時間と現在の時間が一致するかチェック
    if (time.getTime() !== new Date(reminder.time).getTime()) {
      continue;
    }

    const user = await client.users.fetch(reminder.user.discordId);
    if (!user) continue;

    const button = ChoicesButton.component(
      {
        label: "今日の日記を書く",
      },
      ["今日の日記を書く"]
    );

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(button);

    user
      .send({
        content: "リマインダーの時間です！今日の日記を書きましょう！",
        components: [row],
      })
      .catch((err) => console.error("Error sending reminder DM:", err));
  }
}
