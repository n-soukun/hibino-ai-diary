import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { wrapper } from "sugar-djs";
import { honoClient } from "../lib/hono";

export default wrapper
  .setCommand(
    new SlashCommandBuilder()
      .setName("set-reminder")
      .setDescription("Send a DM to the user!")
      .setDescriptionLocalization("ja", "リマインダーを設定します")
      .addIntegerOption((option) =>
        option
          .setName("hours")
          .setNameLocalization("ja", "時")
          .setDescription("Hour to send daily reminder")
          .setDescriptionLocalization("ja", "毎日リマイダーを送る時刻")
          .setRequired(true)
      )
      .addIntegerOption((option) =>
        option
          .setName("minutes")
          .setNameLocalization("ja", "分")
          .setDescription("Minute to send daily reminder")
          .setDescriptionLocalization("ja", "毎日リマイダーを送る時刻")
          .setRequired(true)
      )
  )
  .setProcess(async ({ interaction }) => {
    if (interaction.user.bot) {
      return;
    }

    const hour = interaction.options.getInteger("hours", true);
    const minute = interaction.options.getInteger("minutes", true);

    // 日付は2025年1月1日に固定
    const time = new Date(2025, 0, 1, hour, minute, 0, 0);

    const userRes = await honoClient["user-by-discord"][":discordId"].$get({
      param: {
        discordId: interaction.user.id,
      },
      query: {
        username: interaction.user.username,
      },
    });
    const user = await userRes.json();

    await honoClient.reminders[":userId"].$put({
      param: {
        userId: user.id,
      },
      json: {
        time: time.toISOString(),
      },
    });

    interaction.reply({
      content: "リマインダーを設定しました！",
      flags: MessageFlags.Ephemeral,
    });
  });
