import { prisma } from "../../lib/prisma";

export async function clearReminder(userId: string) {
  await prisma.reminder.delete({
    where: {
      userId: userId,
    },
  });
}
