import prisma from "../config/db.js";

export const searchService = async (name) => {
  return await prisma.village.findMany({
    where: {
      name: {
        contains: name,
        mode: "insensitive",
      },
    },
    take: 10,
  });
};