// Multi-Tenant SaaS Storefront Application Logic - TapMenu EG

let products = [];
let cart = [];
let currentCategory = "all";
let searchQuery = "";
let allShops = []; // Stores platform shops in directory view

// Active tenant states
let activeShopSlug = "";
let activeShopName = "منيو إلكتروني";
let activeShopWhatsapp = "";
let activeFreeShippingLimit = 1000;
let activeTableNumber = "";
let orderMode = "delivery"; // 'delivery' | 'pickup' | 'dinein'
let selectedVariants = {}; // { [productId]: { label, price } }
const DEFAULT_SHIPPING_COST = 50;

const THEME_PALETTES = {
  "#b24a27": { primary: "#b24a27", secondary: "#d48a37", dark: "#1e1915", heroEnd: "#3a2a1d" },
  "#c62828": { primary: "#c62828", secondary: "#ff6f00", dark: "#180c0c", heroEnd: "#3b1515" },
  "#1b5e20": { primary: "#1b5e20", secondary: "#43a047", dark: "#0d1a10", heroEnd: "#1b3620" },
  "#1d4ed8": { primary: "#1d4ed8", secondary: "#0ea5e9", dark: "#0b1120", heroEnd: "#172554" },
  "#881337": { primary: "#881337", secondary: "#e11d48", dark: "#1a0b12", heroEnd: "#3b1022" }
};

// Built-in interactive fallback demo so prospective restaurant/cafe clients always see a live working menu
const BUILTIN_DEMO_SHOPS = {
  demo: {
    profile: {
      id: "demo",
      name: "مطعم وكافيه السرايا (نموذج تجريبي حي)",
      slogan: "مشويات فحم • برجر • بيتزا إيطالي • مشروبات طازجة",
      whatsapp_number: "201128007078",
      free_shipping_limit: 500,
      primary_color: "#c62828",
      secondary_color: "#ff6f00",
      logo_url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=300",
      is_active: true
    },
    products: [
      {
        id: "demo_1",
        name: "سماش برجر السرايا الخاص",
        category: "البرجر والسندوتشات",
        price: 120,
        unit: "سندوتش",
        available: true,
        is_featured: true,
        image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
        description: "شريحة لحم بقري طازج مع جبنة شيدر ذائبة وصوص مدخن وخبز بريوش.\n[الأحجام: سنجل = 120 | دبل = 165 | تريبل = 205]"
      },
      {
        id: "demo_2",
        name: "بيتزا مارجريتا نابولي",
        category: "البيتزا",
        price: 135,
        unit: "بيتزا",
        available: true,
        is_featured: true,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800",
        description: "عجينة مخمرة 24 ساعة مع صلصة طماطم إيطالية وموتزاريلا فريش وريحان.\n[الأحجام: وسط = 135 | كبير = 185]"
      },
      {
        id: "demo_3",
        name: "بيتزا بيبيروني سوبريم",
        category: "البيتزا",
        price: 165,
        unit: "بيتزا",
        available: true,
        is_featured: false,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800",
        description: "بيبيروني مدخن مع موتزاريلا مضاعفة وزيتون أسود.\n[الأحجام: وسط = 165 | كبير = 220]"
      },
      {
        id: "demo_4",
        name: "ميكس جريل مشويات عالفحم",
        category: "المشويات",
        price: 260,
        unit: "وجبة",
        available: true,
        is_featured: true,
        wholesale_qty: 4,
        wholesale_price: 920,
        image_url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
        description: "كفتة حاتي + شيش طاووق + كباب مشوي مع أرز بسمتي وسلطة وطحينة.\n[الأحجام: فردي = 260 | عائلي = 490]"
      },
      {
        id: "demo_5",
        name: "راب شاورما فراخ سوري",
        category: "البرجر والسندوتشات",
        price: 85,
        unit: "سندوتش",
        available: true,
        is_featured: false,
        image_url: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&q=80&w=800",
        description: "شاورما دجاج متبلة مع ثومية ومخلل في عيش صاج مقرمش.\n[الأحجام: عادي = 85 | صاروخ = 115]"
      },
      {
        id: "demo_6",
        name: "أيس لاتيه كراميل مملح",
        category: "الكافيه والمشروبات",
        price: 65,
        unit: "كوب",
        available: true,
        is_featured: false,
        image_url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
        description: "إسبريسو مزدوج مع حليب مثلج وصوص كراميل غني.\n[الأحجام: وسط = 65 | كبير = 85]"
      },
      {
        id: "demo_7",
        name: "مولتن كيك شوكولاتة بلجيكي",
        category: "الحلويات",
        price: 95,
        unit: "قطعة",
        available: true,
        is_featured: false,
        image_url: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800",
        description: "كيك شوكولاتة ساخن محشو صوص شوكولاتة مع بولة آيس كريم فانيليا."
      }
    ]
  }
};

function parseProductVariants(product) {
  const raw = product.description || "";
  const match = raw.match(/\[الأحجام:\s*([^\]]+)\]/);
  if (!match) {
    return { cleanDesc: raw.trim(), variants: [] };
  }
  const cleanDesc = raw.replace(match[0], "").trim();
  const variants = match[1]
    .split("|")
    .map(part => {
      const [label, priceStr] = part.split("=").map(s => (s || "").trim());
      const price = parseFloat(priceStr);
      if (!label || isNaN(price)) return null;
      return { label, price };
    })
    .filter(Boolean);
  return { cleanDesc, variants };
}

// Category Names mapping
const CATEGORY_NAMES = {
  all: "الكل",
  spices: "التوابل والبهارات",
  drinks: "المشروبات الطبيعية",
  herbs: "الأعشاب الطبيعية",
  oils: "الزيوت الخام",
  incense: "البخور المشكل",
  famous: "الأشهر في أسوان"
};

// Category Icons mapping
const CATEGORY_ICONS = {
  spices: "🌱",
  drinks: "☕",
  herbs: "🌿",
  oils: "🧴",
  incense: "💨",
  famous: "✨"
};

// Initialize Application
document.addEventListener("DOMContentLoaded", async () => {
  // Read slug & table parameters if present in URL
  const urlParams = new URLSearchParams(window.location.search);
  const urlSlug = urlParams.get("s") || urlParams.get("shop");
  const urlTable = urlParams.get("table") || urlParams.get("t");
  
  if (urlTable) {
    activeTableNumber = urlTable.trim();
  }

  if (urlSlug) {
    activeShopSlug = urlSlug.toLowerCase().trim();
    await initTenantStorefront(activeShopSlug);
  } else {
    await initPlatformDirectory();
  }
});

