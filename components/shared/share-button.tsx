"use client";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Share2 } from "lucide-react";

const ShareButton = ({ route, id }: { route: string; id: string }) => {
  const handleShareLink = () => {
    const shareUrl = `${window.location.origin}/shared/${route + "s"}/${id}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard!");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8"
      onClick={handleShareLink}
    >
      <Share2 className="h-4 w-4" />
      <span className="sr-only">Share {route}</span>
    </Button>
  );
};

export default ShareButton;
