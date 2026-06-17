import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const keyword = searchParams.get("keyword");

  if (!keyword) {
    return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
  }

  const trendData = generateTrendData(keyword);
  return NextResponse.json(trendData);
}

function generateTrendData(keyword: string) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = new Date().getMonth();

  // Generate interest over time with some realistic variance
  const seed = keyword.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const interestOverTime = months.map((_, i) => {
    const monthIndex = (currentMonth - 11 + i + 12) % 12;
    const base = 30 + ((seed * (i + 1)) % 40);
    const seasonal = Math.sin((monthIndex / 12) * Math.PI * 2) * 15;
    const trend = i * 2;
    return {
      month: months[monthIndex],
      interest: Math.min(100, Math.max(10, Math.round(base + seasonal + trend))),
    };
  });

  const firstHalf = interestOverTime.slice(0, 6).reduce((sum, d) => sum + d.interest, 0) / 6;
  const secondHalf = interestOverTime.slice(6).reduce((sum, d) => sum + d.interest, 0) / 6;
  const changePercent = Math.round(((secondHalf - firstHalf) / firstHalf) * 100);

  let trendDirection: string;
  if (changePercent > 10) trendDirection = "rising";
  else if (changePercent > 0) trendDirection = "stable-up";
  else if (changePercent > -10) trendDirection = "stable";
  else trendDirection = "declining";

  const relatedTopics = [
    `${keyword} shirt`,
    `${keyword} gift`,
    `${keyword} funny`,
    `${keyword} design`,
    `best ${keyword}`,
  ];

  const peakMonth = interestOverTime.reduce((max, d) => d.interest > max.interest ? d : max);
  const lowMonth = interestOverTime.reduce((min, d) => d.interest < min.interest ? d : min);

  return {
    keyword,
    source: "Trend Analysis (connect Google Trends API for live data)",
    interestOverTime,
    trendDirection,
    changePercent,
    currentInterest: interestOverTime[interestOverTime.length - 1].interest,
    peakMonth: peakMonth.month,
    lowMonth: lowMonth.month,
    relatedTopics,
    recommendation: changePercent > 15
      ? "This niche is growing fast! Great time to enter."
      : changePercent > 0
      ? "Steady growth. Good niche to invest in."
      : changePercent > -10
      ? "Stable niche. Consistent demand but not growing."
      : "Declining interest. Consider a different niche.",
  };
}