// ----------------------------------------------------
// 1. Platform Directory Routing Flow
// ----------------------------------------------------
async function initPlatformDirectory() {
  document.getElementById("platformDirectory").style.display = "block";
  document.getElementById("storefrontApp").style.display = "none";
  
  const dbShops = await getAllShops();
  const now = new Date();
  // Filter out deactivated or expired shops from public directory so visitors never hit an expired screen
  const activeDbShops = (dbShops || []).filter(s => {
    if (s.is_active === false || s.is_active === "false") return false;
    if (s.subscription_expiry && new Date(s.subscription_expiry) < now) return false;
    return true;
  });

  allShops = [
    {
      id: "demo",
      name: "مطعم وكافيه السرايا (ديمو حي)",
      slogan: "جرّب المنيو بالأحجام وطلب الترابيزة رقم 5 الآن",
      logo_url: BUILTIN_DEMO_SHOPS.demo.profile.logo_url,
      custom_href: "?s=demo&table=5"
    },
    ...activeDbShops
  ];
  
  // Append external shops
  allShops.push({
    id: "elnasr_shop",
    name: "حواوشي النصر",
    slogan: "أصل الحواوشي البلدي والورقة المميزة",
    logo_url: "https://abdelrahman-amr1.github.io/elnasr_shop_products/assets/logo.jpg",
    external_url: "https://abdelrahman-amr1.github.io/elnasr_shop_products/index.html"
  });
  allShops.push({
    id: "hamed_shop",
    name: "الأسوانية H.M جروب",
    slogan: "للمنتجات والعطارة الأسوانية",
    logo_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=200",
    external_url: "https://abdelrahman-amr1.github.io/hamed-shop/index.html"
  });
  
  renderDirectoryShops();
}

function renderDirectoryShops() {
  const grid = document.getElementById("directoryShopsGrid");
  if (!grid) return;
  
  grid.innerHTML = "";
  
  const searchVal = document.getElementById("directorySearchInput").value.trim().toLowerCase();
  const filteredShops = allShops.filter(s => 
    s.name.toLowerCase().includes(searchVal) || 
    (s.slogan && s.slogan.toLowerCase().includes(searchVal)) ||
    s.id.toLowerCase().includes(searchVal)
  );

  if (filteredShops.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #c9ad93;">
        <i class="fa-solid fa-circle-exclamation" style="font-size: 30px; margin-bottom: 10px;"></i>
        <p>لا توجد متاجر مطابقة لبحثك حالياً.</p>
      </div>
    `;
    return;
  }

  filteredShops.forEach(shop => {
    const card = document.createElement("a");
    card.className = "dir-shop-card";
    card.href = shop.external_url || shop.custom_href || `?s=${shop.id}`;
    if (shop.external_url) {
      card.target = "_blank";
    }
    
    const logoHtml = shop.logo_url 
      ? `<img src="${shop.logo_url}" class="dir-shop-logo" alt="logo" onerror="this.src=''; this.innerHTML='<i class=fa-solid fa-shop></i>'">`
      : `<div class="dir-shop-logo"><i class="fa-solid fa-shop"></i></div>`;

    card.innerHTML = `
      ${logoHtml}
      <h3>${shop.name}</h3>
      <p>${shop.slogan || "اضغط لتصفح هذا المتجر والتسوق منه"}</p>
    `;
    grid.appendChild(card);
  });
}

function filterDirectoryShops() {
  renderDirectoryShops();
}

// ----------------------------------------------------
// 2. Tenant Storefront Flow
// ----------------------------------------------------
async function initTenantStorefront(slug) {
  // Fetch tenant info (with built-in interactive demo fallback)
  let shop = await getShopProfile(slug);
  if (!shop && BUILTIN_DEMO_SHOPS[slug]) {
    shop = BUILTIN_DEMO_SHOPS[slug].profile;
  }
  
  if (!shop) {
    // Redirect back to platform directory if shop is invalid
    showToast("عذراً، هذا المتجر غير مسجل بالمنصة!", "danger");
    setTimeout(() => {
      window.location.href = window.location.pathname; // Reload without query params
    }, 2000);
    return;
  }

  // Check if the shop is deactivated by the admin
  if (shop.is_active === false || shop.is_active === 'false') {
    document.body.innerHTML = `
      <div style="background-color: #120e0c; color: #fff; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; font-family: 'Cairo', sans-serif; direction: rtl;">
        <i class="fa-solid fa-lock" style="font-size: 5rem; color: #d48a37; margin-bottom: 20px; animation: pulse 2s infinite;"></i>
        <h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 10px; color: #fff;">هذا المتجر غير متاح حالياً</h1>
        <p style="color: #a0a0a0; font-size: 1.1rem; max-width: 500px; line-height: 1.6;">عذراً، تم إيقاف المتجر مؤقتاً بواسطة الإدارة أو صاحب المتجر. يرجى مراجعتنا لاحقاً أو التواصل معنا.</p>
        <a href="${window.location.pathname}" style="margin-top: 30px; background: #d48a37; color: white; text-decoration: none; padding: 10px 25px; border-radius: 8px; font-weight: bold; font-size: 0.95rem; box-shadow: 0 4px 15px rgba(212,138,55,0.3);">تصفح المتاجر الأخرى</a>
      </div>
    `;
    return;
  }

  // Check if subscription has expired
  if (shop.subscription_expiry && new Date(shop.subscription_expiry) < new Date()) {
    document.body.innerHTML = `
      <div style="background-color: #120e0c; color: #fff; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; font-family: 'Cairo', sans-serif; direction: rtl;">
        <i class="fa-solid fa-credit-card" style="font-size: 5rem; color: #d9534f; margin-bottom: 20px; animation: pulse 2s infinite;"></i>
        <h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 10px; color: #fff;">اشتراك المتجر منتهي</h1>
        <p style="color: #a0a0a0; font-size: 1.1rem; max-width: 500px; line-height: 1.6;">عذراً، تم تعليق هذا المتجر مؤقتاً لانتهاء صلاحية فترة الاشتراك. يرجى من صاحب المتجر تجديد الاشتراك لتفعيل المتجر مرة أخرى.</p>
        <a href="https://wa.me/201128007078?text=${encodeURIComponent(`السلام عليكم م. عبدالرحمن، أريد تجديد اشتراك متجري (${shop.name}) صاحب الرابط (${shop.id}) في منصة TapMenu EG`)}" target="_blank" style="margin-top: 30px; background: #25d366; color: white; text-decoration: none; padding: 12px 30px; border-radius: 8px; font-weight: bold; font-size: 0.95rem; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 15px rgba(37,211,102,0.3);">
          <i class="fa-brands fa-whatsapp"></i> تجديد الاشتراك الآن عبر الواتساب
        </a>
      </div>
    `;
    return;
  }

  // Bind tenant info
  activeShopName = shop.name;
  activeShopWhatsapp = shop.whatsapp_number;
  activeFreeShippingLimit = shop.free_shipping_limit;

  // Apply curated theme palette or custom colors seamlessly
  const pColor = (shop.primary_color || "#b24a27").toLowerCase();
  const palette = THEME_PALETTES[pColor];
  if (palette) {
    document.documentElement.style.setProperty('--primary-color', palette.primary);
    document.documentElement.style.setProperty('--secondary-color', palette.secondary);
    document.documentElement.style.setProperty('--dark-color', palette.dark);
    document.documentElement.style.setProperty('--hero-end-color', palette.heroEnd);
    document.documentElement.style.setProperty('--primary-gradient', `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`);
  } else {
    const sec = shop.secondary_color || "#d48a37";
    document.documentElement.style.setProperty('--primary-color', shop.primary_color || "#b24a27");
    document.documentElement.style.setProperty('--secondary-color', sec);
    document.documentElement.style.setProperty('--primary-gradient', `linear-gradient(135deg, ${shop.primary_color || "#b24a27"} 0%, ${sec} 100%)`);
  }
  
  // Set title & header labels (clean universal copy for any business)
  document.title = `${shop.name} | منيو إلكتروني أونلاين`;
  document.getElementById("storeTitle").textContent = shop.name;
  document.getElementById("storeSubtitle").textContent = shop.slogan || "تصفح القائمة واطلب مباشرة";
  document.getElementById("storeSloganBadge").textContent = shop.slogan ? `✨ ${shop.slogan}` : "أهلاً بكم في قائمتنا الرقمية";
  document.getElementById("storeHeroHeading").innerHTML = `قائمة مختارة بعناية وجودة <span>تليق بذوقك</span>`;
  document.getElementById("storeHeroDescription").textContent = `تصفح أحدث الأصناف والعروض في منيو ${shop.name}، وأرسل طلبك مباشرة عبر الواتساب بلمسة واحدة.`;
  
  document.getElementById("storeFreeShippingMsg").textContent = activeFreeShippingLimit > 0
    ? `لأي طلب بقيمة تتجاوز ${activeFreeShippingLimit} جنيه`
    : "توصيل سريع أو استلام من الفرع";

  // Setup Dine-in Table Mode if ?table=X is present
  const tableBanner = document.getElementById("tableModeBanner");
  const tableInput = document.getElementById("custTableNum");
  if (activeTableNumber) {
    if (tableBanner) {
      tableBanner.innerHTML = `<i class="fa-solid fa-utensils"></i> <span>أنت تتصفح المنيو من <strong>ترابيزة رقم ${activeTableNumber}</strong> — اطلب مباشرة بدون عنوان أو مصاريف شحن</span>`;
      tableBanner.style.display = "flex";
    }
    if (tableInput) tableInput.value = activeTableNumber;
    setOrderMode("dinein");
  } else {
    if (tableBanner) tableBanner.style.display = "none";
    setOrderMode("delivery");
  }
  
  // Setup logo image & dynamic tab favicon
  const logoImg = document.getElementById("storeLogo");
  if (shop.logo_url) {
    logoImg.src = shop.logo_url;
    logoImg.style.display = "block";
    const fav = document.querySelector('link[rel="icon"]');
    if (fav) fav.href = shop.logo_url;
  } else {
    logoImg.style.display = "none";
  }

  // Setup footer branding
  document.getElementById("footerStoreTitle").textContent = shop.name;
  document.getElementById("footerStoreSlogan").textContent = shop.slogan || "طعم وجودة يفوقان الوصف";
  document.getElementById("footerStoreSloganBadge").textContent = `"${shop.slogan || 'شعارنا رضاكم دائماً'}"`;
  
  // Setup footer contacts
  const cleanPhone = (shop.whatsapp_number || "").replace(/[^0-9]/g, "");
  document.getElementById("footerPhoneCall").href = cleanPhone ? `tel:${cleanPhone}` : "#";
  document.getElementById("footerPhoneText").textContent = cleanPhone ? `اتصل بنا: ${cleanPhone}` : "اتصل بنا";
  document.getElementById("footerWhatsappChat").href = cleanPhone ? `https://wa.me/${cleanPhone}` : "#";
  document.getElementById("footerWhatsappText").textContent = cleanPhone ? `واتساب: ${cleanPhone}` : "واتساب";

  // Toggle View layouts
  document.getElementById("platformDirectory").style.display = "none";
  document.getElementById("storefrontApp").style.display = "block";

  // Load products of this shop
  await loadStoreProducts();

  // Scope shopping cart storage to this tenant slug
  const savedCart = sessionStorage.getItem(`cart_${activeShopSlug}`);
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      updateCartUI();
    } catch(e) {
      cart = [];
    }
  }

  // Setup database triggers
  window.addEventListener("productsUpdated", async () => {
    await loadStoreProducts();
  });
}

