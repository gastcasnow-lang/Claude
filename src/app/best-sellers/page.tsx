"use client";

import { useState } from "react";
import {
  Flame,
  Search,
  ExternalLink,
  Loader2,
  Calendar,
  ArrowUpDown,
  TrendingUp,
  Star,
} from "lucide-react";

interface BestSellerProduct {
  id: string;
  rank: number;
  title: string;
  image: string;
  bsr: number;
  price: number;
  reviews: number;
  rating: number;
  estimatedDailySales: number;
  amazonUrl: string;
  dateListed: string;
  category: string;
}

interface BestSellersResponse {
  products: BestSellerProduct[];
  totalResults: number;
  dateRange: string;
}

export default function BestSellersPage() {
  const [keyword, setKeyword] = useState("");
  const [dateRange, setDateRange] = useState("7");
  const [category, setCategory] = useState("all");
  const [productType, setProductType] = useState("all");
  const [sort, setSort] = useState("rank");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<BestSellersResponse | null>(null);

  const handleSearch = async () => {
    setLoading(true);

    const params = new URLSearchParams({
      dateRange,
      category,
      productType,
      sort,
    });

    if (keyword.trim()) params.set("keyword", keyword.trim());

    try {
      const res = await fetch(`/api/best-sellers?${params.toString()}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Failed to fetch best sellers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Flame size={24} className="text-[var(--orange)]" />
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Best Sellers - Top Performing Products
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Discover the highest-ranking Merch by Amazon products by sales performance
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-3 items-end">
          {/* Keyword Search */}
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs text-[var(--text-muted)] mb-1 block">
              Keyword Filter
            </label>
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                placeholder="Filter by keyword..."
                className="input-field w-full pl-8 text-sm"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>

          {/* Date Range */}
          <div>
            <label className="text-xs text-[var(--text-muted)] mb-1 block">
              Date Range
            </label>
            <div className="flex gap-1">
              {[
                { value: "7", label: "7 days" },
                { value: "14", label: "14 days" },
                { value: "30", label: "30 days" },
                { value: "90", label: "90 days" },
              ].map((range) => (
                <button
                  key={range.value}
                  className={`filter-chip ${dateRange === range.value ? "active" : ""}`}
                  onClick={() => setDateRange(range.value)}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-xs text-[var(--text-muted)] mb-1 block">
              Category
            </label>
            <select
              className="input-field text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="clothing">Clothing</option>
              <option value="novelty">Novelty &amp; Humor</option>
              <option value="sports">Sports &amp; Outdoors</option>
              <option value="animals">Animals &amp; Pets</option>
              <option value="holidays">Holidays &amp; Seasons</option>
              <option value="professions">Professions</option>
            </select>
          </div>

          {/* Product Type */}
          <div>
            <label className="text-xs text-[var(--text-muted)] mb-1 block">
              Product Type
            </label>
            <select
              className="input-field text-sm"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="tshirt">T-Shirt</option>
              <option value="hoodie">Hoodie</option>
              <option value="tank_top">Tank Top</option>
              <option value="long_sleeve">Long Sleeve</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="text-xs text-[var(--text-muted)] mb-1 block">
              Sort By
            </label>
            <select
              className="input-field text-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="rank">Rank</option>
              <option value="bsr">Best BSR</option>
              <option value="sales">Est. Sales</option>
              <option value="reviews">Most Reviews</option>
              <option value="newest">Newest</option>
              <option value="price_high">Price High-Low</option>
            </select>
          </div>

          {/* Search Button */}
          <button
            className="btn-primary flex items-center gap-2"
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Search size={14} />
            )}
            Search
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="card overflow-hidden">
          <div className="p-4 space-y-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="skeleton w-8 h-4" />
                <div className="skeleton w-12 h-12 rounded" />
                <div className="skeleton flex-1 h-4" />
                <div className="skeleton w-16 h-4" />
                <div className="skeleton w-14 h-4" />
                <div className="skeleton w-16 h-4" />
                <div className="skeleton w-14 h-4" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results Table */}
      {!loading && results && results.products && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-tertiary)]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    #
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Image
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Product Title
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    <div className="flex items-center gap-1">
                      BSR <ArrowUpDown size={10} />
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Price
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Reviews
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Est. Sales
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Listed
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Link
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.products.map((product, index) => (
                  <tr
                    key={product.id}
                    className="table-row border-b border-[var(--border)] cursor-pointer"
                    onClick={() =>
                      product.amazonUrl &&
                      window.open(product.amazonUrl, "_blank")
                    }
                  >
                    <td className="py-3 px-4">
                      <span className="badge bg-[var(--bg-tertiary)] text-[var(--text-secondary)] font-mono">
                        {product.rank || index + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="w-10 h-10 rounded bg-[var(--bg-tertiary)] overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8 6H6L4 9L6 10L7 8V18H17V8L18 10L20 9L18 6H16L14.5 7.5Q12 9.5 9.5 7.5L8 6Z" fill="#3b82f6" opacity="0.6"/>
                        </svg>
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-[280px]">
                      <p className="text-[var(--text-primary)] font-medium truncate">
                        {product.title}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">
                        #{product.bsr.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[var(--success)] font-semibold">
                        ${product.price.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Star
                          size={11}
                          className="text-[var(--warning)] fill-[var(--warning)]"
                        />
                        <span className="text-[var(--text-secondary)]">
                          {product.reviews.toLocaleString()}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <TrendingUp size={11} className="text-[var(--purple)]" />
                        <span className="text-[var(--text-secondary)]">
                          ~{product.estimatedDailySales}/day
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-[var(--text-muted)]">
                        <Calendar size={11} />
                        <span className="text-xs">{product.dateListed}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <a
                        href={product.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-1 text-xs"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={11} />
                        Amazon
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Results summary */}
          <div className="p-4 border-t border-[var(--border)] flex items-center justify-between">
            <p className="text-xs text-[var(--text-muted)]">
              Showing {results.products.length} of{" "}
              {results.totalResults.toLocaleString()} products
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Data range: {results.dateRange}
            </p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !results && (
        <div className="card p-12 text-center">
          <Flame size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
          <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">
            Discover Best Sellers
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            Browse top-performing products across Merch by Amazon. Filter by date range,
            category, and product type to find winning designs.
          </p>
          <button
            className="btn-primary mt-4 inline-flex items-center gap-2"
            onClick={handleSearch}
          >
            <Flame size={14} />
            Load Best Sellers
          </button>
        </div>
      )}
    </div>
  );
}
