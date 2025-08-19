import SearchAndFilters from "./_components/search-filters";
import { AddProblemButton } from "./_components/add-problem-button";
import ProblemList from "./_components/problem-list";
import { currentUser } from "@/lib/auth";

// type SearchParams = {
//   page?: string;
//   query?: string;
//   category?: string;
//   difficulty?: string;
// };

interface SearchParams {
  searchParams: Promise<{
    page: string | undefined;
    query: string | undefined;
    category: string | undefined;
    difficulty: string | undefined;
    favorite: string | undefined;
  }>;
}

export default async function Home({ searchParams }: SearchParams) {
  const params = await searchParams;
  const session = await currentUser();

  const updatedParams = {
    page: params.page || "1",
    query: params.query || "",
    category: params.category || "",
    difficulty: params.difficulty || "",
    userId: session?.id || "",
    favorite: params.favorite === "true",
  };

  return (
    <>
      <main className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <SearchAndFilters />
            <AddProblemButton />
          </div>
          <ProblemList searchParams={updatedParams} />
        </div>
      </main>
    </>
  );
}
