import type { AppType } from "../../../api/src/index";
import { hc } from "hono/client";

const token = process.env.API_TOKEN;
if (!token) {
  throw new Error("API_TOKEN is not set in environment variables");
}

export const honoClient = hc<AppType>(
  process.env.API_ENDPOINT || "http://localhost:3000",
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
