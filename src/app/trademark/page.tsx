"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  Search,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  Loader2,
  Eye,
} from "lucide-react";

interface TrademarkResult {
  keyword: string;
  trademarked: boolean;
  safe: boolean;
  message: string;
  verifyUrl: string;
  results: string[];
}

interface WatchlistItem {
  keyword: string;
  status: "safe" | "warning";
  lastChecked: string;
}

export default function TrademarkPage() {
  const [keyword, setKeyword] = useState("");
  const [result, setResult] = useState<TrademarkResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);


  useEffect(() => {
    const saved = localStorage.getItem("trademark-watchlist");
    if (saved) {
      setWatchlist(JSON.parse(saved));
    }
  }, []);

  const saveWatchlist = (items: WatchlistItem[]) => {
    setWatchlist(items);
    localStorage.setItem("trademark-watchlist", JSON.stringify(items));
  };

  const checkTrademark = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/trademark?keyword=${encodeURIComponent(keyword)}`);
      const data = await res.json();
      setResult(data);
    } catch {
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const addToWatchlist = () => {
    if (!keyword.trim()) return;
    const exists = watchlist.find((w) => w.keyword.toLowerCase() === keyword.toLowerCase());
    if (exists) return;
    const newItem: WatchlistItem = {
      keyword: keyword.trim(),
      status: result?.safe ? "safe" : "warning",
      lastChecked: new Date().toLocaleDateString(),
    };
    saveWatchlist([...watchlist, newItem]);
  };

  const removeFromWatchlist = (kw: string) => {
    saveWatchlist(watchlist.filter((w) => w.keyword !== kw));
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <Shield size={28} style={{ color: "var(--danger)" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Trademark Checker & Watchlist
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Check keywords for trademark conflicts and monitor your watchlist
        </p>
      </div>


      {/* Search Section */}
      <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
        <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem", marginBottom: "1rem" }}>
          Check Trademark
        </h3>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              className="input-field"
              style={{ width: "100%", paddingLeft: "36px" }}
              placeholder="Enter keyword or phrase to check..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checkTrademark()}
            />
          </div>
          <button className="btn-primary" onClick={checkTrademark} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Check"}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div style={{ marginTop: "1.25rem", padding: "1rem", background: "var(--bg-tertiary)", borderRadius: "8px", border: `1px solid ${result.safe ? "var(--success)" : "var(--danger)"}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              {result.safe ? (
                <CheckCircle size={24} style={{ color: "var(--success)" }} />
              ) : (
                <AlertTriangle size={24} style={{ color: "var(--danger)" }} />
              )}
              <span style={{ fontSize: "1.1rem", fontWeight: 700, color: result.safe ? "var(--success)" : "var(--danger)" }}>
                {result.safe ? "Safe to Use" : "Trademarked"}
              </span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: "0.75rem" }}>
              {result.message}
            </p>
            {result.results.length > 0 && (
              <div style={{ marginBottom: "0.75rem" }}>
                <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: "0.5rem" }}>Matching trademarks:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {result.results.map((r, idx) => (
                    <span key={idx} className="badge" style={{ background: "rgba(239, 68, 68, 0.15)", color: "var(--danger)" }}>
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}


            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
              <a
                href={result.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                <ExternalLink size={14} />
                Verify on USPTO.gov
              </a>
              <button className="btn-secondary" onClick={addToWatchlist} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <Plus size={14} />
                Add to Watchlist
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Watchlist Section */}
      <div className="card" style={{ padding: "1.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "1rem" }}>
            <Eye size={16} style={{ display: "inline", marginRight: "0.5rem", verticalAlign: "middle" }} />
            Watchlist ({watchlist.length})
          </h3>
        </div>

        {watchlist.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", textAlign: "center", padding: "2rem 0" }}>
            No keywords in your watchlist yet. Check a keyword and add it to monitor.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {watchlist.map((item) => (
              <div key={item.keyword} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1rem", background: "var(--bg-tertiary)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  {item.status === "safe" ? (
                    <CheckCircle size={16} style={{ color: "var(--success)" }} />
                  ) : (
                    <AlertTriangle size={16} style={{ color: "var(--warning)" }} />
                  )}
                  <div>
                    <p style={{ color: "var(--text-primary)", fontWeight: 500, fontSize: "0.875rem" }}>{item.keyword}</p>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.7rem" }}>Last checked: {item.lastChecked}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span className="badge" style={{ background: item.status === "safe" ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)", color: item.status === "safe" ? "var(--success)" : "var(--warning)" }}>
                    {item.status}
                  </span>
                  <button onClick={() => removeFromWatchlist(item.keyword)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "4px" }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
