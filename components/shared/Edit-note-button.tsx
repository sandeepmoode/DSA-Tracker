"use client";
import React from "react";
import { Note } from "@/types";
import { EditNoteDialog } from "@/app/(protected)/notes/_components/edit-note.dialog";
import { Button } from "../ui/button";
import { Edit } from "lucide-react";

const EditNoteButton = ({ note }: { note: Note }) => {
  const [showEdit, setShowEdit] = React.useState(false);
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setShowEdit(true)}>
        <Edit className="h-4 w-4 mr-2" />
        Edit
      </Button>
      <EditNoteDialog note={note} open={showEdit} onOpenChange={setShowEdit} />
    </>
  );
};

export default EditNoteButton;
