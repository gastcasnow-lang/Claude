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
  Zap,
  Flame,
  ShoppingBag,
  BarChart3,
  Archive,
  Globe,
  Eye,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/product-search", icon: ShoppingBag, label: "Product Search" },
  { href: "/best-sellers", icon: Flame, label: "Best Sellers" },
  { href: "/live-research", icon: Eye, label: "Live Research" },
  { href: "/seller-trends", icon: BarChart3, label: "Seller Trends" },
  { href: "/keywords", icon: Search, label: "Keyword Research" },
  { href: "/niche-analysis", icon: Target, label: "Niche Analysis" },
  { href: "/trademark", icon: ShieldCheck, label: "Trademark Checker" },
  { href: "/merch-archive", icon: Archive, label: "Merch Archive" },
  { href: "/trends", icon: TrendingUp, label: "Trends Research" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-3 left-3 z-50 md:hidden bg-[var(--bg-secondary)] border border-[var(--border)] p-2 rounded-lg"
      >
        <Menu size={18} />
      </button>

      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-56 bg-[var(--bg-secondary)] border-r border-[var(--border)] flex flex-col transition-transform md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="text-[var(--accent)]" size={20} />
            <span className="text-lg font-bold gradient-text">MerchSpy Pro</span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="md:hidden text-[var(--text-muted)]">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-sm ${
                  isActive
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
                }`}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 px-3 py-2">
            <Globe size={14} className="text-[var(--text-muted)]" />
            <span className="text-xs text-[var(--text-muted)]">Multi-Platform: MBA, KDP, Etsy</span>
          </div>
        </div>
      </aside>
    </>
  );
}
