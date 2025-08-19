import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { EnhancedNoteSearch } from "./_components/enchaned-search-note";
import { NoteCard } from "./_components/note-card";
import AddNoteButton from "./_components/add-note-button";
import prisma from "@/prisma/db";
import PaginationBar from "../_components/paginationBar";
import { auth } from "@/auth";

interface SearchParams {
  searchParams: Promise<{
    page?: string;
    query?: string;
    category?: string;
    dateRange?: string;
    hasCode?: string;
    wordCountMin?: string;
    wordCountMax?: string;
  }>;
}

interface NoteWithCategories {
  id: string;
  title: string;
  content: string;
  categories: string[];
  createdAt: string;
  updatedAt: string;
  userId: string;
  wordCount: number;
}

export default async function NotesPage({
  searchParams: searchParamsProps,
}: SearchParams) {
  const session = await auth();
  if (!session?.user?.id) return null;
  const searchParams = await searchParamsProps;

  const page = parseInt(searchParams.page || "1", 10);
  const searchQuery = searchParams.query?.trim() || "";
  const activeCategory = searchParams.category || "";
  const dateRange = searchParams.dateRange || "";
  const hasCode = searchParams.hasCode === "true";
  const wordCountMin = parseInt(searchParams.wordCountMin || "0", 10);
  const wordCountMax = parseInt(searchParams.wordCountMax || "0", 10);

  const notesPerPage = 6;

  const filters: {
    userId: string;
    OR?: object[];
    noteCategories?: object;
    updatedAt?: { gte: Date };
    content?: { contains: string };
    AND?: object[];
  } = {
    userId: session.user.id,
  };

  if (searchQuery) {
    filters.OR = [
      { title: { contains: searchQuery, mode: "insensitive" } },
      { content: { contains: searchQuery, mode: "insensitive" } },
      {
        noteCategories: {
          some: {
            category: {
              name: { contains: searchQuery, mode: "insensitive" },
            },
          },
        },
      },
    ];
  }

  if (activeCategory) {
    filters.noteCategories = {
      some: {
        category: {
          name: activeCategory,
        },
      },
    };
  }

  if (dateRange) {
    const now = new Date();
    let afterDate: Date | null = null;

    switch (dateRange) {
      case "today":
        afterDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case "week":
        afterDate = new Date(now);
        afterDate.setDate(now.getDate() - 7);
        break;
      case "month":
        afterDate = new Date(now);
        afterDate.setMonth(now.getMonth() - 1);
        break;
      case "year":
        afterDate = new Date(now);
        afterDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    if (afterDate) {
      filters.updatedAt = { gte: afterDate };
    }
  }

  if (hasCode) {
    filters.content = {
      contains: "```",
    };
  }

  if (wordCountMin || wordCountMax) {
    filters.AND = [{ content: { not: null } }];
  }

  const rawNotes = await prisma.note.findMany({
    where: filters,
    include: {
      noteCategories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
    take: notesPerPage,
    skip: (page - 1) * notesPerPage,
  });
  const totalItemCount = await prisma.note.count({
    where: filters,
  });

  const totalPages = Math.ceil(totalItemCount / notesPerPage);

  const notes: NoteWithCategories[] = rawNotes
    .map((note) => {
      const wordCount = note.content.split(/\s+/).filter(Boolean).length;

      return {
        id: note.id,
        title: note.title,
        content: note.content,
        userId: note.userId,
        createdAt: note.createdAt.toISOString(),
        updatedAt: note.updatedAt.toISOString(),
        categories: note.noteCategories.map((nc) => nc.category.name),
        wordCount,
      };
    })
    .filter((note) => {
      const meetsMin = wordCountMin ? note.wordCount >= wordCountMin : true;
      const meetsMax = wordCountMax ? note.wordCount <= wordCountMax : true;
      return meetsMin && meetsMax;
    });

  return (
    <>
      <main className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-2">
          <EnhancedNoteSearch notes={notes} />

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {notes.length} {notes.length === 1 ? "note" : "notes"} found
            </span>
            <AddNoteButton text="Add Note" />
          </div>

          {notes.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  {searchQuery || activeCategory
                    ? "No matching notes found"
                    : "No notes yet"}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || activeCategory
                    ? "Try adjusting your search or filters to find what you're looking for."
                    : "Start building your DSA knowledge base by adding your first note."}
                </p>
                <AddNoteButton
                  text={
                    searchQuery || activeCategory
                      ? "Add New Note"
                      : "Add Your First Note"
                  }
                />
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {notes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          )}
        </div>
      </main>

      {totalPages > 1 && (
        <PaginationBar currentPage={page} totalPages={totalPages} />
      )}
    </>
  );
}
