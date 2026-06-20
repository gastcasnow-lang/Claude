import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") || "";
  const period = searchParams.get("period") || "30d";
  const sort = searchParams.get("sort") || "sales";

  if (!keyword) {
    return NextResponse.json({ sellers: [] });
  }

  const seed = hashCode(keyword);

  const sellerNames = [
    "MerchKing Designs", "PrintPro Studio", "TeeGenius Co", "DesignVault",
    "ShirtCraft Labs", "NicheWear Pro", "TrendyTees Hub", "ArtMerch Studio",
    "PrintMaster USA", "DesignForge Co", "TopSeller Prints", "MerchMaven",
    "CreativeThreads", "InkFlow Designs", "TeeVault Pro",
  ];

  const keywords = [
    keyword, `${keyword} funny`, `${keyword} gift`, `${keyword} lover`,
    `best ${keyword}`, `${keyword} vintage`, `${keyword} retro`,
    `${keyword} mom`, `${keyword} dad`, `${keyword} birthday`,
  ];


  const periodMultiplier = period === "7d" ? 0.5 : period === "14d" ? 0.75 : period === "90d" ? 1.5 : 1;

  let sellers = sellerNames.map((name, idx) => {
    const sellerSeed = seed + idx * 17;
    const trends: ("up" | "down" | "stable")[] = ["up", "down", "stable"];
    return {
      sellerName: name,
      totalProducts: Math.abs(sellerSeed % 200) + 10,
      avgBSR: Math.abs((sellerSeed * 13) % 500000) + 1000,
      topKeyword: keywords[Math.abs(sellerSeed) % keywords.length],
      trend: trends[Math.abs(sellerSeed) % 3],
      estMonthlySales: Math.round((Math.abs((sellerSeed * 7) % 5000) + 100) * periodMultiplier),
    };
  });

  // Sort
  if (sort === "sales") {
    sellers.sort((a, b) => b.estMonthlySales - a.estMonthlySales);
  } else if (sort === "bsr") {
    sellers.sort((a, b) => a.avgBSR - b.avgBSR);
  } else if (sort === "products") {
    sellers.sort((a, b) => b.totalProducts - a.totalProducts);
  }

  return NextResponse.json({ sellers, keyword, period, sort });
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
