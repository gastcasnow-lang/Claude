"use client";

import { useState } from "react";
import {
  Key,
  Search,
  Copy,
  ExternalLink,
  Download,
  Loader2,
  CheckCircle,
} from "lucide-react";

interface KeywordResult {
  keyword: string;
  searchVolume: number;
  competition: "low" | "medium" | "high";
  suggestedBid: number;
  relatedProducts: number;
}

export default function KeywordsPage() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<KeywordResult[]>([]);
  const [longTail, setLongTail] = useState<string[]>([]);
  const [relatedKeywords, setRelatedKeywords] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const fetchKeywords = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/keywords?keyword=${encodeURIComponent(keyword)}`);
      const data = await res.json();
      setResults(data.keywords || []);
      setLongTail(data.longTail || []);
      setRelatedKeywords(data.keywords?.slice(0, 8).map((k: KeywordResult) => k.keyword) || []);
    } catch {
      setResults([]);
      setLongTail([]);
      setRelatedKeywords([]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    const allKeywords = [...results.map((r) => r.keyword), ...longTail].join("\n");
    navigator.clipboard.writeText(allKeywords);
    setCopied("all");
    setTimeout(() => setCopied(null), 2000);
  };

  const exportCSV = () => {
    const header = "Keyword,Search Volume,Competition,Suggested Bid,Related Products\n";
    const rows = results.map((r) => `"${r.keyword}",${r.searchVolume},${r.competition},${r.suggestedBid},${r.relatedProducts}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `keywords-${keyword}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getCompetitionColor = (comp: string) => {
    switch (comp) {
      case "low": return { bg: "rgba(16, 185, 129, 0.15)", color: "var(--success)" };
      case "medium": return { bg: "rgba(245, 158, 11, 0.15)", color: "var(--warning)" };
      case "high": return { bg: "rgba(239, 68, 68, 0.15)", color: "var(--danger)" };
      default: return { bg: "rgba(107, 114, 128, 0.15)", color: "var(--text-muted)" };
    }
  };

  const getVolumeBarWidth = (volume: number) => {
    const max = Math.max(...results.map((r) => r.searchVolume), 1);
    return `${(volume / max) * 100}%`;
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <Key size={28} style={{ color: "#ec4899" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Keyword Research
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Discover high-volume keywords and find untapped opportunities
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
              placeholder="Enter a keyword to research..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchKeywords()}
            />
          </div>
          <button className="btn-primary" onClick={fetchKeywords} disabled={loading || !keyword.trim()}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Research"}
          </button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <>
          {/* Action Buttons */}
          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem", justifyContent: "flex-end" }}>
            <button className="btn-secondary" onClick={copyAll}>
              <Copy size={14} style={{ display: "inline", marginRight: "6px" }} />
              {copied === "all" ? "Copied!" : "Copy All"}
            </button>
            <button className="btn-secondary" onClick={exportCSV}>
              <Download size={14} style={{ display: "inline", marginRight: "6px" }} />
              Export CSV
            </button>
          </div>

          {/* Keywords Table */}
          <div className="card" style={{ overflow: "hidden", marginBottom: "1.5rem" }}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <th style={{ textAlign: "left", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Keyword</th>
                    <th style={{ textAlign: "left", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Search Volume</th>
                    <th style={{ textAlign: "center", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Competition</th>
                    <th style={{ textAlign: "right", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Suggested Bid</th>
                    <th style={{ textAlign: "right", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Related Products</th>
                    <th style={{ textAlign: "center", padding: "0.875rem 1rem", color: "var(--text-muted)", fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((item, idx) => {
                    const compStyle = getCompetitionColor(item.competition);
                    return (
                      <tr key={idx} className="table-row" style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "0.875rem 1rem", color: "var(--text-primary)", fontWeight: 500 }}>
                          {item.keyword}
                        </td>
                        <td style={{ padding: "0.875rem 1rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <div style={{ flex: 1, height: "6px", background: "var(--bg-tertiary)", borderRadius: "3px", overflow: "hidden" }}>
                              <div style={{ width: getVolumeBarWidth(item.searchVolume), height: "100%", background: "var(--accent)", borderRadius: "3px" }} />
                            </div>
                            <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem", minWidth: "50px", textAlign: "right" }}>
                              {item.searchVolume.toLocaleString()}
                            </span>
                          </div>
                        </td>
                        <td style={{ padding: "0.875rem 1rem", textAlign: "center" }}>
                          <span className="badge" style={{ background: compStyle.bg, color: compStyle.color, textTransform: "capitalize" }}>
                            {item.competition}
                          </span>
                        </td>
                        <td style={{ padding: "0.875rem 1rem", textAlign: "right", color: "var(--text-secondary)" }}>
                          ${item.suggestedBid.toFixed(2)}
                        </td>
                        <td style={{ padding: "0.875rem 1rem", textAlign: "right", color: "var(--text-secondary)" }}>
                          {item.relatedProducts.toLocaleString()}
                        </td>
                        <td style={{ padding: "0.875rem 1rem", textAlign: "center" }}>
                          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
                            <button
                              className="btn-secondary"
                              style={{ padding: "4px 8px", fontSize: "0.7rem" }}
                              onClick={() => copyToClipboard(item.keyword)}
                              title="Copy keyword"
                            >
                              {copied === item.keyword ? <CheckCircle size={12} /> : <Copy size={12} />}
                            </button>
                            <a
                              className="btn-secondary"
                              style={{ padding: "4px 8px", fontSize: "0.7rem", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
                              href={`https://www.amazon.com/s?k=${encodeURIComponent(item.keyword)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Search on Amazon"
                            >
                              <ExternalLink size={12} />
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Related Keywords */}
          {relatedKeywords.length > 0 && (
            <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.75rem" }}>
                Related Keywords
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {relatedKeywords.map((kw, idx) => (
                  <button
                    key={idx}
                    className="filter-chip"
                    onClick={() => {
                      setKeyword(kw);
                      fetchKeywords();
                    }}
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Long Tail Keywords */}
          {longTail.length > 0 && (
            <div className="card" style={{ padding: "1.25rem" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.75rem" }}>
                Long Tail Keywords
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "1rem" }}>
                3+ word phrases with lower competition
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {longTail.map((lt, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "6px 12px",
                      background: "var(--bg-tertiary)",
                      borderRadius: "8px",
                      border: "1px solid var(--border)",
                      fontSize: "0.8rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span>{lt}</span>
                    <button
                      onClick={() => copyToClipboard(lt)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "2px" }}
                    >
                      {copied === lt ? <CheckCircle size={12} style={{ color: "var(--success)" }} /> : <Copy size={12} />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!loading && results.length === 0 && (
        <div className="card" style={{ padding: "3rem", textAlign: "center" }}>
          <Key size={48} style={{ color: "var(--text-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Enter a keyword to discover related keywords, search volumes, and opportunities
          </p>
        </div>
      )}
    </div>
  );
}
