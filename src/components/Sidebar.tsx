"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ShieldCheck,
  TrendingUp,
  Target,
  LayoutDashboard,
  Menu,
  X,
  Flame,
  ShoppingBag,
  BarChart3,
  Archive,
  Eye,
  Sparkles,
  Key,
} from "lucide-react";
import { useState } from "react";

const navGroups = [
  {
    label: "Research",
    items: [
      { href: "/", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/product-search", icon: ShoppingBag, label: "Product Search" },
      { href: "/best-sellers", icon: Flame, label: "Best Sellers" },
      { href: "/live-research", icon: Eye, label: "Live Research" },
    ],
  },
  {
    label: "Analysis",
    items: [
      { href: "/keywords", icon: Key, label: "Keywords" },
      { href: "/niche-analysis", icon: Target, label: "Niche Analysis" },
      { href: "/seller-trends", icon: BarChart3, label: "Seller Trends" },
      { href: "/trends", icon: TrendingUp, label: "Trends" },
    ],
  },
  {
    label: "Tools",
    items: [
      { href: "/trademark", icon: ShieldCheck, label: "Trademark" },
      { href: "/merch-archive", icon: Archive, label: "Merch Archive" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-3 left-3 z-50 md:hidden p-2 rounded-lg"
        style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}
      >
        <Menu size={18} className="text-[var(--text-secondary)]" />
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-[220px] flex flex-col transition-transform md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border)" }}
      >
        {/* Logo */}
        <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-1)" }}>
              <Sparkles size={14} className="text-white" />
            </div>
            <span className="text-[15px] font-bold gradient-text">MerchSpy</span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="md:hidden text-[var(--text-muted)]">
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-4">
              <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-[13px]"
                      style={{
                        background: isActive ? "var(--accent-bg)" : "transparent",
                        color: isActive ? "var(--accent)" : "var(--text-secondary)",
                        border: isActive ? "1px solid var(--accent-border)" : "1px solid transparent",
                        fontWeight: isActive ? 600 : 400,
                      }}
                    >
                      <item.icon size={15} style={{ opacity: isActive ? 1 : 0.7 }} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="rounded-lg p-3" style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border)" }}>
            <div className="flex items-center gap-2 mb-1">
              <div className="pulse-dot" />
              <span className="text-[11px] font-medium" style={{ color: "var(--success)" }}>Live Data</span>
            </div>
            <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
              Amazon US • Real-time
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
