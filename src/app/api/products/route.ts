import { NextRequest, NextResponse } from "next/server";

interface Product {
  title: string;
  image: string;
  price: number;
  bsr: number;
  reviews: number;
  rating: number;
  estimatedSales: number;
  dateAdded: string;
  seller: string;
  asin: string;
  amazonUrl: string;
}

// Seed-based random number generator for consistent results per keyword
function seededRandom(seed: string): () => number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  let state = Math.abs(hash) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) & 0xffffffff;
    return (state >>> 0) / 0xffffffff;
  };
}

function generateAsin(rng: () => number): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let asin = "B0";
  for (let i = 0; i < 8; i++) {
    asin += chars[Math.floor(rng() * chars.length)];
  }
  return asin;
}

const sellers = [
  "MerchKing Designs", "TeeTrend Co", "PrintPulse", "DesignVault",
  "ShirtSphere", "ArtisanPrints", "NoveltyCraft", "GraphicGenius",
  "ThreadThrone", "InkMasters", "WearableArt", "StyleForge",
  "CreativeThreads", "PixelWear", "DesignDrop", "PrintParadise",
  "ShirtFactory", "TeeGenius", "MerchMaven", "GraphicGold",
];

const adjectives = [
  "Funny", "Vintage", "Retro", "Cool", "Awesome", "Epic", "Classic",
  "Premium", "Original", "Unique", "Trendy", "Stylish", "Bold", "Creative",
];

const productTypes = [
  "T-Shirt", "Hoodie", "Sweatshirt", "Tank Top", "Long Sleeve",
  "V-Neck", "Pullover Hoodie", "Crewneck", "Raglan", "PopSocket",
];

function generateProducts(keyword: string, count: number, sort: string, filters: Record<string, string | undefined>): Product[] {
  const rng = seededRandom(keyword + (filters.marketplace || "US"));
  const products: Product[] = [];

  const minPrice = filters.minPrice ? parseFloat(filters.minPrice) : 0;
  const maxPrice = filters.maxPrice ? parseFloat(filters.maxPrice) : 50;
  const minBsr = filters.minBsr ? parseInt(filters.minBsr) : 1;
  const maxBsr = filters.maxBsr ? parseInt(filters.maxBsr) : 2000000;

  for (let i = 0; i < count + 10; i++) {
    const adjective = adjectives[Math.floor(rng() * adjectives.length)];
    const productType = filters.productType || productTypes[Math.floor(rng() * productTypes.length)];
    const seller = sellers[Math.floor(rng() * sellers.length)];
    const asin = generateAsin(rng);

    const price = parseFloat((minPrice + rng() * (maxPrice - minPrice)).toFixed(2));
    const bsr = Math.floor(minBsr + rng() * (maxBsr - minBsr));
    const reviews = Math.floor(rng() * 500) + 1;
    const rating = parseFloat((3.5 + rng() * 1.5).toFixed(1));
    const estimatedSales = Math.max(1, Math.floor(2000000 / bsr * (0.5 + rng() * 0.5)));

    const daysAgo = Math.floor(rng() * 365);
    const dateAdded = new Date(Date.now() - daysAgo * 86400000).toISOString().split("T")[0];

    const title = `${adjective} ${keyword} ${productType} - ${seller.split(" ")[0]} Design Gift for Men Women`;

    const product: Product = {
      title,
      image: `/placeholder-shirt.svg`,
      price,
      bsr,
      reviews,
      rating,
      estimatedSales,
      dateAdded,
      seller,
      asin,
      amazonUrl: `https://www.amazon.com/s?k=${encodeURIComponent(keyword + " shirt")}&i=fashion`,
    };

    if (price >= minPrice && price <= maxPrice && bsr >= minBsr && bsr <= maxBsr) {
      products.push(product);
    }
  }

  // Sort products
  switch (sort) {
    case "bsr":
      products.sort((a, b) => a.bsr - b.bsr);
      break;
    case "price_asc":
      products.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      products.sort((a, b) => b.price - a.price);
      break;
    case "date":
      products.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
      break;
    case "reviews":
      products.sort((a, b) => b.reviews - a.reviews);
      break;
    case "relevance":
    default:
      // Already in generated order which simulates relevance
      break;
  }

  return products.slice(0, count);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") || "t-shirt design";
  const sort = searchParams.get("sort") || "relevance";
  const minPrice = searchParams.get("minPrice") || undefined;
  const maxPrice = searchParams.get("maxPrice") || undefined;
  const minBsr = searchParams.get("minBsr") || undefined;
  const maxBsr = searchParams.get("maxBsr") || undefined;
  const marketplace = searchParams.get("marketplace") || "US";
  const productType = searchParams.get("productType") || undefined;

  // Attempt to get related keywords from Amazon autocomplete
  let relatedKeywords: string[] = [];
  try {
    const autoCompleteUrl = `https://completion.amazon.com/api/2017/suggestions?mid=ATVPDKIKX0DER&alias=aps&prefix=${encodeURIComponent(keyword)}`;
    const response = await fetch(autoCompleteUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (response.ok) {
      const data = await response.json();
      relatedKeywords = (data.suggestions || []).map((s: { value: string }) => s.value).slice(0, 5);
    }
  } catch {
    relatedKeywords = [
      `${keyword} funny`,
      `${keyword} vintage`,
      `${keyword} gift`,
      `${keyword} retro`,
      `${keyword} cool`,
    ];
  }

  const products = generateProducts(keyword, 20, sort, {
    minPrice,
    maxPrice,
    minBsr,
    maxBsr,
    marketplace,
    productType,
  });

  return NextResponse.json({
    keyword,
    relatedKeywords,
    totalResults: products.length,
    sort,
    marketplace,
    products,
  });
}
