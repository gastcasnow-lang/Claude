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
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/hot-niches", icon: Flame, label: "Hot Niches" },
  { href: "/keywords", icon: Search, label: "Keyword Research" },
  { href: "/trademark", icon: ShieldCheck, label: "Trademark Checker" },
  { href: "/trends", icon: TrendingUp, label: "Trend Tracker" },
  { href: "/niche-scorer", icon: Target, label: "Niche Scorer" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 md:hidden bg-[var(--card)] border border-[var(--card-border)] p-2 rounded-lg"
      >
        <Menu size={20} />
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[var(--card)] border-r border-[var(--card-border)] flex flex-col transition-transform md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-[var(--card-border)] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="text-[var(--primary)]" size={24} />
            <span className="text-xl font-bold gradient-text">MerchSpy</span>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-[var(--muted)]"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--muted)] hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--card-border)]">
          <div className="bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent)]/10 border border-[var(--card-border)] rounded-lg p-3">
            <p className="text-xs text-[var(--muted)]">Free Plan</p>
            <p className="text-sm font-medium text-white mt-1">Unlimited Research</p>
          </div>
        </div>
      </aside>
    </>
  );
}
