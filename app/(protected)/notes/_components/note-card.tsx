"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit, Trash2, Clock, BookOpen } from "lucide-react";
import { EditNoteDialog } from "./edit-note.dialog";
import { DeleteConfirmDialog } from "@/components/shared/delete-confirm-dialog";
import { toast } from "sonner";
import ShareButton from "@/components/shared/share-button";
import { getReadingTime, getWordCount } from "@/lib/utils";
import CopyButton from "@/components/shared/copy-button";
import { deleteNote } from "@/actions/notes";
import { Note } from "@/types";

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  const router = useRouter();
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(() => {
      deleteNote(note.id).then((result) => {
        if (result.error) {
          toast.error("Failed to delete note");
          return;
        }
        if (result.success) {
          toast.success("Note deleted successfully");
          setShowDelete(false);
        }
      });
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getTextPreview = (markdown: string) => {
    return markdown
      .replace(/#+\s+/g, "") // Remove headings
      .replace(/\*\*|\*/g, "") // Remove bold/italic
      .replace(/\[([^\]]+)\]$$[^)]+$$/g, "$1") // Replace links with just the text
      .replace(/!\[([^\]]+)\]$$[^)]+$$/g, "$1") // Replace images with alt text
      .replace(/`{1,3}[^`]*`{1,3}/g, "") // Remove code blocks
      .replace(/>/g, "") // Remove blockquotes
      .replace(/- |\d+\. /g, "") // Remove list markers
      .trim();
  };

  const handleViewNote = () => {
    router.push(`/notes/${note.id}`);
  };

  return (
    <>
      <Card className="h-full flex flex-col hover:shadow-md transition-all duration-200 group">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg font-semibold line-clamp-2 flex-1 pr-2">
              {note.title}
            </CardTitle>
            <CopyButton
              variant={"ghost"}
              text={note.content}
              title="Copy Content"
            />
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>Updated {formatDate(note.updatedAt)}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              <span>{getWordCount(note.content)} words</span>
            </div>
            <span>•</span>
            <span>{getReadingTime(note.content)} min read</span>
          </div>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col">
          <div className="flex flex-wrap gap-1 mb-3">
            {note.categories.slice(0, 3).map((category) => (
              <Badge key={category} variant="outline" className="text-xs">
                {category}
              </Badge>
            ))}
            {note.categories.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{note.categories.length - 3}
              </Badge>
            )}
          </div>

          <div className="flex-grow">
            <p className="text-sm text-muted-foreground line-clamp-4 leading-relaxed">
              {getTextPreview(note.content).substring(0, 200)}
              {getTextPreview(note.content).length > 200 && "..."}
            </p>
          </div>

          <div className="flex justify-between items-center mt-4 pt-3 border-t">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleViewNote}>
                <Eye className="h-3 w-3" />
                View
              </Button>
            </div>
            <div className="flex gap-1">
              <ShareButton route="note" id={note.id} />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEdit(true)}
                title="Edit note"
                disabled={isPending}
              >
                <Edit className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDelete(true)}
                title="Delete note"
                disabled={isPending}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <EditNoteDialog note={note} open={showEdit} onOpenChange={setShowEdit} />
      <DeleteConfirmDialog
        open={showDelete}
        isLoading={isPending}
        onOpenChange={setShowDelete}
        onConfirm={handleDelete}
        itemName={note.title}
      />
    </>
  );
}
