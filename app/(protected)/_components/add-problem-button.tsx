"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ProblemForm } from "@/app/(protected)/_components/problem-form";

export function AddProblemButton() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Button onClick={() => setShowForm(true)}>
        <Plus className="h-4 w-4" />
        Add Problem
      </Button>
      <ProblemForm open={showForm} onOpenChange={setShowForm} />
    </>
  );
}
