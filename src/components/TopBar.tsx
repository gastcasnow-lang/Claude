"use client";

import { Bell, User } from "lucide-react";

export default function TopBar() {
  return (
    <header className="h-14 border-b border-[var(--border)] bg-[var(--bg-secondary)] px-4 md:px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <span className="text-sm text-[var(--text-secondary)] hidden md:block">
          Free Merch by Amazon & Print On Demand Research Tool
        </span>
      </div>
      <div className="flex items-center gap-3">
        <select className="input-field text-xs py-1.5 px-3">
          <option>Amazon US</option>
          <option>Amazon UK</option>
          <option>Amazon DE</option>
          <option>Amazon FR</option>
          <option>Amazon ES</option>
          <option>Amazon IT</option>
          <option>Amazon JP</option>
        </select>
        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors relative">
          <Bell size={18} />
        </button>
        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
          <User size={18} />
        </button>
      </div>
    </header>
  );
}
