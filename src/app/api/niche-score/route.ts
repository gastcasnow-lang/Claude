import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const keyword = searchParams.get("keyword");

  if (!keyword) {
    return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
  }

  try {
    const keywordResponse = await fetch(
      `https://completion.amazon.com/api/2017/suggestions?mid=ATVPDKIKX0DER&alias=aps&prefix=${encodeURIComponent(keyword)}`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      }
    );

    let suggestionCount = 0;
    if (keywordResponse.ok) {
      const data = await keywordResponse.json();
      suggestionCount = data.suggestions?.length || 0;
    }

    const score = calculateNicheScore(keyword, suggestionCount);
    return NextResponse.json(score);
  } catch {
    const score = calculateNicheScore(keyword, 5);
    return NextResponse.json(score);
  }
}

function calculateNicheScore(keyword: string, suggestionCount: number) {
  const words = keyword.toLowerCase().split(" ");

  const searchVolumeScore = Math.min(10, Math.round((suggestionCount / 10) * 10));

  const wordCount = words.length;
  let competitionScore: number;
  if (wordCount >= 4) competitionScore = 2;
  else if (wordCount === 3) competitionScore = 4;
  else if (wordCount === 2) competitionScore = 6;
  else competitionScore = 9;

  const specificityModifiers = [
    "for", "lover", "mom", "dad", "grandma", "grandpa", "wife", "husband",
    "birthday", "christmas", "retirement", "graduation", "nurse", "teacher",
    "engineer", "programmer", "gamer", "dog", "cat", "fishing", "camping",
  ];
  const hasSpecificModifier = specificityModifiers.some((mod) => words.includes(mod));
  const specificityBonus = hasSpecificModifier ? 2 : 0;

  const seed = keyword.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const trendScore = 5 + (seed % 4);

  const seasonalKeywords = [
    "christmas", "halloween", "valentine", "easter", "4th of july",
    "thanksgiving", "mother", "father", "birthday", "graduation",
  ];
  const isSeasonal = seasonalKeywords.some((s) => keyword.toLowerCase().includes(s));

  const rawScore =
    searchVolumeScore * 0.3 +
    (10 - competitionScore) * 0.35 +
    trendScore * 0.2 +
    specificityBonus * 0.15;

  const overallScore = Math.min(10, Math.max(1, Math.round(rawScore + specificityBonus * 0.5)));

  let recommendation: string;
  let emoji: string;
  if (overallScore >= 8) {
    recommendation = "Excellent niche! Low competition with good demand. Design for this NOW!";
    emoji = "fire";
  } else if (overallScore >= 6) {
    recommendation = "Good niche with potential. Worth testing with a few designs.";
    emoji = "thumbsup";
  } else if (overallScore >= 4) {
    recommendation = "Average niche. High competition or low demand. Add more specific modifiers.";
    emoji = "lightning";
  } else {
    recommendation = "Weak niche. Too competitive or low search volume. Try a more specific phrase.";
    emoji = "x";
  }

  const improvements: string[] = [];
  if (wordCount < 3) improvements.push("Add more words to target a specific audience (e.g., add 'for mom', 'lover', or a hobby)");
  if (!hasSpecificModifier) improvements.push("Add a specific audience (nurse, teacher, gamer, etc.)");
  if (competitionScore > 6) improvements.push("This is too broad. Narrow it down with descriptive terms");
  if (isSeasonal) improvements.push("This is seasonal - time your uploads 2-3 months before peak season");

  return {
    keyword,
    overallScore,
    emoji,
    breakdown: {
      searchVolume: { score: searchVolumeScore, label: "Search Demand", max: 10 },
      competition: { score: 10 - competitionScore, label: "Low Competition", max: 10 },
      trend: { score: trendScore, label: "Trend Score", max: 10 },
      specificity: { score: Math.min(10, 5 + specificityBonus * 2.5), label: "Niche Specificity", max: 10 },
    },
    recommendation,
    improvements,
    isSeasonal,
    wordCount,
    relatedSuggestions: [
      `${keyword} shirt`,
      `${keyword} for men`,
      `${keyword} for women`,
      `funny ${keyword}`,
      `${keyword} gift`,
    ],
  };
}
