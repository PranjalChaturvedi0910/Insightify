import { useState } from "react";
import { Sparkles, BarChart3, Loader2 } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import ProductCard from "@/components/ProductCard";
import { searchProducts } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

interface SearchResult {
  uniq_id: string;
  title: string;
  price: string;
  images: string[];
  categories: string[];
  aiDescription: string;
}

const Index = () => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setHasSearched(true);
    
    // Simulate API delay for realistic effect
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const searchResults = searchProducts(query);
    setResults(searchResults);
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-glow">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                  Insightify
                </h1>
                <p className="text-xs text-muted-foreground">AI-Powered Product Discovery</p>
              </div>
            </div>
            <a href="/analytics">
              <Button variant="outline" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {!hasSearched && (
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 gradient-hero opacity-10" />
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">
              Discover Your Perfect Match
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Describe what you're looking for in natural language. Our AI understands context and finds exactly what you need.
            </p>
            <SearchBar onSearch={handleSearch} isLoading={isSearching} />
          </div>
        </section>
      )}

      {/* Search Results Section */}
      {hasSearched && (
        <main className="container mx-auto px-6 py-12">
          <div className="mb-8">
            <SearchBar onSearch={handleSearch} isLoading={isSearching} />
          </div>

          {isSearching ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-lg text-muted-foreground">Finding perfect matches for you...</p>
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">
                  Found {results.length} {results.length === 1 ? 'product' : 'products'}
                </h3>
                <p className="text-muted-foreground">
                  Powered by semantic search and AI-generated insights
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((product) => (
                  <ProductCard
                    key={product.uniq_id}
                    title={product.title}
                    price={product.price}
                    image={product.images[0]}
                    category={product.categories[0]}
                    aiDescription={product.aiDescription}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground">Try a different search term or browse our analytics</p>
            </div>
          )}
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>Powered by Machine Learning, NLP, Computer Vision & Generative AI</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
