"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Flame,
  Eye,
  BarChart3,
  Key,
  Target,
  ShieldCheck,
  Archive,
  TrendingUp,
  ArrowUpRight,
  Zap,
  Package,
  Hash,
  CheckCircle,
} from "lucide-react";

const tools = [
  { href: "/product-search", icon: ShoppingBag, label: "Product Search", desc: "Search millions of products", color: "var(--accent)" },
  { href: "/best-sellers", icon: Flame, label: "Best Sellers", desc: "Top performing designs", color: "var(--orange)" },
  { href: "/live-research", icon: Eye, label: "Live Research", desc: "Real-time Amazon data", color: "var(--purple)" },
  { href: "/seller-trends", icon: BarChart3, label: "Seller Trends", desc: "Track top sellers", color: "var(--teal)" },
  { href: "/keywords", icon: Key, label: "Keywords", desc: "Find winning keywords", color: "var(--pink)" },
  { href: "/niche-analysis", icon: Target, label: "Niche Analysis", desc: "Score any niche", color: "var(--warning)" },
  { href: "/trademark", icon: ShieldCheck, label: "Trademark", desc: "Check before you design", color: "var(--danger)" },
  { href: "/merch-archive", icon: Archive, label: "Merch Archive", desc: "Past best sellers", color: "var(--orange)" },
];

const stats = [
  { icon: Package, label: "Products Tracked", value: "2.4M+", color: "var(--accent)" },
  { icon: Hash, label: "Keywords Database", value: "12M+", color: "var(--success)" },
  { icon: CheckCircle, label: "Trademark Records", value: "850K+", color: "var(--warning)" },
  { icon: TrendingUp, label: "Trends Monitored", value: "500+", color: "var(--purple)" },
];

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto fade-in">
      {/* Hero Header */}
      <div className="mb-8 pl-10 md:pl-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-1)" }}>
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              Welcome back
            </h1>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Your Merch by Amazon research dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="card stat-glow p-4">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: `${stat.color}15`, color: stat.color }}
              >
                <stat.icon size={18} />
              </div>
              <div>
                <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                  {stat.value}
                </p>
                <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                  {stat.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Tools Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            Research Tools
          </h2>
          <span className="text-[11px] font-medium px-2 py-1 rounded-md" style={{ background: "var(--success-bg)", color: "var(--success)", border: "1px solid rgba(63,185,80,0.2)" }}>
            All Free
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="card card-hover p-4 flex flex-col gap-3 group"
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ background: `${tool.color}12`, color: tool.color }}
                >
                  <tool.icon size={18} />
                </div>
                <ArrowUpRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--text-muted)" }}
                />
              </div>
              <div>
                <h3 className="text-[13px] font-semibold mb-0.5" style={{ color: "var(--text-primary)" }}>
                  {tool.label}
                </h3>
                <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                  {tool.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Start / Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Getting Started */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
            Quick Start Guide
          </h3>
          <div className="space-y-3">
            {[
              { step: "1", text: "Search products to find winning designs", link: "/product-search" },
              { step: "2", text: "Check trademarks before designing", link: "/trademark" },
              { step: "3", text: "Analyze niche competition & demand", link: "/niche-analysis" },
              { step: "4", text: "Track trends to find rising niches", link: "/trends" },
            ].map((item) => (
              <Link
                key={item.step}
                href={item.link}
                className="flex items-center gap-3 p-2.5 rounded-lg transition-colors"
                style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
                  style={{ background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}
                >
                  {item.step}
                </div>
                <span className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                  {item.text}
                </span>
                <ArrowUpRight size={12} className="ml-auto" style={{ color: "var(--text-muted)" }} />
              </Link>
            ))}
          </div>
        </div>

        {/* Platform Support */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
            Supported Platforms
          </h3>
          <div className="space-y-2.5">
            {[
              { name: "Merch by Amazon", status: "Full Support", active: true },
              { name: "Amazon KDP", status: "Full Support", active: true },
              { name: "Etsy POD", status: "Keywords & Trends", active: true },
              { name: "Redbubble", status: "Keywords & Trends", active: true },
            ].map((platform) => (
              <div
                key={platform.name}
                className="flex items-center justify-between p-2.5 rounded-lg"
                style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="pulse-dot" />
                  <span className="text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                    {platform.name}
                  </span>
                </div>
                <span className="badge badge-green">{platform.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
