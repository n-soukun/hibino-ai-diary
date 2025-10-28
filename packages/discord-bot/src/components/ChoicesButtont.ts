import { ButtonBuilder, ButtonStyle } from "discord.js";
import { wrapper } from "sugar-djs";
import { sendToAI } from "../services/sendToAI";

export interface ChoicesButtonProps {
  label: string;
}

const ChoicesButton = wrapper
  .setComponent(
    (input: ChoicesButtonProps) =>
      new ButtonBuilder()
        .setCustomId("chat_choices_button")
        .setLabel(input.label)
        .setStyle(ButtonStyle.Primary),
    { label: "<NULL>" }
  )
  .useArgs((z) => z.nonempty().length(1))
  .setProcess(async ({ interaction, args }) => {
    if (!interaction.channel?.isSendable()) {
      return;
    }
    await interaction.reply({
      content: `${args[0]}`,
    });
    sendToAI(interaction.user, `${args[0]}`, interaction.channel);
  });

export default ChoicesButton;
