import { Hono } from "hono";
import z from "zod";
import { zValidator } from "@hono/zod-validator";

import { handleDiscordMessage } from "../services/discord-bot/handleDiscordMessage";

const app = new Hono();

export const route = app.post(
  "/",
  zValidator(
    "json",
    z.object({
      userId: z.string(),
      displayName: z.string(),
      userMessage: z.string(),
    })
  ),
  async (c) => {
    const { userId, displayName, userMessage } = c.req.valid("json");

    try {
      const {
        reply,
        isCreatedConversation,
        choices,
        diary,
        show_diary,
        save_diary,
      } = await handleDiscordMessage(userId, displayName, userMessage);

      return c.json(
        {
          reply,
          isCreatedConversation,
          choices,
          diary: show_diary ? diary : null,
          save_diary,
        },
        200
      );
    } catch (err) {
      console.error(err);
      return c.json(
        {
          reply: "⚠️ エラーが発生しました。",
          isCreatedConversation: false,
          choices: [],
          diary: null,
          save_diary: false,
        },
        500
      );
    }
  }
);
