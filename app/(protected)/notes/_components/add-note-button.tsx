"use client";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import React from "react";
import { AddNoteDialog } from "./add-note-dialog";

const AddNoteButton = ({ text }: { text: string }) => {
  const [showAddNote, setShowAddNote] = React.useState(false);

  return (
    <>
      <Button onClick={() => setShowAddNote(true)}>
        <Plus className="h-4 w-4" />    
        {text}
      </Button>
      <AddNoteDialog open={showAddNote} onOpenChange={setShowAddNote} />
    </>
  );
};

export default AddNoteButton;