function getCartItemUnitPrice(item) {
  return item.selectedVariant ? parseFloat(item.selectedVariant.price) : parseFloat(item.product.price);
}

function getCartItemTotal(item) {
  const unitPrice = getCartItemUnitPrice(item);
  let itemTotal = unitPrice * item.quantity;
  const wholesaleQty = parseFloat(item.product.wholesale_qty);
  const wholesalePrice = parseFloat(item.product.wholesale_price);
  if (!item.selectedVariant && wholesaleQty > 0 && wholesalePrice > 0 && item.quantity >= wholesaleQty) {
    const bundles = Math.floor(item.quantity / wholesaleQty);
    const remainder = item.quantity % wholesaleQty;
    itemTotal = (bundles * wholesalePrice) + (remainder * unitPrice);
  }
  return itemTotal;
}

// Helper to calculate cart subtotal with wholesale discounts & variants
function getCartSubtotal() {
  return cart.reduce((sum, item) => sum + getCartItemTotal(item), 0);
}

// Load products from Supabase scoped to activeShopSlug (with built-in demo fallback)
async function loadStoreProducts() {
  let fetched = await getShopProducts(activeShopSlug);
  if ((!fetched || fetched.length === 0) && BUILTIN_DEMO_SHOPS[activeShopSlug]) {
    fetched = BUILTIN_DEMO_SHOPS[activeShopSlug].products;
  }
  products = fetched || [];
  buildDynamicCategoryTabs();
  renderProducts();
  renderFeaturedMarqueeBar();
}

