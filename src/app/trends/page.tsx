"use client";

import { useState } from "react";
import { TrendingUp, TrendingDown, Minus, Loader2, ArrowUp, ArrowDown } from "lucide-react";

interface TrendData {
  keyword: string;
  source: string;
  interestOverTime: { month: string; interest: number }[];
  trendDirection: string;
  changePercent: number;
  currentInterest: number;
  peakMonth: string;
  lowMonth: string;
  relatedTopics: string[];
  recommendation: string;
}

export default function TrendsPage() {
  const [query, setQuery] = useState("");
  const [trendData, setTrendData] = useState<TrendData | null>(null);
  const [loading, setLoading] = useState(false);

  const searchTrends = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const response = await fetch(`/api/trends?keyword=${encodeURIComponent(query.trim())}`);
      const data = await response.json();
      setTrendData(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") searchTrends();
  };

  const getTrendIcon = (direction: string) => {
    switch (direction) {
      case "rising": return <TrendingUp className="text-emerald-400" size={20} />;
      case "stable-up": return <TrendingUp className="text-blue-400" size={20} />;
      case "declining": return <TrendingDown className="text-red-400" size={20} />;
      default: return <Minus className="text-yellow-400" size={20} />;
    }
  };

  const getTrendColor = (direction: string) => {
    switch (direction) {
      case "rising": return "text-emerald-400";
      case "stable-up": return "text-blue-400";
      case "declining": return "text-red-400";
      default: return "text-yellow-400";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 pl-12 md:pl-0">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="text-purple-400" size={24} />
          Trend Tracker
        </h1>
        <p className="text-[var(--muted)] mt-1">
          See what is trending and find rising niches before competition
        </p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter a niche or keyword (e.g., pickleball, AI, sourdough)"
            className="flex-1 bg-[var(--background)] border border-[var(--card-border)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
          />
          <button
            onClick={searchTrends}
            disabled={loading || !query.trim()}
            className="bg-purple-500 hover:bg-purple-400 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <TrendingUp size={16} />}
            Analyze
          </button>
        </div>
      </div>

      {trendData && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
              <p className="text-[var(--muted)] text-xs">Trend Direction</p>
              <div className="flex items-center gap-2 mt-1">
                {getTrendIcon(trendData.trendDirection)}
                <span className={`font-semibold capitalize ${getTrendColor(trendData.trendDirection)}`}>
                  {trendData.trendDirection.replace("-", " ")}
                </span>
              </div>
            </div>
            <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
              <p className="text-[var(--muted)] text-xs">Change</p>
              <div className="flex items-center gap-1 mt-1">
                {trendData.changePercent >= 0 ? (
                  <ArrowUp className="text-emerald-400" size={16} />
                ) : (
                  <ArrowDown className="text-red-400" size={16} />
                )}
                <span className={`text-xl font-bold ${trendData.changePercent >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {trendData.changePercent > 0 ? "+" : ""}{trendData.changePercent}%
                </span>
              </div>
            </div>
            <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
              <p className="text-[var(--muted)] text-xs">Peak Month</p>
              <p className="text-xl font-bold mt-1">{trendData.peakMonth}</p>
            </div>
            <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
              <p className="text-[var(--muted)] text-xs">Current Interest</p>
              <p className="text-xl font-bold mt-1">{trendData.currentInterest}/100</p>
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="font-semibold mb-4">Interest Over Time (Last 12 Months)</h3>
            <div className="flex items-end gap-2 h-40">
              {trendData.interestOverTime.map((point, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-[var(--muted)]">{point.interest}</span>
                  <div
                    className="w-full bg-gradient-to-t from-[var(--primary)] to-purple-400 rounded-t-sm transition-all duration-500"
                    style={{ height: `${point.interest}%` }}
                  />
                  <span className="text-xs text-[var(--muted)]">{point.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="font-semibold mb-2">Recommendation</h3>
            <p className="text-lg">{trendData.recommendation}</p>
            <p className="text-xs text-[var(--muted)] mt-2">Source: {trendData.source}</p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="font-semibold mb-3">Related Keywords to Explore</h3>
            <div className="flex flex-wrap gap-2">
              {trendData.relatedTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(topic)}
                  className="bg-[var(--background)] border border-[var(--card-border)] px-3 py-1.5 rounded-lg text-sm hover:border-[var(--primary)] transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {!loading && !trendData && (
        <div className="text-center py-12 text-[var(--muted)]">
          <TrendingUp size={48} className="mx-auto mb-4 opacity-30" />
          <p>Enter a niche keyword to see if it is trending up or down</p>
        </div>
      )}
    </div>
  );
}
