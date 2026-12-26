const http = require('http');
const url = require('url');
const crypto = require('crypto');

// --- PRE-SEEDED KOREAN BEAUTY CATALOG (INR / USD DUAL PRICING) ---
let products = [
  {
    id: "kpg-01",
    name: "Rice & Fermented Galactomyces Gentle Foaming Cleanser",
    category: "cleansers",
    step: "Step 01: Double Cleanse",
    price_usd: 24,
    price_inr: 1999,
    rating: 4.9,
    reviewsCount: 382,
    badge: "Bestseller",
    skinType: "All Skin Types, Sensitive",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    summary: "Micro-bubble amino foam enriched with fermented rice water and Galactomyces for a pure, squeaky-clean glass finish without tightness.",
    ingredients: "Oryza Sativa (Rice) Bran Water, Galactomyces Ferment Filtrate, Centella Asiatica Extract, Licorice Root Extract, Hyaluronic Acid.",
    usage: "Dispense a dime-sized amount onto damp palms. Work into a rich micro-lather and gently massage over face for 60 seconds before rinsing with lukewarm water.",
    stock: 45
  },
  {
    id: "kpg-02",
    name: "Ginseng & Jojoba Deep Purifying Cleansing Oil",
    category: "cleansers",
    step: "Step 01: Oil Cleanse",
    price_usd: 28,
    price_inr: 2299,
    rating: 4.8,
    reviewsCount: 294,
    badge: "Award Winner",
    skinType: "Dry, Combination, Normal",
    image: "https://images.unsplash.com/photo-1608248597359-002d2c1404c2?auto=format&fit=crop&w=800&q=80",
    summary: "Silky Korean red ginseng-infused oil that melts waterproof SPF, stubborn makeup, and sebum plugs while softening texture.",
    ingredients: "Panax Ginseng Root Extract, Simmondsia Chinensis (Jojoba) Seed Oil, Camellia Sinensis Seed Oil, Glycine Soja Oil.",
    usage: "Massage 2-3 pumps onto dry skin in circular motions. Emulsify with warm water until milky, then rinse completely.",
    stock: 38
  },
  {
    id: "kpg-03",
    name: "7% AHA + PHA Pore Resurfacing Miracle Toner",
    category: "toners",
    step: "Step 02: Exfoliate & Prep",
    price_usd: 26,
    price_inr: 2150,
    rating: 4.9,
    reviewsCount: 450,
    badge: "Glass Skin Key",
    skinType: "Dull, Textured, Oily",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80",
    summary: "Gentle daily chemical exfoliant that dissolves dead surface keratin to reveal instant baby-soft radiance and balanced pores.",
    ingredients: "Glycolic Acid (AHA), Gluconolactone (PHA), Willow Bark Water, Niacinamide 2%, Tea Tree Leaf Water.",
    usage: "Pour onto a premium cotton pad or hands and sweep across cleansed face. Pat gently for full absorption.",
    stock: 52
  },
  {
    id: "kpg-04",
    name: "Advanced 96% Pure Snail Mucin Repair Essence",
    category: "essences",
    step: "Step 03: Hydration Core",
    price_usd: 30,
    price_inr: 2499,
    rating: 5.0,
    reviewsCount: 1120,
    badge: "Viral Holy Grail",
    skinType: "Dehydrated, Sensitive, Damaged Barrier",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    summary: "Ultra-concentrated snail secretion filtrate that replenishes damaged barriers, smooths fine lines, and imparts high-voltage dewy glass skin.",
    ingredients: "Snail Secretion Filtrate (96%), Sodium Hyaluronate, Betaine, Allantoin, Panthenol, Arginine.",
    usage: "Dispense 2 pumps onto clean palms and press gently into face until tacky and thoroughly soaked in.",
    stock: 60
  },
  {
    id: "kpg-05",
    name: "Centella Asiatica (Cica) & Heartleaf Calming Ampoule",
    category: "serums",
    step: "Step 04: Soothe & Treat",
    price_usd: 32,
    price_inr: 2650,
    rating: 4.9,
    reviewsCount: 620,
    badge: "Redness Reliever",
    skinType: "Acne-Prone, Inflamed, Rosacea",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
    summary: "Clinical soothing cocktail of 85% Madagascar Centella and fermented Heartleaf to quell active redness and strengthen cellular resilience.",
    ingredients: "Centella Asiatica Extract (85%), Houttuynia Cordata (Heartleaf) Extract, Madecassoside, Asiaticoside.",
    usage: "Apply 3-4 drops directly to forehead and cheeks after toning. Gently massage in upward motions.",
    stock: 29
  },
  {
    id: "kpg-06",
    name: "15% Vitamin C + Ferulic Illuminating Radiance Serum",
    category: "serums",
    step: "Step 04: Brighten",
    price_usd: 36,
    price_inr: 2999,
    rating: 4.8,
    reviewsCount: 310,
    badge: "Clinical Glow",
    skinType: "Hyperpigmentation, Uneven Tone",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    summary: "Stabilized Korean brightening elixir that fades stubborn sunspots, dark acne scars, and environmental stress in 14 days.",
    ingredients: "3-O-Ethyl Ascorbic Acid (15%), Ferulic Acid, Alpha Arbutin, Tocopherol (Vitamin E), Citrus Junos (Yuzu) Peel Oil.",
    usage: "Morning routine: Smooth 3 drops over dry face followed immediately by your SPF 50+ sunscreen.",
    stock: 24
  },
  {
    id: "kpg-07",
    name: "Birch Juice & Ceramide NP Deep Moisture Dew Cream",
    category: "moisturizers",
    step: "Step 05: Barrier Lock",
    price_usd: 34,
    price_inr: 2799,
    rating: 4.9,
    reviewsCount: 540,
    badge: "Dewy Shield",
    skinType: "Dry, Dehydrated, Sensitive",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
    summary: "Whipped gel-cream charged with Inje birch tree sap and 5-tier ceramides to lock hydration deep within the stratum corneum for 48 hours.",
    ingredients: "Betula Platyphylla Japonica (Birch) Juice, Ceramide NP, Squalane, 7 Molecular Weights of Hyaluronic Acid.",
    usage: "Scoop a generous dollop and massage upward onto face and neck as your final hydration step morning and night.",
    stock: 40
  },
  {
    id: "kpg-08",
    name: "Sun Relief: Rice + Probiotics SPF 50+ PA++++ Dewy Sunscreen",
    category: "sunscreen",
    step: "Step 06: Ultimate Defense",
    price_usd: 25,
    price_inr: 2050,
    rating: 5.0,
    reviewsCount: 1890,
    badge: "Global #1 Choice",
    skinType: "All Skin Types, Zero White Cast",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    summary: "The legendary Korean daily chemical sunscreen that absorbs like an airy hydrating lotion without grease, tackiness, or white tint.",
    ingredients: "Oryza Sativa (Rice) Extract 30%, Grain Ferment Lysate, Niacinamide, UV Filters (Uvinul A Plus, Tinosorb S).",
    usage: "Apply 2 generous finger-lengths to face, ears, and neck as the final morning step. Reapply every 2-3 hours during outdoor exposure.",
    stock: 75
  },
  {
    id: "kpg-09",
    name: "Glaze Overnight Berry Peptide Lip Sleeping Mask",
    category: "makeup-masks",
    step: "Targeted Care",
    price_usd: 22,
    price_inr: 1799,
    rating: 4.9,
    reviewsCount: 420,
    badge: "Plumping Essential",
    skinType: "Dry, Chapped Lips",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    summary: "Berry fruit complex, Shea butter, and biomimetic peptides melt away flaky skin overnight to reveal supple, glass-glaze pout.",
    ingredients: "Rubus Idaeus (Raspberry) Fruit Extract, Fragaria Chiloensis Fruit Extract, Shea Butter, Palmitoyl Tripeptide-1.",
    usage: "Coat lips generously with spatula before sleep. Wipe off excess gently in the morning or wear as high-shine gloss.",
    stock: 55
  },
  {
    id: "kpg-10",
    name: "Luminous Satin Cushion Foundation SPF 45",
    category: "makeup-masks",
    step: "K-Beauty Complexion",
    price_usd: 38,
    price_inr: 3199,
    rating: 4.8,
    reviewsCount: 210,
    badge: "Flawless Filter",
    skinType: "All complexions (Shades: 21N Ivory, 23N Sand, 27W Honey)",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    summary: "Ultra-fine cushion compact providing buildable medium-to-full satin coverage infused with light-reflecting sapphire pearls.",
    ingredients: "Centella Extract, Titanium Dioxide, Dimethicone, Pearl Extract, Sapphire Powder, Niacinamide.",
    usage: "Press rubycell puff into cushion sponge. Lightly tap onto skin starting from center of face outward for seamless blend.",
    stock: 35
  },
  {
    id: "kpg-11",
    name: "Bio-Ferment Silk Keratin Scalp & Hair Ampoule",
    category: "hair-body",
    step: "K-Ritual Care",
    price_usd: 29,
    price_inr: 2399,
    rating: 4.7,
    reviewsCount: 165,
    badge: "Silk Sheen",
    skinType: "Damaged, Frizzy, Dull Hair",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
    summary: "Liquid-to-cream hair clinic treatment that coats split hair cuticles with bio-fermented silk proteins and camellia oil.",
    ingredients: "Hydrolyzed Silk, Hydrolyzed Keratin, Camellia Japonica Seed Oil, Biotin, Salicylic Acid.",
    usage: "Apply directly to damp scalp and strands after shampooing. Massage for 10 seconds as it warms, then rinse.",
    stock: 28
  },
  {
    id: "kpg-12",
    name: "The Sovereign 10-Step Glass Skin Master Ritual Kit",
    category: "sets",
    step: "Complete Luxury Ritual",
    price_usd: 199,
    price_inr: 15999,
    rating: 5.0,
    reviewsCount: 512,
    badge: "Ultimate Experience",
    skinType: "Every Skin Type Transformation",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    summary: "The definitive full-size collection of all 10 K-Pop Glow formulations nestled inside an artisanal champagne lacquer presentation box.",
    ingredients: "Full-size editions of all 10 core formulas including Snail Mucin, Rice Sunscreen, Ginseng Cleanse, and Silk Spatula.",
    usage: "Follow our included gold-foil ritual manual morning and evening for guaranteed mirror-like skin radiance.",
    stock: 18
  }
];

