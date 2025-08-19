"use server";
import { currentUser } from "@/lib/auth";
import prisma from "@/prisma/db";
import { noteSchema } from "@/schemas";
import { revalidatePath } from "next/cache";
import * as z from "zod";

export const addNote = async (values: z.infer<typeof noteSchema>) => {
  const validatedFields = noteSchema.safeParse(values);
  const user = await currentUser();

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { title, content, categories } = validatedFields.data;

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

      const note = await tx.note.create({
        data: {
          title,
          content,
          userId: user.id as string,
        },
      });

      const noteCategoryData = existingCategories.map((cat) => ({
        noteId: note.id,
        categoryId: cat.id,
      }));

      await tx.noteCategory.createMany({
        data: noteCategoryData,
      });
    });

    revalidatePath("/notes");
    return { success: "Note added" };
  } catch (error) {
    console.error("Error adding problem:", error);
    return { error: "Failed to add problem" };
  }
};

export const updateNote = async (
  noteId: string,
  values: z.infer<typeof noteSchema>
) => {
  const validatedFields = noteSchema.safeParse(values);
  const user = await currentUser();

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { title, content, categories } = validatedFields.data;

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

      console.log("Existing categories:", existingCategories.length);
      console.log("Selected categories:", categories.length);

      if (existingCategories.length !== categories.length) {
        throw new Error("One or more selected categories do not exist.");
      }

      await tx.note.update({
        where: { id: noteId },
        data: {
          title,
          content,
        },
      });

      const noteCategoryData = existingCategories.map((cat) => ({
        noteId: noteId,
        categoryId: cat.id,
      }));

      await tx.noteCategory.deleteMany({
        where: { noteId: noteId },
      });

      await tx.noteCategory.createMany({
        data: noteCategoryData,
      });
    });

    revalidatePath("/notes");
    return { success: "Note updated successfully" };
  } catch (error) {
    console.error("Error updating note:", error);
    return { error: "Failed to update note" };
  }
};

export const deleteNote = async (noteId: string) => {
  const user = await currentUser();

  if (!user?.id) {
    return { error: "User not authenticated" };
  }

  try {
    const deletedNote = await prisma.note.delete({
      where: { id: noteId },
    });
    console.log("Deleted note:", deletedNote);
    revalidatePath("/notes");
    return { success: "Note deleted successfully" };
  } catch (error) {
    console.log("Error deleting note:", error);
    return { error: "Failed to delete note" };
  }
};
