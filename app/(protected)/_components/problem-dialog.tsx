"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock, HardDrive } from "lucide-react";
import { CodeBlock } from "@/app/(protected)/_components/code-block";
import { DifficultyBadge } from "@/app/(protected)/_components/difficulty-badge";
import { Problem } from "@/types";

interface ProblemDialogProps {
  problem: Problem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProblemDialog({
  problem,
  open,
  onOpenChange,
}: ProblemDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="min-w-[50%] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div>
            <div className="flex items-center gap-3">
              <DialogTitle className="text-xl font-bold">
                {problem.title}
              </DialogTitle>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <DifficultyBadge difficulty={problem.difficulty} />
              <div className="flex flex-wrap gap-2">
                {problem.categories.map((category) => (
                  <Badge key={category} variant="secondary">
                    {category}
                  </Badge>
                ))}
              </div>
              <Button variant="outline" size="sm" className="ml-auto" asChild>
                <a
                  href={problem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Problem
                </a>
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Time Complexity:</span>
              <span className="font-medium">{problem.timeComplexity}</span>
            </div>
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Space Complexity:</span>
              <span className="font-medium">{problem.spaceComplexity}</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Problem Intuition</h3>
            <div className="bg-muted/50 p-4 rounded-md border">
              <p className="whitespace-pre-wrap text-sm leading-relaxed">
                {problem.intuition}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Solution Code</h3>
            <CodeBlock
              code={problem.solutionCode}
              language={problem.codeLanguage || "javascript"}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
