import CopyButton from "@/components/shared/copy-button";

interface CodeBlockProps {
  code: string;
  language: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  return (
    <div className="relative">
      <div className="absolute right-2 top-1 z-10">
        <CopyButton text={code} title="Copy Code" variant="ghost" />
      </div>
      <div className="rounded-md border bg-muted/50">
        <div className="px-3 py-2 border-b bg-muted/30">
          <span className="text-xs font-medium text-muted-foreground uppercase">
            {language}
          </span>
        </div>
        <pre className="p-4 overflow-x-auto text-sm">
          <code className="font-mono whitespace-pre-wrap break-words">
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}
