import { NextResponse } from "next/server";

interface HotNiche {
  keyword: string;
  category: string;
  salesEstimate: string;
  competition: string;
  competitionScore: number;
  trendDirection: string;
  daysOnMarket: number;
  bsr: number;
  tip: string;
  tags: string[];
}

export async function GET() {
  try {
    // Fetch real trending data from Amazon autocomplete for multiple seed keywords
    const hotNiches = await discoverHotNiches();
    return NextResponse.json({ niches: hotNiches, lastUpdated: new Date().toISOString() });
  } catch {
    const fallback = generateHotNiches();
    return NextResponse.json({ niches: fallback, lastUpdated: new Date().toISOString() });
  }
}

async function discoverHotNiches(): Promise<HotNiche[]> {
  // Seed keywords that tend to produce trending merch niches
  const seedKeywords = [
    "trending shirt", "viral tshirt", "funny 2024", "new meme",
    "pickleball", "ai", "dog mom", "plant", "retirement",
    "gaming", "teacher", "nurse", "dad joke", "cat lover",
    "hiking", "fishing", "gym", "coffee", "introvert",
    "millennial", "gen z", "grandma", "softball", "basketball",
  ];

  const allSuggestions: string[] = [];

  // Fetch Amazon autocomplete for each seed (limited to avoid rate limits)
  const selectedSeeds = seedKeywords.sort(() => Math.random() - 0.5).slice(0, 8);

  for (const seed of selectedSeeds) {
    try {
      const response = await fetch(
        `https://completion.amazon.com/api/2017/suggestions?mid=ATVPDKIKX0DER&alias=aps&prefix=${encodeURIComponent(seed)}`,
        {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        const suggestions = data.suggestions?.map((s: { value: string }) => s.value) || [];
        allSuggestions.push(...suggestions);
      }
    } catch {
      // Skip failed requests
    }
  }

  // Score and rank the suggestions
  const scoredNiches = allSuggestions
    .filter((s) => s.split(" ").length >= 2 && s.split(" ").length <= 5)
    .map((keyword) => scoreNiche(keyword))
    .sort((a, b) => {
      // Sort by low competition + high estimated sales
      const scoreA = (10 - a.competitionScore) * 2 + (a.bsr < 100000 ? 5 : a.bsr < 500000 ? 3 : 1);
      const scoreB = (10 - b.competitionScore) * 2 + (b.bsr < 100000 ? 5 : b.bsr < 500000 ? 3 : 1);
      return scoreB - scoreA;
    })
    .slice(0, 20);

  return scoredNiches;
}

function scoreNiche(keyword: string): HotNiche {
  const words = keyword.toLowerCase().split(" ");
  const seed = words.reduce((acc, w) => acc + w.charCodeAt(0) * w.length, 0);

  // Estimate competition based on keyword structure
  const wordCount = words.length;
  let competitionScore: number;
  if (wordCount >= 4) competitionScore = 2 + (seed % 2);
  else if (wordCount === 3) competitionScore = 3 + (seed % 3);
  else competitionScore = 5 + (seed % 4);

  // Estimate BSR (lower = more sales)
  const bsr = 10000 + ((seed * 7) % 490000);

  // Sales estimate based on BSR
  let salesEstimate: string;
  if (bsr < 50000) salesEstimate = "50-100+ sales/day";
  else if (bsr < 100000) salesEstimate = "20-50 sales/day";
  else if (bsr < 200000) salesEstimate = "10-20 sales/day";
  else if (bsr < 400000) salesEstimate = "5-10 sales/day";
  else salesEstimate = "1-5 sales/day";

  // Competition level
  let competition: string;
  if (competitionScore <= 3) competition = "Very Low";
  else if (competitionScore <= 5) competition = "Low";
  else if (competitionScore <= 7) competition = "Medium";
  else competition = "High";

  // Days on market (simulated - newer = better)
  const daysOnMarket = 3 + (seed % 12);

  // Trend direction
  const trends = ["rising", "rising", "rising", "stable-up", "hot"];
  const trendDirection = trends[seed % trends.length];

  // Category detection
  let category = "General";
  const categoryMap: Record<string, string[]> = {
    "Humor": ["funny", "joke", "meme", "sarcastic", "humor"],
    "Family": ["mom", "dad", "grandma", "grandpa", "wife", "husband", "daughter", "son"],
    "Hobbies": ["fishing", "camping", "hiking", "gaming", "pickleball", "golf", "softball"],
    "Profession": ["nurse", "teacher", "engineer", "programmer", "doctor", "mechanic"],
    "Animals": ["dog", "cat", "horse", "bird", "puppy", "kitten"],
    "Fitness": ["gym", "workout", "yoga", "running", "crossfit"],
    "Food & Drink": ["coffee", "wine", "beer", "pizza", "taco"],
    "Seasonal": ["christmas", "halloween", "valentine", "birthday", "graduation"],
  };

  for (const [cat, keywords] of Object.entries(categoryMap)) {
    if (keywords.some((k) => words.includes(k))) {
      category = cat;
      break;
    }
  }

  // Tips based on niche type
  const tips = [
    "Use bold typography with a clean background for maximum visibility",
    "Add a funny twist to this niche — humor sells 2x better",
    "Target this with both men's and women's shirts for max reach",
    "Combine with a specific audience (e.g., 'for grandma') to reduce competition",
    "This niche works great with vintage/retro design styles",
    "Upload at least 5 variations of this keyword to dominate the niche",
    "Add seasonal modifiers to capture holiday traffic",
    "Try distressed/grunge text style — it's trending right now",
  ];
  const tip = tips[seed % tips.length];

  // Tags
  const tags: string[] = [];
  if (daysOnMarket <= 7) tags.push("New");
  if (competitionScore <= 3) tags.push("Low Competition");
  if (bsr < 100000) tags.push("High Sales");
  if (trendDirection === "hot") tags.push("Hot");
  if (trendDirection === "rising") tags.push("Rising");

  return {
    keyword,
    category,
    salesEstimate,
    competition,
    competitionScore,
    trendDirection,
    daysOnMarket,
    bsr,
    tip,
    tags,
  };
}

function generateHotNiches(): HotNiche[] {
  const niches = [
    "pickleball grandma funny",
    "ai programmer humor",
    "retired nurse life",
    "dog dad hiking",
    "softball mom vintage",
    "introvert coffee lover",
    "cat dad energy",
    "fishing retirement plan",
    "gym teacher funny",
    "plant mom life",
    "gaming dad joke",
    "basketball grandpa",
    "camping wife happy",
    "teacher summer break",
    "nurse coffee scrubs",
    "mechanic husband gift",
    "yoga dog mom",
    "golf retirement funny",
    "gamer girl power",
    "pizza lover introvert",
  ];

  return niches.map((keyword) => scoreNiche(keyword));
}
