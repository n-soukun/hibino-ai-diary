import { prisma } from "../../lib/prisma";

export async function getReminderByUserId(userId: string) {
  const reminders = await prisma.reminder.findMany({
    where: {
      userId: userId,
    },
  });
  return reminders;
}
