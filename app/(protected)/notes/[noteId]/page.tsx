import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";
import { MarkdownRenderer } from "../_components/markdown-renderer";
import { formatDate, getReadingTime, getWordCount } from "@/lib/utils";
import CopyButton from "@/components/shared/copy-button";
import ShareButton from "@/components/shared/share-button";
import prisma from "@/prisma/db";
import Link from "next/link";
import EditNoteButton from "@/components/shared/Edit-note-button";
import { Note } from "@/types";

interface NotePageProps {
  params: Promise<{
    noteId: string;
  }>;
}

export default async function NotePage({ params }: NotePageProps) {
  const { noteId } = await params;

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
        <div className="max-w-4xl mx-auto p-4 md:p-8 md:pt-1">
          <div className="mb-2">
            <Button variant="ghost" asChild>
              <Link href="/notes">
                <ArrowLeft className="h-4 w-4" />
                Back to Notes
              </Link>
            </Button>
          </div>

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
                    text={note.content}
                    title="Copy Content"
                    variant="ghost"
                  />
                  <ShareButton route="note" id={note.id} />
                  <EditNoteButton note={note} />
                </div>
              </div>
            </div>

            <div className="p-6">
              <MarkdownRenderer content={note.content} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
