"use client";

import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Code,
  Heading1,
  Heading2,
  Quote,
  Link,
  ImageIcon,
} from "lucide-react";

interface MarkdownToolbarProps {
  onAction: (action: string) => void;
}

export function MarkdownToolbar({ onAction }: MarkdownToolbarProps) {
  const tools = [
    { icon: <Bold className="h-4 w-4" />, action: "bold", tooltip: "Bold" },
    {
      icon: <Italic className="h-4 w-4" />,
      action: "italic",
      tooltip: "Italic",
    },
    {
      icon: <Heading1 className="h-4 w-4" />,
      action: "h1",
      tooltip: "Heading 1",
    },
    {
      icon: <Heading2 className="h-4 w-4" />,
      action: "h2",
      tooltip: "Heading 2",
    },
    {
      icon: <List className="h-4 w-4" />,
      action: "ul",
      tooltip: "Bullet List",
    },
    {
      icon: <ListOrdered className="h-4 w-4" />,
      action: "ol",
      tooltip: "Numbered List",
    },
    {
      icon: <Quote className="h-4 w-4" />,
      action: "quote",
      tooltip: "Blockquote",
    },
    {
      icon: <Code className="h-4 w-4" />,
      action: "code",
      tooltip: "Code Block",
    },
    { icon: <Link className="h-4 w-4" />, action: "link", tooltip: "Link" },
    {
      icon: <ImageIcon className="h-4 w-4" />,
      action: "image",
      tooltip: "Image",
    },
  ];

  return (
    <div className="flex flex-wrap gap-1 p-1 border rounded-md bg-muted/30">
      {tools.map((tool) => (
        <Button
          key={tool.action}
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => onAction(tool.action)}
          title={tool.tooltip}
          type="button"
        >
          {tool.icon}
          <span className="sr-only">{tool.tooltip}</span>
        </Button>
      ))}
    </div>
  );
}
