"use client";

import { useState, useTransition } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MultiSelect } from "@/app/(protected)/_components/multi-select";
import { CodeEditor } from "@/app/(protected)/_components/code-editor";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { problemSchema } from "@/schemas";
import { categories, codeLanguages, difficulties } from "@/lib/constants";
import { addProblem } from "@/actions/problem";
import { Loader } from "@/components/ui/loader";
import { FormError } from "@/components/shared/auth/form-error";

type FormValues = z.infer<typeof problemSchema>;

interface ProblemFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialValues?: Partial<FormValues>;
}

export function ProblemForm({
  open,
  onOpenChange,
  initialValues,
}: ProblemFormProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(problemSchema),
    defaultValues: initialValues || {
      title: "",
      link: "",
      difficulty: "Medium",
      timeComplexity: "",
      spaceComplexity: "",
      intuition: "",
      categories: [],
      solutionCode: "",
      codeLanguage: "cpp",
    },
  });

  const onSubmit = async (values: FormValues) => {
    startTransition(() => {
      addProblem(values).then((result) => {
        if (result.success) {
          toast.success("Problem added successfully!");
          form.reset();
          onOpenChange(false);
        } else {
          setError("Failed to add problem.");
        }
      });
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Problem</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Problem Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Two Sum"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="link"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Problem Link</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://leetcode.com/problems/two-sum/"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="difficulty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Difficulty</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isPending}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {difficulties.map((difficulty) => (
                          <SelectItem
                            key={difficulty.value}
                            value={difficulty.value}
                          >
                            {difficulty.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="timeComplexity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time Complexity</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="O(n)"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spaceComplexity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Space Complexity</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="O(n)"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="categories"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Categories</FormLabel>
                  <FormControl>
                    <MultiSelect
                      placeholder="Select categories"
                      options={categories.map((cat) => ({
                        label: cat,
                        value: cat,
                      }))}
                      selected={field.value.map((cat) => ({
                        label: cat,
                        value: cat,
                      }))}
                      onChange={(selected) =>
                        field.onChange(selected.map((item) => item.value))
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="intuition"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Problem Intuition</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your approach and thought process..."
                      className="min-h-[100px]"
                      {...field}
                      disabled={isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <FormField
                control={form.control}
                name="codeLanguage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Code Language</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isPending}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {codeLanguages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                            {lang.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="solutionCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Solution Code</FormLabel>
                    <FormControl>
                      <CodeEditor
                        value={field.value}
                        onChange={field.onChange}
                        language={form.watch("codeLanguage")}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormError message={error} />

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isPending}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <Loader size="sm" className="border-white border-t-transparent" />
                ) : (
                  <Plus className="h-4 w-4 " />
                )}
                Add Problem
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
