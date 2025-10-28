import { Hono } from "hono";
import z from "zod";
import { zValidator } from "@hono/zod-validator";

import { createOrFoundUser } from "../services/user/createOrFoundUser";

const app = new Hono();

export const route = app.get(
  "/:discordId",
  zValidator(
    "query",
    z.object({
      username: z.string(),
    })
  ),
  async (c) => {
    const discordId = c.req.param("discordId");
    const { username } = c.req.valid("query");
    const user = await createOrFoundUser({
      discordId: discordId,
      username: username,
    });
    return c.json(user);
  }
);
