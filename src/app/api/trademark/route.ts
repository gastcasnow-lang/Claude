import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const keyword = searchParams.get("keyword");

  if (!keyword) {
    return NextResponse.json({ error: "Keyword is required" }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://tsdr.uspto.gov/documentretrieve?searchText=${encodeURIComponent(keyword)}&searchType=wordMark`,
      {
        headers: {
          Accept: "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      }
    );

    if (!response.ok) {
      return checkTrademarkAlternative(keyword);
    }

    const data = await response.json();
    return processTrademarkResults(data, keyword);
  } catch {
    return checkTrademarkAlternative(keyword);
  }
}

function checkTrademarkAlternative(keyword: string) {
  const knownTrademarks = [
    "nike", "adidas", "disney", "marvel", "star wars", "pokemon", "coca cola",
    "pepsi", "netflix", "amazon", "google", "apple", "microsoft", "facebook",
    "instagram", "tiktok", "youtube", "nfl", "nba", "mlb", "nhl", "fifa",
    "batman", "superman", "spider-man", "spiderman", "harry potter",
    "game of thrones", "lord of the rings", "just do it", "im lovin it",
    "think different", "mcdonalds", "burger king", "starbucks",
    "gucci", "louis vuitton", "prada", "chanel", "rolex", "ferrari",
    "lamborghini", "porsche", "bmw", "mercedes", "tesla", "playstation",
    "xbox", "nintendo", "fortnite", "minecraft", "roblox", "hello kitty",
    "spongebob", "peppa pig", "paw patrol", "frozen", "barbie",
  ];

  const lowerKeyword = keyword.toLowerCase().trim();
  const isKnownTrademark = knownTrademarks.some(
    (tm) => lowerKeyword.includes(tm) || tm.includes(lowerKeyword)
  );

  return NextResponse.json({
    keyword,
    trademarked: isKnownTrademark,
    results: isKnownTrademark
      ? [{ mark: keyword, owner: "Known Brand", status: "Active (well-known)", serialNumber: "N/A" }]
      : [],
    safe: !isKnownTrademark,
    source: "Local Database (USPTO API unavailable - verify manually at USPTO.gov)",
    message: isKnownTrademark
      ? `"${keyword}" matches a known trademarked brand. Do NOT use!`
      : `"${keyword}" does not match known trademarks. Always verify at USPTO.gov before using.`,
    verifyUrl: `https://tmsearch.uspto.gov/bin/gate.exe?f=searchss&state=4801:1.1.1&p_s_PARA1=${encodeURIComponent(keyword)}&p_s_PARA2=&p_s_PARA3=`,
  });
}

function processTrademarkResults(data: { results?: { mark: string; owner: string; status: string; serial_number: string }[] }, keyword: string) {
  const results = data.results || [];
  const hasResults = results.length > 0;

  return NextResponse.json({
    keyword,
    trademarked: hasResults,
    results: results.slice(0, 5).map((r) => ({
      mark: r.mark,
      owner: r.owner,
      status: r.status,
      serialNumber: r.serial_number,
    })),
    safe: !hasResults,
    source: "USPTO",
    message: hasResults
      ? `Found trademark(s) matching "${keyword}". Do NOT use!`
      : `No trademarks found for "${keyword}". Likely safe to use.`,
  });
}
