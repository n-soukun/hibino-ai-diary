import { SlashCommandBuilder } from "discord.js";
import { wrapper } from "sugar-djs";

export default wrapper
  .setCommand(
    new SlashCommandBuilder().setName("ping").setDescription("Send  message!")
  )
  .setProcess(({ interaction }) => {
    interaction.reply({ content: "Ping!" });
  });
