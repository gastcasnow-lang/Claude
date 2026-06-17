"use client";

import { useState } from "react";
import { Target, Loader2, Save, Lightbulb } from "lucide-react";

interface NicheScore {
  keyword: string;
  overallScore: number;
  emoji: string;
  breakdown: {
    searchVolume: { score: number; label: string; max: number };
    competition: { score: number; label: string; max: number };
    trend: { score: number; label: string; max: number };
    specificity: { score: number; label: string; max: number };
  };
  recommendation: string;
  improvements: string[];
  isSeasonal: boolean;
  relatedSuggestions: string[];
}

export default function NicheScorerPage() {
  const [query, setQuery] = useState("");
  const [score, setScore] = useState<NicheScore | null>(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const scoreNiche = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSaved(false);
    try {
      const response = await fetch(`/api/niche-score?keyword=${encodeURIComponent(query.trim())}`);
      const data = await response.json();
      setScore(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveNiche = () => {
    if (!score) return;
    const niches = JSON.parse(localStorage.getItem("savedNiches") || "[]");
    const newNiche = { keyword: score.keyword, score: score.overallScore, date: new Date().toISOString() };
    const updated = [newNiche, ...niches.filter((n: { keyword: string }) => n.keyword !== score.keyword)].slice(0, 50);
    localStorage.setItem("savedNiches", JSON.stringify(updated));
    setSaved(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") scoreNiche();
  };

  const getScoreColor = (s: number) => {
    if (s >= 8) return "text-emerald-400";
    if (s >= 6) return "text-blue-400";
    if (s >= 4) return "text-amber-400";
    return "text-red-400";
  };

  const getBarColor = (s: number) => {
    if (s >= 8) return "bg-emerald-400";
    if (s >= 6) return "bg-blue-400";
    if (s >= 4) return "bg-amber-400";
    return "bg-red-400";
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 pl-12 md:pl-0">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Target className="text-amber-400" size={24} />
          Niche Scorer
        </h1>
        <p className="text-[var(--muted)] mt-1">Score any niche to find winners before you design</p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter a niche (e.g., pickleball grandma, funny nurse)"
            className="flex-1 bg-[var(--background)] border border-[var(--card-border)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
          />
          <button
            onClick={scoreNiche}
            disabled={loading || !query.trim()}
            className="bg-amber-500 hover:bg-amber-400 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Target size={16} />}
            Score
          </button>
        </div>
      </div>

      {score && (
        <div className="space-y-6">
          <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6 text-center">
            <p className="text-sm text-[var(--muted)] mb-2">Niche Score for &ldquo;{score.keyword}&rdquo;</p>
            <span className={`text-6xl font-bold ${getScoreColor(score.overallScore)}`}>
              {score.overallScore}
            </span>
            <span className="text-2xl text-[var(--muted)]">/10</span>
            <p className="mt-3 text-lg">{score.recommendation}</p>
            <button
              onClick={saveNiche}
              disabled={saved}
              className="mt-4 bg-[var(--background)] border border-[var(--card-border)] px-4 py-2 rounded-lg text-sm hover:border-[var(--primary)] transition-colors flex items-center gap-2 mx-auto"
            >
              <Save size={14} />
              {saved ? "Saved!" : "Save Niche"}
            </button>
          </div>

          <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="font-semibold mb-4">Score Breakdown</h3>
            <div className="space-y-4">
              {Object.values(score.breakdown).map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span className={getScoreColor(item.score)}>{item.score}/{item.max}</span>
                  </div>
                  <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full score-bar ${getBarColor(item.score)}`}
                      style={{ width: `${(item.score / item.max) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {score.improvements.length > 0 && (
            <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Lightbulb size={16} className="text-amber-400" />
                How to Improve
              </h3>
              <ul className="space-y-2">
                {score.improvements.map((imp, i) => (
                  <li key={i} className="text-sm text-[var(--muted)] flex items-start gap-2">
                    <span className="text-amber-400 shrink-0">-</span>
                    {imp}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="font-semibold mb-3">Try These Related Niches</h3>
            <div className="flex flex-wrap gap-2">
              {score.relatedSuggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(s)}
                  className="bg-[var(--background)] border border-[var(--card-border)] px-3 py-1.5 rounded-lg text-sm hover:border-[var(--primary)] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {!loading && !score && (
        <div className="text-center py-12 text-[var(--muted)]">
          <Target size={48} className="mx-auto mb-4 opacity-30" />
          <p>Enter a niche to get a detailed score</p>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {["pickleball grandma", "funny nurse", "cat dad", "retired teacher"].map((ex) => (
              <button key={ex} onClick={() => setQuery(ex)} className="bg-[var(--card)] border border-[var(--card-border)] px-3 py-1.5 rounded-lg text-xs hover:border-[var(--primary)] transition-colors">
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
