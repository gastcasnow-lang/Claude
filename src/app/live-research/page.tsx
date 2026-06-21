"use client";

import { useState } from "react";
import {
  Eye,
  Search,
  ExternalLink,
  Loader2,
  Zap,
  TrendingUp,
  Tag,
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
      const res = await fetch(`/api/live-research?keyword=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto fade-in">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pl-10 md:pl-0">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--purple-bg)", border: "1px solid rgba(188,140,255,0.25)" }}>
          <Eye size={18} style={{ color: "var(--purple)" }} />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Live Research</h1>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Real-time Amazon autocomplete data with product results</p>
        </div>
      </div>

      {/* Search */}
      <div className="card p-6 mb-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Zap size={14} style={{ color: "var(--warning)" }} />
          <span className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
            Enter a keyword to get live suggestions and product data from Amazon
          </span>
        </div>
        <div className="flex gap-3 max-w-xl mx-auto">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Enter a niche or keyword..."
              className="input-field pl-10"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleResearch()}
            />
          </div>
          <button className="btn-primary" onClick={() => handleResearch()} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
            Research
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card p-4">
              <div className="skeleton w-48 h-5 mb-3" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="card p-3"><div className="skeleton w-full h-32 mb-2" /><div className="skeleton w-3/4 h-3" /></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {!loading && results && (
        <div className="space-y-5">
          {/* Related Keywords */}
          {results.relatedKeywords && results.relatedKeywords.length > 0 && (
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={13} style={{ color: "var(--accent)" }} />
                <h2 className="text-[13px] font-semibold" style={{ color: "var(--text-primary)" }}>Related Keywords</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {results.relatedKeywords.map((kw) => (
                  <button key={kw} className="filter-chip" onClick={() => handleResearch(kw)}>{kw}</button>
                ))}
              </div>
            </div>
          )}

          {/* Keyword Results */}
          {results.keywordResults && results.keywordResults.map((kr) => (
            <div key={kr.keyword} className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={13} style={{ color: "var(--success)" }} />
                <h2 className="text-[14px] font-semibold" style={{ color: "var(--text-primary)" }}>&ldquo;{kr.keyword}&rdquo;</h2>
                <span className="badge badge-green">{kr.products.length} products</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {kr.products.map((product) => (
                  <a key={product.id} href={product.amazonUrl} target="_blank" rel="noopener noreferrer" className="product-card flex flex-col">
                    <div className="h-36 flex items-center justify-center relative" style={{ background: "var(--bg-tertiary)" }}>
                      <img src={product.image} alt={product.title} className="h-full w-full object-contain p-2" />
                      <span className="badge badge-blue absolute top-2 right-2 text-[10px]">BSR #{product.bsr.toLocaleString()}</span>
                    </div>
                    <div className="p-3 flex-1 flex flex-col gap-1.5">
                      <h3 className="text-[12px] font-medium line-clamp-2 leading-tight" style={{ color: "var(--text-primary)" }}>{product.title}</h3>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-sm font-bold" style={{ color: "var(--success)" }}>${product.price.toFixed(2)}</span>
                        <div className="flex items-center gap-1 text-[11px]" style={{ color: "var(--accent)" }}>
                          <ExternalLink size={10} /> Amazon
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !results && (
        <div className="card p-16 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center" style={{ background: "var(--purple-bg)", border: "1px solid rgba(188,140,255,0.25)" }}>
            <Eye size={24} style={{ color: "var(--purple)" }} />
          </div>
          <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Live Amazon Research</h3>
          <p className="text-[13px] max-w-lg mx-auto mb-5" style={{ color: "var(--text-muted)" }}>
            Get real-time autocomplete suggestions and top-ranking products for each keyword variation.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["funny cat", "gym motivation", "retro sunset", "dog mom", "nurse life"].map((s) => (
              <button key={s} className="filter-chip" onClick={() => handleResearch(s)}>{s}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
