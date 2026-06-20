"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  ExternalLink,
  BarChart3,
  Calendar,
  Loader2,
  Lightbulb,
} from "lucide-react";

interface TrendData {
  keyword: string;
  trendDirection: "rising" | "falling" | "stable";
  changePercent: number;
  interestOverTime: { month: string; interest: number }[];
  peakMonth: string;
  lowMonth: string;
  relatedTopics: string[];
  recommendation: string;
}

export default function TrendsPage() {
  const [keyword, setKeyword] = useState("");
  const [data, setData] = useState<TrendData | null>(null);
  const [loading, setLoading] = useState(false);


  const fetchTrends = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/trends?keyword=${encodeURIComponent(keyword)}`);
      const result = await res.json();
      setData(result);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = () => {
    if (!data) return null;
    switch (data.trendDirection) {
      case "rising": return <TrendingUp size={32} style={{ color: "var(--success)" }} />;
      case "falling": return <TrendingDown size={32} style={{ color: "var(--danger)" }} />;
      default: return <Minus size={32} style={{ color: "var(--warning)" }} />;
    }
  };

  const getTrendColor = () => {
    if (!data) return "var(--text-muted)";
    switch (data.trendDirection) {
      case "rising": return "var(--success)";
      case "falling": return "var(--danger)";
      default: return "var(--warning)";
    }
  };

  const maxInterest = data ? Math.max(...data.interestOverTime.map((d) => d.interest)) : 100;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <BarChart3 size={28} style={{ color: "var(--accent)" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Trends Research
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Analyze keyword trends and discover seasonal opportunities
        </p>
      </div>

      {/* Search */}
      <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              className="input-field"
              style={{ width: "100%", paddingLeft: "36px" }}
              placeholder="Enter a keyword to analyze trends..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchTrends()}
            />
          </div>
          <button className="btn-primary" onClick={fetchTrends} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Analyze"}
          </button>
        </div>
      </div>


      {/* Results */}
      {data && (
        <div>
          {/* Trend Direction Card */}
          <div className="card" style={{ padding: "2rem", marginBottom: "1.5rem", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "0.5rem" }}>
              {getTrendIcon()}
              <span style={{ fontSize: "2.5rem", fontWeight: 800, color: getTrendColor(), textTransform: "capitalize" }}>
                {data.trendDirection}
              </span>
            </div>
            <p style={{ color: getTrendColor(), fontSize: "1.25rem", fontWeight: 600 }}>
              {data.trendDirection === "rising" ? "+" : data.trendDirection === "falling" ? "-" : ""}{data.changePercent}% change
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
              Keyword: &quot;{data.keyword}&quot;
            </p>
          </div>

          {/* Bar Chart - 12 months */}
          <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
            <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem", marginBottom: "1rem" }}>
              Interest Over Time (12 Months)
            </h3>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "200px", padding: "0.5rem 0" }}>
              {data.interestOverTime.map((item, idx) => {
                const height = `${(item.interest / maxInterest) * 100}%`;
                const isMax = item.month === data.peakMonth;
                const isMin = item.month === data.lowMonth;
                let barColor = "var(--accent)";
                if (isMax) barColor = "var(--success)";
                if (isMin) barColor = "var(--danger)";
                return (
                  <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end" }}>
                    <span style={{ fontSize: "0.6rem", color: "var(--text-muted)", marginBottom: "4px" }}>
                      {item.interest}
                    </span>
                    <div style={{ width: "100%", height, background: barColor, borderRadius: "4px 4px 0 0", minHeight: "4px", transition: "height 0.3s ease" }} />
                    <span style={{ fontSize: "0.6rem", color: isMax || isMin ? barColor : "var(--text-muted)", marginTop: "6px", fontWeight: isMax || isMin ? 700 : 400 }}>
                      {item.month.slice(0, 3)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>


          {/* Peak & Low Month */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
            <div className="card" style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Calendar size={20} style={{ color: "var(--success)" }} />
              <div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.7rem", textTransform: "uppercase" }}>Peak Month</p>
                <p style={{ color: "var(--success)", fontWeight: 700 }}>{data.peakMonth}</p>
              </div>
            </div>
            <div className="card" style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Calendar size={20} style={{ color: "var(--danger)" }} />
              <div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.7rem", textTransform: "uppercase" }}>Low Month</p>
                <p style={{ color: "var(--danger)", fontWeight: 700 }}>{data.lowMonth}</p>
              </div>
            </div>
          </div>

          {/* Related Trending Topics */}
          <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
            <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem", marginBottom: "0.75rem" }}>
              Related Trending Topics
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {data.relatedTopics.map((topic, idx) => (
                <span key={idx} className="filter-chip active">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Recommendation */}
          <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem", borderLeft: "3px solid var(--accent)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <Lightbulb size={18} style={{ color: "var(--accent)" }} />
              <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem" }}>Recommendation</h3>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6 }}>
              {data.recommendation}
            </p>
          </div>

          {/* Search on Amazon Link */}
          <a
            href={`https://www.amazon.com/s?k=${encodeURIComponent(data.keyword)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}
          >
            <ExternalLink size={16} />
            Search this on Amazon
          </a>
        </div>
      )}

      {/* Empty State */}
      {!loading && !data && (
        <div className="card" style={{ padding: "3rem", textAlign: "center" }}>
          <BarChart3 size={48} style={{ color: "var(--text-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Enter a keyword to analyze its trend data and seasonality
          </p>
        </div>
      )}
    </div>
  );
}
