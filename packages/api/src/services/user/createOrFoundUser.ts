import { prisma } from "../../lib/prisma";

export interface CreateUserDTO {
  discordId: string;
  username: string;
}

export async function createOrFoundUser(data: CreateUserDTO) {
  let user = await prisma.user.findUnique({
    where: { discordId: data.discordId },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        discordId: data.discordId,
        username: data.username,
      },
    });
  }
  return user;
}
