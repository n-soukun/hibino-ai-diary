import { prisma } from "../../lib/prisma";

export function setReminder(userId: string, time: Date) {
  return prisma.reminder.upsert({
    where: {
      userId: userId,
    },
    create: {
      userId: userId,
      time: time,
    },
    update: {
      time: time,
    },
  });
}
