"use client";

import { useState, useEffect } from "react";
import {
  Search,
  TrendingUp,
  Radio,
  Users,
  Key,
  PieChart,
  Shield,
  Archive,
  Package,
  Hash,
  CheckCircle,
  BarChart3,
  Clock,
  ArrowRight,
} from "lucide-react";

interface Stats {
  productsTracked: number;
  keywordsFound: number;
  trademarkChecks: number;
  nichesAnalyzed: number;
}

interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  time: string;
}

const toolLinks = [
  { name: "Product Search", icon: Search, href: "/products", color: "var(--accent)" },
  { name: "Best Sellers", icon: TrendingUp, href: "/best-sellers", color: "var(--success)" },
  { name: "Live Research", icon: Radio, href: "/live-research", color: "var(--warning)" },
  { name: "Seller Trends", icon: Users, href: "/seller-trends", color: "#a855f7" },
  { name: "Keywords", icon: Key, href: "/keywords", color: "#ec4899" },
  { name: "Niche Analysis", icon: PieChart, href: "/niche-analysis", color: "#14b8a6" },
  { name: "Trademark", icon: Shield, href: "/trademark", color: "var(--danger)" },
  { name: "Merch Archive", icon: Archive, href: "/archive", color: "#f97316" },
];

const defaultActivity: ActivityItem[] = [
  { id: "1", action: "Product Search", detail: "Searched for 'funny cat shirts'", time: "2 minutes ago" },
  { id: "2", action: "Trademark Check", detail: "Checked 'PawPrints' - Clear", time: "15 minutes ago" },
  { id: "3", action: "Niche Analysis", detail: "Analyzed 'vintage retro designs'", time: "1 hour ago" },
  { id: "4", action: "Best Sellers", detail: "Tracked top 50 in Novelty T-Shirts", time: "3 hours ago" },
  { id: "5", action: "Keywords", detail: "Found 127 keywords for 'dog lover'", time: "5 hours ago" },
];

export default function Home() {
  const [stats, setStats] = useState<Stats>({
    productsTracked: 0,
    keywordsFound: 0,
    trademarkChecks: 0,
    nichesAnalyzed: 0,
  });
  const [activity, setActivity] = useState<ActivityItem[]>(defaultActivity);

  useEffect(() => {
    const savedStats = localStorage.getItem("merchspy-stats");
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    } else {
      const initialStats: Stats = {
        productsTracked: 1247,
        keywordsFound: 8934,
        trademarkChecks: 156,
        nichesAnalyzed: 89,
      };
      setStats(initialStats);
      localStorage.setItem("merchspy-stats", JSON.stringify(initialStats));
    }

    const savedActivity = localStorage.getItem("merchspy-activity");
    if (savedActivity) {
      setActivity(JSON.parse(savedActivity));
    }
  }, []);

  return (
    <div
      style={{
        flex: 1,
        padding: "2rem",
        backgroundColor: "var(--bg-primary)",
        minHeight: "100vh",
        overflowY: "auto",
      }}
    >
      {/* Welcome Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "0.5rem",
          }}
        >
          Welcome to <span style={{ color: "var(--accent)" }}>MerchSpy Pro</span>
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
          Your all-in-one Merch by Amazon research toolkit
        </p>
      </div>

      {/* Stats Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <StatCard
          icon={<Package size={24} />}
          label="Products Tracked"
          value={stats.productsTracked.toLocaleString()}
          color="var(--accent)"
        />
        <StatCard
          icon={<Hash size={24} />}
          label="Keywords Found"
          value={stats.keywordsFound.toLocaleString()}
          color="var(--success)"
        />
        <StatCard
          icon={<CheckCircle size={24} />}
          label="Trademark Checks"
          value={stats.trademarkChecks.toLocaleString()}
          color="var(--warning)"
        />
        <StatCard
          icon={<BarChart3 size={24} />}
          label="Niches Analyzed"
          value={stats.nichesAnalyzed.toLocaleString()}
          color="#a855f7"
        />
      </div>

      {/* Quick Tool Links Grid */}
      <div style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--text-primary)",
            marginBottom: "1rem",
          }}
        >
          Quick Tools
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1rem",
          }}
        >
          {toolLinks.map((tool) => (
            <a
              key={tool.name}
              href={tool.href}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                padding: "1.5rem 1rem",
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                textDecoration: "none",
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = tool.color;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ color: tool.color }}>
                <tool.icon size={28} />
              </div>
              <span
                style={{
                  color: "var(--text-primary)",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  textAlign: "center",
                }}
              >
                {tool.name}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--text-primary)",
            marginBottom: "1rem",
          }}
        >
          Recent Activity
        </h2>
        <div
          style={{
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {activity.map((item, index) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1rem 1.25rem",
                borderBottom:
                  index < activity.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <Clock size={16} style={{ color: "var(--text-muted)" }} />
                <div>
                  <span
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                    }}
                  >
                    {item.action}
                  </span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
                    {" "}
                    — {item.detail}
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                  {item.time}
                </span>
                <ArrowRight size={14} style={{ color: "var(--text-muted)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--bg-secondary)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "1.5rem",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "10px",
          backgroundColor: `${color}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: color,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "var(--text-primary)",
          }}
        >
          {value}
        </div>
        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{label}</div>
      </div>
    </div>
  );
}
