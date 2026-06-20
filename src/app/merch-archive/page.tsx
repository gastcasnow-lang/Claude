"use client";

import { useState, useEffect } from "react";
import {
  Archive,
  Search,
  Calendar,
  Tag,
  TrendingUp,
  Loader2,
} from "lucide-react";

interface ArchiveProduct {
  id: string;
  title: string;
  image: string;
  peakBSR: number;
  peakSalesPeriod: string;
  category: string;
}

export default function MerchArchivePage() {
  const [products, setProducts] = useState<ArchiveProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("all");
  const [timePeriod, setTimePeriod] = useState("3months");


  const categories = ["all", "T-Shirts", "Hoodies", "PopSockets", "Stickers", "Phone Cases"];
  const timePeriods = [
    { label: "Past month", value: "1month" },
    { label: "3 months", value: "3months" },
    { label: "6 months", value: "6months" },
    { label: "1 year", value: "1year" },
  ];

  const fetchArchive = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/archive?category=${encodeURIComponent(category)}&period=${timePeriod}`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArchive();
  }, [category, timePeriod]);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <Archive size={28} style={{ color: "#f97316" }} />
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Merch Archive - Past Best Sellers
          </h1>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Browse designs that were top sellers for inspiration
        </p>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "flex-end" }}>
          {/* Category */}
          <div>
            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Category
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-chip ${category === cat ? "active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat === "all" ? "All Categories" : cat}
                </button>
              ))}
            </div>
          </div>


          {/* Time Period */}
          <div>
            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Time Period
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {timePeriods.map((tp) => (
                <button
                  key={tp.value}
                  className={`filter-chip ${timePeriod === tp.value ? "active" : ""}`}
                  onClick={() => setTimePeriod(tp.value)}
                >
                  {tp.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card" style={{ overflow: "hidden" }}>
              <div className="skeleton" style={{ height: "200px" }} />
              <div style={{ padding: "1rem" }}>
                <div className="skeleton" style={{ height: "16px", width: "80%", marginBottom: "0.5rem" }} />
                <div className="skeleton" style={{ height: "12px", width: "60%" }} />
              </div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
          {products.map((product) => (
            <div key={product.id} className="card card-hover" style={{ overflow: "hidden" }}>
              {/* Image */}
              <div style={{ height: "200px", background: "var(--bg-tertiary)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <svg width="80" height="80" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 80 L80 80 L60 110 L80 120 L90 100 L90 220 L210 220 L210 100 L220 120 L240 110 L220 80 L200 80 L185 95 Q150 115 115 95 Z" fill="#2a2e3a" stroke="#3b82f6" strokeWidth="2.5"/>
                  <circle cx="150" cy="150" r="25" fill="#3b82f6" opacity="0.2"/>
                  <path d="M150 130 L155 145 L170 145 L158 154 L162 169 L150 160 L138 169 L142 154 L130 145 L145 145 Z" fill="#3b82f6" opacity="0.8"/>
                </svg>
                <div style={{ position: "absolute", top: "8px", right: "8px" }}>
                  <span className="badge" style={{ background: "rgba(249, 115, 22, 0.9)", color: "white" }}>
                    {product.category}
                  </span>
                </div>
              </div>


              {/* Info */}
              <div style={{ padding: "1rem" }}>
                <h3 style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.75rem", lineHeight: 1.4 }}>
                  {product.title}
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <TrendingUp size={12} style={{ color: "var(--success)" }} />
                    <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Peak BSR:</span>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.75rem", fontWeight: 600 }}>#{product.peakBSR.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Calendar size={12} style={{ color: "var(--accent)" }} />
                    <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Peak Period:</span>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}>{product.peakSalesPeriod}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Tag size={12} style={{ color: "var(--purple)" }} />
                    <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Category:</span>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}>{product.category}</span>
                  </div>
                </div>
                <button className="btn-secondary" style={{ width: "100%", textAlign: "center", fontSize: "0.8rem" }}>
                  <Search size={12} style={{ display: "inline", marginRight: "6px" }} />
                  Search Similar
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: "3rem", textAlign: "center" }}>
          <Archive size={48} style={{ color: "var(--text-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            No archived products found for this selection
          </p>
        </div>
      )}
    </div>
  );
}
