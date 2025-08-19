"use server";
import prisma from "@/prisma/db";

export const addCategory = async () => {
  const newCategories = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "REST APIs",
    "GraphQL",
    "WebSockets",
    "Development",

    "Docker",
    "Kubernetes",
    "CI/CD",
    "GitHub Actions",
    "AWS",
    "GCP",
    "Azure",
    "Nginx",
    "Terraform",
    "Ansible",
    "Monitoring & Logging",
    "Cloud",

    "Git",
    "GitHub",
    "Open Source Contribution",
    "Repositories",

    "Time and Space Complexity",
  ];

  try {
    const existingCategories = await prisma.category.findMany({
      select: { name: true },
    });

    const existingCategoryNames = new Set(
      existingCategories.map((category) => category.name)
    );

    const categoriesToAdd = newCategories
      .filter((name) => !existingCategoryNames.has(name))
      .map((name) => ({ name }));

    if (categoriesToAdd.length > 0) {
      await prisma.category.createMany({ data: categoriesToAdd });
      console.log(`${categoriesToAdd.length} new categories added.`);
    } else {
      console.log("No new categories to add.");
    }
  } catch (error) {
    console.error("Error adding categories:", error);
  }
};
