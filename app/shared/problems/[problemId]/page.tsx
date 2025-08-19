import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Clock, HardDrive, ArrowLeft } from "lucide-react";
import Link from "next/link";
import prisma from "@/prisma/db";
import { auth } from "@/auth";
import { Difficulty } from "@/types";
import Alert from "../../_components/alert";
import { CodeBlock } from "@/app/(protected)/_components/code-block";
import { DifficultyBadge } from "@/app/(protected)/_components/difficulty-badge";

interface SearchParams {
  params: Promise<{
    problemId: string;
  }>;
}

export default async function SharedProblemPage({ params }: SearchParams) {
  const prob = await params;
  const problemId = prob.problemId;
  const session = await auth();

  if (!problemId) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Problem ID</h1>
          <p className="text-muted-foreground mb-6">
            The problem ID provided is invalid or missing.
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

  const problem = await prisma.problems.findUnique({
    where: { id: problemId },
    include: {
      problemCategories: {
        include: {
          category: {
            select: { name: true },
          },
        },
      },
    },
  });

  if (!problem) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-2xl font-bold mb-4">Problem Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The requested problem could not be found.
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
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold">{problem.title}</h1>
                  <DifficultyBadge
                    difficulty={problem.difficulty as Difficulty}
                  />
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={problem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open Problem
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {problem.problemCategories.map(({ category }) => (
                  <Badge key={category.name} variant="secondary">
                    {category.name}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="p-6 border-b">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Time Complexity:
                  </span>
                  <span className="font-medium">{problem.timeComplexity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <HardDrive className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Space Complexity:
                  </span>
                  <span className="font-medium">{problem.spaceComplexity}</span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3">
                  Problem Intuition
                </h2>
                <div className="bg-muted/50 p-4 rounded-md border">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">
                    {problem.intuition}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-3">Solution Code</h2>
                <CodeBlock
                  code={problem.solutionCode}
                  language={problem.codeLanguage || "javascript"}
                />
              </div>
            </div>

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
}
