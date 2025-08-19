"use client";
import { useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Clock,
  HardDrive,
  Code,
  Heart,
  Loader2,
  Trash2Icon,
} from "lucide-react";
import { ProblemDialog } from "@/app/(protected)/_components/problem-dialog";
import { DifficultyBadge } from "@/app/(protected)/_components/difficulty-badge";
import { Problem } from "@/types";
import { deleteProblem, toggleFavorite } from "@/actions/problem";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import ShareButton from "@/components/shared/share-button";
import Link from "next/link";
import { DeleteConfirmDialog } from "@/components/shared/delete-confirm-dialog";

interface ProblemCardProps {
  problem: Problem;
}

export default function ProblemCard({ problem }: ProblemCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [showDelete, setShowDelete] = useState(false);

  const handleToggleFavorite = () => {
    startTransition(() => {
      toggleFavorite(problem.id).then((result) => {
        if (result.error) {
          toast.error(result.error);
        }
        if (result.success) {
          toast.success(result.success);
        }
      });
    });
  };

  const handleDeleteProblem = () => {
    startTransition(() => {
      deleteProblem(problem.id).then((result) => {
        if (result.error) {
          toast.error(result.error);
        }
        if (result.success) {
          toast.success(result.success);
        }
      });
    });
  };

  return (
    <>
      <Card className="h-full flex flex-col relative border border-transparent hover:border-gray-950 hover:dark:border-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out transform">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold line-clamp-2">
              {problem.title}
            </CardTitle>
            <DifficultyBadge
              difficulty={problem.difficulty}
              className="ml-2 shrink-0"
            />
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {problem.categories.slice(0, 3).map((category) => (
              <Badge key={category} variant="outline" className="text-xs">
                {category}
              </Badge>
            ))}
            {problem.categories.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{problem.categories.length - 3}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="grid grid-cols-2 gap-2 text-sm mb-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Time:</span>
              <span className="font-medium">{problem.timeComplexity}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <HardDrive className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Space:</span>
              <span className="font-medium">{problem.spaceComplexity}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {problem.intuition}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between pt-2">
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => setShowDetails(true)}
          >
            <Code className="h-3.5 w-3.5" />
            View Details
          </Button>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <Link
                href={problem.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="sr-only">Open problem link</span>
              </Link>
            </Button>
            <ShareButton route="problem" id={problem.id} />
            <Button
              variant={"ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={handleToggleFavorite}
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Heart
                  className={cn(
                    "h-4 w-4 transition-colors",
                    problem.favorite
                      ? "fill-red-500 text-red-500"
                      : "text-muted-foreground hover:text-red-500"
                  )}
                />
              )}
            </Button>
            <Button
              variant={"ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setShowDelete(true)}
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2Icon className={cn("h-4 w-4 transition-colors")} />
              )}
            </Button>
          </div>
        </CardFooter>
      </Card>

      <ProblemDialog
        problem={problem}
        open={showDetails}
        onOpenChange={setShowDetails}
      />
      <DeleteConfirmDialog
        open={showDelete}
        isLoading={isPending}
        onOpenChange={setShowDelete}
        onConfirm={handleDeleteProblem}
        itemName={problem.title}
      />
    </>
  );
}
