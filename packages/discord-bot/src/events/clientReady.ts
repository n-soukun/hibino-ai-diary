import { ActivityType, Client, Events } from "discord.js";

import { checkReminder } from "../services/checkReminder";

export default {
  name: Events.ClientReady,
  once: true,
  execute(client: Client) {
    console.log(`Ready! Logged in as ${client.user?.tag}`);
    client.user?.setPresence({
      activities: [{ name: "起動中・・・", type: ActivityType.Playing }],
      status: "idle",
    });
    setInterval(() => {
      client.user?.setPresence({
        activities: [{ name: "DM", type: ActivityType.Watching }],
        status: "online",
      });
    }, 60_000);

    // リマインダーチェック機能
    setInterval(() => {
      checkReminder(client).catch((err) =>
        console.error("Error in checkReminder:", err)
      );
    }, 60_000); // 1分ごとにチェック
  },
};
