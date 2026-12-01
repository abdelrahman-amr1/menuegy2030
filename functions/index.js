const SUPABASE_URL = "https://dvoodpzhkkwvhdzarags.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2b29kcHpoa2t3dmhkemFyYWdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2NjU5NjksImV4cCI6MjA5ODI0MTk2OX0.JdVk0YetKB1NiqpDlLYHcEQxKcTwD77ES519NR9JCMg";
const DEFAULT_OG_IMAGE = "https://tapmenueg.pages.dev/images/landing/storefront.png";
const DEMO_OG_IMAGE = "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80";

async function fetchShopMeta(slug, table) {
  if (slug === "demo") {
    return {
      title: `مطعم وكافيه السرايا${table ? ` (ترابيزة ${table})` : ""} | المنيو الإلكتروني`,
      description: "مشويات فحم • برجر • بيتزا إيطالي • مشروبات طازجة — تصفح المنيو واطلب مباشرة على واتساب بدون عمولات.",
      image: DEMO_OG_IMAGE,
      favicon: DEMO_OG_IMAGE,
      customImage: true
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const endpoint = `${SUPABASE_URL}/rest/v1/shops?id=eq.${encodeURIComponent(slug)}&select=id,name,slogan,logo_url,is_active&limit=1`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`
      },
      signal: controller.signal
    });
    if (!res.ok) return null;
    const rows = await res.json();
    const shop = Array.isArray(rows) ? rows[0] : null;
    if (!shop || shop.is_active === false || shop.is_active === "false") {
      return null;
    }

    const hasHttpLogo = typeof shop.logo_url === "string" && /^https?:\/\//i.test(shop.logo_url.trim());
    const cleanLogo = hasHttpLogo ? shop.logo_url.trim() : null;
    const sloganPrefix = shop.slogan ? `${shop.slogan} — ` : "";

    return {
      title: `${shop.name}${table ? ` (ترابيزة ${table})` : ""} | المنيو الإلكتروني`,
      description: `${sloganPrefix}تصفح قائمة الأصناف والأسعار واطلب مباشرة عبر الواتساب بلمسة واحدة.`,
      image: cleanLogo || DEFAULT_OG_IMAGE,
      favicon: cleanLogo,
      customImage: Boolean(cleanLogo)
    };
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function onRequestGet(context) {
  const response = await context.next();
  const url = new URL(context.request.url);
  const slug = (url.searchParams.get("s") || url.searchParams.get("shop") || "").toLowerCase().trim();

  if (!slug) {
    return response;
  }

  const table = (url.searchParams.get("table") || url.searchParams.get("t") || "").trim();
  const meta = await fetchShopMeta(slug, table);
  if (!meta) {
    return response;
  }

  let rewriter = new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      }
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      }
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      }
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      }
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      }
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      }
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", url.toString());
      }
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute("content", meta.image);
      }
    })
    .on('meta[property="og:image:secure_url"]', {
      element(el) {
        el.setAttribute("content", meta.image);
      }
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", meta.image);
      }
    });

  if (meta.favicon) {
    rewriter = rewriter.on('link[rel="icon"]', {
      element(el) {
        el.setAttribute("href", meta.favicon);
      }
    });
  }

  if (meta.customImage) {
    rewriter = rewriter
      .on('meta[property="og:image:type"]', { element(el) { el.remove(); } })
      .on('meta[property="og:image:width"]', { element(el) { el.remove(); } })
      .on('meta[property="og:image:height"]', { element(el) { el.remove(); } });
  }

  const transformed = rewriter.transform(response);
  transformed.headers.set("Cache-Control", "public, max-age=60");
  return transformed;
}