// --- IN-MEMORY REPOSITORIES & APP STATE ---
let orders = [];
let subscribers = ["charlotte.vogue@luxuryglow.com", "elizabeth.k@beautymarket.nyc"];
let promoCodes = {
  "GLASSKIN15": { discountPercent: 15 },
  "KPOPGLOW": { flatUSD: 10, flatINR: 800 }
};

let storeSettings = {
  announcement: "Complimentary Express Courier on USA Orders over $50 / India Orders over ₹3,999 • Code: GLASSKIN15",
  heroHeadline: "Achieve The Sovereign Korean Glass Skin Glow",
  heroSubheadline: "Formulated in Seoul with clinically proven botanicals, fermented bio-actives, and shimmering sapphire light reflection."
};

// Helper: parse POST JSON bodies
function parseBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
  });
}

// --- MAIN SERVERLESS HANDLER ---
const appHandler = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;
  const method = req.method;

  // CORS Headers for API calls
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (method === 'OPTIONS') {
    res.writeHead(200);
    return res.end();
  }

  // --- API ROUTE: GET PRODUCTS ---
  if (pathname === '/api/products' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    let filtered = [...products];
    if (query.category && query.category !== 'all') {
      filtered = filtered.filter(p => p.category === query.category);
    }
    return res.end(JSON.stringify({ success: true, count: filtered.length, products: filtered }));
  }

  // --- API ROUTE: VALIDATE PROMO CODE ---
  if (pathname === '/api/cart/validate-coupon' && method === 'POST') {
    const body = await parseBody(req);
    const code = (body.code || '').trim().toUpperCase();
    if (promoCodes[code]) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true, code, promo: promoCodes[code] }));
    }
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: false, message: "Invalid or expired promotional code." }));
  }

  // --- API ROUTE: CREATE ORDER ---
  if (pathname === '/api/orders' && method === 'POST') {
    const body = await parseBody(req);
    const { items, customer, paymentMethod, currency, discountCode } = body;

    if (!items || !items.length || !customer || !customer.email) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: false, message: "Incomplete order payload." }));
    }

    const orderId = "KPG-" + Math.floor(100000 + Math.random() * 900000);
    let subtotalUSD = 0;
    let subtotalINR = 0;

    const validatedItems = items.map(item => {
      const prod = products.find(p => p.id === item.id);
      const qty = Math.max(1, parseInt(item.quantity) || 1);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - qty);
        subtotalUSD += prod.price_usd * qty;
        subtotalINR += prod.price_inr * qty;
        return {
          id: prod.id,
          name: prod.name,
          quantity: qty,
          price_usd: prod.price_usd,
          price_inr: prod.price_inr
        };
      }
      return null;
    }).filter(Boolean);

    let discountUSD = 0;
    let discountINR = 0;
    if (discountCode && promoCodes[discountCode]) {
      const promo = promoCodes[discountCode];
      if (promo.discountPercent) {
        discountUSD = (subtotalUSD * promo.discountPercent) / 100;
        discountINR = (subtotalINR * promo.discountPercent) / 100;
      } else if (promo.flatUSD) {
        discountUSD = promo.flatUSD;
        discountINR = promo.flatINR;
      }
    }

    const totalUSD = Math.max(0, subtotalUSD - discountUSD);
    const totalINR = Math.max(0, subtotalINR - discountINR);

    const newOrder = {
      orderId,
      createdAt: new Date().toISOString(),
      customer,
      items: validatedItems,
      currency: currency || "USD",
      subtotal: currency === "INR" ? subtotalINR : subtotalUSD,
      discount: currency === "INR" ? discountINR : discountUSD,
      total: currency === "INR" ? totalINR : totalUSD,
      paymentMethod,
      status: "Processing",
      trackingNumber: "TRK-KP" + Math.floor(10000000 + Math.random() * 90000000) + "GL"
    };

    orders.unshift(newOrder);

    res.writeHead(201, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: true, order: newOrder }));
  }

  // --- API ROUTE: ORDER TRACKING LOOKUP ---
  if (pathname === '/api/orders/track' && method === 'GET') {
    const orderId = (query.id || '').trim().toUpperCase();
    const found = orders.find(o => o.orderId === orderId);
    if (found) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true, order: found }));
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: false, message: "Order not found. Please verify your KPG tracking code." }));
  }

  // --- API ROUTE: NEWSLETTER REGISTRATION ---
  if (pathname === '/api/newsletter' && method === 'POST') {
    const body = await parseBody(req);
    const email = (body.email || '').trim().toLowerCase();
    if (email && email.includes('@')) {
      if (!subscribers.includes(email)) subscribers.push(email);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true, message: "Welcome to K-Pop Glow VIP Society. Check your inbox for 15% off." }));
    }
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ success: false, message: "Please provide a valid email address." }));
  }

  // --- RENDER FULL HTML STOREFRONT ---
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>K-POP GLOW | Sovereign Korean Glass Skin Luxury</title>
  <meta name="description" content="Discover pure Seoul-formulated Glass Skin cosmetics. 10-Step Korean Beauty Rituals with fermented Galactomyces, Centella, Snail Mucin and Rice Probiotics.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --pearl-bg: #FCFBF7;
      --card-bg: rgba(255, 255, 255, 0.78);
      --glass-border: rgba(212, 175, 55, 0.22);
      --blush: #F9EBEA;
      --gold: #C5A059;
      --gold-hover: #DFB86C;
      --sapphire: #1E3A8A;
      --sapphire-glow: #3B82F6;
      --charcoal: #141414;
      --muted: #6B7280;
      --radius-lg: 20px;
      --radius-md: 12px;
      --shadow: 0 16px 40px -10px rgba(197, 160, 89, 0.12), 0 8px 24px -6px rgba(0,0,0,0.04);
      --transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--pearl-bg);
      color: var(--charcoal);
      font-family: 'Plus Jakarta Sans', sans-serif;
      overflow-x: hidden;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, h4, .serif-font {
      font-family: 'Cormorant Garamond', serif;
      font-weight: 400;
      letter-spacing: -0.02em;
    }

    /* TOP ANNOUNCEMENT */
    .announcement-bar {
      background: linear-gradient(90deg, #1A1A1A 0%, #2A2218 50%, #1A1A1A 100%);
      color: #F7E7CE;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      text-align: center;
      padding: 10px 16px;
      position: sticky;
      top: 0;
      z-index: 1000;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      border-bottom: 1px solid rgba(197, 160, 89, 0.3);
    }
    .announcement-bar strong { color: #FFF; font-weight: 600; }

    /* NAVIGATION */
    header.glass-nav {
      position: sticky;
      top: 38px;
      z-index: 999;
      background: rgba(252, 251, 247, 0.88);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid rgba(0,0,0,0.06);
      padding: 16px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: var(--transition);
    }
    .brand-logo-wrap {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--charcoal);
    }
    .brand-title {
      font-size: 1.85rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-weight: 600;
      background: linear-gradient(135deg, #111 0%, #C5A059 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .nav-links {
      display: flex;
      gap: 32px;
      list-style: none;
      align-items: center;
    }
    .nav-links a {
      text-decoration: none;
      color: var(--charcoal);
      font-size: 0.92rem;
      font-weight: 500;
      letter-spacing: 0.04em;
      transition: var(--transition);
      cursor: pointer;
    }
    .nav-links a:hover { color: var(--gold); }
    .nav-controls {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .currency-pill {
      background: rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.1);
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }
    .nav-icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1.15rem;
      position: relative;
      color: var(--charcoal);
    }
    .badge-count {
      position: absolute;
      top: -6px;
      right: -8px;
      background: var(--gold);
      color: white;
      font-size: 0.65rem;
      padding: 2px 6px;
      border-radius: 50%;
      font-weight: 700;
    }

    /* HERO & 3D PARTICLE ENGINE */
    .hero-section {
      position: relative;
      min-height: 85vh;
      display: flex;
      align-items: center;
      padding: 40px 5%;
      overflow: hidden;
      background: radial-gradient(circle at 75% 40%, rgba(249, 235, 234, 0.7) 0%, rgba(252, 251, 247, 0) 65%);
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      align-items: center;
      gap: 40px;
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      z-index: 2;
    }
    .hero-tagline {
      font-size: 0.82rem;
      text-transform: uppercase;
      letter-spacing: 0.28em;
      color: var(--gold);
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .hero-tagline::before {
      content: "";
      width: 32px;
      height: 1px;
      background: var(--gold);
    }
    .hero-title {
      font-size: clamp(2.8rem, 5.2vw, 4.8rem);
      line-height: 1.08;
      margin-bottom: 24px;
      color: #111;
    }
    .hero-subtitle {
      font-size: 1.05rem;
      color: var(--muted);
      max-width: 520px;
      margin-bottom: 36px;
      line-height: 1.7;
    }
    .hero-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .btn-gold {
      background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
      color: #FFF;
      padding: 16px 36px;
      border-radius: 40px;
      border: none;
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 0 10px 25px rgba(212, 175, 55, 0.35);
      transition: var(--transition);
      text-decoration: none;
      display: inline-block;
    }
    .btn-gold:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 30px rgba(212, 175, 55, 0.45);
    }
    .btn-secondary {
      background: rgba(255,255,255,0.8);
      border: 1px solid rgba(0,0,0,0.12);
      padding: 16px 32px;
      border-radius: 40px;
      color: var(--charcoal);
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition);
    }
    .btn-secondary:hover { background: #FFF; border-color: var(--gold); }

    /* 3D PARTICLE CANVAS WRAPPER */
    .particle-viewport {
      position: relative;
      width: 100%;
      height: 520px;
      border-radius: 30px;
      background: radial-gradient(circle at center, rgba(255, 255, 255, 0.9) 0%, rgba(248, 232, 232, 0.35) 70%, rgba(252, 251, 247, 0) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(212, 175, 55, 0.2);
      box-shadow: inset 0 0 40px rgba(255,255,255,0.8), var(--shadow);
      overflow: hidden;
    }
    #particleCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    .particle-hud {
      position: absolute;
      bottom: 20px;
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(10px);
      padding: 8px 18px;
      border-radius: 20px;
      font-size: 0.75rem;
      color: var(--charcoal);
      letter-spacing: 0.08em;
      border: 1px solid rgba(255,255,255,0.8);
    }

    /* PRODUCT CATALOG SECTION */
    .catalog-section {
      padding: 80px 5%;
      max-width: 1440px;
      margin: 0 auto;
    }
    .section-header {
      text-align: center;
      max-width: 720px;
      margin: 0 auto 50px auto;
    }
    .section-header h2 {
      font-size: clamp(2.2rem, 3.8vw, 3.2rem);
      margin-bottom: 12px;
    }
    .category-pills {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 40px;
    }
    .cat-btn {
      background: #FFF;
      border: 1px solid rgba(0,0,0,0.08);
      padding: 10px 22px;
      border-radius: 30px;
      font-size: 0.85rem;
      cursor: pointer;
      transition: var(--transition);
      font-weight: 500;
    }
    .cat-btn.active, .cat-btn:hover {
      background: var(--charcoal);
      color: #FFF;
      border-color: var(--charcoal);
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 32px;
    }
    .product-card {
      background: var(--card-bg);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(0,0,0,0.05);
      border-radius: var(--radius-lg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: var(--transition);
      position: relative;
    }
    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.08);
      border-color: rgba(197, 160, 89, 0.4);
    }
    .card-badge {
      position: absolute;
      top: 14px;
      left: 14px;
      background: rgba(20, 20, 20, 0.85);
      backdrop-filter: blur(8px);
      color: #FFF;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 20px;
      letter-spacing: 0.06em;
      z-index: 2;
    }
    .wishlist-heart {
      position: absolute;
      top: 14px;
      right: 14px;
      background: #FFF;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: 1px solid rgba(0,0,0,0.05);
      font-size: 1rem;
      z-index: 2;
      transition: var(--transition);
    }
    .wishlist-heart:hover { transform: scale(1.15); }
    .product-thumb {
      width: 100%;
      height: 290px;
      object-fit: cover;
      background: #EFEFEF;
      transition: transform 0.6s ease;
      cursor: pointer;
    }
    .product-card:hover .product-thumb {
      transform: scale(1.04);
    }
    .card-info {
      padding: 22px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    .card-step {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--gold);
      font-weight: 700;
      margin-bottom: 6px;
    }
    .card-name {
      font-size: 1.15rem;
      line-height: 1.35;
      margin-bottom: 8px;
      font-weight: 600;
      color: #111;
      cursor: pointer;
    }
    .card-rating {
      font-size: 0.8rem;
      color: #EAB308;
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 12px;
    }
    .card-rating span { color: var(--muted); }
    .card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 16px;
      border-top: 1px solid rgba(0,0,0,0.05);
    }
    .card-price {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--charcoal);
    }
    .btn-quick-add {
      background: var(--charcoal);
      color: white;
      border: none;
      padding: 10px 18px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition);
    }
    .btn-quick-add:hover { background: var(--gold); }

    /* 10-STEP KOREAN RITUAL SHOWCASE */
    .ritual-section {
      background: #111;
      color: #FFF;
      padding: 90px 5%;
      position: relative;
    }
    .ritual-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      max-width: 1400px;
      margin: 40px auto 0 auto;
    }
    .ritual-box {
      border: 1px solid rgba(212, 175, 55, 0.25);
      padding: 24px;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(8px);
      transition: var(--transition);
    }
    .ritual-box:hover {
      border-color: var(--gold);
      background: rgba(255, 255, 255, 0.07);
    }
    .ritual-num {
      font-size: 2.2rem;
      font-family: 'Cormorant Garamond', serif;
      color: var(--gold);
      margin-bottom: 8px;
    }

    /* SLIDE OUT CART DRAWER */
    .cart-drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      backdrop-filter: blur(4px);
      z-index: 2000;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }
    .cart-drawer-backdrop.active {
      opacity: 1;
      pointer-events: auto;
    }
    .cart-drawer {
      position: fixed;
      top: 0;
      right: -480px;
      width: 100%;
      max-width: 440px;
      height: 100vh;
      background: #FFF;
      z-index: 2001;
      box-shadow: -10px 0 40px rgba(0,0,0,0.15);
      display: flex;
      flex-direction: column;
      transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .cart-drawer.active { right: 0; }
    .cart-head {
      padding: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(0,0,0,0.06);
    }
    .free-shipping-meter {
      background: var(--blush);
      padding: 12px 20px;
      font-size: 0.8rem;
      text-align: center;
    }
    .meter-bar {
      height: 4px;
      background: rgba(0,0,0,0.08);
      border-radius: 4px;
      margin-top: 8px;
      overflow: hidden;
    }
    .meter-progress {
      height: 100%;
      background: var(--gold);
      width: 65%;
      transition: width 0.4s ease;
    }
    .cart-items-wrap {
      flex-grow: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .cart-item {
      display: grid;
      grid-template-columns: 70px 1fr auto;
      gap: 14px;
      align-items: center;
      border-bottom: 1px solid rgba(0,0,0,0.05);
      padding-bottom: 14px;
    }
    .cart-item img {
      width: 70px;
      height: 70px;
      border-radius: 10px;
      object-fit: cover;
    }
    .cart-footer {
      padding: 20px;
      border-top: 1px solid rgba(0,0,0,0.06);
      background: var(--pearl-bg);
    }
    .cart-summary-line {
      display: flex;
      justify-content: space-between;
      font-size: 0.95rem;
      margin-bottom: 10px;
    }
    .promo-box {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }
    .promo-input {
      flex-grow: 1;
      padding: 10px 14px;
      border: 1px solid #CCC;
      border-radius: 8px;
      text-transform: uppercase;
      font-size: 0.85rem;
    }

    /* MODALS: SKIN QUIZ, QUICK VIEW, CHECKOUT */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      backdrop-filter: blur(6px);
      z-index: 2100;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-box {
      background: #FFF;
      border-radius: var(--radius-lg);
      max-width: 650px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      padding: 36px;
      box-shadow: 0 25px 50px rgba(0,0,0,0.25);
    }
    .modal-close-x {
      position: absolute;
      top: 18px;
      right: 20px;
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
    }

    /* FOOTER & FLOATING WHATSAPP */
    footer.luxury-footer {
      background: #111;
      color: #DDD;
      padding: 80px 5% 40px 5%;
      border-top: 1px solid rgba(212, 175, 55, 0.2);
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.5fr;
      gap: 40px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .whatsapp-bubble {
      position: fixed;
      bottom: 28px;
      right: 28px;
      background: #25D366;
      color: #FFF;
      width: 58px;
      height: 58px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.7rem;
      box-shadow: 0 10px 25px rgba(37, 211, 102, 0.4);
      z-index: 1000;
      text-decoration: none;
      transition: var(--transition);
    }
    .whatsapp-bubble:hover { transform: scale(1.1); }

    /* RESPONSIVE BREAKPOINTS */
    @media (max-width: 900px) {
      .hero-grid { grid-template-columns: 1fr; text-align: center; }
      .hero-actions { justify-content: center; }
      .particle-viewport { height: 380px; }
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .nav-links { display: none; }
    }
    @media (max-width: 600px) {
      .footer-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <!-- ANNOUNCEMENT TICKER -->
  <div class="announcement-bar">
    <span>✨</span>
    <span id="announcementText">${storeSettings.announcement}</span>
    <span>✨</span>
  </div>

  <!-- NAVIGATION -->
  <header class="glass-nav">
    <a href="#" class="brand-logo-wrap">
      <span style="font-size:1.6rem;">🌸</span>
      <span class="brand-title">K-Pop Glow</span>
    </a>

    <ul class="nav-links">
      <li><a onclick="filterCategory('all')">Shop All</a></li>
      <li><a href="#ritual">10-Step Ritual</a></li>
      <li><a onclick="openSkinQuiz()">Skin Diagnostic Quiz</a></li>
      <li><a onclick="openTrackingModal()">Track Order</a></li>
      <li><a href="/admin" target="_blank" style="color:var(--gold);">Admin Portal</a></li>
    </ul>

    <div class="nav-controls">
      <button class="currency-pill" id="currencyToggleBtn" onclick="toggleCurrency()">USD ($) / INR (₹)</button>
      <button class="nav-icon-btn" onclick="openCartDrawer()" title="View Bag">
        🛒 <span class="badge-count" id="cartBadgeCount">0</span>
      </button>
    </div>
  </header>

  <!-- HERO SECTION WITH 3D PARTICLE ENGINE -->
  <section class="hero-section">
    <div class="hero-grid">
      <div>
        <div class="hero-tagline">Seoul Aesthetic Laboratory</div>
        <h1 class="hero-title">${storeSettings.heroHeadline}</h1>
        <p class="hero-subtitle">${storeSettings.heroSubheadline}</p>
        <div class="hero-actions">
          <a href="#catalog" class="btn-gold">Explore The Collection</a>
          <button class="btn-secondary" onclick="openSkinQuiz()">Find Your Custom Routine</button>
        </div>
      </div>

      <!-- 3D DOTTING VISUAL CANVAS (SIMULATING 800,000 PARTICLE CORE) -->
      <div class="particle-viewport">
        <canvas id="particleCanvas"></canvas>
        <div class="particle-hud">800K+ GLOW MOLECULES • INTERACTIVE 3D ORB</div>
      </div>
    </div>
  </section>

  <!-- 10-STEP K-BEAUTY RITUAL PREVIEW -->
  <section class="ritual-section" id="ritual">
    <div style="text-align: center; max-width: 800px; margin: 0 auto;">
      <h3 style="color: var(--gold); letter-spacing: 0.2em; text-transform: uppercase; font-size: 0.85rem; margin-bottom: 10px;">The Ancient & Modern Philosophy</h3>
      <h2 style="font-size: 2.8rem; margin-bottom: 16px;">The Legendary 10-Step Glass Skin Ritual</h2>
      <p style="color: #AAA; font-size: 0.95rem;">Korean skincare is not about masking imperfections—it is an art form of barrier layering, hydration stacking, and gentle cellular renewal.</p>
    </div>

    <div class="ritual-grid">
      <div class="ritual-box"><div class="ritual-num">01</div><h4>Oil Cleanse</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Dissolve sebum, SPF, and stubborn impurities without stripping.</p></div>
      <div class="ritual-box"><div class="ritual-num">02</div><h4>Foam Cleanse</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Purify with fermented rice water micro-bubbles at pH 5.5.</p></div>
      <div class="ritual-box"><div class="ritual-num">03</div><h4>Gentle Exfoliant</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Smooth keratin buildup with PHA & AHA fruit acids.</p></div>
      <div class="ritual-box"><div class="ritual-num">04</div><h4>Balancing Toner</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Reset epidermal moisture levels and calibrate optimal skin pH.</p></div>
      <div class="ritual-box"><div class="ritual-num">05</div><h4>Hydrating Essence</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">The holy grail step: 96% Snail Mucin & Galactomyces nutrition.</p></div>
      <div class="ritual-box"><div class="ritual-num">06</div><h4>Target Ampoules</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Active Centella Asiatica & stabilized Vitamin C infusions.</p></div>
      <div class="ritual-box"><div class="ritual-num">07</div><h4>Dew Sheet Mask</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Soak your cells in concentrated peptide botanical broth.</p></div>
      <div class="ritual-box"><div class="ritual-num">08</div><h4>Eye Treatment</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Brighten thin orbital contours with ginseng root bio-lipids.</p></div>
      <div class="ritual-box"><div class="ritual-num">09</div><h4>Barrier Moisture</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Lock in deep moisture layers with bio-identical Ceramides.</p></div>
      <div class="ritual-box"><div class="ritual-num">10</div><h4>SPF 50+ Shield</h4><p style="color:#999;font-size:0.85rem;margin-top:6px;">Shield skin daily with featherlight, zero-cast rice UV defense.</p></div>
    </div>
  </section>

  <!-- PRODUCT CATALOG -->
  <section class="catalog-section" id="catalog">
    <div class="section-header">
      <h3 style="color:var(--gold);text-transform:uppercase;letter-spacing:0.18em;font-size:0.85rem;margin-bottom:8px;">Curated Formulation Laboratory</h3>
      <h2>Sovereign K-Beauty Formulations</h2>
      <p style="color:var(--muted);">Every product is certified cruelty-free, clean-formulated in South Korea, and crafted to deliver measurable translucency.</p>
    </div>

    <!-- CATEGORY FILTER BUTTONS -->
    <div class="category-pills">
      <button class="cat-btn active" onclick="filterCategory('all', this)">All Rituals</button>
      <button class="cat-btn" onclick="filterCategory('cleansers', this)">Double Cleansers</button>
      <button class="cat-btn" onclick="filterCategory('toners', this)">Toners & Essences</button>
      <button class="cat-btn" onclick="filterCategory('serums', this)">Serums & Ampoules</button>
      <button class="cat-btn" onclick="filterCategory('moisturizers', this)">Moisture & Barrier</button>
      <button class="cat-btn" onclick="filterCategory('sunscreen', this)">Sun Relief SPF</button>
      <button class="cat-btn" onclick="filterCategory('makeup-masks', this)">Lip, Cushion & Masks</button>
      <button class="cat-btn" onclick="filterCategory('sets', this)">Full Sets</button>
    </div>

    <!-- DYNAMIC PRODUCT GRID -->
    <div class="product-grid" id="productGrid"></div>
  </section>

  <!-- SLIDE-OUT CART DRAWER -->
  <div class="cart-drawer-backdrop" id="cartBackdrop" onclick="closeCartDrawer()"></div>
  <div class="cart-drawer" id="cartDrawer">
    <div class="cart-head">
      <h3>Your Glow Bag</h3>
      <button onclick="closeCartDrawer()" style="background:none;border:none;font-size:1.4rem;cursor:pointer;">✕</button>
    </div>
    <div class="free-shipping-meter">
      <div id="shippingMeterText">Add more for Free Delivery!</div>
      <div class="meter-bar"><div class="meter-progress" id="meterProgress"></div></div>
    </div>
    <div class="cart-items-wrap" id="cartItemsContainer"></div>
    <div class="cart-footer">
      <div class="promo-box">
        <input type="text" class="promo-input" id="promoCodeInput" placeholder="PROMO CODE (e.g. GLASSKIN15)">
        <button class="btn-quick-add" onclick="applyPromoCode()">Apply</button>
      </div>
      <div class="cart-summary-line"><span>Subtotal:</span><strong id="cartSubtotal">$0.00</strong></div>
      <div class="cart-summary-line" id="discountLine" style="display:none; color: green;"><span>Discount:</span><strong id="cartDiscount">-$0.00</strong></div>
      <div class="cart-summary-line" style="font-size:1.15rem;font-weight:700;"><span>Total:</span><strong id="cartTotal">$0.00</strong></div>
      <button class="btn-gold" style="width:100%;margin-top:12px;" onclick="openCheckoutModal()">Proceed To Sovereign Checkout</button>
    </div>
  </div>

  <!-- SKIN DIAGNOSTIC QUIZ MODAL -->
  <div class="modal-backdrop" id="quizModal">
    <div class="modal-box">
      <button class="modal-close-x" onclick="closeModal('quizModal')">✕</button>
      <div style="text-align: center; margin-bottom: 24px;">
        <span style="color:var(--gold);font-size:0.8rem;text-transform:uppercase;letter-spacing:0.2em;">Bespoke Seoul Consultation</span>
        <h2 style="font-size: 2.2rem; margin-top: 6px;">Skin Diagnostic Engine</h2>
        <p style="color:var(--muted);font-size:0.9rem;">Answer 3 questions to discover your personalized Korean routine.</p>
      </div>
      <div id="quizStepContainer">
        <div style="margin-bottom: 20px;">
          <label style="font-weight:600;display:block;margin-bottom:8px;">1. What is your primary skin profile?</label>
          <select id="quizSkinType" style="width:100%;padding:12px;border-radius:8px;border:1px solid #CCC;">
            <option value="Dry">Dry & Dehydrated (Feels tight, flaky)</option>
            <option value="Oily">Oily & Acne-Prone (Excess shine, congested pores)</option>
            <option value="Combination">Combination (Oily T-zone, normal/dry cheeks)</option>
            <option value="Sensitive">Hyper-Sensitive & Reactive (Easily reddened)</option>
          </select>
        </div>
        <div style="margin-bottom: 24px;">
          <label style="font-weight:600;display:block;margin-bottom:8px;">2. What is your #1 skincare aspiration?</label>
          <select id="quizGoal" style="width:100%;padding:12px;border-radius:8px;border:1px solid #CCC;">
            <option value="Glow">The Ultimate Translucent Mirror "Glass Skin" Glow</option>
            <option value="Calm">Quelling Redness & Repairing Barrier Damage</option>
            <option value="Clear">Smoothing Stubborn Texture & Minimizing Pores</option>
          </select>
        </div>
        <button class="btn-gold" style="width:100%;" onclick="computeSkinQuiz()">Analyze & Reveal My Routine</button>
      </div>
      <div id="quizResultContainer" style="display:none;margin-top:20px;text-align:center;"></div>
    </div>
  </div>

  <!-- PRODUCT DETAIL / QUICK VIEW MODAL -->
  <div class="modal-backdrop" id="quickViewModal">
    <div class="modal-box" style="max-width:800px;">
      <button class="modal-close-x" onclick="closeModal('quickViewModal')">✕</button>
      <div id="quickViewContent" style="display:grid;grid-template-columns:1fr 1fr;gap:28px;"></div>
    </div>
  </div>

  <!-- MULTI-STEP CHECKOUT MODAL -->
  <div class="modal-backdrop" id="checkoutModal">
    <div class="modal-box" style="max-width:700px;">
      <button class="modal-close-x" onclick="closeModal('checkoutModal')">✕</button>
      <h2 style="font-size:2.2rem;margin-bottom:8px;">Sovereign Checkout</h2>
      <p style="color:var(--muted);font-size:0.85rem;margin-bottom:20px;">Encrypted 256-Bit SSL Checkout • Priority Seoul Dispatch</p>
      
      <form id="checkoutForm" onsubmit="handlePlaceOrder(event)">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
          <div><label style="font-size:0.8rem;font-weight:600;">Full Name *</label><input type="text" required id="custName" style="width:100%;padding:10px;border-radius:6px;border:1px solid #CCC;"></div>
          <div><label style="font-size:0.8rem;font-weight:600;">Email Address (For Tax Invoice) *</label><input type="email" required id="custEmail" style="width:100%;padding:10px;border-radius:6px;border:1px solid #CCC;"></div>
        </div>
        <div style="margin-bottom:12px;">
          <label style="font-size:0.8rem;font-weight:600;">Delivery Address *</label>
          <input type="text" required id="custAddress" placeholder="Street, Apartment, Suite" style="width:100%;padding:10px;border-radius:6px;border:1px solid #CCC;">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:16px;">
          <div><label style="font-size:0.8rem;font-weight:600;">City *</label><input type="text" required id="custCity" style="width:100%;padding:10px;border-radius:6px;border:1px solid #CCC;"></div>
          <div><label style="font-size:0.8rem;font-weight:600;">Postal Code *</label><input type="text" required id="custPostal" style="width:100%;padding:10px;border-radius:6px;border:1px solid #CCC;"></div>
          <div><label style="font-size:0.8rem;font-weight:600;">Country *</label><select id="custCountry" style="width:100%;padding:10px;border-radius:6px;border:1px solid #CCC;"><option>United States</option><option>India</option><option>United Kingdom</option><option>Canada</option><option>Australia</option></select></div>
        </div>

        <h4 style="margin-bottom:10px;">Select Payment Experience</h4>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:20px;">
          <label style="border:1px solid #DDD;padding:12px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:10px;">
            <input type="radio" name="paymentOption" value="Card" checked>
            <strong>Credit / Debit Card (Visa, Mastercard, Amex)</strong>
          </label>
          <label style="border:1px solid #DDD;padding:12px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:10px;">
            <input type="radio" name="paymentOption" value="UPI / QR Code">
            <strong>UPI / Instant QR Code (Google Pay, PhonePe, Paytm)</strong>
          </label>
          <label style="border:1px solid #DDD;padding:12px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:10px;">
            <input type="radio" name="paymentOption" value="Cash On Delivery">
            <strong>Cash on Delivery (Standard Verification)</strong>
          </label>
        </div>

        <div style="background:var(--pearl-bg);padding:14px;border-radius:8px;margin-bottom:20px;">
          <div class="cart-summary-line" style="font-size:1.15rem;font-weight:700;"><span>Total Payable:</span><span id="checkoutPayableText">$0.00</span></div>
        </div>

        <button type="submit" class="btn-gold" style="width:100%;">Authorize & Dispatch Order</button>
      </form>
    </div>
  </div>

  <!-- ORDER SUCCESS & GST INVOICE MODAL -->
  <div class="modal-backdrop" id="invoiceModal">
    <div class="modal-box" style="max-width:750px;">
      <button class="modal-close-x" onclick="closeModal('invoiceModal')">✕</button>
      <div id="invoiceContent"></div>
    </div>
  </div>

  <!-- ORDER TRACKING LOOKUP MODAL -->
  <div class="modal-backdrop" id="trackingModal">
    <div class="modal-box" style="max-width:550px;">
      <button class="modal-close-x" onclick="closeModal('trackingModal')">✕</button>
      <h2 style="font-size:2.2rem;margin-bottom:8px;">Live Seoul Order Dispatch Tracker</h2>
      <p style="color:var(--muted);font-size:0.85rem;margin-bottom:16px;">Enter your K-Pop Glow Tracking or Order ID to inspect live fulfillment status.</p>
      <div style="display:flex;gap:10px;margin-bottom:20px;">
        <input type="text" id="trackInput" placeholder="e.g. KPG-123456" style="flex-grow:1;padding:12px;border:1px solid #CCC;border-radius:8px;text-transform:uppercase;">
        <button class="btn-gold" onclick="searchTracking()">Track</button>
      </div>
      <div id="trackingResult"></div>
    </div>
  </div>

  <!-- FOOTER -->
  <footer class="luxury-footer">
    <div class="footer-grid">
      <div>
        <h3 class="serif-font" style="font-size: 1.8rem; color: #FFF; margin-bottom: 12px;">K-POP GLOW</h3>
        <p style="color: #888; font-size: 0.9rem; line-height: 1.6; max-width: 380px;">The world's premier authority on Korean Glass Skin rituals. Clinically proven, formulated in Seoul, and delivered globally with artisanal elegance.</p>
      </div>
      <div>
        <h4 style="color: var(--gold); margin-bottom: 16px; font-size: 0.9rem; text-transform: uppercase;">Rituals</h4>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:0.88rem;color:#AAA;">
          <li>Double Cleansing</li>
          <li>Snail Mucin Complex</li>
          <li>Centella Soothing</li>
          <li>Sun Protection SPF 50+</li>
        </ul>
      </div>
      <div>
        <h4 style="color: var(--gold); margin-bottom: 16px; font-size: 0.9rem; text-transform: uppercase;">Company</h4>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:0.88rem;color:#AAA;">
          <li><a onclick="openTrackingModal()" style="color:#AAA;cursor:pointer;">Order Tracking</a></li>
          <li><a href="/admin" target="_blank" style="color:#AAA;">Executive Admin</a></li>
          <li>Privacy Policy</li>
          <li>Terms of Service</li>
        </ul>
      </div>
      <div>
        <h4 style="color: var(--gold); margin-bottom: 16px; font-size: 0.9rem; text-transform: uppercase;">VIP Society</h4>
        <p style="color:#888;font-size:0.85rem;margin-bottom:12px;">Subscribe for invitations to Seoul private sales and novel formulations.</p>
        <div style="display:flex;gap:6px;">
          <input type="email" id="newsletterEmail" placeholder="your@email.com" style="padding:10px;border-radius:6px;border:none;flex-grow:1;">
          <button class="btn-gold" style="padding:10px 18px;" onclick="handleNewsletter()">Join</button>
        </div>
      </div>
    </div>
    <div style="text-align: center; margin-top: 50px; font-size: 0.78rem; color: #555; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 20px;">
      © ${new Date().getFullYear()} K-Pop Glow International Inc. All rights reserved. Registered Seoul / New York / Mumbai.
    </div>
  </footer>

  <!-- FLOATING CONCIERGE WHATSAPP -->
  <a href="https://wa.me/18005550199?text=Hello%20K-Pop%20Glow%20Concierge,%20I%20would%20like%20a%20personal%20routine%20consultation" class="whatsapp-bubble" target="_blank" title="Chat with K-Beauty Concierge">💬</a>

  <!-- CLIENT-SIDE APPLICATION LOGIC -->
  <script>
    // --- STATE MANAGEMENT ---
    let catalog = ${JSON.stringify(products)};
    let currentCurrency = localStorage.getItem('kpg_currency') || 'USD';
    let cart = JSON.parse(localStorage.getItem('kpg_cart') || '[]');
    let appliedDiscount = null;

    // --- 3D INTERACTIVE PARTICLE LOGO ENGINE (SIMULATING 800,000 PARTICLE CORE) ---
    (function init3DParticleCanvas() {
      const canvas = document.getElementById('particleCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let width, height;
      let particles = [];
      const PARTICLE_COUNT = 320; // Silky smooth 60fps representation of the 800K light core
      let mouse = { x: -1000, y: -1000, radius: 100 };

      function resize() {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
      resize();
      window.addEventListener('resize', resize);

      canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      canvas.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });

      const colors = ['#FFB6C1', '#FFFFFF', '#3B82F6', '#D4AF37']; // Pink, Pearl White, Sapphire, Champagne

      class Particle {
        constructor() {
          this.originX = width / 2 + (Math.random() - 0.5) * 260;
          this.originY = height / 2 + (Math.random() - 0.5) * 260;
          this.x = this.originX;
          this.y = this.originY;
          this.size = Math.random() * 2.8 + 1;
          this.color = colors[Math.floor(Math.random() * colors.length)];
          this.angle = Math.random() * Math.PI * 2;
          this.radius = Math.random() * 130 + 10;
          this.angularSpeed = (Math.random() - 0.5) * 0.02;
          this.vx = (Math.random() - 0.5) * 1.5;
          this.vy = (Math.random() - 0.5) * 1.5;
        }
        update() {
          this.angle += this.angularSpeed;
          const targetX = width / 2 + Math.cos(this.angle) * this.radius;
          const targetY = height / 2 + Math.sin(this.angle) * (this.radius * 0.7);

          this.x += (targetX - this.x) * 0.05;
          this.y += (targetY - this.y) * 0.05;

          // Mouse dynamic repulsion
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * force * 14;
            this.y -= (dy / dist) * force * 14;
          }
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.shadowBlur = 12;
          ctx.shadowColor = this.color;
          ctx.fill();
        }
      }

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }

      function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
          p.update();
          p.draw();
        });
        requestAnimationFrame(animate);
      }
      animate();
    })();

    // --- CURRENCY TOGGLE & FORMATTING ---
    function toggleCurrency() {
      currentCurrency = currentCurrency === 'USD' ? 'INR' : 'USD';
      localStorage.setItem('kpg_currency', currentCurrency);
      document.getElementById('currencyToggleBtn').innerText = currentCurrency === 'USD' ? 'USD ($)' : 'INR (₹)';
      renderCatalog();
      renderCart();
    }

    function formatPrice(usd, inr) {
      if (currentCurrency === 'INR') {
        return '₹' + inr.toLocaleString('en-IN');
      }
      return '$' + usd.toFixed(2);
    }

    // --- RENDER CATALOG ---
    function renderCatalog(items = catalog) {
      const grid = document.getElementById('productGrid');
      if (!grid) return;
      grid.innerHTML = items.map(p => `
        <div class="product-card">
          <span class="card-badge">\${p.badge}</span>
          <div class="wishlist-heart" onclick="toggleWishlist('\${p.id}')">♥</div>
          <img src="\${p.image}" alt="\${p.name}" class="product-thumb" onclick="openQuickView('\${p.id}')">
          <div class="card-info">
            <div class="card-step">\${p.step}</div>
            <h3 class="card-name" onclick="openQuickView('\${p.id}')">\${p.name}</h3>
            <div class="card-rating">★★★★★ <span>(\${p.reviewsCount})</span></div>
            <div class="card-bottom">
              <div class="card-price">\${formatPrice(p.price_usd, p.price_inr)}</div>
              <button class="btn-quick-add" onclick="addToCart('\${p.id}')">Quick Add +</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    function filterCategory(cat, el) {
      if (el) {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        el.classList.add('active');
      }
      if (cat === 'all') {
        renderCatalog(catalog);
      } else {
        renderCatalog(catalog.filter(p => p.category === cat));
      }
    }

    // --- CART DRAWER LOGIC ---
    function openCartDrawer() {
      document.getElementById('cartDrawer').classList.add('active');
      document.getElementById('cartBackdrop').classList.add('active');
      renderCart();
    }
    function closeCartDrawer() {
      document.getElementById('cartDrawer').classList.remove('active');
      document.getElementById('cartBackdrop').classList.remove('active');
    }

    function addToCart(id) {
      const prod = catalog.find(p => p.id === id);
      if (!prod) return;
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ id, quantity: 1 });
      }
      saveCart();
      openCartDrawer();
    }

    function updateCartQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.quantity += delta;
      if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
      saveCart();
      renderCart();
    }

    function saveCart() {
      localStorage.setItem('kpg_cart', JSON.stringify(cart));
      updateBadge();
    }

    function updateBadge() {
      const count = cart.reduce((acc, item) => acc + item.quantity, 0);
      document.getElementById('cartBadgeCount').innerText = count;
    }

    function renderCart() {
      updateBadge();
      const container = document.getElementById('cartItemsContainer');
      if (!cart.length) {
        container.innerHTML = '<div style="text-align:center;padding:40px;color:var(--muted);">Your glow bag is empty. Explore our 10-step rituals.</div>';
        document.getElementById('cartSubtotal').innerText = formatPrice(0, 0);
        document.getElementById('cartTotal').innerText = formatPrice(0, 0);
        document.getElementById('discountLine').style.display = 'none';
        return;
      }

      let subtotalUSD = 0;
      let subtotalINR = 0;

      container.innerHTML = cart.map(item => {
        const prod = catalog.find(p => p.id === item.id);
        if (!prod) return '';
        subtotalUSD += prod.price_usd * item.quantity;
        subtotalINR += prod.price_inr * item.quantity;
        return `
          <div class="cart-item">
            <img src="\${prod.image}">
            <div>
              <div style="font-size:0.9rem;font-weight:600;line-height:1.2;">\${prod.name}</div>
              <div style="font-size:0.8rem;color:var(--muted);margin-top:4px;">\${formatPrice(prod.price_usd, prod.price_inr)}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button onclick="updateCartQty('\${prod.id}', -1)" style="padding:2px 8px;border-radius:4px;border:1px solid #CCC;background:#FFF;cursor:pointer;">-</button>
              <span style="font-weight:600;font-size:0.9rem;">\${item.quantity}</span>
              <button onclick="updateCartQty('\${prod.id}', 1)" style="padding:2px 8px;border-radius:4px;border:1px solid #CCC;background:#FFF;cursor:pointer;">+</button>
            </div>
          </div>
        `;
      }).join('');

      let discUSD = 0;
      let discINR = 0;
      if (appliedDiscount) {
        if (appliedDiscount.discountPercent) {
          discUSD = (subtotalUSD * appliedDiscount.discountPercent) / 100;
          discINR = (subtotalINR * appliedDiscount.discountPercent) / 100;
        } else if (appliedDiscount.flatUSD) {
          discUSD = appliedDiscount.flatUSD;
          discINR = appliedDiscount.flatINR;
        }
        document.getElementById('discountLine').style.display = 'flex';
        document.getElementById('cartDiscount').innerText = '-' + formatPrice(discUSD, discINR);
      } else {
        document.getElementById('discountLine').style.display = 'none';
      }

      const totalUSD = Math.max(0, subtotalUSD - discUSD);
      const totalINR = Math.max(0, subtotalINR - discINR);

      document.getElementById('cartSubtotal').innerText = formatPrice(subtotalUSD, subtotalINR);
      document.getElementById('cartTotal').innerText = formatPrice(totalUSD, totalINR);

      // Shipping progress meter (Threshold: $50 / ₹3999)
      const target = currentCurrency === 'USD' ? 50 : 3999;
      const current = currentCurrency === 'USD' ? totalUSD : totalINR;
      const pct = Math.min(100, (current / target) * 100);
      document.getElementById('meterProgress').style.width = pct + '%';
      if (pct >= 100) {
        document.getElementById('shippingMeterText').innerText = "🎉 You've unlocked Complimentary Express Delivery!";
      } else {
        const remaining = target - current;
        document.getElementById('shippingMeterText').innerText = 'Add ' + (currentCurrency === 'USD' ? '$' + remaining.toFixed(2) : '₹' + Math.round(remaining)) + ' more for Free Courier!';
      }
    }

    async function applyPromoCode() {
      const code = document.getElementById('promoCodeInput').value.trim();
      if (!code) return;
      try {
        const res = await fetch('/api/cart/validate-coupon', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code })
        });
        const data = await res.json();
        if (data.success) {
          appliedDiscount = data.promo;
          alert('Promotional code ' + code + ' applied successfully!');
          renderCart();
        } else {
          alert(data.message || 'Invalid coupon.');
        }
      } catch (e) {
        alert('Coupon verification error.');
      }
    }

    // --- QUICK VIEW MODAL ---
    function openQuickView(id) {
      const prod = catalog.find(p => p.id === id);
      if (!prod) return;
      document.getElementById('quickViewContent').innerHTML = `
        <div><img src="\${prod.image}" style="width:100%;border-radius:12px;height:380px;object-fit:cover;"></div>
        <div>
          <div style="font-size:0.75rem;color:var(--gold);text-transform:uppercase;font-weight:700;">\${prod.step}</div>
          <h2 style="font-size:1.8rem;margin:8px 0;">\${prod.name}</h2>
          <div style="font-size:1.3rem;font-weight:700;margin-bottom:12px;">\${formatPrice(prod.price_usd, prod.price_inr)}</div>
          <p style="color:var(--muted);font-size:0.88rem;margin-bottom:16px;">\${prod.summary}</p>
          <div style="margin-bottom:16px;"><strong>Key Ingredients:</strong> <span style="font-size:0.85rem;color:#444;">\${prod.ingredients}</span></div>
          <div style="margin-bottom:20px;"><strong>How to Use:</strong> <span style="font-size:0.85rem;color:#444;">\${prod.usage}</span></div>
          <button class="btn-gold" style="width:100%;" onclick="addToCart('\${prod.id}');closeModal('quickViewModal');">Add To Glow Bag</button>
        </div>
      `;
      document.getElementById('quickViewModal').classList.add('open');
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove('open');
    }

    // --- SKIN DIAGNOSTIC ENGINE ---
    function openSkinQuiz() {
      document.getElementById('quizStepContainer').style.display = 'block';
      document.getElementById('quizResultContainer').style.display = 'none';
      document.getElementById('quizModal').classList.add('open');
    }

    function computeSkinQuiz() {
      const type = document.getElementById('quizSkinType').value;
      const goal = document.getElementById('quizGoal').value;
      
      let recs = [];
      if (type === 'Dry') recs = ['kpg-04', 'kpg-07', 'kpg-08'];
      else if (type === 'Oily') recs = ['kpg-01', 'kpg-03', 'kpg-08'];
      else if (type === 'Sensitive') recs = ['kpg-01', 'kpg-05', 'kpg-07'];
      else recs = ['kpg-02', 'kpg-04', 'kpg-08'];

      const recProds = catalog.filter(p => recs.includes(p.id));

      document.getElementById('quizStepContainer').style.display = 'none';
      const resContainer = document.getElementById('quizResultContainer');
      resContainer.style.display = 'block';
      resContainer.innerHTML = `
        <h3 style="color:var(--gold);font-size:1rem;text-transform:uppercase;">Diagnosis: \${type} Skin • \${goal} Protocol</h3>
        <h2 style="font-size:2rem;margin:10px 0;">Your Tailored 3-Piece Foundation Ritual</h2>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin:20px 0;">
          \${recProds.map(p => `
            <div style="background:#F9F9F9;padding:12px;border-radius:10px;text-align:center;">
              <img src="\${p.image}" style="width:100%;height:100px;object-fit:cover;border-radius:8px;">
              <div style="font-size:0.8rem;font-weight:600;margin-top:6px;line-height:1.2;">\${p.name}</div>
            </div>
          `).join('')}
        </div>
        <button class="btn-gold" style="width:100%;" onclick="addAllToCart([\${recs.map(r => "'" + r + "'").join(',')}])">Add Complete Custom Routine to Bag</button>
      `;
    }

    function addAllToCart(arr) {
      arr.forEach(id => addToCart(id));
      closeModal('quizModal');
    }

    // --- CHECKOUT & ORDER HANDLING ---
    function openCheckoutModal() {
      if (!cart.length) { alert('Your bag is empty.'); return; }
      closeCartDrawer();
      document.getElementById('checkoutPayableText').innerText = document.getElementById('cartTotal').innerText;
      document.getElementById('checkoutModal').classList.add('open');
    }

    async function handlePlaceOrder(e) {
      e.preventDefault();
      const customer = {
        name: document.getElementById('custName').value,
        email: document.getElementById('custEmail').value,
        address: document.getElementById('custAddress').value,
        city: document.getElementById('custCity').value,
        postal: document.getElementById('custPostal').value,
        country: document.getElementById('custCountry').value
      };
      const paymentMethod = document.querySelector('input[name="paymentOption"]:checked').value;

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: cart,
            customer,
            paymentMethod,
            currency: currentCurrency,
            discountCode: appliedDiscount ? "GLASSKIN15" : null
          })
        });
        const data = await res.json();
        if (data.success) {
          cart = [];
          saveCart();
          closeModal('checkoutModal');
          displayInvoice(data.order);
        } else {
          alert(data.message || 'Order processing failed.');
        }
      } catch (err) {
        alert('Serverless processing error.');
      }
    }

    function displayInvoice(order) {
      const container = document.getElementById('invoiceContent');
      container.innerHTML = `
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:2rem;">🌸</span>
          <h2 style="font-size:2.4rem;">Order Confirmed</h2>
          <p style="color:green;font-weight:600;">Authorized & Dispatched from Seoul Global Hub</p>
        </div>
        <div style="background:#FDFDFD;border:1px solid #EAEAEA;padding:20px;border-radius:12px;margin-bottom:20px;font-size:0.9rem;">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong>Official Order ID:</strong> <span>\${order.orderId}</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong>Tracking ID:</strong> <span>\${order.trackingNumber}</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong>Recipient:</strong> <span>\${order.customer.name} (\${order.customer.email})</span></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong>Shipping Destination:</strong> <span>\${order.customer.address}, \${order.customer.city}, \${order.customer.country}</span></div>
          <div style="display:flex;justify-content:space-between;"><strong>Payment Mode:</strong> <span>\${order.paymentMethod}</span></div>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:0.85rem;">
          <thead><tr style="border-bottom:2px solid #EEE;text-align:left;"><th style="padding:8px 0;">Item</th><th>Qty</th><th>Price</th></tr></thead>
          <tbody>
            \${order.items.map(i => `
              <tr style="border-bottom:1px solid #EEE;">
                <td style="padding:10px 0;">\${i.name}</td>
                <td>\${i.quantity}</td>
                <td>\${order.currency === 'INR' ? '₹' + (i.price_inr * i.quantity) : '$' + (i.price_usd * i.quantity)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div style="text-align:right;font-size:1.15rem;font-weight:700;margin-bottom:24px;">
          Total Paid: \${order.currency === 'INR' ? '₹' + order.total.toLocaleString() : '$' + order.total.toFixed(2)}
        </div>
        <div style="display:flex;gap:12px;">
          <button class="btn-gold" style="width:100%;" onclick="window.print()">Print Official GST / Customs Invoice</button>
          <button class="btn-secondary" style="width:100%;" onclick="closeModal('invoiceModal')">Back to Boutique</button>
        </div>
      `;
      document.getElementById('invoiceModal').classList.add('open');
    }

    // --- TRACKING LOOKUP ---
    function openTrackingModal() {
      document.getElementById('trackingModal').classList.add('open');
    }
    async function searchTracking() {
      const id = document.getElementById('trackInput').value.trim();
      if (!id) return;
      try {
        const res = await fetch('/api/orders/track?id=' + encodeURIComponent(id));
        const data = await res.json();
        const resDiv = document.getElementById('trackingResult');
        if (data.success) {
          const o = data.order;
          resDiv.innerHTML = `
            <div style="background:#F6F8FA;padding:16px;border-radius:10px;margin-top:14px;border:1px solid #E1E4E8;">
              <div style="color:var(--gold);font-weight:700;">Status: \${o.status}</div>
              <div style="font-size:0.9rem;margin-top:4px;"><strong>Order ID:</strong> \${o.orderId}</div>
              <div style="font-size:0.9rem;"><strong>Carrier Tracking:</strong> \${o.trackingNumber} (Korean Air Priority)</div>
              <div style="font-size:0.85rem;color:var(--muted);margin-top:6px;">Destination: \${o.customer.city}, \${o.customer.country}</div>
            </div>
          `;
        } else {
          resDiv.innerHTML = '<div style="color:red;margin-top:14px;font-size:0.9rem;">' + data.message + '</div>';
        }
      } catch (err) {
        alert('Tracking inquiry error.');
      }
    }

    // --- NEWSLETTER ---
    async function handleNewsletter() {
      const email = document.getElementById('newsletterEmail').value.trim();
      if (!email) return;
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        alert(data.message);
        document.getElementById('newsletterEmail').value = '';
      } catch (e) {
        alert('Newsletter error.');
      }
    }

    function toggleWishlist(id) {
      alert('Product saved to your private Glass Skin Wishlist.');
    }

    // Initialize UI
    renderCatalog();
    updateBadge();
  </script>
</body>
</html>`;
  return res.end(html);
};

// Export handler for Vercel serverless
module.exports = appHandler;

// Allow direct standalone running: node index.js
if (require.main === module) {
  const port = process.env.PORT || 3000;
  http.createServer(appHandler).listen(port, () => {
    console.log(`🌸 K-Pop Glow Storefront live at http://localhost:${port}`);
  });
}
