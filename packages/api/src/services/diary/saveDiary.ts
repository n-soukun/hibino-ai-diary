import { prisma } from "../../lib/prisma";

export interface CreateDiaryDTO {
  userId: string;
  date: Date;
  title: string;
  content: string;
}

export async function saveDiary(data: CreateDiaryDTO) {
  const diary = await prisma.diary.upsert({
    where: {
      userId_date: {
        userId: data.userId,
        date: data.date,
      },
    },
    create: {
      userId: data.userId,
      title: data.title,
      date: data.date,
      content: data.content,
    },
    update: {
      title: data.title,
      content: data.content,
    },
  });
  return diary;
}
