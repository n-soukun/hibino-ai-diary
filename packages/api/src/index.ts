import * as dotenv from "dotenv";
dotenv.config();

const token = process.env.API_TOKEN;
if (!token) {
  throw new Error("API_TOKEN is not set in environment variables");
}

import { Hono } from "hono";
import { cors } from "hono/cors";
import { bearerAuth } from "hono/bearer-auth";

import { route as aiRoute } from "./routes/ai";
import { route as remindersRoute } from "./routes/reminders";
import { route as userByDiscordRoute } from "./routes/user-by-discord";

const app = new Hono();

app.use("*", cors());
app.use("*", bearerAuth({ token }));

const route = app
  .get("/", (c) => {
    return c.text("Hibino API is running!");
  })
  .route("/ai", aiRoute)
  .route("/reminders", remindersRoute)
  .route("/user-by-discord", userByDiscordRoute);

export default app;

export type AppType = typeof route;
