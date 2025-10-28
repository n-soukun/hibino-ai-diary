import { Events, type Message } from "discord.js";

import { sendToAI } from "../services/sendToAI";

export default {
  name: Events.MessageCreate,
  execute: async (message: Message) => {
    try {
      if (message.author?.bot) return;
      // dmの中かチェック
      if (!message.channel.isDMBased() || !message.channel.isSendable()) return;

      sendToAI(message.author, message.content, message.channel);
    } catch (error) {
      console.error("Error handling messageCreate:", error);
    }
  },
};
