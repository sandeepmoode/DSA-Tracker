import ProblemCard from "@/app/(protected)/_components/problem-card";
import PaginationBar from "@/app/(protected)/_components/paginationBar";
import prisma from "@/prisma/db";
import { Problem, Difficulty } from "@/types";
import { EmptyState } from "./empty-state";
import { Prisma } from "@/prisma/generated/prisma";

interface SearchParams {
  page?: string;
  query?: string;
  category?: string;
  difficulty?: string;
  favorite?: boolean;
  userId?: string;
}

const ProblemList = async ({
  searchParams,
}: {
  searchParams: SearchParams;
}) => {
  const page = parseInt(searchParams.page || "1", 10);
  const pageSize = 9;
  const query = searchParams.query || "";
  const categories = (searchParams.category || "").split(",").filter(Boolean);
  const difficulties = (searchParams.difficulty || "")
    .split(",")
    .filter(Boolean);
  const isFavorite = searchParams.favorite === true;

  const where: Prisma.ProblemsWhereInput = {
    userId: searchParams.userId,
  };

  if (query) {
    where.title = {
      contains: query,
      mode: "insensitive",
    };
  }

  if (difficulties.length > 0) {
    where.difficulty = {
      in: difficulties,
    };
  }

  if (isFavorite) {
    where.favorite = true;
  }

  if (categories.length > 0) {
    const matchedCategoryLinks = await prisma.problemCategory.findMany({
      where: {
        category: {
          name: { in: categories },
        },
      },
      select: {
        problemId: true,
      },
    });

    const matchingProblemIds = matchedCategoryLinks.map(
      (link) => link.problemId
    );

    if (matchingProblemIds.length === 0) {
      return <EmptyState />;
    }

    where.id = {
      in: matchingProblemIds,
    };
  }

  const totalItemCount = await prisma.problems.count({ where });

  const problemsData = await prisma.problems.findMany({
    where,
    take: pageSize,
    skip: (page - 1) * pageSize,
    orderBy: { createdAt: "desc" },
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

  const problems: Problem[] = problemsData.map((problem) => ({
    ...problem,
    categories: problem.problemCategories.map((cat) => cat.category.name),
    createdAt: problem.createdAt.toISOString(),
    difficulty: problem.difficulty as Difficulty,
  }));

  const totalPages = Math.ceil(totalItemCount / pageSize);

  if (problems.length === 0 && totalItemCount > 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <h3 className="text-lg font-semibold">No matching problems found</h3>
        <p className="text-muted-foreground mt-2">
          Try adjusting your search or filters to find what you&apos;re looking
          for.
        </p>
      </div>
    );
  }

  if (problems.length === 0 && totalItemCount === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <PaginationBar currentPage={page} totalPages={totalPages} />
      )}
    </div>
  );
};

export default ProblemList;
