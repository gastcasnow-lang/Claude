"use client";

import { Bell, Globe, Search } from "lucide-react";
import { useState } from "react";

export default function TopBar() {
  const [marketplace, setMarketplace] = useState("US");

  return (
    <header
      className="h-13 px-4 md:px-6 flex items-center justify-between shrink-0"
      style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-secondary)" }}
    >
      {/* Left - Breadcrumb / Search hint */}
      <div className="flex items-center gap-3 pl-10 md:pl-0">
        <div
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer"
          style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", minWidth: "240px" }}
        >
          <Search size={14} style={{ color: "var(--text-muted)" }} />
          <span className="text-[13px]" style={{ color: "var(--text-muted)" }}>
            Search keywords, niches, ASINs...
          </span>
          <span
            className="ml-auto text-[10px] px-1.5 py-0.5 rounded"
            style={{ background: "var(--bg-tertiary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
          >
            /
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Marketplace Selector */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer"
          style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border)" }}
        >
          <Globe size={13} style={{ color: "var(--accent)" }} />
          <select
            className="bg-transparent text-[12px] font-medium outline-none cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
            value={marketplace}
            onChange={(e) => setMarketplace(e.target.value)}
          >
            <option value="US">Amazon US</option>
            <option value="UK">Amazon UK</option>
            <option value="DE">Amazon DE</option>
            <option value="FR">Amazon FR</option>
            <option value="ES">Amazon ES</option>
            <option value="IT">Amazon IT</option>
            <option value="JP">Amazon JP</option>
          </select>
        </div>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <Bell size={16} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: "var(--danger)" }}
          />
        </button>
      </div>
    </header>
  );
}
