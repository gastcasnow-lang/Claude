"use client";

import { useState, useEffect } from "react";
import { Flame, Loader2, RefreshCw, TrendingUp, Clock, BarChart3, Copy, ExternalLink } from "lucide-react";

interface HotNiche {
  keyword: string;
  category: string;
  salesEstimate: string;
  competition: string;
  competitionScore: number;
  trendDirection: string;
  daysOnMarket: number;
  bsr: number;
  tip: string;
  tags: string[];
}

export default function HotNichesPage() {
  const [niches, setNiches] = useState<HotNiche[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState<number | null>(null);

  const fetchHotNiches = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/hot-niches");
      const data = await response.json();
      setNiches(data.niches || []);
      setLastUpdated(data.lastUpdated || "");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotNiches();
  }, []);

  const copyKeyword = (keyword: string, index: number) => {
    navigator.clipboard.writeText(keyword);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const categories = ["all", ...Array.from(new Set(niches.map((n) => n.category)))];

  const filteredNiches = filter === "all"
    ? niches
    : niches.filter((n) => n.category === filter);

  const getCompColor = (score: number) => {
    if (score <= 3) return "text-emerald-400";
    if (score <= 5) return "text-blue-400";
    if (score <= 7) return "text-amber-400";
    return "text-red-400";
  };

  const getCompBg = (score: number) => {
    if (score <= 3) return "bg-emerald-400/10 border-emerald-400/20";
    if (score <= 5) return "bg-blue-400/10 border-blue-400/20";
    if (score <= 7) return "bg-amber-400/10 border-amber-400/20";
    return "bg-red-400/10 border-red-400/20";
  };

  const getTrendBadge = (direction: string) => {
    switch (direction) {
      case "hot": return { text: "HOT", color: "bg-red-500/20 text-red-300 border-red-500/30" };
      case "rising": return { text: "Rising", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" };
      default: return { text: "Stable", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" };
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 pl-12 md:pl-0">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Flame className="text-orange-400" size={24} />
          Hot Niches
        </h1>
        <p className="text-[var(--muted)] mt-1">
          Trending keywords with high sales and low competition — posted in the last 2 weeks
        </p>
      </div>

      {/* Controls */}
      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4 mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors capitalize ${
                  filter === cat
                    ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                    : "bg-[var(--background)] text-[var(--muted)] border-[var(--card-border)] hover:border-[var(--primary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            onClick={fetchHotNiches}
            disabled={loading}
            className="flex items-center gap-2 text-xs text-[var(--muted)] hover:text-white transition-colors"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
        {lastUpdated && (
          <p className="text-xs text-[var(--muted)] mt-2">
            Last updated: {new Date(lastUpdated).toLocaleString()}
          </p>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-16">
          <Loader2 size={32} className="animate-spin mx-auto text-[var(--primary)]" />
          <p className="text-sm text-[var(--muted)] mt-3">Discovering hot niches...</p>
        </div>
      )}

      {/* Results */}
      {!loading && filteredNiches.length > 0 && (
        <div className="space-y-4">
          {filteredNiches.map((niche, index) => (
            <div
              key={index}
              className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 card-hover"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-lg">{niche.keyword}</h3>
                    {niche.tags.map((tag, i) => {
                      const badge = tag === "Hot" || tag === "Rising"
                        ? getTrendBadge(tag.toLowerCase())
                        : { text: tag, color: "bg-[var(--primary)]/10 text-[var(--primary-hover)] border-[var(--primary)]/20" };
                      return (
                        <span
                          key={i}
                          className={`text-xs px-2 py-0.5 rounded-full border ${badge.color}`}
                        >
                          {badge.text}
                        </span>
                      );
                    })}
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">Category: {niche.category}</p>
                </div>
                <button
                  onClick={() => copyKeyword(niche.keyword, index)}
                  className="text-[var(--muted)] hover:text-white transition-colors p-2"
                  title="Copy keyword"
                >
                  {copied === index ? (
                    <span className="text-[var(--accent)] text-xs">Copied!</span>
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                <div className="bg-[var(--background)] rounded-lg p-2.5">
                  <div className="flex items-center gap-1 mb-1">
                    <BarChart3 size={12} className="text-[var(--muted)]" />
                    <span className="text-xs text-[var(--muted)]">Sales</span>
                  </div>
                  <p className="text-sm font-medium text-emerald-400">{niche.salesEstimate}</p>
                </div>
                <div className={`rounded-lg p-2.5 border ${getCompBg(niche.competitionScore)}`}>
                  <span className="text-xs text-[var(--muted)]">Competition</span>
                  <p className={`text-sm font-medium ${getCompColor(niche.competitionScore)}`}>
                    {niche.competition}
                  </p>
                </div>
                <div className="bg-[var(--background)] rounded-lg p-2.5">
                  <div className="flex items-center gap-1 mb-1">
                    <TrendingUp size={12} className="text-[var(--muted)]" />
                    <span className="text-xs text-[var(--muted)]">Trend</span>
                  </div>
                  <p className="text-sm font-medium capitalize">{niche.trendDirection}</p>
                </div>
                <div className="bg-[var(--background)] rounded-lg p-2.5">
                  <div className="flex items-center gap-1 mb-1">
                    <Clock size={12} className="text-[var(--muted)]" />
                    <span className="text-xs text-[var(--muted)]">Age</span>
                  </div>
                  <p className="text-sm font-medium">{niche.daysOnMarket} days</p>
                </div>
              </div>

              {/* Amazon Links */}
              <div className="flex flex-wrap gap-2 mb-3">
                <a
                  href={`https://www.amazon.com/s?k=${encodeURIComponent(niche.keyword + " shirt")}&i=fashion&rh=n%3A7141123011%2Cp_6%3AATVPDKIKX0DER`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary-hover)] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[var(--primary)]/20 transition-colors"
                >
                  <ExternalLink size={12} />
                  View on Amazon
                </a>
                <a
                  href={`https://www.amazon.com/s?k=${encodeURIComponent(niche.keyword + " t-shirt")}&i=fashion&s=date-desc-rank&rh=n%3A7141123011%2Cp_6%3AATVPDKIKX0DER`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-emerald-400/20 transition-colors"
                >
                  <Clock size={12} />
                  Newest First
                </a>
                <a
                  href={`https://www.amazon.com/s?k=${encodeURIComponent(niche.keyword + " shirt")}&i=fashion&s=review-rank&rh=n%3A7141123011%2Cp_6%3AATVPDKIKX0DER`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-amber-400/20 transition-colors"
                >
                  <BarChart3 size={12} />
                  Best Sellers
                </a>
              </div>

              {/* Tip */}
              <div className="bg-amber-400/5 border border-amber-400/10 rounded-lg px-3 py-2">
                <p className="text-xs text-amber-200">
                  <span className="font-medium">Tip:</span> {niche.tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredNiches.length === 0 && (
        <div className="text-center py-12 text-[var(--muted)]">
          <Flame size={48} className="mx-auto mb-4 opacity-30" />
          <p>No niches found for this category. Try a different filter.</p>
        </div>
      )}

      {/* Info Box */}
      {!loading && (
        <div className="mt-6 bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
          <h3 className="text-sm font-medium mb-2">How to Use Hot Niches</h3>
          <ul className="text-xs text-[var(--muted)] space-y-1.5">
            <li>1. Pick a niche with <strong>Low Competition</strong> + <strong>High Sales</strong></li>
            <li>2. Check the trademark before designing (use Trademark Checker)</li>
            <li>3. Create 3-5 design variations targeting this keyword</li>
            <li>4. Use the exact keyword in your title and bullet points</li>
            <li>5. Upload quickly — these opportunities don&apos;t last forever!</li>
          </ul>
        </div>
      )}
    </div>
  );
}
