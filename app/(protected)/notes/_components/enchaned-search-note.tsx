"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { Search, Filter, X, Calendar, Tag, FileText } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import { Note } from "@/types";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export function EnhancedNoteSearch({ notes }: { notes: Note[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    dateRange: "",
    hasCode: false,
    wordCountMin: "",
    wordCountMax: "",
  });
  const [page, setPage] = useState(Number(searchParams.get("page") || 1));

  useEffect(() => {
    setSearchInput(searchParams.get("query") || "");
    setSearchQuery(searchParams.get("query") || "");
    setActiveCategory(searchParams.get("category") || "");
    setPage(Number(searchParams.get("page") || 1));
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (searchInput) {
      params.set("query", searchInput);
      setSearchQuery(searchInput);
    } else {
      params.delete("query");
      setSearchQuery("");
    }

    if (activeCategory) {
      params.set("category", activeCategory);
    } else {
      params.delete("category");
    }

    if (page && page > 1) {
      params.set("page", page.toString());
    } else {
      params.delete("page");
    }

    router.push(`?${params.toString()}`);
  }, [searchInput, activeCategory, page, searchParams, router]);

  useEffect(() => {
    setPage(1);
  }, [searchInput, activeCategory, searchFilters]);

  const categories = Array.from(
    new Set(notes.flatMap((note) => note.categories))
  );

  const popularCategories = categories
    .map((cat) => ({
      name: cat,
      count: notes.filter((note) => note.categories.includes(cat)).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const clearAllFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setActiveCategory("");
    setSearchFilters({
      dateRange: "",
      hasCode: false,
      wordCountMin: "",
      wordCountMax: "",
    });
    setPage(1);
  };

  const hasActiveFilters =
    searchQuery ||
    activeCategory ||
    Object.values(searchFilters).some((v) => v);

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search notes by title, content, or categories..."
          className="pl-8 pr-12"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        {searchInput && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1 h-8 w-8"
            onClick={() => {
              setSearchInput("");
              setSearchQuery("");
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-medium text-muted-foreground">
            Active filters:
          </span>

          {searchQuery && (
            <Badge variant="secondary" className="text-xs">
              <FileText className="h-3 w-3 mr-1" />
              Search: `{searchQuery}`
              <X
                className="ml-1 p-1 cursor-pointer"
                onClick={() => {
                  setSearchInput("");
                  setSearchQuery("");
                }}
              />
            </Badge>
          )}

          {activeCategory && (
            <Badge variant="secondary" className="text-xs">
              <Tag className="h-3 w-3 mr-1" />
              {activeCategory}
              <X
                className="h-3 w-3 ml-1 cursor-pointer"
                onClick={() => setActiveCategory("")}
              />
            </Badge>
          )}

          {searchFilters.dateRange && (
            <Badge variant="secondary" className="text-xs">
              <Calendar className="h-3 w-3 mr-1" />
              {searchFilters.dateRange}
              <X
                className="h-3 w-3 ml-1 cursor-pointer"
                onClick={() =>
                  setSearchFilters((prev) => ({ ...prev, dateRange: "" }))
                }
              />
            </Badge>
          )}
        </div>
      )}

      {/* Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          Quick filters:
        </span>

        {/* Category Filter */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-7">
              <Tag className="h-3 w-3" />
              Categories
              {activeCategory && (
                <Badge variant="secondary" className="ml-1 h-4 text-xs">
                  {activeCategory}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-0" align="start">
            <Command>
              <CommandInput placeholder="Search categories..." />
              <CommandList>
                <CommandEmpty>No categories found.</CommandEmpty>
                <CommandGroup>
                  <CommandItem onSelect={() => setActiveCategory("")}>
                    <div className="flex items-center justify-between w-full">
                      <span>All Categories</span>
                      <span className="text-xs text-muted-foreground">
                        {notes.length}
                      </span>
                    </div>
                  </CommandItem>
                  {popularCategories.map((category) => (
                    <CommandItem
                      key={category.name}
                      onSelect={() => setActiveCategory(category.name)}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span>{category.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {category.count}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Advanced Filters */}
        <Popover open={filterOpen} onOpenChange={setFilterOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-7">
              <Filter className="h-3 w-3" />
              More Filters
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="space-y-4">
              <h4 className="font-medium">Advanced Filters</h4>

              <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Select
                  value={searchFilters.dateRange || "any"}
                  onValueChange={(value) =>
                    setSearchFilters((prev) => ({
                      ...prev,
                      dateRange: value === "any" ? "" : value,
                    }))
                  }
                >
                  <SelectTrigger className="w-full p-2 border rounded-md text-sm">
                    <SelectValue placeholder="Select a date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This week</SelectItem>
                    <SelectItem value="month">This month</SelectItem>
                    <SelectItem value="year">This year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="hasCode"
                  checked={searchFilters.hasCode}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({
                      ...prev,
                      hasCode: e.target.checked,
                    }))
                  }
                />
                <label htmlFor="hasCode" className="text-sm">
                  Contains code blocks
                </label>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Word Count</label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Min"
                    type="number"
                    value={searchFilters.wordCountMin}
                    onChange={(e) =>
                      setSearchFilters((prev) => ({
                        ...prev,
                        wordCountMin: e.target.value,
                      }))
                    }
                  />
                  <Input
                    placeholder="Max"
                    type="number"
                    value={searchFilters.wordCountMax}
                    onChange={(e) =>
                      setSearchFilters((prev) => ({
                        ...prev,
                        wordCountMax: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setSearchFilters({
                    dateRange: "",
                    hasCode: false,
                    wordCountMin: "",
                    wordCountMax: "",
                  })
                }
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="h-7 text-xs"
          >
            Clear All
          </Button>
        )}
      </div>
    </div>
  );
}
