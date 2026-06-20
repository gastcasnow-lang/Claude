import { NextRequest, NextResponse } from "next/server";

const KNOWN_TRADEMARKS = [
  "nike", "adidas", "disney", "marvel", "star wars", "pokemon", "netflix",
  "coca cola", "pepsi", "apple", "google", "microsoft", "amazon", "facebook",
  "instagram", "twitter", "tiktok", "snapchat", "youtube", "spotify",
  "ferrari", "lamborghini", "porsche", "tesla", "bmw", "mercedes",
  "gucci", "prada", "louis vuitton", "chanel", "versace", "hermes",
  "harry potter", "lord of the rings", "game of thrones", "stranger things",
  "minecraft", "fortnite", "roblox", "call of duty", "grand theft auto",
  "superman", "batman", "spider-man", "spiderman", "avengers", "justice league",
  "nba", "nfl", "mlb", "fifa", "olympics", "world cup",
  "starbucks", "mcdonalds", "burger king", "subway", "wendys",
  "rolex", "omega", "cartier", "tiffany", "swarovski",
  "playstation", "xbox", "nintendo", "sega", "atari",
  "barbie", "hot wheels", "lego", "transformers", "power rangers",
  "hello kitty", "sanrio", "sesame street", "paw patrol", "peppa pig",
  "supreme", "off-white", "balenciaga", "yeezy", "jordan",
  "red bull", "monster energy", "gatorade",
  "harley davidson", "john deere", "caterpillar",
  "yale", "harvard", "mit", "stanford", "oxford",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") || "";


  if (!keyword) {
    return NextResponse.json({
      keyword: "",
      trademarked: false,
      safe: true,
      results: [],
      message: "Please enter a keyword to check.",
      verifyUrl: "https://www.uspto.gov/trademarks/search",
    });
  }

  const normalizedKeyword = keyword.toLowerCase().trim();

  // Check for exact matches or partial matches
  const matchingTrademarks = KNOWN_TRADEMARKS.filter((tm) => {
    const normalizedTm = tm.toLowerCase();
    return (
      normalizedKeyword === normalizedTm ||
      normalizedKeyword.includes(normalizedTm) ||
      normalizedTm.includes(normalizedKeyword)
    );
  });

  const isTrademarked = matchingTrademarks.length > 0;

  let message = "";
  if (isTrademarked) {
    message = `Warning: "${keyword}" matches ${matchingTrademarks.length} known trademark(s). Using this keyword on print-on-demand products may result in intellectual property violations and account suspension.`;
  } else {
    message = `"${keyword}" does not match any known trademarks in our database. This does not guarantee it is free of trademark claims — always verify on USPTO.gov before using.`;
  }

  return NextResponse.json({
    keyword,
    trademarked: isTrademarked,
    safe: !isTrademarked,
    results: matchingTrademarks.map((tm) => tm.charAt(0).toUpperCase() + tm.slice(1)),
    message,
    verifyUrl: `https://tmsearch.uspto.gov/bin/gate.exe?f=searchss&state=4810:1.1.1&p_s_PARA1=&p_s_PARA2=${encodeURIComponent(keyword)}`,
  });
}
