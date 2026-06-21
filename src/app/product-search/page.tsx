"use client";

import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Star,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Filter,
  Loader2,
  TrendingUp,
  Calendar,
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
}

interface SearchResults {
  products: Product[];
  totalResults: number;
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
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);

  const handleSearch = async () => {
    if (!keyword.trim()) return;
    setLoading(true);

    const params = new URLSearchParams({
      keyword: keyword.trim(),
      marketplace,
      productType,
      sort,
    });
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (minBsr) params.set("minBsr", minBsr);
    if (maxBsr) params.set("maxBsr", maxBsr);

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

  return (
    <div className="max-w-7xl mx-auto fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pl-10 md:pl-0">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--accent-bg)", border: "1px solid var(--accent-border)" }}>
          <ShoppingBag size={18} style={{ color: "var(--accent)" }} />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Product Search</h1>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Search millions of Merch by Amazon products</p>
        </div>
      </div>

      {/* Search Card */}
      <div className="card p-5 mb-5">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search keywords (e.g., funny cat, gym motivation, retro sunset)..."
              className="input-field pl-10"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <button className="btn-primary" onClick={handleSearch} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            Search
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 mt-4">
          <select className="input-field text-[13px] w-auto" style={{ padding: "8px 12px" }} value={marketplace} onChange={(e) => setMarketplace(e.target.value)}>
            <option value="amazon_us">Amazon US</option>
            <option value="amazon_uk">Amazon UK</option>
            <option value="amazon_de">Amazon DE</option>
          </select>
          <select className="input-field text-[13px] w-auto" style={{ padding: "8px 12px" }} value={productType} onChange={(e) => setProductType(e.target.value)}>
            <option value="all">All Products</option>
            <option value="tshirt">T-Shirt</option>
            <option value="hoodie">Hoodie</option>
            <option value="tank_top">Tank Top</option>
            <option value="long_sleeve">Long Sleeve</option>
          </select>
          <select className="input-field text-[13px] w-auto" style={{ padding: "8px 12px" }} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevance">Sort: Relevance</option>
            <option value="bsr">Best Seller Rank</option>
            <option value="newest">Newest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="most_reviews">Most Reviews</option>
          </select>
          <button className="btn-secondary" onClick={() => setShowAdvanced(!showAdvanced)}>
            <Filter size={13} />
            Filters
            {showAdvanced ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="mt-4 pt-4 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ borderTop: "1px solid var(--border)" }}>
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Min Price ($)</label>
              <input type="number" className="input-field text-[13px]" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            </div>
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Max Price ($)</label>
              <input type="number" className="input-field text-[13px]" placeholder="50" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Min BSR</label>
              <input type="number" className="input-field text-[13px]" placeholder="1" value={minBsr} onChange={(e) => setMinBsr(e.target.value)} />
            </div>
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Max BSR</label>
              <input type="number" className="input-field text-[13px]" placeholder="1000000" value={maxBsr} onChange={(e) => setMaxBsr(e.target.value)} />
            </div>
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card p-3">
              <div className="skeleton w-full h-44 mb-3" />
              <div className="skeleton w-3/4 h-4 mb-2" />
              <div className="skeleton w-1/2 h-4 mb-2" />
              <div className="skeleton w-1/3 h-4" />
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {!loading && results && results.products && (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-[13px]" style={{ color: "var(--text-muted)" }}>
              Found <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{results.totalResults}</span> products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {results.products.map((product) => (
              <a
                key={product.id}
                href={product.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="product-card flex flex-col cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 flex items-center justify-center" style={{ background: "var(--bg-tertiary)" }}>
                  <img src={product.image} alt={product.title} className="h-full w-full object-contain p-3" />
                  <span className="badge badge-blue absolute top-2.5 right-2.5">
                    BSR #{product.bsr.toLocaleString()}
                  </span>
                </div>

                {/* Info */}
                <div className="p-3.5 flex-1 flex flex-col gap-2">
                  <h3 className="text-[13px] font-medium leading-tight line-clamp-2" style={{ color: "var(--text-primary)" }}>
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold" style={{ color: "var(--success)" }}>
                      ${product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star size={11} style={{ color: "var(--warning)", fill: "var(--warning)" }} />
                      <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                        {product.rating} ({product.reviews.toLocaleString()})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-2" style={{ borderTop: "1px solid var(--border)" }}>
                    <div className="flex items-center gap-1">
                      <TrendingUp size={11} style={{ color: "var(--purple)" }} />
                      <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                        ~{product.estimatedDailySales}/day
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={11} style={{ color: "var(--text-muted)" }} />
                      <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                        {product.dateListed}
                      </span>
                    </div>
                  </div>

                  <div className="btn-secondary justify-center text-[11px] mt-1.5">
                    <ExternalLink size={11} />
                    View on Amazon
                  </div>
                </div>
              </a>
            ))}
          </div>
        </>
      )}

      {/* Empty State */}
      {!loading && !results && (
        <div className="card p-16 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center" style={{ background: "var(--accent-bg)", border: "1px solid var(--accent-border)" }}>
            <ShoppingBag size={24} style={{ color: "var(--accent)" }} />
          </div>
          <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
            Search Amazon Products
          </h3>
          <p className="text-[13px] max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>
            Enter a keyword to discover top-selling Merch by Amazon products with BSR, pricing, reviews, and sales estimates.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {["funny cat", "gym motivation", "retro sunset", "dog mom", "nurse life"].map((s) => (
              <button key={s} className="filter-chip" onClick={() => { setKeyword(s); }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
