"use server";
import { currentUser } from "@/lib/auth";
import prisma from "@/prisma/db";
import { problemSchema } from "@/schemas";
import { revalidatePath } from "next/cache";
import * as z from "zod";

export const addProblem = async (values: z.infer<typeof problemSchema>) => {
  const validatedFields = problemSchema.safeParse(values);
  const user = await currentUser();

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const {
    title,
    link,
    codeLanguage,
    categories,
    timeComplexity,
    solutionCode,
    intuition,
    spaceComplexity,
    difficulty,
  } = validatedFields.data;

  if (!user?.id) {
    return { error: "User not authenticated" };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const existingCategories = await tx.category.findMany({
        where: {
          name: { in: categories },
        },
      });

      if (existingCategories.length !== categories.length) {
        throw new Error("One or more selected categories do not exist.");
      }

      const problem = await tx.problems.create({
        data: {
          title,
          link,
          codeLanguage,
          difficulty,
          solutionCode,
          timeComplexity,
          intuition,
          spaceComplexity,
          userId: user.id as string,
        },
      });

      const problemCategoryData = existingCategories.map((cat) => ({
        problemId: problem.id,
        categoryId: cat.id,
      }));

      await tx.problemCategory.createMany({
        data: problemCategoryData,
      });
    });

    revalidatePath("/");
    return { success: "Problem added" };
  } catch (error) {
    console.error("Error adding problem:", error);
    return { error: "Failed to add problem" };
  }
};

export const toggleFavorite = async (problemId: string) => {
  const user = await currentUser();

  if (!user?.id) {
    return { error: "User not authenticated" };
  }

  try {
    const problem = await prisma.problems.findUnique({
      where: { id: problemId },
    });

    if (!problem) {
      return { error: "Problem not found" };
    }

    const favorite = problem.favorite;

    await prisma.problems.update({
      where: { id: problemId },
      data: { favorite: !favorite },
    });
    revalidatePath("/");
    return {
      success: `Problem ${!favorite ? "added to" : "removed from"} favorites`,
    };
  } catch (error) {
    console.log("Error toggling favorite problem:", error);
    return { error: "Failed to toggle favorite problem" };
  }
};

export const deleteProblem = async (problemId: string) => {
  const user = await currentUser();

  if (!user?.id) {
    return { error: "User not authenticated" };
  }

  try {
    await prisma.problems.delete({
      where: { id: problemId },
    });
    revalidatePath("/");
    return { success: "Problem deleted successfully" };
  } catch (error) {
    console.log("Error deleting problem:", error);
    return { error: "Failed to delete problem" };
  }
};
