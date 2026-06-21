import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const period = searchParams.get("period") || "3months";

  const categories = ["T-Shirts", "Hoodies", "PopSockets", "Stickers", "Phone Cases"];

  const titles = [
    "Funny Cat Dad Vintage Retro Sunset",
    "Best Dog Mom Ever Paw Print",
    "Sarcastic Quote I'm Not Arguing",
    "Retro 80s Synthwave Sunset Design",
    "Hiking Adventure Mountains Are Calling",
    "Coffee Lover Espresso Yourself Pun",
    "Gamer Mode Activated Controller Art",
    "Plant Lady Crazy Plant Mom",
    "Nurse Life Heartbeat Medical Humor",
    "Dad Joke Champion Father's Day",
    "Teacher Life Apple Stack Design",
    "Fishing Legend Born To Fish",
    "Yoga Namaste Lotus Meditation",
    "BBQ Grill Master Cookout King",
    "Book Lover Library Aesthetic",
    "Vintage 1990 Limited Edition Birthday",
    "Camping Under Stars Adventure",
    "Pizza Is My Valentine Funny",
  ];


  const peakPeriods = [
    "Dec 2024", "Nov 2024", "Oct 2024", "Sep 2024",
    "Aug 2024", "Jul 2024", "Jun 2024", "May 2024",
    "Apr 2024", "Mar 2024", "Feb 2024", "Jan 2024",
  ];

  const periodCount = period === "1month" ? 6 : period === "3months" ? 12 : period === "6months" ? 15 : 18;

  const realImages = ["71TJSjOJP3L","61tcB3EUwbL","71kkFY4JECL","71loDqaqa1L","619YxX-vgGL","71mvWSibHDL","61lJSn9GmwL","61cfgTe90QL","61elR96YaTL","61nVWcFFHYL","61SgBAvZ86L","61sSXgOn44L","61-uiaA-DnL","61XYd0-P3YL","711fRkfAWUL","711ku2fO1KL","711vtaShPeL","51YvKwF01yL"];

  let products = titles.slice(0, periodCount).map((title, idx) => {
    const cat = categories[idx % categories.length];
    const imgId = realImages[idx % realImages.length];
    return {
      id: `archive-${idx}`,
      title,
      image: `https://m.media-amazon.com/images/I/${imgId}._AC_UL320_.jpg`,
      peakBSR: Math.floor(Math.random() * 50000) + 100,
      peakSalesPeriod: peakPeriods[idx % peakPeriods.length],
      category: cat,
    };
  });

  // Filter by category
  if (category !== "all") {
    products = products.filter((p) => p.category === category);
  }

  return NextResponse.json({ products, total: products.length });
}
