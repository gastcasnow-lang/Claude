"use client";

import { useState } from "react";
import {
  Eye,
  Search,
  ExternalLink,
  Loader2,
  Sparkles,
  TrendingUp,
  Tag,
  Zap,
  Star,
} from "lucide-react";

interface ResearchProduct {
  id: string;
  title: string;
  image: string;
  bsr: number;
  price: number;
  amazonUrl: string;
}

interface KeywordResult {
  keyword: string;
  products: ResearchProduct[];
}

interface LiveResearchResponse {
  keywordResults: KeywordResult[];
  relatedKeywords: string[];
  searchedKeyword: string;
}

export default function LiveResearchPage() {
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<LiveResearchResponse | null>(null);

  const handleResearch = async (searchKeyword?: string) => {
    const query = searchKeyword || keyword;
    if (!query.trim()) return;
    setLoading(true);
    setKeyword(query);

    try {
      const params = new URLSearchParams({ keyword: query.trim() });
      const res = await fetch(`/api/live-research?${params.toString()}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Live research failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleResearch();
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Eye size={24} className="text-[var(--purple)]" />
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Live Research - Real-Time Amazon Data
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Get real-time product data directly from Amazon
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="card p-6">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles size={16} className="text-[var(--warning)]" />
            <span className="text-sm text-[var(--text-secondary)]">
              Enter a keyword to get live autocomplete suggestions and product data from Amazon
            </span>
          </div>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                placeholder="Enter a niche or keyword (e.g., funny nurse, cat dad, retro gaming)..."
                className="input-field w-full pl-11 py-3 text-base"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <button
              className="btn-primary flex items-center gap-2 px-6"
              onClick={() => handleResearch()}
              disabled={loading || !keyword.trim()}
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Zap size={16} />
              )}
              Research
            </button>
          </div>
        </div>
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card p-4 space-y-3">
              <div className="skeleton w-48 h-5" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="product-card p-3">
                    <div className="skeleton w-full h-32 mb-2" />
                    <div className="skeleton w-3/4 h-3 mb-1" />
                    <div className="skeleton w-1/2 h-3" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {!loading && results && (
        <div className="space-y-6">
          {/* Related Keywords */}
          {results.relatedKeywords && results.relatedKeywords.length > 0 && (
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={14} className="text-[var(--accent)]" />
                <h2 className="text-sm font-medium text-[var(--text-primary)]">
                  Related Keywords
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {results.relatedKeywords.map((relatedKw) => (
                  <button
                    key={relatedKw}
                    className="filter-chip hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    onClick={() => handleResearch(relatedKw)}
                  >
                    {relatedKw}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Keyword Results */}
          {results.keywordResults &&
            results.keywordResults.map((keywordResult) => (
              <div key={keywordResult.keyword} className="card p-4 space-y-3">
                {/* Keyword Header */}
                <div className="flex items-center gap-2">
                  <TrendingUp size={14} className="text-[var(--success)]" />
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    &ldquo;{keywordResult.keyword}&rdquo;
                  </h2>
                  <span className="badge bg-[var(--bg-tertiary)] text-[var(--text-muted)]">
                    {keywordResult.products.length} products
                  </span>
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {keywordResult.products.map((product) => (
                    <div key={product.id} className="product-card flex flex-col">
                      {/* Image */}
                      <div className="bg-[var(--bg-tertiary)] h-36 flex items-center justify-center relative">
                        <svg width="60" height="60" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M100 80 L80 80 L60 110 L80 120 L90 100 L90 220 L210 220 L210 100 L220 120 L240 110 L220 80 L200 80 L185 95 Q150 115 115 95 Z" fill="#2a2e3a" stroke="#3b82f6" strokeWidth="2.5"/>
                          <circle cx="150" cy="150" r="25" fill="#3b82f6" opacity="0.2"/>
                          <path d="M150 130 L155 145 L170 145 L158 154 L162 169 L150 160 L138 169 L142 154 L130 145 L145 145 Z" fill="#3b82f6" opacity="0.8"/>
                        </svg>
                        <span className="badge absolute top-2 right-2 bg-[var(--accent)] text-white text-[10px]">
                          BSR #{product.bsr.toLocaleString()}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="p-3 flex-1 flex flex-col gap-2">
                        <h3 className="text-xs font-medium text-[var(--text-primary)] line-clamp-2 leading-tight">
                          {product.title}
                        </h3>

                        <div className="flex items-center justify-between mt-auto">
                          <span className="text-sm font-bold text-[var(--success)]">
                            ${product.price.toFixed(2)}
                          </span>
                          <span className="text-xs text-[var(--text-muted)]">
                            BSR: {product.bsr.toLocaleString()}
                          </span>
                        </div>

                        <a
                          href={product.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-center text-xs flex items-center justify-center gap-1 mt-1"
                        >
                          <ExternalLink size={11} />
                          View on Amazon
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !results && (
        <div className="card p-12 text-center">
          <Eye size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
          <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">
            Live Amazon Research
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
            Enter a keyword to get real-time data from Amazon. We&apos;ll show you autocomplete
            suggestions and the top-ranking products for each keyword variation, plus related
            keywords to expand your research.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["funny cat", "gym motivation", "retro sunset", "dog mom", "nurse life"].map(
              (suggestion) => (
                <button
                  key={suggestion}
                  className="filter-chip"
                  onClick={() => handleResearch(suggestion)}
                >
                  {suggestion}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
