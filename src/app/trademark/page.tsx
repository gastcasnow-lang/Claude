"use client";

import { useState } from "react";
import { ShieldCheck, AlertTriangle, CheckCircle, Loader2, ExternalLink } from "lucide-react";

interface TrademarkResult {
  keyword: string;
  trademarked: boolean;
  results: { mark: string; owner: string; status: string; serialNumber: string }[];
  safe: boolean;
  source: string;
  message: string;
  verifyUrl?: string;
}

export default function TrademarkPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<TrademarkResult | null>(null);
  const [loading, setLoading] = useState(false);

  const checkTrademark = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const response = await fetch(`/api/trademark?keyword=${encodeURIComponent(query.trim())}`);
      const data = await response.json();
      setResult(data);

      const checks = JSON.parse(localStorage.getItem("trademarkChecks") || "[]");
      const newCheck = { keyword: query.trim(), safe: data.safe, date: new Date().toISOString() };
      const updated = [newCheck, ...checks.filter((c: { keyword: string }) => c.keyword !== query.trim())].slice(0, 50);
      localStorage.setItem("trademarkChecks", JSON.stringify(updated));
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") checkTrademark();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 pl-12 md:pl-0">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShieldCheck className="text-emerald-400" size={24} />
          Trademark Checker
        </h1>
        <p className="text-[var(--muted)] mt-1">
          Check if a phrase is trademarked before using it on your designs
        </p>
      </div>

      <div className="bg-amber-400/5 border border-amber-400/20 rounded-xl p-4 mb-6 flex items-start gap-3">
        <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />
        <div>
          <p className="text-sm font-medium text-amber-200">Important Disclaimer</p>
          <p className="text-xs text-[var(--muted)] mt-1">
            This tool provides a preliminary check only. Always verify results at{" "}
            <a href="https://tmsearch.uspto.gov" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
              USPTO.gov
            </a>{" "}
            before using any phrase on your designs.
          </p>
        </div>
      </div>

      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter a word or phrase to check (e.g., Just Do It, Cat Dad)"
            className="flex-1 bg-[var(--background)] border border-[var(--card-border)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
          />
          <button
            onClick={checkTrademark}
            disabled={loading || !query.trim()}
            className="bg-[var(--accent)] hover:bg-emerald-400 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
            Check
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
          <div
            className={`rounded-lg p-4 mb-4 flex items-center gap-3 ${
              result.safe ? "bg-emerald-400/10 border border-emerald-400/20" : "bg-red-400/10 border border-red-400/20"
            }`}
          >
            {result.safe ? (
              <CheckCircle className="text-emerald-400 shrink-0" size={24} />
            ) : (
              <AlertTriangle className="text-red-400 shrink-0" size={24} />
            )}
            <div>
              <p className={`font-semibold ${result.safe ? "text-emerald-300" : "text-red-300"}`}>
                {result.safe ? "Likely Safe to Use" : "TRADEMARK FOUND - Do NOT Use!"}
              </p>
              <p className="text-sm text-[var(--muted)] mt-0.5">{result.message}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--muted)]">Phrase Checked:</span>
              <span className="font-medium">&ldquo;{result.keyword}&rdquo;</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--muted)]">Data Source:</span>
              <span className="text-xs">{result.source}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--muted)]">Status:</span>
              <span className={result.safe ? "text-emerald-400" : "text-red-400"}>
                {result.safe ? "No conflicts found" : "Conflict detected"}
              </span>
            </div>
          </div>

          {result.results.length > 0 && (
            <div className="mt-4 border-t border-[var(--card-border)] pt-4">
              <h3 className="text-sm font-medium mb-2">Found Trademarks:</h3>
              {result.results.map((tm, i) => (
                <div key={i} className="bg-[var(--background)] rounded-lg p-3 mb-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium text-red-300">{tm.mark}</span>
                    <span className="text-xs text-[var(--muted)]">{tm.status}</span>
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">Owner: {tm.owner}</p>
                </div>
              ))}
            </div>
          )}

          {result.verifyUrl && (
            <div className="mt-4 border-t border-[var(--card-border)] pt-4">
              <a
                href={result.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--primary)] hover:underline flex items-center gap-1"
              >
                Verify on USPTO.gov <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>
      )}

      {!loading && !result && (
        <div className="text-center py-12 text-[var(--muted)]">
          <ShieldCheck size={48} className="mx-auto mb-4 opacity-30" />
          <p>Enter a word or phrase to check for trademark conflicts</p>
        </div>
      )}
    </div>
  );
}
