import { prisma } from "../../lib/prisma";

export async function getUserByDiscordId(discordId: string) {
  const user = await prisma.user.findUnique({
    where: { discordId },
  });
  return user || null;
}
