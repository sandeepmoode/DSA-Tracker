import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getWordCount = (text: string) => {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
};

export const getReadingTime = (text: string) => {
  const wordsPerMinute = 200;
  const words = getWordCount(text);
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes;
};

export interface MarkdownActionResult {
  updatedText: string;
  newCursorPosition: number;
}

export const applyMarkdownAction = (
  action: string,
  originalText: string,
  start: number,
  end: number
): MarkdownActionResult => {
  const selectedText = originalText.substring(start, end);

  let newText = "";
  let newCursorPos = 0;

  switch (action) {
    case "bold":
      newText = `${originalText.slice(0, start)}**${
        selectedText || "bold text"
      }**${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 2 + selectedText.length : start + 2;
      break;
    case "italic":
      newText = `${originalText.slice(0, start)}*${
        selectedText || "italic text"
      }*${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 1 + selectedText.length : start + 1;
      break;
    case "h1":
      newText = `${originalText.slice(0, start)}# ${
        selectedText || "Heading 1"
      }${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 2 + selectedText.length : start + 2;
      break;
    case "h2":
      newText = `${originalText.slice(0, start)}## ${
        selectedText || "Heading 2"
      }${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 3 + selectedText.length : start + 3;
      break;
    case "ul":
      newText = `${originalText.slice(0, start)}- ${
        selectedText || "List item"
      }${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 2 + selectedText.length : start + 2;
      break;
    case "ol":
      newText = `${originalText.slice(0, start)}1. ${
        selectedText || "List item"
      }${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 3 + selectedText.length : start + 3;
      break;
    case "quote":
      newText = `${originalText.slice(0, start)}> ${
        selectedText || "Blockquote"
      }${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 2 + selectedText.length : start + 2;
      break;
    case "code":
      newText = `${originalText.slice(0, start)}\`\`\`\n${
        selectedText || "code"
      }\n\`\`\`${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 4 + selectedText.length : start + 4;
      break;
    case "link":
      newText = `${originalText.slice(0, start)}[${
        selectedText || "Link text"
      }](url)${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 2 + selectedText.length : start + 2;
      break;
    case "image":
      newText = `${originalText.slice(0, start)}![${
        selectedText || "Alt text"
      }](image-url)${originalText.slice(end)}`;
      newCursorPos = selectedText ? start + 3 + selectedText.length : start + 3;
      break;
    default:
      return { updatedText: originalText, newCursorPosition: end };
  }

  return {
    updatedText: newText,
    newCursorPosition: newCursorPos,
  };
};
