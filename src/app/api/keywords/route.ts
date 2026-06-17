import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const keyword = searchParams.get("keyword");

  if (!keyword) {
    return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://completion.amazon.com/api/2017/suggestions?mid=ATVPDKIKX0DER&alias=aps&prefix=${encodeURIComponent(keyword)}`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Amazon API error");
    }

    const data = await response.json();
    const suggestions = data.suggestions?.map((item: { value: string }) => ({
      keyword: item.value,
      type: "Amazon Suggestion",
    })) || [];

    return NextResponse.json({ suggestions, source: "Amazon Autocomplete" });
  } catch {
    const fallbackSuggestions = generateFallbackSuggestions(keyword);
    return NextResponse.json({
      suggestions: fallbackSuggestions,
      source: "Generated Suggestions (Amazon unavailable)",
    });
  }
}

function generateFallbackSuggestions(keyword: string): { keyword: string; type: string }[] {
  const modifiers = [
    "shirt", "funny", "gift", "for men", "for women",
    "birthday", "christmas", "vintage", "retro", "cute",
    "mom", "dad", "lover", "life", "queen", "king",
  ];

  return modifiers.map((mod) => ({
    keyword: `${keyword} ${mod}`,
    type: "Generated",
  })).slice(0, 15);
}
