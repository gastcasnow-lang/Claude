"use client";

import { useState } from "react";
import { Search, Copy, Loader2 } from "lucide-react";

interface Suggestion {
  keyword: string;
  type: string;
}

export default function KeywordsPage() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const searchKeywords = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const response = await fetch(`/api/keywords?keyword=${encodeURIComponent(query.trim())}`);
      const data = await response.json();
      setSuggestions(data.suggestions || []);
      setSource(data.source || "");

      const recent = JSON.parse(localStorage.getItem("recentKeywords") || "[]");
      const updated = [query.trim(), ...recent.filter((k: string) => k !== query.trim())].slice(0, 20);
      localStorage.setItem("recentKeywords", JSON.stringify(updated));
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    const allKeywords = suggestions.map((s) => s.keyword).join("\n");
    navigator.clipboard.writeText(allKeywords);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") searchKeywords();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 pl-12 md:pl-0">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Search className="text-blue-400" size={24} />
          Keyword Research
        </h1>
        <p className="text-[var(--muted)] mt-1">
          Find what buyers actually search for on Amazon
        </p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter a keyword (e.g., funny dad, pickleball, nurse life)"
            className="flex-1 bg-[var(--background)] border border-[var(--card-border)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
          />
          <button
            onClick={searchKeywords}
            disabled={loading || !query.trim()}
            className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            Search
          </button>
        </div>
        <p className="text-xs text-[var(--muted)] mt-2">
          Tip: Use 2-3 word phrases for best results
        </p>
      </div>

      {suggestions.length > 0 && (
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold">{suggestions.length} Keywords Found</h2>
              <p className="text-xs text-[var(--muted)]">Source: {source}</p>
            </div>
            <button
              onClick={copyAll}
              className="text-xs bg-[var(--background)] border border-[var(--card-border)] px-3 py-2 rounded-lg hover:border-[var(--primary)] transition-colors flex items-center gap-1"
            >
              <Copy size={12} />
              Copy All
            </button>
          </div>

          <div className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-[var(--background)] border border-[var(--card-border)] rounded-lg px-4 py-3 hover:border-[var(--primary)]/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[var(--muted)] w-6">{index + 1}.</span>
                  <span className="text-sm">{suggestion.keyword}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--muted)] bg-[var(--card)] px-2 py-1 rounded">
                    {suggestion.type}
                  </span>
                  <button
                    onClick={() => copyToClipboard(suggestion.keyword, index)}
                    className="text-[var(--muted)] hover:text-white transition-colors p-1"
                  >
                    {copied === index ? (
                      <span className="text-[var(--accent)] text-xs">Done</span>
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[var(--background)] border border-[var(--card-border)] rounded-lg p-4">
            <h3 className="text-sm font-medium mb-2">How to use these keywords:</h3>
            <ul className="text-xs text-[var(--muted)] space-y-1">
              <li>Put the most relevant keyword in your <strong>title</strong> (most important for rankings)</li>
              <li>Use variations in your <strong>bullet points</strong> and <strong>description</strong></li>
              <li>Long-tail keywords (3+ words) have less competition</li>
              <li>Check trademarks before using any keyword as a design element</li>
            </ul>
          </div>
        </div>
      )}

      {!loading && suggestions.length === 0 && (
        <div className="text-center py-12 text-[var(--muted)]">
          <Search size={48} className="mx-auto mb-4 opacity-30" />
          <p>Enter a keyword to discover what Amazon shoppers are searching for</p>
        </div>
      )}
    </div>
  );
}
