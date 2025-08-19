import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Code2, Home, BookOpen } from "lucide-react";
import { auth } from "@/auth";
import { LogoutButton } from "./log-out-button";
import Link from "next/link";
import { ModeToggle } from "./theme-toggle";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";

const Header = async () => {
  const session = await auth();
  return (
    <>
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 cursor-pointer">
                <Code2 className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold">
                  <Tooltip>
                    <TooltipTrigger>DSA Tracker</TooltipTrigger>
                    <TooltipContent side="right">
                      <div className="text-sm">
                        Track your Data Structures and Algorithms practice with
                        ease.
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </h1>
              </div>
              <nav className="hidden md:flex items-center gap-1">
                <Button variant={"ghost"} asChild>
                  <Link href={"/"}>
                    <Home className="h-4 w-4 " />
                    Problems
                  </Link>
                </Button>
                <Button variant={"ghost"} asChild>
                  <Link href={"/notes"}>
                    <BookOpen className="h-4 w-4 " />
                    Notes
                  </Link>
                </Button>
                {/* <Button variant={"ghost"} asChild>
                  <Link href={"/jobs"}>
                    <Briefcase className="h-4 w-4 " />
                    Jobs
                  </Link>
                </Button> */}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <ModeToggle />
              {session?.user && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-10 w-10 rounded-full"
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={session.user?.image || "/placeholder.svg"}
                          alt={session.user?.name || "User Avatar"}
                        />
                        <AvatarFallback>
                          {session.user?.name
                            ? session.user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                            : "U"}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{session.user?.name}</p>
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {session.user?.email}
                        </p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Link href="/" className="flex items-center">
                        <Home className="h-4 w-4" />
                        Problems
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <LogoutButton>
                      <DropdownMenuItem>
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </DropdownMenuItem>
                    </LogoutButton>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
