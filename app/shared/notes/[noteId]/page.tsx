import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";
import Link from "next/link";
import { formatDate, getReadingTime, getWordCount } from "@/lib/utils";
import CopyButton from "@/components/shared/copy-button";
import { Note } from "@/types";
import prisma from "@/prisma/db";
import { MarkdownRenderer } from "@/app/(protected)/notes/_components/markdown-renderer";
import Alert from "../../_components/alert";
import { auth } from "@/auth";

interface NotePageProps {
  params: Promise<{
    noteId: string;
  }>;
}

const SharedNotePage = async ({ params }: NotePageProps) => {
  const { noteId } = await params;
  const session = await auth();

  if (!noteId) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Note ID</h1>
          <p className="text-muted-foreground mb-6">
            The note ID provided is invalid or missing.
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const rawNotes = await prisma.note.findUnique({
    where: {
      id: noteId,
    },
    include: {
      noteCategories: {
        include: {
          category: {
            select: { name: true },
          },
        },
      },
    },
  });

  if (!rawNotes) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-2xl font-bold mb-4">Note Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The requested note could not be found.
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const note: Note = {
    id: rawNotes.id,
    title: rawNotes.title,
    content: rawNotes.content,
    categories: rawNotes.noteCategories.map((nc) => nc.category.name),
    createdAt: rawNotes.createdAt.toISOString(),
    updatedAt: rawNotes.updatedAt.toISOString(),
    userId: rawNotes.userId,
  };

  return (
    <>
      <div className="min-h-screen bg-background">
        {!session?.user && <Alert />}
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          {session && (
            <div className="mb-4">
              <Link
                href="/"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return to Dashboard
              </Link>
            </div>
          )}

          <div className="bg-card border rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-4">{note.title}</h1>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {note.categories.map((category) => (
                      <Badge key={category} variant="secondary">
                        {category}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>Updated {formatDate(note.updatedAt)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{getWordCount(note.content)} words</span>
                    </div>
                    <span>{getReadingTime(note.content)} min read</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <CopyButton
                    title="Copy Content"
                    text={note.content}
                    variant="ghost"
                  />
                </div>
              </div>
            </div>

            <MarkdownRenderer content={note.content} />

            {!session && (
              <div className="p-6 bg-muted/30">
                <p className="text-sm text-muted-foreground text-center">
                  This problem was shared from the DSA Problem Tracker.
                  <Link href="/" className="ml-1 text-primary hover:underline">
                    Create your own tracker
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SharedNotePage;
