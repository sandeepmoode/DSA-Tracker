import prisma from "@/prisma/db";

export const getProblemById = async (id: string) => {
  try {
    const res = await prisma.problems.findUnique({
      where: { id },
      include: {
        problemCategories: {
          include: {
            category: {
              select: { name: true },
            },
          },
        },
      },
    });
    if (!res) {
      throw new Error("Problem not found");
    }
    return res;
  } catch (err) {
    console.error("Error fetching problem by ID:", err);
    throw new Error("Failed to fetch problem");
  }
};
