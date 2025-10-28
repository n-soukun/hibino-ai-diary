import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { wrapper } from "sugar-djs";
import { isCachedGuild } from "../middlewares";

export default wrapper
  .setCommand(
    new SlashCommandBuilder()
      .setName("start-dm")
      .setDescription("Send a DM to the user!")
  )
  .addMiddleware(isCachedGuild)
  .setProcess(({ interaction }) => {
    if (interaction.user.bot) {
      return;
    }

    interaction.user.send("This is a DM from the bot!");

    interaction.reply({
      content: "Sent you a DM!",
      flags: MessageFlags.Ephemeral,
    });
  });
