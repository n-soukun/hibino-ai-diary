import { prisma } from "../../lib/prisma";

export function getReminders() {
  return prisma.reminder.findMany({
    select: {
      time: true,
      user: {
        select: {
          discordId: true,
        },
      },
    },
  });
}
