"use client";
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
import { HelpCircle, Plus, Upload } from "lucide-react";
import { toast } from "sonner";
import { useRef, useTransition } from "react";
import { MultiSelect } from "../../_components/multi-select";
import { MarkdownToolbar } from "./markdown-toolbar";
import { noteSchema } from "@/schemas";
import { categories } from "@/lib/constants";
import { addNote } from "@/actions/notes";
import { Loader } from "@/components/ui/loader";
import { applyMarkdownAction } from "@/lib/utils";
import Link from "next/link";

type FormValues = z.infer<typeof noteSchema>;

interface AddNoteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddNoteDialog({ open, onOpenChange }: AddNoteDialogProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
      categories: [],
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      addNote(values).then((result) => {
        if (result.error) {
          toast.error(result.error);
        } else {
          toast.success("Note added successfully!");
          form.reset();
          onOpenChange(false);
        }
      });
    });
  };

  const handleMarkdownAction = (action: string) => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;

    const { updatedText, newCursorPosition } = applyMarkdownAction(
      action,
      text,
      start,
      end
    );

    form.setValue("content", updatedText);

    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(
          newCursorPosition,
          newCursorPosition
        );
      }
    }, 0);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Note</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Binary Search Template"
                      disabled={isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <FormLabel>Content</FormLabel>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    type="button"
                    title="Image upload"
                    asChild
                  >
                    <Link
                      href="https://image-upload-silk.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Image Upload in a new tab"
                      className="inline-flex items-center space-x-1"
                    >
                      <Upload className="h-4 w-4" />
                      Image Upload
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    type="button"
                    title="Image upload"
                    asChild
                  >
                    <Link
                      href="https://readme.so/editor"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Image Upload in a new tab"
                      className="inline-flex items-center space-x-1"
                    >
                      <HelpCircle className="h-4 w-4" />
                      Markdown Help
                    </Link>
                  </Button>
                </div>
              </div>

              <MarkdownToolbar onAction={handleMarkdownAction} />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Write your note content here... You can use markdown formatting."
                        className="min-h-[300px] font-mono text-sm"
                        {...field}
                        ref={(e) => {
                          field.ref(e);
                          textareaRef.current = e;
                        }}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <p className="text-xs text-muted-foreground">
                Use Markdown to format your note. Click the buttons above or use
                the Markdown Help guide for assistance.
              </p>
            </div>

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
                  <Loader
                    size="sm"
                    className="border-white border-t-transparent"
                  />
                ) : (
                  <Plus className="h-4 w-4 " />
                )}
                Add Note
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