// Render products to grid
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  
  grid.innerHTML = "";
  
  // Filter products by search and category
  const filtered = products.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="cart-empty-message" style="grid-column: 1 / -1; padding: 4rem 0;">
        <i class="fa-solid fa-box-open"></i>
        <h3>لا توجد منتجات متوفرة حالياً</h3>
        <p>قم باختيار قسم آخر أو ابحث بكلمات مختلفة</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(p => {
    const isAvailable = p.available !== false;
    const icon = CATEGORY_ICONS[p.category] || "📦";
    const { cleanDesc, variants } = parseProductVariants(p);
    if (variants.length > 0 && !selectedVariants[p.id]) {
      selectedVariants[p.id] = variants[0];
    }
    const activeVariant = selectedVariants[p.id] || null;
    const displayPrice = activeVariant ? activeVariant.price : p.price;
    const displayUnit = activeVariant ? activeVariant.label : p.unit;
    
    const card = document.createElement("div");
    card.className = `product-card ${!isAvailable ? 'out-of-stock' : ''}`;
    
    // Product Image display logic
    const imageContainerContent = p.image_url 
      ? `<img src="${p.image_url}" alt="${p.name}" class="product-grid-image" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.outerHTML='<span>${icon}</span>'">`
      : `<span>${icon}</span>`;

    const wholesaleQty = parseFloat(p.wholesale_qty);
    const wholesalePrice = parseFloat(p.wholesale_price);
    const hasWholesale = wholesaleQty > 0 && wholesalePrice > 0 && variants.length === 0;
    const wholesaleBadgeHtml = hasWholesale 
      ? `<div class="wholesale-badge"><i class="fa-solid fa-tags"></i> عرض الجملة: ${p.wholesale_qty} ${p.unit} بـ ${p.wholesale_price} ج</div>`
      : ``;

    const variantsHtml = variants.length > 0
      ? `<div class="variant-pills">${variants.map((v, idx) => {
          const isSel = activeVariant && activeVariant.label === v.label;
          return `<button type="button" class="variant-pill ${isSel ? 'active' : ''}" onclick="selectProductVariant('${p.id}', ${idx})">${v.label} · ${v.price}ج</button>`;
        }).join("")}</div>`
      : ``;

    card.innerHTML = `
      <span class="product-category-badge">${CATEGORY_NAMES[p.category] || p.category}</span>
      <div class="product-image-container" onclick="openOfferDetails('${p.id}')" style="cursor: pointer;">
        ${imageContainerContent}
        ${!isAvailable ? '<div class="out-of-stock-overlay">غير متوفر حالياً</div>' : ''}
      </div>
      <div class="product-details">
        <h3 class="product-title" onclick="openOfferDetails('${p.id}')" style="cursor: pointer;">${p.name}</h3>
        <p class="product-desc" title="${cleanDesc}">${cleanDesc || "اضغط للتفاصيل أو الإضافة للسلة."}</p>
        ${variantsHtml}
        ${wholesaleBadgeHtml}
        <div class="product-meta">
          <div class="product-price-info">
            <span class="product-price" id="prodPrice_${p.id}">${displayPrice} ج</span>
            <span class="product-unit" id="prodUnit_${p.id}">لكل ${displayUnit}</span>
          </div>
          ${isAvailable ? `
            <button class="add-to-cart-btn" onclick="addToCart('${p.id}')">
              <i class="fa-solid fa-cart-plus"></i>
              <span>أضف للسلة</span>
            </button>
          ` : `
            <button class="add-to-cart-btn" disabled style="background: var(--gray-300); cursor: not-allowed;">
              <span>غير متوفر</span>
            </button>
          `}
        </div>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

function selectProductVariant(productId, variantIdx) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const { variants } = parseProductVariants(product);
  const picked = variants[variantIdx];
  if (!picked) return;
  selectedVariants[productId] = picked;
  renderProducts();
}

// Filter products based on search inputs
function filterProducts() {
  searchQuery = document.getElementById("searchInput").value.trim();
  renderProducts();
}

// Set category filter
function setCategory(category) {
  currentCategory = category;
  
  // Update Active Button Style
  const tabs = document.querySelectorAll(".category-tab");
  tabs.forEach(tab => {
    if (tab.getAttribute("data-category") === category) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });
  
  renderProducts();
}

// Toggle Shopping Cart Drawer Open/Closed
function toggleCart(isOpen) {
  const overlay = document.getElementById("cartDrawerOverlay");
  const drawer = document.getElementById("cartDrawer");
  
  if (isOpen) {
    overlay.classList.add("open");
    drawer.classList.add("open");
  } else {
    overlay.classList.remove("open");
    drawer.classList.remove("open");
  }
}

// Add Item to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || product.available === false) return;

  const { variants } = parseProductVariants(product);
  const chosenVariant = variants.length > 0 ? (selectedVariants[productId] || variants[0]) : null;
  const cartKey = chosenVariant ? `${productId}__${chosenVariant.label}` : productId;
  
  const cartItem = cart.find(item => (item.cartKey || item.product.id) === cartKey);
  
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({
      cartKey,
      product: product,
      selectedVariant: chosenVariant,
      quantity: 1
    });
  }
  
  saveCartAndRefresh();
  showToast(`تمت إضافة "${product.name}${chosenVariant ? ` (${chosenVariant.label})` : ''}" إلى السلة!`);
}

// Change Quantity in Cart Drawer
function updateQty(cartKey, amount) {
  const cartItem = cart.find(item => (item.cartKey || item.product.id) === cartKey);
  if (!cartItem) return;
  cartItem.quantity += amount;
  if (cartItem.quantity <= 0) {
    cart = cart.filter(item => (item.cartKey || item.product.id) !== cartKey);
    showToast(`تم إزالة المنتج من السلة.`);
  }
  saveCartAndRefresh();
}

// Remove item directly
function removeFromCart(cartKey) {
  const cartItem = cart.find(item => (item.cartKey || item.product.id) === cartKey);
  const name = cartItem ? cartItem.product.name : "المنتج";
  cart = cart.filter(item => (item.cartKey || item.product.id) !== cartKey);
  saveCartAndRefresh();
  showToast(`تم إزالة "${name}" من السلة.`);
}

// Save Cart to Session & Update Screen elements
function saveCartAndRefresh() {
  sessionStorage.setItem(`cart_${activeShopSlug}`, JSON.stringify(cart));
  updateCartUI();
}

// Update Cart Badge, list of items, totals, and progress bar
function updateCartUI() {
  // Update header cart count
  const cartCount = document.getElementById("cartCount");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  // Render Items List
  const itemsContainer = document.getElementById("cartItemsList");
  const checkoutSection = document.getElementById("cartCheckoutSection");
  
  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-empty-message">
        <i class="fa-solid fa-basket-shopping"></i>
        <h3>السلة فارغة حالياً</h3>
        <p>تصفح المنتجات في المتجر وأضف ما يعجبك لتجهيز الطلب</p>
      </div>
    `;
    checkoutSection.style.display = "none";
    
    // Hide mobile sticky bar
    document.getElementById("floatingCartBar").classList.remove("visible");
    
    // Update progress tracker
    updateShippingTracker(0);
    return;
  }
  
  checkoutSection.style.display = "block";
  itemsContainer.innerHTML = "";
  
  let subtotal = getCartSubtotal();
  
  cart.forEach(item => {
    const unitPrice = getCartItemUnitPrice(item);
    const itemTotal = getCartItemTotal(item);
    const itemKey = item.cartKey || item.product.id;
    const wholesaleQty = parseFloat(item.product.wholesale_qty);
    const wholesalePrice = parseFloat(item.product.wholesale_price);
    const wholesaleApplied = !item.selectedVariant && wholesaleQty > 0 && wholesalePrice > 0 && item.quantity >= wholesaleQty;
    const variantSuffix = item.selectedVariant ? ` <small style="color: var(--secondary-color);">(${item.selectedVariant.label})</small>` : '';
    
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.product.name}${variantSuffix}</h4>
        <span class="cart-item-price">${unitPrice} ج × ${item.quantity} = <strong>${itemTotal} ج</strong></span>
        ${wholesaleApplied ? `
          <div class="cart-item-offer-applied">
            <i class="fa-solid fa-circle-check"></i> تم تطبيق عرض الجملة!
          </div>
        ` : ''}
      </div>
      <div class="cart-item-qty-control">
        <button onclick="updateQty('${itemKey}', 1)">+</button>
        <span class="cart-item-qty-val">${item.quantity}</span>
        <button onclick="updateQty('${itemKey}', -1)">-</button>
      </div>
      <button class="remove-cart-item-btn" onclick="removeFromCart('${itemKey}')" title="حذف">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    `;
    itemsContainer.appendChild(div);
  });
  
  // Update Mobile Sticky Bar info
  document.getElementById("floatingCartBar").classList.add("visible");
  document.getElementById("floatingCartTotal").textContent = `${subtotal} ج`;
  document.getElementById("floatingCartCount").textContent = `${totalItems} منتج في السلة`;

  // Calculate totals
  document.getElementById("cartSubtotal").textContent = `${subtotal} ج`;
  
  // Update progress tracker
  updateShippingTracker(subtotal);
  
  // Recalculate shipping price
  calculateShippingPrice();
}

// Order Mode Switcher (Delivery / Pickup / Dine-in Table)
function setOrderMode(mode) {
  orderMode = mode;
  document.querySelectorAll(".order-mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
  });

  const deliveryGroup = document.getElementById("deliveryFieldsGroup");
  const tableGroup = document.getElementById("dineinTableGroup");
  const shippingTracker = document.getElementById("shippingTracker");
  const cityInput = document.getElementById("custCity");
  const addrInput = document.getElementById("custAddress");
  const tableInput = document.getElementById("custTableNum");
  const nameInput = document.getElementById("custName");
  const phoneInput = document.getElementById("custPhone");
  const nameLabel = document.getElementById("custNameLabel");
  const phoneLabel = document.getElementById("custPhoneLabel");

  if (mode === "delivery") {
    if (deliveryGroup) deliveryGroup.style.display = "block";
    if (tableGroup) tableGroup.style.display = "none";
    if (shippingTracker) shippingTracker.style.display = "block";
    if (cityInput) cityInput.required = true;
    if (addrInput) addrInput.required = true;
    if (tableInput) tableInput.required = false;
    if (nameInput) nameInput.required = true;
    if (phoneInput) phoneInput.required = true;
    if (nameLabel) nameLabel.innerHTML = `<i class="fa-solid fa-user"></i> الاسم بالكامل *`;
    if (phoneLabel) phoneLabel.innerHTML = `<i class="fa-solid fa-phone"></i> رقم الهاتف (متاح عليه واتس) *`;
  } else if (mode === "pickup") {
    if (deliveryGroup) deliveryGroup.style.display = "none";
    if (tableGroup) tableGroup.style.display = "none";
    if (shippingTracker) shippingTracker.style.display = "none";
    if (cityInput) cityInput.required = false;
    if (addrInput) addrInput.required = false;
    if (tableInput) tableInput.required = false;
    if (nameInput) nameInput.required = true;
    if (phoneInput) phoneInput.required = true;
    if (nameLabel) nameLabel.innerHTML = `<i class="fa-solid fa-user"></i> الاسم بالكامل *`;
    if (phoneLabel) phoneLabel.innerHTML = `<i class="fa-solid fa-phone"></i> رقم الهاتف للتواصل عند التجهيز *`;
  } else {
    // dinein
    if (deliveryGroup) deliveryGroup.style.display = "none";
    if (tableGroup) tableGroup.style.display = "block";
    if (shippingTracker) shippingTracker.style.display = "none";
    if (cityInput) cityInput.required = false;
    if (addrInput) addrInput.required = false;
    if (tableInput) {
      tableInput.required = true;
      if (activeTableNumber && !tableInput.value) tableInput.value = activeTableNumber;
    }
    if (nameInput) nameInput.required = false;
    if (phoneInput) phoneInput.required = false;
    if (nameLabel) nameLabel.innerHTML = `<i class="fa-solid fa-user"></i> الاسم (اختياري)`;
    if (phoneLabel) phoneLabel.innerHTML = `<i class="fa-solid fa-phone"></i> رقم الهاتف (اختياري)`;
  }

  calculateShippingPrice();
}

// Manage shipping price display
function calculateShippingPrice() {
  const subtotal = getCartSubtotal();
  const citySelect = document.getElementById("custCity");
  const shippingText = document.getElementById("cartShipping");
  const totalText = document.getElementById("cartTotal");
  
  if (subtotal === 0) return;

  if (orderMode === "pickup" || orderMode === "dinein") {
    if (shippingText) shippingText.innerHTML = `<span style="color: var(--success-color); font-weight: 700;">0 ج (${orderMode === 'dinein' ? 'طلب داخلي' : 'استلام من الفرع'})</span>`;
    if (totalText) totalText.textContent = `${subtotal} ج`;
    return;
  }
  
  if (!citySelect.value) {
    shippingText.textContent = "اختر المحافظة أولاً";
    totalText.textContent = `${subtotal} ج`;
    return;
  }
  
  let shippingCost = DEFAULT_SHIPPING_COST;
  let cityName = "أخرى";
  
  if (citySelect.value === "cairo") {
    cityName = "القاهرة";
    shippingCost = 60;
  } else if (citySelect.value === "giza") {
    cityName = "الجيزة";
    shippingCost = 80;
  } else {
    cityName = "محافظة أخرى";
    shippingCost = 100;
  }
  
  if (subtotal >= activeFreeShippingLimit) {
    shippingCost = 0;
    shippingText.innerHTML = `<span style="color: var(--success-color); font-weight: 700;">مجاني 🎉</span>`;
  } else {
    shippingText.textContent = `${shippingCost} ج (${cityName})`;
  }
  
  const finalTotal = subtotal + shippingCost;
  totalText.textContent = `${finalTotal} ج`;
}

// Update free shipping bar
function updateShippingTracker(subtotal) {
  const progress = document.getElementById("shippingTrackerProgress");
  const msg = document.getElementById("shippingTrackerMsg");
  const amount = document.getElementById("shippingTrackerAmount");
  
  if (subtotal === 0) {
    progress.style.width = "0%";
    msg.textContent = `أضف منتجات بقيمة ${activeFreeShippingLimit}ج للحصول على شحن مجاني`;
    amount.textContent = `${activeFreeShippingLimit} ج متبقية`;
    return;
  }
  
  const pct = Math.min((subtotal / activeFreeShippingLimit) * 100, 100);
  progress.style.width = `${pct}%`;
  
  if (subtotal >= activeFreeShippingLimit) {
    msg.innerHTML = `تهانينا! لقد حصلت على شحن مجاني <i class="fa-solid fa-gifts" style="color: var(--secondary-color);"></i>`;
    amount.textContent = "شحن مجاني";
  } else {
    const diff = activeFreeShippingLimit - subtotal;
    msg.textContent = "متبقي للشحن المجاني:";
    amount.textContent = `${diff} ج فقط`;
  }
}

// Handle Order Checkout to WhatsApp
function handleCheckout(event) {
  event.preventDefault();
  
  if (cart.length === 0) {
    showToast("سلتك فارغة، أضف منتجات أولاً لتجهيز الطلب", "danger");
    return;
  }
  
  const name = document.getElementById("custName").value.trim();
  const cityVal = document.getElementById("custCity").value;
  const address = document.getElementById("custAddress").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const tableNum = (document.getElementById("custTableNum")?.value || activeTableNumber || "").trim();

  if (orderMode === "delivery" && (!name || !cityVal || !address || !phone)) {
    showToast("يرجى ملء جميع الحقول المطلوبة لتأكيد التوصيل", "danger");
    return;
  }
  if (orderMode === "pickup" && (!name || !phone)) {
    showToast("يرجى إدخال الاسم ورقم الهاتف للاستلام من الفرع", "danger");
    return;
  }
  if (orderMode === "dinein" && !tableNum) {
    showToast("يرجى إدخال رقم الترابيزة", "danger");
    return;
  }
  
  const subtotal = getCartSubtotal();
  let cityName = "أخرى";
  let shippingCost = 0;

  if (orderMode === "delivery") {
    if (cityVal === "cairo") {
      cityName = "القاهرة";
      shippingCost = 60;
    } else if (cityVal === "giza") {
      cityName = "الجيزة";
      shippingCost = 80;
    } else {
      cityName = "محافظة أخرى";
      shippingCost = 100;
    }
    if (subtotal >= activeFreeShippingLimit) {
      shippingCost = 0;
    }
  }
  
  const finalTotal = subtotal + shippingCost;
  
  // Format the WhatsApp message
  let message = `السلام عليكم ورحمة الله وبركاته،\n`;
  if (orderMode === "dinein") {
    message += `🍽️ *طلب داخلي (ترابيزة رقم ${tableNum})* من *منيو ${activeShopName}*:\n`;
  } else if (orderMode === "pickup") {
    message += `🛍️ *طلب استلام من الفرع (Takeaway)* من *منيو ${activeShopName}*:\n`;
  } else {
    message += `🛵 *طلب توصيل (Delivery)* من *منيو ${activeShopName}*:\n`;
  }
  message += `---------------------------------\n`;
  
  cart.forEach((item, index) => {
    const unitPrice = getCartItemUnitPrice(item);
    const itemTotal = getCartItemTotal(item);
    const variantText = item.selectedVariant ? ` - [${item.selectedVariant.label}]` : "";
    const wQty = parseFloat(item.product.wholesale_qty);
    const wPrice = parseFloat(item.product.wholesale_price);
    const wholesaleNote = (!item.selectedVariant && wQty > 0 && wPrice > 0 && item.quantity >= wQty) ? " _(شامل عرض الجملة)_" : "";
    message += `${index + 1}. *${item.product.name}*${variantText} (${unitPrice}ج) × ${item.quantity} = *${itemTotal}ج*${wholesaleNote}\n`;
  });
  
  message += `---------------------------------\n`;
  message += `🔹 إجمالي الأصناف: *${subtotal} ج*\n`;
  if (orderMode === "delivery") {
    message += `🚚 مصاريف الشحن: ${shippingCost === 0 ? '*مجاناً 🎉*' : `*${shippingCost} ج* (${cityName})`}\n`;
  }
  message += `💰 الإجمالي المطلوب: *${finalTotal} ج*\n`;
  message += `---------------------------------\n`;
  if (orderMode === "dinein") {
    message += `🪑 *رقم الترابيزة*: ${tableNum}\n`;
    if (name) message += `👤 *الاسم*: ${name}\n`;
    if (phone) message += `📞 *الهاتف*: ${phone}\n`;
  } else if (orderMode === "pickup") {
    message += `👤 *الاسم*: ${name}\n`;
    message += `📞 *الهاتف*: ${phone}\n`;
    message += `📍 *الاستلام*: من الفرع\n`;
  } else {
    message += `📝 *بيانات التوصيل للعميل*:\n`;
    message += `👤 *الاسم*: ${name}\n`;
    message += `📍 *المحافظة*: ${cityName}\n`;
    message += `🏠 *العنوان بالتفصيل*: ${address}\n`;
    message += `📞 *رقم الهاتف للاتصال*: ${phone}\n`;
  }
  message += `---------------------------------\n`;
  message += `شكراً جزيلاً وفي انتظار تأكيد الطلب 🌟`;
  
  // Encode URI text
  const encodedText = encodeURIComponent(message);
  
  // Create WhatsApp URL
  const cleanWhatsapp = (activeShopWhatsapp || "").replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanWhatsapp}?text=${encodedText}`;
  
  // Redirect
  window.open(waUrl, "_blank");
  
  // Clear cart and UI
  cart = [];
  saveCartAndRefresh();
  document.getElementById("checkoutForm").reset();
  if (activeTableNumber && document.getElementById("custTableNum")) {
    document.getElementById("custTableNum").value = activeTableNumber;
  }
  toggleCart(false);
  
  showToast("تم تحويلك إلى الواتساب لإكمال الطلب! شكراً لك.");
}

async function shareCurrentMenu() {
  const shareUrl = window.location.href;
  const shareData = {
    title: activeShopName,
    text: `تصفح منيو ${activeShopName} واطلب الآن بضغطة زر:`,
    url: shareUrl
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (e) { /* fallback to clipboard */ }
  }
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("تم نسخ رابط المنيو للمشاركة!");
  } catch (e) {
    prompt("انسخ رابط المنيو:", shareUrl);
  }
}

