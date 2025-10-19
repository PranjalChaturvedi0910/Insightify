import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

const SearchBar = ({ onSearch, isLoading = false }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-1 gradient-hero rounded-2xl opacity-30 blur-xl group-hover:opacity-50 transition-opacity" />
        <div className="relative flex items-center gap-3 bg-card p-2 rounded-2xl shadow-elevated border border-primary/20">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask me anything... e.g., 'modern chairs for my living room' or 'storage solutions for small spaces'"
              className="pl-12 pr-4 py-6 text-base border-0 focus-visible:ring-0 bg-transparent placeholder:text-muted-foreground/60"
              disabled={isLoading}
            />
          </div>
          <Button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="px-8 py-6 gradient-primary hover:opacity-90 transition-opacity shadow-glow"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            {isLoading ? "Searching..." : "Search"}
          </Button>
        </div>
      </div>
      
      {/* Example Queries */}
      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        <span className="text-sm text-muted-foreground">Try:</span>
        {["minimalist furniture", "outdoor decor", "storage under $50", "bedroom essentials"].map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setQuery(example)}
            className="text-sm px-3 py-1 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors border border-border"
          >
            {example}
          </button>
        ))}
      </div>
    </form>
  );
};

export default SearchBar;
