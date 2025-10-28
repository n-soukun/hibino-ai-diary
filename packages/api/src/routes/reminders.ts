import { Hono } from "hono";

import z from "zod";
import { zValidator } from "@hono/zod-validator";

import { getReminders } from "../services/reminder/getReminders";
import { setReminder } from "../services/reminder/setReminder";
import { getReminderByUserId } from "../services/reminder/getReminderByUserId";
import { clearReminder } from "../services/reminder/clearReminder";

const app = new Hono();

export const route = app
  .get("/", async (c) => {
    const list = await getReminders();
    return c.json({
      reminders: list,
      count: list.length,
    });
  })
  .put(
    "/:userId",
    zValidator(
      "json",
      z.object({
        time: z.string(),
      })
    ),
    async (c) => {
      const userId = c.req.param("userId");
      const { time } = await c.req.valid("json");
      const dateTime = new Date(time);
      await setReminder(userId, dateTime);
    }
  )
  .get("/:userId", async (c) => {
    const userId = c.req.param("userId");
    const reminders = await getReminderByUserId(userId);
    return c.json({ reminders });
  })
  .delete("/:userId", async (c) => {
    const userId = c.req.param("userId");
    await clearReminder(userId);
    return c.json({ message: "Reminder cleared" });
  });
