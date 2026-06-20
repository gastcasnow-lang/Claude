import { NextRequest, NextResponse } from "next/server";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") || "";

  if (!keyword) {
    return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
  }

  // Generate deterministic trend data based on keyword seed
  const seed = hashCode(keyword);

  // Generate 12 months of interest data
  const interestOverTime = MONTHS.map((month, idx) => {
    const base = 40 + Math.abs((seed + idx * 7) % 50);
    const seasonal = Math.sin((idx / 12) * Math.PI * 2 + (seed % 6)) * 25;
    const interest = Math.max(5, Math.min(100, Math.round(base + seasonal)));
    return { month, interest };
  });


  // Find peak and low months
  const peakEntry = interestOverTime.reduce((max, item) => item.interest > max.interest ? item : max);
  const lowEntry = interestOverTime.reduce((min, item) => item.interest < min.interest ? item : min);

  // Determine trend direction
  const firstHalf = interestOverTime.slice(0, 6).reduce((sum, item) => sum + item.interest, 0) / 6;
  const secondHalf = interestOverTime.slice(6).reduce((sum, item) => sum + item.interest, 0) / 6;
  const changePercent = Math.round(((secondHalf - firstHalf) / firstHalf) * 100);

  let trendDirection: "rising" | "falling" | "stable";
  if (changePercent > 10) trendDirection = "rising";
  else if (changePercent < -10) trendDirection = "falling";
  else trendDirection = "stable";

  // Generate related topics
  const topicPrefixes = ["trending", "best", "top", "popular", "viral"];
  const topicSuffixes = ["designs", "ideas", "shirts", "merch", "prints", "styles", "themes"];
  const relatedTopics = topicPrefixes.map((prefix, idx) => {
    const suffix = topicSuffixes[(seed + idx) % topicSuffixes.length];
    return `${prefix} ${keyword} ${suffix}`;
  }).concat([
    `${keyword} 2024`,
    `${keyword} gift ideas`,
    `${keyword} aesthetic`,
  ]);

  // Generate recommendation
  let recommendation = "";
  if (trendDirection === "rising") {
    recommendation = `"${keyword}" is showing strong upward momentum. This is a great time to create designs in this niche. Focus on the peak months around ${peakEntry.month} for maximum sales potential. Consider creating variations and related designs to capture the growing demand.`;
  } else if (trendDirection === "falling") {
    recommendation = `"${keyword}" appears to be declining in interest. While there may still be opportunity, consider differentiating with unique angles or combining with trending sub-niches. The peak period around ${peakEntry.month} still shows demand — time your listings accordingly.`;
  } else {
    recommendation = `"${keyword}" shows stable, consistent interest throughout the year. This indicates an evergreen niche with reliable demand. Create quality designs that stand out from competition. The slight peak in ${peakEntry.month} offers a good launch window.`;
  }

  return NextResponse.json({
    keyword,
    trendDirection,
    changePercent: Math.abs(changePercent),
    interestOverTime,
    peakMonth: peakEntry.month,
    lowMonth: lowEntry.month,
    relatedTopics,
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