// Premium Toast Notification Helper
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const icon = type === "success" ? "fa-circle-check" : "fa-circle-exclamation";
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Animation Triggers
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  // Remove after 3.5s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// Build Dynamic Category Tabs based on active products in the shop
function buildDynamicCategoryTabs() {
  const container = document.getElementById("categoryFilterContainer");
  if (!container) return;

  const uniqueCategories = new Set();
  products.forEach(p => {
    if (p.category) {
      uniqueCategories.add(p.category);
    }
  });

  // Start with 'all'
  let tabsHtml = `<button class="category-tab ${currentCategory === 'all' ? 'active' : ''}" data-category="all" onclick="setCategory('all')">الكل</button>`;

  // Add each unique category
  uniqueCategories.forEach(cat => {
    const catLabel = CATEGORY_NAMES[cat] || cat;
    tabsHtml += `<button class="category-tab ${currentCategory === cat ? 'active' : ''}" data-category="${cat}" onclick="setCategory('${cat}')">${catLabel}</button>`;
  });

  container.innerHTML = tabsHtml;
}

// Render Featured Marquee Bar dynamically
function renderFeaturedMarqueeBar() {
  const marqueeBar = document.getElementById("featuredMarqueeBar");
  const textWrapper = document.getElementById("marqueeTextWrapper");
  if (!marqueeBar || !textWrapper) return;

  // Filter products marked as featured
  const featured = products.filter(p => p.is_featured === true || p.is_featured === 'true');

  if (featured.length === 0) {
    marqueeBar.style.display = "none";
    const existingTrigger = document.getElementById("marqueeCollapsedTrigger");
    if (existingTrigger) existingTrigger.remove();
    return;
  }

  marqueeBar.style.display = "flex";
  textWrapper.innerHTML = "";

  featured.forEach(p => {
    const item = document.createElement("span");
    item.className = "marquee-item";
    item.setAttribute("onclick", `openOfferDetails('${p.id}')`);

    const wholesaleQty = parseFloat(p.wholesale_qty);
    const wholesalePrice = parseFloat(p.wholesale_price);
    const hasWholesale = wholesaleQty > 0 && wholesalePrice > 0;

    let text = `عرض مميز: <strong>${p.name}</strong> بسعر ${p.price} ج فقط!`;
    if (hasWholesale) {
      text = `عرض الجملة الخاص: <strong>${p.name}</strong> (${p.wholesale_qty} ${p.unit} بسعر ${p.wholesale_price} ج بدلاً من ${p.wholesale_qty * p.price} ج) - اضغط للتفاصيل`;
    }

    const icon = CATEGORY_ICONS[p.category] || "🔥";
    const imgHtml = p.image_url 
      ? `<img src="${p.image_url}" alt="${p.name}" style="width: 26px; height: 26px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(255,255,255,0.4); flex-shrink: 0;" onerror="this.style.display='none'">`
      : `<span style="font-size: 1.1rem; flex-shrink: 0;">${icon}</span>`;

    item.innerHTML = `
      <span class="badge-offer">عرض</span>
      ${imgHtml}
      <span>${text}</span>
    `;
    textWrapper.appendChild(item);
  });

  // Duplicate elements if list is short to ensure smooth scrolling loop
  if (featured.length < 5) {
    const children = Array.from(textWrapper.children);
    children.forEach(child => {
      const clone = child.cloneNode(true);
      textWrapper.appendChild(clone);
    });
  }
}

