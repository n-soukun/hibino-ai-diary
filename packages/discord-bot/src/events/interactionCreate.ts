import { Events, type Interaction } from "discord.js";
import wrappers from "../sugerdjs";

export default {
  name: Events.InteractionCreate,
  execute: async (interaction: Interaction) => {
    try {
      await wrappers.interactionCreateHandler(interaction);
    } catch (error) {
      console.error("Error handling interaction:", error);
    }
  },
};
