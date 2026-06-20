"use client";

import { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Star,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Filter,
  Loader2,
  Calendar,
  TrendingUp,
} from "lucide-react";

interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  bsr: number;
  reviews: number;
  rating: number;
  estimatedDailySales: number;
  amazonUrl: string;
  dateListed: string;
  marketplace: string;
  productType: string;
}

interface SearchResults {
  products: Product[];
  totalResults: number;
  page: number;
  totalPages: number;
}

export default function ProductSearchPage() {
  const [keyword, setKeyword] = useState("");
  const [marketplace, setMarketplace] = useState("amazon_us");
  const [productType, setProductType] = useState("all");
  const [sort, setSort] = useState("relevance");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minBsr, setMinBsr] = useState("");
  const [maxBsr, setMaxBsr] = useState("");
  const [minReviews, setMinReviews] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);

  const handleSearch = async (searchPage = 1) => {
    if (!keyword.trim()) return;
    setLoading(true);
    setPage(searchPage);

    const params = new URLSearchParams({
      keyword: keyword.trim(),
      marketplace,
      productType,
      sort,
      page: searchPage.toString(),
    });

    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (minBsr) params.set("minBsr", minBsr);
    if (maxBsr) params.set("maxBsr", maxBsr);
    if (minReviews) params.set("minReviews", minReviews);

    try {
      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch(1);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <ShoppingBag size={24} className="text-[var(--accent)]" />
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Product Search
        </h1>
      </div>

      {/* Search Bar */}
      <div className="card p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="text"
              placeholder="Search keywords (e.g., funny cat, gym motivation, retro sunset)..."
              className="input-field w-full pl-9"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <button
            className="btn-primary flex items-center gap-2"
            onClick={() => handleSearch(1)}
            disabled={loading || !keyword.trim()}
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            Search
          </button>
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap gap-3 mt-4">
          <select
            className="input-field text-sm"
            value={marketplace}
            onChange={(e) => setMarketplace(e.target.value)}
          >
            <option value="amazon_us">Amazon US</option>
            <option value="amazon_uk">Amazon UK</option>
            <option value="amazon_de">Amazon DE</option>
          </select>

          <select
            className="input-field text-sm"
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
          >
            <option value="all">All Products</option>
            <option value="tshirt">T-Shirt</option>
            <option value="hoodie">Hoodie</option>
            <option value="tank_top">Tank Top</option>
            <option value="long_sleeve">Long Sleeve</option>
          </select>

          <select
            className="input-field text-sm"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="bsr">Best Seller Rank</option>
            <option value="newest">Newest</option>
            <option value="price_low">Price Low-High</option>
            <option value="price_high">Price High-Low</option>
            <option value="most_reviews">Most Reviews</option>
          </select>

          <button
            className="btn-secondary flex items-center gap-1.5"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <Filter size={14} />
            Advanced
            {showAdvanced ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="mt-4 pt-4 border-t border-[var(--border)] grid grid-cols-2 md:grid-cols-5 gap-3">
            <div>
              <label className="text-xs text-[var(--text-muted)] mb-1 block">
                Min Price ($)
              </label>
              <input
                type="number"
                className="input-field w-full text-sm"
                placeholder="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] mb-1 block">
                Max Price ($)
              </label>
              <input
                type="number"
                className="input-field w-full text-sm"
                placeholder="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] mb-1 block">
                Min BSR
              </label>
              <input
                type="number"
                className="input-field w-full text-sm"
                placeholder="1"
                value={minBsr}
                onChange={(e) => setMinBsr(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] mb-1 block">
                Max BSR
              </label>
              <input
                type="number"
                className="input-field w-full text-sm"
                placeholder="1000000"
                value={maxBsr}
                onChange={(e) => setMaxBsr(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] mb-1 block">
                Min Reviews
              </label>
              <input
                type="number"
                className="input-field w-full text-sm"
                placeholder="0"
                value={minReviews}
                onChange={(e) => setMinReviews(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="product-card p-3">
              <div className="skeleton w-full h-40 mb-3" />
              <div className="skeleton w-3/4 h-4 mb-2" />
              <div className="skeleton w-1/2 h-4 mb-2" />
              <div className="skeleton w-1/3 h-4" />
            </div>
          ))}
        </div>
      )}

      {/* Results Grid */}
      {!loading && results && results.products && (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-secondary)]">
              Showing{" "}
              <span className="text-[var(--text-primary)] font-medium">
                {results.products.length}
              </span>{" "}
              of{" "}
              <span className="text-[var(--text-primary)] font-medium">
                {results.totalResults.toLocaleString()}
              </span>{" "}
              results
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {results.products.map((product) => (
              <div key={product.id} className="product-card flex flex-col">
                {/* Product Image */}
                <div className="relative bg-[var(--bg-tertiary)] h-44 flex items-center justify-center">
                  <svg width="80" height="80" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 80 L80 80 L60 110 L80 120 L90 100 L90 220 L210 220 L210 100 L220 120 L240 110 L220 80 L200 80 L185 95 Q150 115 115 95 Z" fill="#2a2e3a" stroke="#3b82f6" strokeWidth="2.5"/>
                    <circle cx="150" cy="150" r="25" fill="#3b82f6" opacity="0.2"/>
                    <path d="M150 130 L155 145 L170 145 L158 154 L162 169 L150 160 L138 169 L142 154 L130 145 L145 145 Z" fill="#3b82f6" opacity="0.8"/>
                  </svg>
                  <span className="badge absolute top-2 right-2 bg-[var(--accent)] text-white">
                    BSR #{product.bsr.toLocaleString()}
                  </span>
                </div>

                {/* Product Info */}
                <div className="p-3 flex-1 flex flex-col gap-2">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] line-clamp-2 leading-tight">
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-[var(--success)]">
                      ${product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-[var(--warning)] fill-[var(--warning)]" />
                      <span className="text-xs text-[var(--text-secondary)]">
                        {product.rating.toFixed(1)} ({product.reviews.toLocaleString()})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-auto">
                    <div className="flex items-center gap-1">
                      <TrendingUp size={12} className="text-[var(--purple)]" />
                      <span className="text-xs text-[var(--text-muted)]">
                        ~{product.estimatedDailySales} sales/day
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <Calendar size={11} />
                    <span>Listed: {product.dateListed}</span>
                  </div>

                  {/* View on Amazon button */}
                  <a
                    href={product.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-center text-xs flex items-center justify-center gap-1.5 mt-2"
                  >
                    <ExternalLink size={12} />
                    View on Amazon
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {results.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                className="btn-secondary"
                disabled={page <= 1}
                onClick={() => handleSearch(page - 1)}
              >
                Previous
              </button>
              {Array.from({ length: Math.min(results.totalPages, 7) }, (_, i) => {
                let pageNum: number;
                if (results.totalPages <= 7) {
                  pageNum = i + 1;
                } else if (page <= 4) {
                  pageNum = i + 1;
                } else if (page >= results.totalPages - 3) {
                  pageNum = results.totalPages - 6 + i;
                } else {
                  pageNum = page - 3 + i;
                }
                return (
                  <button
                    key={pageNum}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                      pageNum === page
                        ? "bg-[var(--accent)] text-white"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
                    }`}
                    onClick={() => handleSearch(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                className="btn-secondary"
                disabled={page >= results.totalPages}
                onClick={() => handleSearch(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!loading && !results && (
        <div className="card p-12 text-center">
          <ShoppingBag size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
          <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">
            Search Amazon Products
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            Enter a keyword to discover top-selling Merch by Amazon products.
            Analyze BSR, pricing, reviews, and estimated sales data.
          </p>
        </div>
      )}
    </div>
  );
}
