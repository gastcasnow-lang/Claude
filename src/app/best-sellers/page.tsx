"use client";

import { useState } from "react";
import {
  Flame,
  Search,
  ExternalLink,
  Loader2,
  Star,
  TrendingUp,
  Calendar,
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
}

interface BestSellersResponse {
  products: BestSellerProduct[];
  totalResults: number;
  dateRange: string;
}

export default function BestSellersPage() {
  const [keyword, setKeyword] = useState("");
  const [dateRange, setDateRange] = useState("7");
  const [sort, setSort] = useState("bsr");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<BestSellersResponse | null>(null);

  const handleSearch = async () => {
    setLoading(true);
    const params = new URLSearchParams({ dateRange, sort });
    if (keyword.trim()) params.set("keyword", keyword.trim());

    try {
      const res = await fetch(`/api/best-sellers?${params.toString()}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pl-10 md:pl-0">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--orange-bg)", border: "1px solid rgba(240,136,62,0.25)" }}>
          <Flame size={18} style={{ color: "var(--orange)" }} />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Best Sellers</h1>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Top performing products ranked by sales</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-5">
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[180px]">
            <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Keyword</label>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                className="input-field pl-8 text-[13px]"
                placeholder="Filter by keyword..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Date Range</label>
            <div className="flex gap-1.5">
              {[{ v: "7", l: "7d" }, { v: "14", l: "14d" }, { v: "30", l: "30d" }, { v: "90", l: "90d" }].map((r) => (
                <button key={r.v} className={`filter-chip ${dateRange === r.v ? "active" : ""}`} onClick={() => setDateRange(r.v)}>
                  {r.l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Sort</label>
            <select className="input-field text-[13px] w-auto" style={{ padding: "7px 12px" }} value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="bsr">Best BSR</option>
              <option value="sales">Est. Sales</option>
              <option value="reviews">Reviews</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <button className="btn-primary" onClick={handleSearch} disabled={loading}>
            {loading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
            Search
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="card overflow-hidden">
          <div className="p-4 space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="skeleton w-8 h-4" />
                <div className="skeleton w-11 h-11 rounded-lg" />
                <div className="skeleton flex-1 h-4" />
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
            <table className="w-full text-[13px]">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-tertiary)" }}>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>#</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Image</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Product</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>BSR</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Price</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Reviews</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Sales</th>
                  <th className="text-left py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Listed</th>
                  <th className="text-center py-3 px-4 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Link</th>
                </tr>
              </thead>
              <tbody>
                {results.products.map((product, index) => (
                  <tr
                    key={product.id || index}
                    className="table-row cursor-pointer"
                    style={{ borderBottom: "1px solid var(--border)" }}
                    onClick={() => window.open(product.amazonUrl, "_blank")}
                  >
                    <td className="py-3 px-4">
                      <span className="badge badge-blue font-mono">{index + 1}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0" style={{ background: "var(--bg-tertiary)" }}>
                        <img src={product.image} alt={product.title} className="w-full h-full object-contain" />
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-[250px]">
                      <p className="font-medium truncate" style={{ color: "var(--text-primary)" }}>{product.title}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="badge badge-blue">#{product.bsr.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold" style={{ color: "var(--success)" }}>${product.price.toFixed(2)}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Star size={11} style={{ color: "var(--warning)", fill: "var(--warning)" }} />
                        <span style={{ color: "var(--text-secondary)" }}>{product.reviews.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <TrendingUp size={11} style={{ color: "var(--purple)" }} />
                        <span style={{ color: "var(--text-secondary)" }}>~{product.estimatedDailySales}/d</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                        <Calendar size={11} />
                        <span className="text-[11px]">{product.dateListed}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <a
                        href={product.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-[11px]"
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

          <div className="p-4 flex items-center justify-between" style={{ borderTop: "1px solid var(--border)" }}>
            <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
              Showing {results.products.length} of {results.totalResults} products
            </p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !results && (
        <div className="card p-16 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center" style={{ background: "var(--orange-bg)", border: "1px solid rgba(240,136,62,0.25)" }}>
            <Flame size={24} style={{ color: "var(--orange)" }} />
          </div>
          <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Discover Best Sellers</h3>
          <p className="text-[13px] max-w-md mx-auto mb-5" style={{ color: "var(--text-muted)" }}>
            Browse top-performing products across Merch by Amazon. Filter by date, category, and product type.
          </p>
          <button className="btn-primary" onClick={handleSearch}>
            <Flame size={14} />
            Load Best Sellers
          </button>
        </div>
      )}
    </div>
  );
}
