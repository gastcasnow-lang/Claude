"use client";

import { useState } from "react";
import {
  PieChart,
  Search,
  TrendingUp,
  Target,
  DollarSign,
  Package,
  Users,
  BarChart3,
  Sun,
  Loader2,
  Lightbulb,
} from "lucide-react";

interface NicheData {
  nicheScore: number;
  competitionLevel: string;
  avgBSR: number;
  avgPrice: number;
  totalProducts: number;
  topSellers: number;
  opportunityScore: number;
  seasonality: string;
  topOpportunities: string[];
  recommendation: string;
}

export default function NicheAnalysisPage() {
  const [keyword, setKeyword] = useState("");
  const [data, setData] = useState<NicheData | null>(null);
  const [loading, setLoading] = useState(false);


  const fetchData = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/niche-analysis?keyword=${encodeURIComponent(keyword)}`);
      const result = await res.json();
      setData(result);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "var(--success)";
    if (score >= 60) return "var(--accent)";
    if (score >= 40) return "var(--warning)";
    return "var(--danger)";
  };

  const getCompetitionColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "low": return "var(--success)";
      case "medium": return "var(--warning)";
      case "high": return "var(--danger)";
      default: return "var(--text-muted)";
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <PieChart size={28} style={{ color: "#14b8a6" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Niche Analysis
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Evaluate niche potential with comprehensive market analysis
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
              placeholder="Enter a niche keyword to analyze..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchData()}
            />
          </div>
          <button className="btn-primary" onClick={fetchData} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Analyze"}
          </button>
        </div>
      </div>


      {/* Results Dashboard */}
      {data && (
        <div>
          {/* Niche Score */}
          <div className="card" style={{ padding: "2rem", marginBottom: "1.5rem", textAlign: "center" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Overall Niche Score
            </p>
            <div style={{ fontSize: "4rem", fontWeight: 800, color: getScoreColor(data.nicheScore), lineHeight: 1 }}>
              {data.nicheScore}
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
              out of 100
            </p>
          </div>

          {/* Metric Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
            <MetricCard icon={<Target size={20} />} label="Competition Level" value={data.competitionLevel} color={getCompetitionColor(data.competitionLevel)} />
            <MetricCard icon={<BarChart3 size={20} />} label="Avg BSR" value={`#${data.avgBSR.toLocaleString()}`} color="var(--accent)" />
            <MetricCard icon={<DollarSign size={20} />} label="Avg Price" value={`$${data.avgPrice.toFixed(2)}`} color="var(--success)" />
            <MetricCard icon={<Package size={20} />} label="Total Products" value={data.totalProducts.toLocaleString()} color="var(--warning)" />
            <MetricCard icon={<Users size={20} />} label="Top Sellers" value={data.topSellers.toString()} color="var(--purple)" />
          </div>

          {/* Opportunity Meter */}
          <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <span style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "0.9rem" }}>Opportunity Meter</span>
              <span style={{ color: getScoreColor(data.opportunityScore), fontWeight: 700 }}>{data.opportunityScore}%</span>
            </div>
            <div style={{ height: "10px", background: "var(--bg-tertiary)", borderRadius: "5px", overflow: "hidden" }}>
              <div style={{ width: `${data.opportunityScore}%`, height: "100%", background: `linear-gradient(90deg, var(--danger), var(--warning), var(--success))`, borderRadius: "5px", transition: "width 0.5s ease" }} />
            </div>
          </div>


          {/* Seasonality */}
          <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Sun size={20} style={{ color: "var(--warning)" }} />
              <div>
                <p style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "0.9rem" }}>Seasonality</p>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>{data.seasonality}</p>
              </div>
            </div>
          </div>

          {/* Top Opportunities */}
          <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <TrendingUp size={18} style={{ color: "var(--success)" }} />
              <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem" }}>Top Opportunities</h3>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {data.topOpportunities.map((opp, idx) => (
                <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 0", borderBottom: idx < data.topOpportunities.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "rgba(16, 185, 129, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", color: "var(--success)", fontWeight: 700 }}>
                    {idx + 1}
                  </div>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendation */}
          <div className="card" style={{ padding: "1.25rem", borderLeft: "3px solid var(--accent)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <Lightbulb size={18} style={{ color: "var(--accent)" }} />
              <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem" }}>Recommendation</h3>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6 }}>
              {data.recommendation}
            </p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !data && (
        <div className="card" style={{ padding: "3rem", textAlign: "center" }}>
          <PieChart size={48} style={{ color: "var(--text-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Enter a niche keyword to get a comprehensive market analysis
          </p>
        </div>
      )}
    </div>
  );
}


function MetricCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="card" style={{ padding: "1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", color }}>
        {icon}
      </div>
      <div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</p>
        <p style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: "1.1rem" }}>{value}</p>
      </div>
    </div>
  );
}
