import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") || "";

  if (!keyword) {
    return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
  }

  const seed = hashCode(keyword);

  const competitionLevels = ["Low", "Medium", "High"];
  const seasonalities = [
    "Evergreen - Consistent demand year-round",
    "Seasonal - Peaks during holiday season (Nov-Dec)",
    "Seasonal - Summer peak (Jun-Aug)",
    "Trending - Currently rising in popularity",
    "Cyclical - Peaks around specific events",
  ];

  const nicheScore = Math.abs(seed % 60) + 30;
  const competitionLevel = competitionLevels[Math.abs(seed) % 3];
  const avgBSR = Math.abs((seed * 7) % 400000) + 5000;
  const avgPrice = parseFloat((Math.abs((seed * 3) % 2000) / 100 + 14.99).toFixed(2));
  const totalProducts = Math.abs((seed * 11) % 10000) + 200;
  const topSellers = Math.abs((seed * 5) % 20) + 3;
  const opportunityScore = Math.abs((seed * 9) % 50) + 30;
  const seasonality = seasonalities[Math.abs(seed) % seasonalities.length];


  const opportunities = [
    `Create "${keyword}" designs with humorous quotes`,
    `Target "${keyword}" gift buyers with unique typography`,
    `Combine "${keyword}" with trending pop culture references`,
    `Focus on "${keyword}" sub-niches with less competition`,
    `Design "${keyword}" variations for different demographics`,
    `Explore "${keyword}" seasonal themes for upcoming holidays`,
  ];

  let recommendation = "";
  if (nicheScore >= 70) {
    recommendation = `The "${keyword}" niche shows excellent potential with a score of ${nicheScore}/100. Competition is ${competitionLevel.toLowerCase()}, and there's clear demand based on average BSR rankings. We recommend entering this niche with 5-10 unique designs targeting different sub-segments. Focus on quality and differentiation to stand out.`;
  } else if (nicheScore >= 50) {
    recommendation = `The "${keyword}" niche has moderate potential (score: ${nicheScore}/100). While there is demand, competition is notable. Consider targeting specific sub-niches within "${keyword}" to find less saturated angles. Pair with strong keyword research and unique design concepts for best results.`;
  } else {
    recommendation = `The "${keyword}" niche scores ${nicheScore}/100, indicating challenging conditions. High competition or low demand may make it difficult to gain traction. Consider exploring related niches or combining "${keyword}" with emerging trends to find better opportunities.`;
  }

  return NextResponse.json({
    nicheScore,
    competitionLevel,
    avgBSR,
    avgPrice,
    totalProducts,
    topSellers,
    opportunityScore,
    seasonality,
    topOpportunities: opportunities.slice(0, 5),
    recommendation,
  });
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash;
}