let isMarqueeClosed = false;

// Handle close action on Marquee bar
function toggleMarqueeBar() {
  const marqueeBar = document.getElementById("featuredMarqueeBar");
  if (!marqueeBar) return;
  
  marqueeBar.classList.add("closed");
  isMarqueeClosed = true;
  
  // Create expand button at bottom-left corner
  createMarqueeCollapsedTrigger();
}

// Create floating trigger to open the marquee back
function createMarqueeCollapsedTrigger() {
  if (document.getElementById("marqueeCollapsedTrigger")) return;

  const trigger = document.createElement("button");
  trigger.id = "marqueeCollapsedTrigger";
  trigger.className = "marquee-collapsed-trigger";
  trigger.innerHTML = `<i class="fa-solid fa-gift"></i> <span>عرض العروض المميزة</span>`;
  trigger.onclick = () => {
    const marqueeBar = document.getElementById("featuredMarqueeBar");
    if (marqueeBar) {
      marqueeBar.classList.remove("closed");
      isMarqueeClosed = false;
    }
    trigger.remove();
  };
  
  document.body.appendChild(trigger);
}

// Open Detail view modal for featured/special deals
function openOfferDetails(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingModal = document.getElementById("offerDetailsModal");
  if (existingModal) existingModal.remove();

  const modal = document.createElement("div");
  modal.id = "offerDetailsModal";
  modal.style.position = "fixed";
  modal.style.top = "0";
  modal.style.left = "0";
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.background = "rgba(0,0,0,0.7)";
  modal.style.backdropFilter = "blur(8px)";
  modal.style.zIndex = "1050";
  modal.style.display = "flex";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.padding = "20px";
  modal.style.boxSizing = "border-box";

  const { cleanDesc: modalCleanDesc } = parseProductVariants(product);
  const wholesaleQty = parseFloat(product.wholesale_qty);
  const wholesalePrice = parseFloat(product.wholesale_price);
  const hasWholesale = wholesaleQty > 0 && wholesalePrice > 0;

  // Retrieve other active wholesale deals in the same category
  const otherOffers = products.filter(p => 
    p.category === product.category && 
    p.id !== product.id && 
    parseFloat(p.wholesale_qty) > 0 && 
    parseFloat(p.wholesale_price) > 0
  );

  let otherOffersHtml = "";
  if (otherOffers.length > 0) {
    otherOffersHtml = `
      <div style="margin-top: 1.25rem; border-top: 1px dashed rgba(255,255,255,0.15); padding-top: 1rem; text-align: right; max-height: 160px; overflow-y: auto; padding-right: 4px;">
        <h4 style="font-size: 0.85rem; color: var(--secondary-color); margin-bottom: 0.5rem; font-weight: 700; display: flex; align-items: center; gap: 6px;">
          <i class="fa-solid fa-tags"></i> عروض أخرى متوفرة في هذا القسم:
        </h4>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${otherOffers.map(o => `
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); padding: 8px 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
              <div style="flex: 1;">
                <strong style="color: var(--white); display: block; font-size: 0.8rem; line-height: 1.3;">${o.name}</strong>
                <span style="color: var(--gray-400); font-size: 0.75rem;">العرض: ${o.wholesale_qty} ${o.unit} بـ ${o.wholesale_price} ج</span>
              </div>
              <button onclick="openOfferDetails('${o.id}')" style="background: var(--secondary-color); border: none; color: var(--white); padding: 4px 8px; border-radius: 4px; cursor: pointer; font-size: 0.7rem; font-weight: 700; white-space: nowrap;">عرض</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  let offerDetailsHtml = "";
  if (hasWholesale) {
    const regularTotalPrice = wholesaleQty * product.price;
    const savings = regularTotalPrice - wholesalePrice;
    
    offerDetailsHtml = `
      <div style="background: rgba(25, 20, 17, 0.95); border: 2px solid var(--secondary-color); padding: 1.5rem; border-radius: 20px; text-align: center; max-width: 450px; width: 100%; box-shadow: var(--shadow-lg); color: var(--white); direction: rtl;">
        <i class="fa-solid fa-gift" style="font-size: 2.5rem; color: var(--secondary-color); margin-bottom: 1rem; display: inline-block;"></i>
        <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--white);">${product.name}</h3>
        <p style="font-size: 0.85rem; color: var(--gray-400); margin-bottom: 1rem;">${modalCleanDesc || "لا يوجد وصف لهذا المنتج حالياً."}</p>
        
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
            <span style="color: var(--gray-400);">السعر المفرد:</span>
            <span style="font-weight: 700;">${product.price} ج لكل ${product.unit}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
            <span style="color: var(--secondary-color); font-weight: 700;">عرض الجملة:</span>
            <span style="font-weight: 700; color: var(--secondary-color);">${wholesaleQty} ${product.unit} بـ ${wholesalePrice} ج</span>
          </div>
          ${savings > 0 ? `
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 700; color: var(--success-color);">
            <span>نسبة التوفير:</span>
            <span>توفير ${savings} ج!</span>
          </div>
          ` : ''}
        </div>

        <div style="margin-bottom: 1.5rem;">
          <label style="display: block; font-size: 0.85rem; color: var(--gray-400); margin-bottom: 0.5rem;">اختر الكمية المرغوبة:</label>
          <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
            <button onclick="decrementOfferQty()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 1.1rem; font-weight: bold;">-</button>
            <input type="number" id="offerQtyInput" value="${wholesaleQty}" min="1" style="width: 70px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; text-align: center; font-size: 1.1rem; font-weight: 700; padding: 5px; border-radius: 6px;">
            <button onclick="incrementOfferQty()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 1.1rem; font-weight: bold;">+</button>
          </div>
          <span style="display:block; font-size:11px; color:var(--success-color); margin-top:8px;" id="offerAppliedMsg">✓ تم تفعيل سعر العرض الخاص!</span>
        </div>

        ${otherOffersHtml}

        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1.25rem;">
          <button onclick="addOfferToCart('${product.id}')" style="background: var(--primary-gradient); border: none; color: white; padding: 0.75rem 1.5rem; font-weight: 700; border-radius: 10px; cursor: pointer; flex: 1;">إضافة للسلة</button>
          <button onclick="closeOfferModal()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--gray-300); padding: 0.75rem 1.25rem; font-weight: 700; border-radius: 10px; cursor: pointer;">إغلاق</button>
        </div>
      </div>
    `;
  } else {
    offerDetailsHtml = `
      <div style="background: rgba(25, 20, 17, 0.95); border: 1px solid rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 20px; text-align: center; max-width: 400px; width: 100%; box-shadow: var(--shadow-lg); color: var(--white); direction: rtl;">
        <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--white);">${product.name}</h3>
        <p style="font-size: 0.85rem; color: var(--gray-400); margin-bottom: 1.5rem;">${modalCleanDesc || "لا يوجد وصف لهذا المنتج حالياً."}</p>
        
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span style="color: var(--gray-400);">السعر:</span>
            <span style="font-weight: 700;">${product.price} ج لكل ${product.unit}</span>
          </div>
        </div>

        ${otherOffersHtml}

        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 1.25rem;">
          <button onclick="addSingleToCart('${product.id}')" style="background: var(--primary-gradient); border: none; color: white; padding: 0.75rem 1.5rem; font-weight: 700; border-radius: 10px; cursor: pointer; flex: 1;">إضافة للسلة</button>
          <button onclick="closeOfferModal()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--gray-300); padding: 0.75rem 1.25rem; font-weight: 700; border-radius: 10px; cursor: pointer;">إغلاق</button>
        </div>
      </div>
    `;
  }

  modal.innerHTML = offerDetailsHtml;
  document.body.appendChild(modal);

  window.closeOfferModal = () => modal.remove();
  
  window.incrementOfferQty = () => {
    const input = document.getElementById("offerQtyInput");
    if (input) {
      input.value = parseInt(input.value) + 1;
      updateOfferModalMsg(wholesaleQty);
    }
  };

  window.decrementOfferQty = () => {
    const input = document.getElementById("offerQtyInput");
    if (input && parseInt(input.value) > 1) {
      input.value = parseInt(input.value) - 1;
      updateOfferModalMsg(wholesaleQty);
    }
  };

  window.addOfferToCart = (pId) => {
    const input = document.getElementById("offerQtyInput");
    const qty = parseInt(input.value) || wholesaleQty;
    addToCartWithQty(pId, qty);
    modal.remove();
  };

  window.addSingleToCart = (pId) => {
    addToCart(pId);
    modal.remove();
  };

  const updateOfferModalMsg = (threshold) => {
    const input = document.getElementById("offerQtyInput");
    const msg = document.getElementById("offerAppliedMsg");
    if (!input || !msg) return;
    if (parseInt(input.value) >= threshold) {
      msg.style.color = "#4cd964";
      msg.textContent = "✓ تم تفعيل سعر العرض الخاص!";
    } else {
      msg.style.color = "#ffcc00";
      msg.textContent = `أضف ${threshold - parseInt(input.value)} قطعة إضافية لتفعيل العرض!`;
    }
  };
}

// Add Item with specified quantity
function addToCartWithQty(productId, qty) {
  const product = products.find(p => p.id === productId);
  if (!product || product.available === false) return;

  const { variants } = parseProductVariants(product);
  const chosenVariant = variants.length > 0 ? (selectedVariants[productId] || variants[0]) : null;
  const cartKey = chosenVariant ? `${productId}__${chosenVariant.label}` : productId;

  const cartItem = cart.find(item => (item.cartKey || item.product.id) === cartKey);
  if (cartItem) {
    cartItem.quantity = qty;
  } else {
    cart.push({
      cartKey,
      product: product,
      selectedVariant: chosenVariant,
      quantity: qty
    });
  }

  saveCartAndRefresh();
  showToast(`تمت إضافة "${product.name}" بالكمية المطلوبة (${qty}) إلى السلة!`);
}

