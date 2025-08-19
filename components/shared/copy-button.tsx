"use client";
import React from "react";
import { Button } from "../ui/button";
import { Check, Copy } from "lucide-react";

const CopyButton = ({
  text,
  variant,
  title,
}: {
  text: string;
  variant:
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "destructive";
  title: string;
}) => {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Button
      variant={variant}
      size="icon"
      className="h-8 w-8 "
      onClick={copyToClipboard}
      title={title}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span className="sr-only">{title}</span>
    </Button>
  );
};

export default CopyButton;
