"use client";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

const Alert = () => {
  const router = useRouter();
  return (
    <div className="bg-amber-500/90 text-white py-2 px-4 text-center">
      <div className="container mx-auto flex flex-wrap items-center justify-center gap-2">
        <AlertTriangle className="h-4 w-4" />
        <p>
          Your profile is incomplete. Please update your profile to access all
          features.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="text-amber-400 hover:bg-white/90 hover:text-amber-500 bg-white dark:text-white opacity-70 border-white dark:hover:opacity-100 transition-opacity"
          onClick={() => router.push("/auth/login")}
        >
          Create Account
        </Button>
      </div>
    </div>
  );
};

export default Alert;
