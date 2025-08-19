"use client";

import type React from "react";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  vscDarkPlus,
  vs,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "next-themes";
import Image from "next/image";
import CopyButton from "@/components/shared/copy-button";

interface MarkdownRendererProps {
  content: string;
}

interface CodeBlockProps {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
}

function CodeBlock({ inline, className, children, ...props }: CodeBlockProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : "";
  const code = String(children).replace(/\n$/, "");

  const isDarkTheme = mounted ? resolvedTheme === "dark" : false;

  if (!inline && match) {
    return (
      <div className="relative group my-4">
        <div className="flex items-center justify-between bg-muted/50 px-4 py-2 border-t border-l border-r rounded-t-md">
          <span className="text-xs font-medium text-muted-foreground uppercase">
            {language}
          </span>
          <CopyButton text={code} variant="ghost" title="Copy code" />
        </div>
        <div className="border border-t-0 rounded-b-md overflow-x-auto">
          {mounted ? (
            <SyntaxHighlighter
              language={language}
              style={isDarkTheme ? vscDarkPlus : vs}
              PreTag="div"
              customStyle={{
                margin: 0,
                borderRadius: 0,
                background: "transparent",
              }}
            >
              {code}
            </SyntaxHighlighter>
          ) : (
            // Fallback for SSR - plain code block
            <pre className="p-4 m-0 font-mono text-sm leading-relaxed bg-muted/30">
              <code className="text-foreground">{code}</code>
            </pre>
          )}
        </div>
      </div>
    );
  }

  return (
    <code
      className={`bg-muted px-1.5 py-0.5 rounded text-sm font-mono ${
        className || ""
      }`}
      {...props}
    >
      {children}
    </code>
  );
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by using a consistent class during SSR
  const proseClasses =
    mounted && resolvedTheme === "dark"
      ? "prose prose-sm max-w-none prose-invert"
      : "prose prose-sm max-w-none";

  return (
    <div className={proseClasses}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code: ({
            inline,
            className,
            children,
            ...props
          }: React.ComponentProps<"code"> & { inline?: boolean }) => (
            <CodeBlock inline={inline} className={className} {...props}>
              {children}
            </CodeBlock>
          ),
          // Enhanced heading styles
          h1: ({ children }) => (
            <h1 className="text-3xl font-bold mt-8 mb-6 pb-2 border-b border-border first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl font-bold mt-6 mb-4 pb-1 border-b border-border">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl font-bold mt-5 mb-3">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-lg font-semibold mt-4 mb-2">{children}</h4>
          ),
          h5: ({ children }) => (
            <h5 className="text-base font-semibold mt-3 mb-2">{children}</h5>
          ),
          h6: ({ children }) => (
            <h6 className="text-sm font-semibold mt-3 mb-2 text-muted-foreground">
              {children}
            </h6>
          ),
          // Enhanced paragraph styles
          p: ({ children }) => (
            <p className="my-4 leading-7 text-foreground">{children}</p>
          ),
          // Enhanced list styles
          ul: ({ children }) => (
            <ul className="list-disc pl-6 my-4 space-y-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 my-4 space-y-1">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          // Enhanced blockquote styles
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary/30 pl-6 py-2 my-6 italic bg-muted/30 rounded-r-md">
              <div className="text-muted-foreground">{children}</div>
            </blockquote>
          ),
          // Enhanced table styles
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto">
              <table className="w-full border-collapse border border-border rounded-md">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-muted/50">{children}</thead>
          ),
          tbody: ({ children }) => <tbody>{children}</tbody>,
          tr: ({ children }) => (
            <tr className="border-b border-border">{children}</tr>
          ),
          th: ({ children }) => (
            <th className="border border-border px-4 py-2 text-left font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-border px-4 py-2">{children}</td>
          ),
          // Enhanced link styles
          a: ({ children, href }) => (
            <a
              href={href}
              className="text-primary hover:text-primary/80 underline underline-offset-4 decoration-primary/30 hover:decoration-primary/60 transition-colors"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          // Enhanced image styles
          img: ({ src, alt }) => {
            const imgSrc = typeof src === "string" ? src : "/placeholder.svg";
            return (
              <div className="my-6">
                <Image
                  src={imgSrc}
                  alt={alt || ""}
                  width={800}
                  height={400}
                  className="max-w-full h-auto rounded-md border border-border shadow-sm"
                  loading="lazy"
                  unoptimized={!imgSrc.startsWith("/")}
                />
                {alt && (
                  <p className="text-center text-sm text-muted-foreground mt-2 italic">
                    {alt}
                  </p>
                )}
              </div>
            );
          },
          // Enhanced horizontal rule
          hr: () => <hr className="my-8 border-t border-border" />,
          // Enhanced strong and emphasis
          strong: ({ children }) => (
            <strong className="font-bold text-foreground">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-foreground">{children}</em>
          ),
          // Task list support
          input: ({ type, checked, disabled }) => {
            if (type === "checkbox") {
              return (
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled}
                  className="mr-2 rounded border-border"
                  readOnly
                />
              );
            }
            return <input type={type} checked={checked} disabled={disabled} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
