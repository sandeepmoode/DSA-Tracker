import * as z from "zod";

export const problemSchema = z.object({
  title: z.string().min(1, "Title is required"),
  link: z.string().url("Must be a valid URL"),
  difficulty: z.enum(["Easy", "Medium", "Hard"], {
    required_error: "Please select a difficulty level",
  }),
  timeComplexity: z.string().min(1, "Time complexity is required"),
  spaceComplexity: z.string().min(1, "Space complexity is required"),
  intuition: z.string().min(1, "Problem intuition is required"),
  categories: z.array(z.string()).min(1, "Select at least one category"),
  solutionCode: z.string().min(1, "Solution code is required"),
  codeLanguage: z.string().min(1, "Code language is required"),
});

export const noteSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  categories: z.array(z.string()).min(1, "Select at least one category"),
});
