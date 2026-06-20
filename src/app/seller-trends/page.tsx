"use client";

import { useState } from "react";
import {
  Users,
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  Loader2,
} from "lucide-react";

interface SellerData {
  sellerName: string;
  totalProducts: number;
  avgBSR: number;
  topKeyword: string;
  trend: "up" | "down" | "stable";
  estMonthlySales: number;
}

export default function SellerTrendsPage() {
  const [keyword, setKeyword] = useState("");
  const [timePeriod, setTimePeriod] = useState("30d");
  const [sortBy, setSortBy] = useState("sales");
  const [results, setResults] = useState<SellerData[]>([]);
  const [loading, setLoading] = useState(false);

  const timePeriods = ["7d", "14d", "30d", "90d"];
  const sortOptions = ["Sales", "BSR", "Products"];

  const fetchData = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/seller-trends?keyword=${encodeURIComponent(keyword)}&period=${timePeriod}&sort=${sortBy}`
      );
      const data = await res.json();
      setResults(data.sellers || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp size={16} style={{ color: "var(--success)" }} />;
      case "down":
        return <TrendingDown size={16} style={{ color: "var(--danger)" }} />;
      default:
        return <Minus size={16} style={{ color: "var(--warning)" }} />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "var(--success)";
      case "down":
        return "var(--danger)";
      default:
        return "var(--warning)";
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <Users size={28} style={{ color: "var(--purple)" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Seller Trends
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Track top sellers and analyze their performance over time
        </p>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "flex-end" }}>
          {/* Keyword Input */}
          <div style={{ flex: "1", minWidth: "200px" }}>
            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Keyword
            </label>
            <div style={{ position: "relative" }}>
              <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                className="input-field"
                style={{ width: "100%", paddingLeft: "36px" }}
                placeholder="Enter keyword or niche..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchData()}
              />
            </div>
          </div>

          {/* Time Period */}
          <div>
            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Time Period
            </label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {timePeriods.map((period) => (
                <button
                  key={period}
                  className={`filter-chip ${timePeriod === period ? "active" : ""}`}
                  onClick={() => setTimePeriod(period)}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Sort By
            </label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {sortOptions.map((option) => (
                <button
                  key={option}
                  className={`filter-chip ${sortBy === option.toLowerCase() ? "active" : ""}`}
                  onClick={() => setSortBy(option.toLowerCase())}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Search Button */}
          <button className="btn-primary" onClick={fetchData} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Search"}
          </button>
        </div>
      </div>

      {/* Results Table */}
      {results.length > 0 && (
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th style={{ textAlign: "left", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Seller Name</th>
                  <th style={{ textAlign: "left", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Total Products</th>
                  <th style={{ textAlign: "left", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Avg BSR</th>
                  <th style={{ textAlign: "left", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Top Keyword</th>
                  <th style={{ textAlign: "center", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Trend</th>
                  <th style={{ textAlign: "right", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Est. Monthly Sales</th>
                  <th style={{ textAlign: "center", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {results.map((seller, idx) => (
                  <tr key={idx} className="table-row" style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "0.875rem 1rem", color: "var(--text-primary)", fontWeight: 500 }}>
                      {seller.sellerName}
                    </td>
                    <td style={{ padding: "0.875rem 1rem", color: "var(--text-secondary)" }}>
                      {seller.totalProducts}
                    </td>
                    <td style={{ padding: "0.875rem 1rem", color: "var(--text-secondary)" }}>
                      #{seller.avgBSR.toLocaleString()}
                    </td>
                    <td style={{ padding: "0.875rem 1rem" }}>
                      <span className="badge" style={{ background: "rgba(139, 92, 246, 0.15)", color: "var(--purple)" }}>
                        {seller.topKeyword}
                      </span>
                    </td>
                    <td style={{ padding: "0.875rem 1rem", textAlign: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem", color: getTrendColor(seller.trend) }}>
                        {getTrendIcon(seller.trend)}
                        <span style={{ fontSize: "0.75rem", fontWeight: 500 }}>
                          {seller.trend === "up" ? "Rising" : seller.trend === "down" ? "Falling" : "Stable"}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: "0.875rem 1rem", textAlign: "right", color: "var(--success)", fontWeight: 600 }}>
                      {seller.estMonthlySales.toLocaleString()}
                    </td>
                    <td style={{ padding: "0.875rem 1rem", textAlign: "center" }}>
                      <button className="btn-secondary" style={{ padding: "4px 12px", fontSize: "0.75rem" }}>
                        <Eye size={12} style={{ display: "inline", marginRight: "4px" }} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && results.length === 0 && (
        <div className="card" style={{ padding: "3rem", textAlign: "center" }}>
          <Users size={48} style={{ color: "var(--text-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Search for a keyword to discover top sellers and their trends
          </p>
        </div>
      )}
    </div>
  );
}
