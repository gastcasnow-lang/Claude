"use client";

import { Search, ShieldCheck, TrendingUp, Target, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface SavedNiche {
  keyword: string;
  score: number;
  date: string;
}

interface TrademarkCheck {
  keyword: string;
  safe: boolean;
  date: string;
}

export default function Dashboard() {
  const [savedNiches, setSavedNiches] = useState<SavedNiche[]>([]);
  const [trademarkChecks, setTrademarkChecks] = useState<TrademarkCheck[]>([]);
  const [recentKeywords, setRecentKeywords] = useState<string[]>([]);

  useEffect(() => {
    const niches = JSON.parse(localStorage.getItem("savedNiches") || "[]");
    const trademarks = JSON.parse(localStorage.getItem("trademarkChecks") || "[]");
    const keywords = JSON.parse(localStorage.getItem("recentKeywords") || "[]");
    setSavedNiches(niches.slice(0, 5));
    setTrademarkChecks(trademarks.slice(0, 5));
    setRecentKeywords(keywords.slice(0, 5));
  }, []);

  const tools = [
    {
      href: "/keywords",
      icon: Search,
      title: "Keyword Research",
      description: "Find what buyers search for on Amazon",
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
    },
    {
      href: "/trademark",
      icon: ShieldCheck,
      title: "Trademark Checker",
      description: "Check if a phrase is trademarked",
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
    },
    {
      href: "/trends",
      icon: TrendingUp,
      title: "Trend Tracker",
      description: "See what's trending right now",
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
    },
    {
      href: "/niche-scorer",
      icon: Target,
      title: "Niche Scorer",
      description: "Score any niche before you design",
      color: "text-amber-400",
      bgColor: "bg-amber-400/10",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 pl-12 md:pl-0">
        <h1 className="text-3xl font-bold">
          Welcome to <span className="gradient-text">MerchSpy</span>
        </h1>
        <p className="text-[var(--muted)] mt-2">
          Your free Merch by Amazon research assistant
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <p className="text-[var(--muted)] text-xs">Saved Niches</p>
          <p className="text-2xl font-bold mt-1">{savedNiches.length}</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <p className="text-[var(--muted)] text-xs">TM Checks</p>
          <p className="text-2xl font-bold mt-1">{trademarkChecks.length}</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <p className="text-[var(--muted)] text-xs">Keywords Found</p>
          <p className="text-2xl font-bold mt-1">{recentKeywords.length}</p>
        </div>
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <p className="text-[var(--muted)] text-xs">Plan</p>
          <p className="text-2xl font-bold mt-1 text-[var(--accent)]">Free</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold mb-4">Research Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 card-hover flex items-center gap-4 group"
          >
            <div className={`${tool.bgColor} p-3 rounded-lg`}>
              <tool.icon className={tool.color} size={22} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{tool.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tool.description}</p>
            </div>
            <ArrowRight
              className="text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors"
              size={18}
            />
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Target size={16} className="text-[var(--primary)]" />
            Saved Niches
          </h3>
          {savedNiches.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">
              No niches saved yet. Use the Niche Scorer to find winning niches!
            </p>
          ) : (
            <div className="space-y-2">
              {savedNiches.map((niche, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-[var(--card-border)] last:border-0">
                  <span>{niche.keyword}</span>
                  <span className={`font-medium ${niche.score >= 7 ? "text-[var(--accent)]" : niche.score >= 4 ? "text-[var(--warning)]" : "text-[var(--danger)]"}`}>
                    {niche.score}/10
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <ShieldCheck size={16} className="text-[var(--accent)]" />
            Recent Trademark Checks
          </h3>
          {trademarkChecks.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">
              No trademark checks yet. Check a phrase before using it!
            </p>
          ) : (
            <div className="space-y-2">
              {trademarkChecks.map((check, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-[var(--card-border)] last:border-0">
                  <span>{check.keyword}</span>
                  <span className={`font-medium ${check.safe ? "text-[var(--accent)]" : "text-[var(--danger)]"}`}>
                    {check.safe ? "Safe" : "Trademarked"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent)]/10 border border-[var(--card-border)] rounded-xl p-6">
        <div className="flex items-start gap-4">
          <Zap className="text-[var(--primary)] mt-1" size={20} />
          <div>
            <h3 className="font-semibold mb-1">Getting Started</h3>
            <p className="text-sm text-[var(--muted)]">
              1. Search keywords to find what buyers want → 2. Check trademarks to stay safe → 3. Track trends to find rising niches → 4. Score niches to pick winners
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
