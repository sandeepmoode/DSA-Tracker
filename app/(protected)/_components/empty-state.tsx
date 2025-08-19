"use client";

import { Button } from "@/components/ui/button";
import { ProblemForm } from "@/app/(protected)/_components/problem-form";
import { useState } from "react";
import { Code2 } from "lucide-react";

export function EmptyState() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="bg-primary/10 p-4 rounded-full mb-4">
        <Code2 className="h-10 w-10 text-primary" />
      </div>
      <h3 className="text-xl font-semibold">No problems tracked yet</h3>
      <p className="text-muted-foreground mt-2 mb-3 max-w-md">
        Start tracking your DSA problems by adding your first problem. Include
        details like complexity, intuition, and your solution code.
      </p>
      <Button onClick={() => setShowForm(true)}>Add Your First Problem</Button>

      <ProblemForm open={showForm} onOpenChange={setShowForm} />
    </div>
  );
}
