"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, X, Filter, Heart } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Difficulty } from "@/types";
import { DifficultyBadge } from "./difficulty-badge";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

const categories = [
  "Arrays",
  "Hash Table",
  "Two Pointers",
  "Binary Search",
  "Dynamic Programming",
  "Trees",
  "Graphs",
  "BFS",
  "DFS",
  "Greedy",
  "Backtracking",
  "Stack",
  "Queue",
  "Heap",
  "Linked List",
  "Trie",
  "Recursion",
  "Bit Manipulation",
  "Math",
  "String",
  "Sorting",
  "Divide and Conquer",
];

const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];

export default function SearchAndFilters() {
  const [searchInput, setSearchInput] = useState("");
  const [open, setOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [activeDifficultyFilters, setActiveDifficultyFilters] = useState<
    Difficulty[]
  >([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const currentPage = searchParams.get("page") || "1";

    if (searchInput) {
      params.set("query", searchInput);
    } else {
      params.delete("query");
    }

    if (activeFilters.length > 0) {
      params.set("category", activeFilters.join(","));
    } else {
      params.delete("category");
    }

    if (activeDifficultyFilters.length > 0) {
      params.set("difficulty", activeDifficultyFilters.join(","));
    } else {
      params.delete("difficulty");
    }

    if (showFavoritesOnly) {
      params.set("favorite", "true");
    } else {
      params.delete("favorite");
    }

    const filtersChanged =
      params.get("query") !== searchParams.get("query") ||
      params.get("category") !== searchParams.get("category") ||
      params.get("difficulty") !== searchParams.get("difficulty") ||
      params.get("favorite") !== searchParams.get("favorite");

    params.set("page", filtersChanged ? "1" : currentPage);
    router.push(`?${params.toString()}`);
  }, [
    searchInput,
    activeFilters,
    activeDifficultyFilters,
    searchParams,
    router,
    showFavoritesOnly,
  ]);

  const toggleFilter = (category: string) => {
    if (activeFilters.includes(category)) {
      setActiveFilters(activeFilters.filter((filter) => filter !== category));
    } else {
      setActiveFilters([...activeFilters, category]);
    }
  };

  const toggleDifficultyFilter = (difficulty: Difficulty) => {
    if (activeDifficultyFilters.includes(difficulty)) {
      setActiveDifficultyFilters(
        activeDifficultyFilters.filter((filter) => filter !== difficulty)
      );
    } else {
      setActiveDifficultyFilters([...activeDifficultyFilters, difficulty]);
    }
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
    setActiveDifficultyFilters([]);
  };

  const removeFilter = (category: string) => {
    setActiveFilters(activeFilters.filter((filter) => filter !== category));
  };

  const removeDifficultyFilter = (difficulty: Difficulty) => {
    setActiveDifficultyFilters(
      activeDifficultyFilters.filter((filter) => filter !== difficulty)
    );
  };

  const totalActiveFilters =
    activeFilters.length + activeDifficultyFilters.length;

  return (
    <div className="flex flex-col gap-4 w-full md:max-w-[70%]">
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search problems by title, category, or keywords..."
          className="pl-8"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>

      {totalActiveFilters > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm font-medium text-muted-foreground">
            Active filters:
          </span>

          {activeFilters.map((filter) => (
            <Badge key={filter} variant="secondary" className="rounded-sm">
              {filter}
              <div
                className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-secondary-foreground/20 cursor-pointer"
                onClick={() => removeFilter(filter)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    removeFilter(filter);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Remove ${filter} filter`}
              >
                <X className="h-3 w-3" />
              </div>
            </Badge>
          ))}

          {activeDifficultyFilters.map((difficulty) => (
            <div key={difficulty} className="flex items-center gap-1">
              <DifficultyBadge difficulty={difficulty} className="px-1" />
              <div
                className="rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-secondary-foreground/20 cursor-pointer p-0.5"
                onClick={() => removeDifficultyFilter(difficulty)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    removeDifficultyFilter(difficulty);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Remove ${difficulty} difficulty filter`}
              >
                <X className="h-3 w-3" />
              </div>
            </div>
          ))}

          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={clearAllFilters}
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant={showFavoritesOnly ? "default" : "outline"}
          size="sm"
          className="h-8"
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
        >
          <Heart
            className={cn(
              "h-4 w-4",
              showFavoritesOnly && "fill-red-500 text-red-500"
            )}
          />
          Favorites
        </Button>
        {/* Filter Dropdown */}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-8">
              <Filter className="h-4 w-4" />
              Add Filter
              {totalActiveFilters > 0 && (
                <Badge
                  variant="secondary"
                  className="h-5 w-5 rounded-full p-0 text-xs"
                >
                  {totalActiveFilters}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="start">
            <Command>
              <CommandInput placeholder="Search categories..." />
              <CommandList>
                <CommandEmpty>No categories found.</CommandEmpty>

                <CommandGroup heading="Difficulty">
                  {difficulties.map((difficulty) => {
                    const isSelected =
                      activeDifficultyFilters.includes(difficulty);
                    return (
                      <CommandItem
                        key={difficulty}
                        value={difficulty}
                        onSelect={() => toggleDifficultyFilter(difficulty)}
                        className="cursor-pointer"
                      >
                        <div
                          className={cn(
                            "mr-2 h-4 w-4 border rounded-sm flex items-center justify-center",
                            isSelected
                              ? "bg-primary border-primary"
                              : "border-input"
                          )}
                        >
                          {isSelected && (
                            <X className="h-3 w-3 text-primary-foreground" />
                          )}
                        </div>
                        <DifficultyBadge difficulty={difficulty} />
                      </CommandItem>
                    );
                  })}
                </CommandGroup>

                {/* Categories Section */}
                <CommandGroup heading="Categories">
                  {categories.map((category) => {
                    const isSelected = activeFilters.includes(category);
                    return (
                      <CommandItem
                        key={category}
                        value={category}
                        onSelect={() => toggleFilter(category)}
                        className="cursor-pointer"
                      >
                        <div
                          className={cn(
                            "mr-2 h-4 w-4 border rounded-sm flex items-center justify-center",
                            isSelected
                              ? "bg-primary border-primary"
                              : "border-input"
                          )}
                        >
                          {isSelected && (
                            <X className="h-3 w-3 text-primary-foreground" />
                          )}
                        </div>
                        {category}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Quick Difficulty Filters */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Difficulty:</span>
          {difficulties.map((difficulty) => (
            <div
              key={difficulty}
              className="cursor-pointer"
              onClick={() => toggleDifficultyFilter(difficulty)}
            >
              <DifficultyBadge
                difficulty={difficulty}
                className={cn(
                  "transition-opacity",
                  activeDifficultyFilters.includes(difficulty)
                    ? "opacity-100"
                    : "opacity-60 hover:opacity-80"
                )}
              />
            </div>
          ))}
        </div>

        {/* Quick Category Filters */}
        <div className="flex flex-wrap gap-1">
          {categories.slice(0, 4).map((category) => (
            <Badge
              key={category}
              variant={activeFilters.includes(category) ? "default" : "outline"}
              className="cursor-pointer text-xs"
              onClick={() => toggleFilter(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
