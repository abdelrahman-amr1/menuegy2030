// H.M Multi-Tenant SaaS Database Manager (using Supabase)

const DEFAULT_PRODUCTS = [
  // --- 1. Spices (التوابل) ---
  { id: "s1", name: "فلفل أسود أسواني", category: "spices", price: 0, unit: "100 جرام", available: true, description: "فلفل أسود فاخر طازج برائحة نفاذة وطعم قوي." },
  { id: "s2", name: "كمون بلدي منقى", category: "spices", price: 0, unit: "100 جرام", available: true, description: "كمون بلدي ذو طعم مميز ورائحة عطرية قوية من قلب أسوان." },
  { id: "s3", name: "كزبرة ناشفة", category: "spices", price: 0, unit: "100 جرام", available: true, description: "كزبرة جافة منقاة بعناية، مثالية لجميع المأكولات." },
  { id: "s4", name: "السبع بهارات الأسوانية", category: "spices", price: 0, unit: "100 جرام", available: true, description: "خلطة بهارات سحرية بنسب متوازنة ونكهة لا تُقاوم." },
  { id: "s5", name: "شطة حمراء ناري", category: "spices", price: 0, unit: "100 جرام", available: true, description: "شطة أسوانية حارة جداً، مطحونة من قرون الشطة الطبيعية المجففة." },
  { id: "s6", name: "حبهان (هيل) فاخر حصى", category: "spices", price: 0, unit: "100 جرام", available: true, description: "حبهان جامبو ذو فصوص ممتلئة ورائحة عطرية مكثفة." },
  { id: "s7", name: "بابريكا مدخنة", category: "spices", price: 0, unit: "100 جرام", available: true, description: "بابريكا طبيعية حلوة ومدخنة بلون أحمر غني ونكهة رائعة." },
  { id: "s8", name: "بهارات لحمة مميزة", category: "spices", price: 0, unit: "100 جرام", available: true, description: "خلطة خاصة لتتبيل جميع أنواع اللحوم وإعطائها مذاقاً شهياً." },
  { id: "s9", name: "بهارات فراخ فاخرة", category: "spices", price: 0, unit: "100 جرام", available: true, description: "خلطة مخصصة لتتبيل الدجاج المشوي والمطبوخ بنكهة ممتازة." },
  { id: "s10", name: "كاري هندي أصلي", category: "spices", price: 0, unit: "100 جرام", available: true, description: "بهار الكاري ذو اللون الذهبي الجميل والمذاق الدافئ الغني." },
  { id: "s11", name: "روز ماري (إكليل الجبل)", category: "spices", price: 0, unit: "100 جرام", available: true, description: "أوراق الروزماري المجففة ذات الرائحة العشبية المنعشة." },
  { id: "s12", name: "خولنجان", category: "spices", price: 0, unit: "100 جرام", available: true, description: "جذور الخولنجان، بهار مميز للمأكولات والمشروبات الدافئة." },
  { id: "s13", name: "جوزة الطيب كاملة", category: "spices", price: 0, unit: "حبة", available: true, description: "ثمار جوزة الطيب الكاملة الفاخرة لطحنها طازجة عند الاستخدام." },
  { id: "s14", name: "ليمون أسود (لومي) كامل", category: "spices", price: 0, unit: "100 جرام", available: true, description: "ليمون أسواني مجفف، أساسي للأرز البسمتي والكبسة والشوربة." },
  { id: "s15", name: "ورق لاورا (غار) منقى", category: "spices", price: 0, unit: "100 جرام", available: true, description: "أوراق غار عريضة ونظيفة لإضافة نكهة غنية للشوربات واللحوم." },
  { id: "s16", name: "ريحان بري مجفف", category: "spices", price: 0, unit: "100 جرام", available: true, description: "أوراق ريحان مجففة عطرة وممتازة للتتبيل أو المشروبات." },
  { id: "s17", name: "قرنفل (مسمار) فاخر", category: "spices", price: 0, unit: "100 جرام", available: true, description: "مسمار قرنفل ذو رائحة نفاذة وطعم قوي حار." },
  { id: "s18", name: "بصل بودر فاخر", category: "spices", price: 0, unit: "100 جرام", available: true, description: "مسحوق البصل المجفف النقي بدون أي إضافات لتسهيل الطبخ." },
  { id: "s19", name: "ثوم بودر فاخر", category: "spices", price: 0, unit: "100 جرام", available: true, description: "مسحوق الثوم المجفف النقي ذو الطعم المركز والرائحة القوية." },
  { id: "s20", name: "قرفة أعواد خشبية", category: "spices", price: 0, unit: "100 جرام", available: true, description: "أعواد قرفة خشبية عطرية ممتازة للطبخ والمشروبات الساخنة." },
  { id: "s21", name: "مستكة أكل أصلية", category: "spices", price: 0, unit: "10 جرام", available: true, description: "فصوص مستكة طبيعية نقية للطعام والشوربات والحلويات." },
  { id: "s22", name: "زر ورد بلدي مجفف", category: "spices", price: 0, unit: "100 جرام", available: true, description: "بتلات زر الورد المجففة العطرية لإضافتها لخلطات البهارات والشاي." },

  // --- 2. Drinks (المشروبات الطبيعية) ---
  { id: "d1", name: "كركديه أسواني لوزة فاخر", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "كركديه لوزة أسواني أصلي بلون أحمر ياقوتي داكن ومذاق رائع بارد وسخن." },
  { id: "d2", name: "تمر هندي كور أسواني", category: "drinks", price: 0, unit: "كرة (حوالي 250 جرام)", available: true, description: "تمر هندي طبيعي كور ممتاز لتحضير المشروب الرمضاني المنعش." },
  { id: "d3", name: "حلف بر بلدي مجفف", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "عشبة حلف البر الأسوانية الطبيعية والمفيدة جداً للمجاري البولية." },
  { id: "d4", name: "حبة البركة (الكمون الأسود)", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "بذور حبة البركة الغنية بالفوائد لتناولها أو غليها كمشروب دافئ." },
  { id: "d5", name: "شمر بلدي منقى", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "بذور الشمر العطرية المهدئة والمريحة للمعدة بنكهة اليانسون الخفيفة." },
  { id: "d6", name: "بذور كتان طبيعية", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "بذور الكتان الغنية بالألياف والأوميجا-3، رائعة للغلي أو مع الطعام." },
  { id: "d7", name: "دوم أسواني مجروش فاخر", category: "drinks", price: 0, unit: "250 جرام", available: true, description: "دوم مجروش طبيعي ممتاز لعمل عصير الدوم الأسواني المنعش والمفيد للضغط." },
  { id: "d8", name: "عرق سوس منقى", category: "drinks", price: 0, unit: "250 جرام", available: true, description: "مسحوق عرق السوس الفاخر سريع التحضير بطعم أصيل وحلاوة طبيعية." },
  { id: "d9", name: "بذور شيا طبيعية", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "بذور الشيا الأصلية الغنية بالطاقة والفوائد الغذائية المتعددة." },
  { id: "d10", name: "يانسون بلدي فاخر", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "يانسون بلدي ذو رائحة ونكهة عطرية قوية ومهدئ ممتاز للجسم." },
  { id: "d11", name: "كراوية بلدية منقاة", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "كراوية بلدية مفيدة ومريحة للمعدة ومناسبة جداً للأطفال والكبار." },
  { id: "d12", name: "تيليو (زهر الزيزفون)", category: "drinks", price: 0, unit: "100 جرام", available: true, description: "أوراق وزهور التيليو المهدئة للأعصاب والمسكنة للسعال والبرد." },

  // --- 3. Herbs (الأعشاب الطبيعية) ---
  { id: "h1", name: "أشواجاندا (جينسينج هندي)", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "جذور الأشواجاندا النقية لتقليل التوتر، زيادة الطاقة وتحسين النوم." },
  { id: "h2", name: "شرش زلوع أصلي", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "جذور شرش الزلوع البري المعروف بفوائده القوية لزيادة النشاط والحيوية." },
  { id: "h3", name: "بذور القرع (لب قرع نيا)", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "بذور القرع النيئة الغنية بالزنك والمعادن المفيدة جداً لصحة البروستاتا." },
  { id: "h4", name: "حب الرشاد بلدي", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "بذور حب الرشاد الغنية بالكالسيوم والحديد والمفيدة جداً للمفاصل والعظام." },
  { id: "h5", name: "مورينجا أوراق مجففة", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "أوراق المورينجا (شجرة الحياة) الغنية بالفيتامينات ومضادات الأكسدة." },
  { id: "h6", name: "مر بطارخ (مر حجازي) قطع", category: "herbs", price: 0, unit: "50 جرام", available: true, description: "صمغ المر الطبيعي الفاخر، مضاد حيوي طبيعي ومطهر للمعدة والجروح." },
  { id: "h7", name: "راوند (جذور الراوند)", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "جذور الراوند الطبيعية المفيدة لتنظيم الهضم وعلاج الإمساك." },
  { id: "h8", name: "عود إيكر (عرق الوج)", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "جذور عود الإيكر العشبية المفيدة للذاكرة والجهاز الهضمي." },
  { id: "h9", name: "أوراق زيتون القدس مجففة", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "أوراق زيتون القدس الطبيعية الممتازة لتخفيض نسبة السكر وضغط الدم." },
  { id: "h10", name: "مسحوق جذور الماكا", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "مسحوق جذور الماكا الأصلية لتعزيز القدرة البدنية والتحمل والتوازن الهرموني." },
  { id: "h11", name: "حبوب لقاح النحل طبيعية", category: "herbs", price: 0, unit: "100 جرام", available: true, description: "حبوب لقاح النحل الغنية بالبروتينات والإنزيمات لتقوية المناعة العامة." },
  { id: "h12", name: "جذور الجنسينج الأحمر", category: "herbs", price: 0, unit: "50 جرام", available: true, description: "جنسينج أحمر كوري أصلي لزيادة التركيز وتنشيط الدورة الدموية." },

  // --- 4. Natural Oils (الزيوت الطبيعية) ---
  { id: "o1", name: "زيت الروزماري خام نقي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت إكليل الجبل المركز، ممتاز لتنشيط فروة الرأس وتحفيز نمو الشعر." },
  { id: "o2", name: "زيت الجوجوبا طبيعي معصور بارد", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "مرطب طبيعي رائع للبشرة ولطيف على فروة الرأس والشعر الجاف." },
  { id: "o3", name: "زيت اللوز الحلو نقي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت خفيف ومغذي للبشرة يساعد على توحيد اللون وتقليل الهالات السوداء." },
  { id: "o4", name: "زيت زيتون بكر ممتاز", category: "oils", price: 0, unit: "زجاجة 250 مل", available: true, description: "عصرة أولى على البارد بنسبة حموضة منخفضة جداً، مفيد للأكل والشعر." },
  { id: "o5", name: "زيت الجرجير الطبيعي خام", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت الجرجير المركز لتغذية جذور الشعر ومنع تساقطه وزيادة طوله." },
  { id: "o6", name: "زيت حبة البركة معصور بارد", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "مستخلص حبة البركة الغني بالفيتامينات، مفيد للمناعة وللشعر والبشرة." },
  { id: "o7", name: "زيت الأرجان المغربي الأصلي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت الأرجان النقي (الذهب السائل) لتنعيم الشعر وتغذية البشرة بعمق." },
  { id: "o8", name: "زيت الخروع المركز", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت لزج وثقيل ممتاز لزيادة كثافة الرموش والحواجب وإطالة الشعر." },
  { id: "o9", name: "زيت جوز الهند العضوي", category: "oils", price: 0, unit: "عبوة 200 مل", available: true, description: "زيت جوز هند بكر طبيعي ذو رائحة ممتازة يتجمد في البرودة، مثالي للشعر والبشرة." },
  { id: "o10", name: "زيت الصبار الطبيعي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "مستخلص الصبار لتهدئة البشرة، علاج الحروق الخفيفة وترطيب فروة الرأس." },
  { id: "o11", name: "زيت الجلسرين الطبيعي نقاوة 100%", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "مرطب فائق القوة للبشرة الجافة، يُستعمل مع الليمون لتفتيح البشرة." },
  { id: "o12", name: "زيت الخردل المركز", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت الخردل الدافئ لتنشيط الدورة الدموية في الفروة وتطويل الشعر." },
  { id: "o13", name: "زيت الحلبة الطبيعي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "مستخلص الحلبة معصور بارد لترطيب وتسمين مناطق الوجه والبشرة." },
  { id: "o14", name: "زيت عشبة 304 الخاصة للشعر", category: "oils", price: 0, unit: "عبوة 200 مل", available: true, description: "تركيبة زيوت طبيعية خاصة 304 لتطويل وتكثيف وتنعيم الشعر التالف." },
  { id: "o15", name: "زيت الفازلين الطبيعي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت خفيف لتنعيم وتصفيف الشعر وحماية البشرة من الجفاف الشديد." },
  { id: "o16", name: "زيت ذيل الحصان الأصلي", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت غني بالسيليكا الطبيعية يعمل على تقوية ألياف الشعر ومنع تكسره." },
  { id: "o17", name: "زيت الحرجل الأسواني", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت الحرجل العشبي الفعال في تخفيف آلام المفاصل والروماتيزم." },
  { id: "o18", name: "زيت قرع العسل (اليقطين)", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت بذور اليقطين النقي، يمنع تساقط الشعر الهرموني وممتاز للبشرة." },
  { id: "o19", name: "زيت الزنجبيل الحار", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "مستخلص الزنجبيل الدافئ لتنشيط الفروة وتدليك العضلات لتخفيف التوتر." },
  { id: "o20", name: "زيت القرفة العطري", category: "oils", price: 0, unit: "عبوة 100 مل", available: true, description: "زيت القرفة الدافئ ذو الرائحة العطرية القوية والمنشطة للجسم والبشرة." },

  // --- 5. Incense (البخور المشكل) ---
  { id: "i1", name: "خلطة البخور الأسوانية الخاصة H.M", category: "incense", price: 0, unit: "علبة (حوالي 150 جرام)", available: true, description: "خلطة خاصة ومميزة جداً من أعشاب وعطور أسوان النادرة. رائحة ذكية تدوم طويلاً، متوفرة حصرياً لدينا." },

  // --- 6. Famous Aswan Products (المنتجات المشهورة في أسوان) ---
  { id: "f1", name: "فسيخ أسواني سوبر كلابي فاخر", category: "famous", price: 0, unit: "كيلو", available: true, description: "فسيخ أسواني أصلي مملح بعناية، لحم زبدة وردي ونسبة ملوحة مضبوطة تماماً." },
  { id: "f2", name: "ملوحة أسوانية ممتازة", category: "famous", price: 0, unit: "كيلو", available: true, description: "ملوحة راية أسوانية فاخرة، منظفة ومحفوظة بالزيت والخل والبهارات." },
  { id: "f3", name: "مش قديم فلاحي بالمرتة والبهارات", category: "famous", price: 0, unit: "برطمان 1 كيلو", available: true, description: "جبنة مش قديمة معتقة غنية بالطعم القوي ومتبلة بالفلفل الأحمر والقرون الحارة." },
  { id: "f4", name: "سوداني أسواني مقشر سوبر مقلي", category: "famous", price: 0, unit: "كيلو", available: true, description: "سوداني أسواني بلدي مقشر ومحمص بعناية، ذو حجم كبير وطعم مقرمش شهي." },
  { id: "f5", name: "عيش شمس أسواني طازج", category: "famous", price: 0, unit: "رغيف كبير", available: true, description: "الخبز الشمسي الأسواني التقليدي المخبوز على الطريقة الأصلية في الشمس." },
  { id: "f6", name: "فايش أسواني باللبن والسمن البلدي", category: "famous", price: 0, unit: "كيلو", available: true, description: "فايش مقرمش ومحمص برائحة الكركم واللبن والسمن البلدي الأسواني الأصيل." }
];

// Helper to check if Supabase is connected
function isDbConnected() {
  return typeof window.supabaseDb !== 'undefined' && window.supabaseDb !== null;
}

// ----------------------------------------------------
// Tenant Shop Profiles Operations
// ----------------------------------------------------

// Fetch a single shop profile by slug/ID
async function getShopProfile(shopSlug) {
  if (!isDbConnected()) {
    console.error("Database connection missing");
    return null;
  }
  try {
    const { data, error } = await window.supabaseDb
      .from("shops")
      .select("*")
      .eq("id", shopSlug)
      .maybeSingle();
    
    if (error) throw error;
    return data;
  } catch (e) {
    console.error("Error loading shop profile:", e);
    return null;
  }
}

// Fetch all registered shop profiles (for Super Admin dashboard)
async function getAllShops() {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("shops")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Error loading all shops:", e);
    return [];
  }
}

// Save or Update a shop profile (Super Admin operation)
async function saveShopProfile(shopData) {
  if (!isDbConnected()) return { success: false, error: "Database offline" };
  try {
    const { data, error } = await window.supabaseDb
      .from("shops")
      .upsert(shopData)
      .select();
    
    if (error) throw error;
    return { success: true, data };
  } catch (e) {
    console.error("Error saving shop profile:", e);
    return { success: false, error: e.message };
  }
}

// Delete a shop profile (Super Admin operation)
async function deleteShopProfile(shopSlug) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("shops")
      .delete()
      .eq("id", shopSlug);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error deleting shop profile:", e);
    return false;
  }
}

// ----------------------------------------------------
// Product Operations (Scoped by Tenant shop_id)
// ----------------------------------------------------

// Load all products belonging to a specific shop
async function getShopProducts(shopSlug) {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("products")
      .select("*")
      .eq("shop_id", shopSlug);
    
    if (error) throw error;
    
    // Sort logically
    if (data) {
      data.sort((a, b) => a.id.localeCompare(b.id));
    }
    return data || [];
  } catch (e) {
    console.error("Error loading shop products:", e);
    return [];
  }
}

// Save or Update a single product
async function saveShopProduct(productData) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("products")
      .upsert(productData);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error saving product:", e);
    return false;
  }
}

// Delete a single product
async function deleteShopProduct(productId) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("products")
      .delete()
      .eq("id", productId);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error deleting product:", e);
    return false;
  }
}

// Reset/Seed products for a shop with default Aswan spice items
async function seedDefaultProducts(shopSlug) {
  if (!isDbConnected()) return false;
  try {
    // Delete existing products for the shop
    await window.supabaseDb
      .from("products")
      .delete()
      .eq("shop_id", shopSlug);
    
    // Map defaults with shop_id
    const productsToInsert = DEFAULT_PRODUCTS.map(p => ({
      ...p,
      shop_id: shopSlug,
      image_url: "" // Admin can edit and add image URLs later
    }));
    
    const { error } = await window.supabaseDb
      .from("products")
      .insert(productsToInsert);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error seeding default products:", e);
    return false;
  }
}

// Save all products (batch upsert when importing backups)
async function saveAllProducts(shopSlug, productsList) {
  if (!isDbConnected()) return false;
  try {
    // Map list to ensure shop_id is set
    const formattedList = productsList.map(p => ({
      id: p.id || "p_" + Math.random().toString(36).substr(2, 9),
      shop_id: shopSlug,
      name: p.name,
      category: p.category,
      price: parseFloat(p.price) || 0,
      cost_price: parseFloat(p.cost_price) || 0,
      quantity: p.quantity !== undefined ? parseFloat(p.quantity) : 100,
      min_stock: parseFloat(p.min_stock) || 5,
      barcode: p.barcode || "200" + Math.floor(100000000 + Math.random() * 900000000),
      store_name: p.store_name || "المخزن الرئيسي",
      unit: p.unit,
      available: p.available !== false,
      description: p.description || "",
      image_url: p.image_url || "",
      is_featured: p.is_featured === true || p.is_featured === 'true',
      wholesale_qty: parseFloat(p.wholesale_qty) || null,
      wholesale_price: parseFloat(p.wholesale_price) || null
    }));
    
    const { error } = await window.supabaseDb
      .from("products")
      .upsert(formattedList);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error batch saving products:", e);
    return false;
  }
}

// Get count stats for Super Admin dashboard
async function getSuperStats() {
  if (!isDbConnected()) return { totalShops: 0, totalProducts: 0 };
  try {
    const { count: shopCount, error: shopErr } = await window.supabaseDb
      .from("shops")
      .select("*", { count: "exact", head: true });
      
    const { count: prodCount, error: prodErr } = await window.supabaseDb
      .from("products")
      .select("*", { count: "exact", head: true });
      
    if (shopErr) throw shopErr;
    if (prodErr) throw prodErr;
    
    return {
      totalShops: shopCount || 0,
      totalProducts: prodCount || 0
    };
  } catch (e) {
    console.error("Error fetching stats:", e);
    return { totalShops: 0, totalProducts: 0 };
  }
}

// Upload file to Supabase Storage bucket 'images'
async function uploadFileToSupabase(file, folder = "general") {
  if (!isDbConnected()) {
    throw new Error("قاعدة البيانات غير متصلة");
  }
  try {
    const fileExt = file.name.split('.').pop();
    // Clean file name using timestamp and random string
    const cleanFileName = `${folder}/${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
    
    const { data, error } = await window.supabaseDb.storage
      .from('images')
      .upload(cleanFileName, file, {
        cacheControl: '3600',
        upsert: false
      });
      
    if (error) throw error;
    
    // Get public URL
    const { data: { publicUrl } } = window.supabaseDb.storage
      .from('images')
      .getPublicUrl(cleanFileName);
      
    return publicUrl;
  } catch (e) {
    console.error("Error uploading file:", e);
    throw e;
  }
}

// Clear all products belonging to a specific shop
async function clearShopProducts(shopSlug) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("products")
      .delete()
      .eq("shop_id", shopSlug);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error clearing shop products:", e);
    return false;
  }
}

// ----------------------------------------------------
// Sahl ERP User Permissions & System Settings Operations
// ----------------------------------------------------

// Fetch Granular User Permissions
async function getShopUserPermissions(shopSlug) {
  const localKey = `menuegy_user_perms_${shopSlug}`;
  let defaultPermissions = {
    // 1. General Permissions (صلاحيات عامة)
    general: {
      admin_app: true,
      backup_create: true,
      backup_restore: true,
      edit_inv_number: true,
      view_today_invoices_only: false,
      allowed_stores: ["المخزن الرئيسي"],
      allowed_safes: ["درج النقدية"],
      active_user: true
    },
    // 2. Invoices (الفواتير)
    invoices: {
      view_sales: true, sales_new: true, sales_edit: true, sales_delete: false, sales_return: true,
      view_purchases: true, purchase_new: true, purchase_edit: true, purchase_delete: false, purchase_return: true,
      view_quotes: true, quote_new: true, quote_edit: true, quote_delete: false,
      edit_price: true,
      discount: true, max_discount: 10,
      below_cost: false,
      view_profit: true,
      credit_sales: true
    },
    // 3. Inventory / Stock (البضاعة)
    inventory: {
      view_items: true, item_new: true, item_edit: true, item_delete: false,
      item_movement: true,
      store_items: true,
      store_movement: true,
      view_cost: true,
      negative_sale: false,
      print_barcode: true
    },
    // 4. Accounts (الحسابات)
    accounts: {
      view: true, new: true, edit: true, delete: false,
      balance: true,
      statement: true,
      type_customer: true, type_supplier: true, type_rep: true, type_other: true
    },
    // 5. Treasury (الخزينة)
    treasury: {
      view_receipts: true, receipt_new: true, receipt_edit: true, receipt_delete: false,
      view_expenses: true, expense_new: true, expense_edit: true, expense_delete: false,
      view_flow: true,
      transfer: true,
      close_shift: true
    },
    // 6. Advanced Reports (تقارير متقدمة)
    advanced_reports: {
      advanced_reports_access: true,
      daily_flow_report: true,
      sales_analysis_report: true,
      purchases_analysis_report: true
    },
    // 7. Installments (تقسيط)
    installments: {
      view_contracts: true, contract_new: true,
      pay_installment: true,
      due_overdue_installments: true
    }
  };

  function mergePerms(saved) {
    const merged = {};
    for (const section of Object.keys(defaultPermissions)) {
      merged[section] = { ...defaultPermissions[section], ...(saved && saved[section] ? saved[section] : {}) };
    }
    return merged;
  }

  try {
    const shop = await getShopProfile(shopSlug);
    if (shop && shop.user_permissions && Object.keys(shop.user_permissions).length > 0) {
      const merged = mergePerms(shop.user_permissions);
      localStorage.setItem(localKey, JSON.stringify(merged));
      return merged;
    }
  } catch (e) {
    console.error("Error fetching permissions from Supabase:", e);
  }

  // Fallback to localStorage
  const savedLocal = localStorage.getItem(localKey);
  if (savedLocal) {
    try {
      return mergePerms(JSON.parse(savedLocal));
    } catch (err) {
      console.error("Error parsing local perms:", err);
    }
  }

  return defaultPermissions;
}

// Save Granular User Permissions
async function saveShopUserPermissions(shopSlug, permissionsObj) {
  const localKey = `menuegy_user_perms_${shopSlug}`;
  localStorage.setItem(localKey, JSON.stringify(permissionsObj));

  if (!isDbConnected()) return true;
  try {
    const { error } = await window.supabaseDb
      .from("shops")
      .update({ user_permissions: permissionsObj })
      .eq("id", shopSlug);

    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error saving user permissions to Supabase:", e);
    return false;
  }
}

// Fetch System & POS Settings
async function getShopSystemSettings(shopSlug) {
  const localKey = `menuegy_sys_settings_${shopSlug}`;
  let defaultSettings = {
    // 1. General Settings (عام)
    general: {
      auto_deliver_sales: true,
      images_save_path: "/uploads/images/",
      invoice_print_copies: 1,
      lock_invoice_edit_before: "2000-01-01"
    },
    // 2. Custom Fields (حقول إضافية)
    custom_fields: {
      item_field1: "الماركة", item_field2: "الموديل", item_field3: "اسم المورد",
      account_field1: "المدينة", account_field2: "الدولة", account_field3: "التصنيف الفرعي",
      invoice_field1: "اسم المستلم", invoice_field2: "رقم السيارة", invoice_field3: "",
      invoice_calc_buy1: "تكلفة الشحن", invoice_calc_buy_val1: 0,
      invoice_calc_sell1: "رسوم التوصيل", invoice_calc_sell_val1: 0,
      item_extra_label1: "اللون", item_extra_label2: "الكرتونة"
    },
    // 3. Taxes & E-Invoicing (الضرائب والفوترة)
    taxes_einvoicing: {
      tax_reg_number: "100-200-300",
      commercial_reg_number: "987654",
      vat_name1: "ضريبة القيمة المضافة", vat_pct1: 14, auto_add_sell1: true, auto_add_buy1: false,
      vat_name2: "ضريبة أرباح تجارية", vat_pct2: 1, auto_add_sell2: false, auto_add_buy2: false,
      einvoicing_active: true,
      einvoice_qr: true
    },
    // 4. Security & Passwords (كلمات السر)
    security: {
      backup_protect_pass: "menu123",
      restricted_user_pass: "super999"
    },
    // 5. Scale Barcode & Other (ميزان الباركود وخيارات أخرى)
    scale_barcode: {
      enable_scale_barcode: true,
      scale_prefix: "00",
      total_barcode_digits: 13,
      item_code_digits: 5,
      weight_digits: 5
    },
    // 6. Restaurant Setup (إعداد المطعم وطابعات المطبخ)
    restaurant_setup: {
      enable_restaurant_mode: true,
      printers: [
        { id: 1, printer_name: "طابعة المطبخ الرئيسي", filter_field: "القسم", filter_value: "اللحوم والدواجن", template: "نموذج تجهيز المطبخ" },
        { id: 2, printer_name: "طابعة المشويات والأسماك", filter_field: "القسم", filter_value: "الأسماك والمدخن", template: "نموذج تجهيز المشويات" },
        { id: 3, printer_name: "طابعة المخبوزات", filter_field: "القسم", filter_value: "المخبوزات والعجائن", template: "نموذج المعجنات" },
        { id: 4, printer_name: "طابعة المشروبات والبار", filter_field: "القسم", filter_value: "المشروبات الطبيعية", template: "نموذج الكافيه والبار" }
      ]
    }
  };

  try {
    const shop = await getShopProfile(shopSlug);
    if (shop && shop.system_settings && Object.keys(shop.system_settings).length > 0) {
      localStorage.setItem(localKey, JSON.stringify(shop.system_settings));
      return { ...defaultSettings, ...shop.system_settings };
    }
  } catch (e) {
    console.error("Error fetching system settings from Supabase:", e);
  }

  // Fallback to localStorage
  const savedLocal = localStorage.getItem(localKey);
  if (savedLocal) {
    try {
      return { ...defaultSettings, ...JSON.parse(savedLocal) };
    } catch (err) {
      console.error("Error parsing local sys settings:", err);
    }
  }

  return defaultSettings;
}

// Save System & POS Settings
async function saveShopSystemSettings(shopSlug, settingsObj) {
  const localKey = `menuegy_sys_settings_${shopSlug}`;
  localStorage.setItem(localKey, JSON.stringify(settingsObj));

  if (!isDbConnected()) return true;
  try {
    const { error } = await window.supabaseDb
      .from("shops")
      .update({ system_settings: settingsObj })
      .eq("id", shopSlug);

    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error saving system settings to Supabase:", e);
    return false;
  }
}

// ==========================================
// TREASURY & SHIFTS MODULE (الخزينة والورديات)
// ==========================================

async function addTreasuryTransaction(shopId, type, amount, category, description, userId) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("treasury_transactions")
      .insert([{
        shop_id: shopId,
        type: type,
        amount: parseFloat(amount),
        category: category,
        description: description,
        user_id: userId
      }]);
    
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error adding treasury transaction:", e);
    return false;
  }
}

async function getTreasuryTransactions(shopId, limit = 100) {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("treasury_transactions")
      .select("*")
      .eq("shop_id", shopId)
      .order("created_at", { ascending: false })
      .limit(limit);
      
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Error fetching treasury transactions:", e);
    return [];
  }
}

async function getTreasuryBalanceSinceLastShift(shopId) {
  // Simplification for now: get all transactions. 
  // In a full implementation, you'd filter by shift_id or time after last shift.
  if (!isDbConnected()) return 0;
  try {
    const { data, error } = await window.supabaseDb
      .from("treasury_transactions")
      .select("type, amount")
      .eq("shop_id", shopId);
      
    if (error) throw error;
    
    let balance = 0;
    if (data) {
      data.forEach(t => {
        if (t.type === "income") balance += parseFloat(t.amount);
        else if (t.type === "expense") balance -= parseFloat(t.amount);
      });
    }
    return balance;
  } catch (e) {
    console.error("Error calculating treasury balance:", e);
    return 0;
  }
}

async function closeCurrentShift(shopId, userId, expectedAmount, actualAmount, floatAmount) {
  if (!isDbConnected()) return false;
  try {
    const expectedNum = parseFloat(expectedAmount) || 0;
    const actualNum = parseFloat(actualAmount) || 0;
    const floatNum = parseFloat(floatAmount) || 0;
    const variance = actualNum - expectedNum;

    // 1. Record the shift closing
    const { error: shiftError } = await window.supabaseDb
      .from("shifts")
      .insert([{
        shop_id: shopId,
        user_id: userId,
        starting_balance: floatNum,
        end_time: new Date().toISOString(),
        expected_amount: expectedNum,
        actual_amount: actualNum,
        variance: variance,
        status: 'closed'
      }]);
      
    if (shiftError) throw shiftError;
    
    // 2. Zero out the previous drawer cleanly regardless of variance:
    // Record delivered cash, then settle any shortage/surplus variance so the new shift starts strictly at floatNum
    if (actualNum > 0) {
      const ok1 = await addTreasuryTransaction(shopId, 'expense', actualNum, 'إقفال وردية وتسليم نقدية', `تسليم نقدية الوردية من ${userId}`, userId);
      if (!ok1) throw new Error("Failed to log shift cash handover");
    }

    if (variance < 0) {
      const okVar = await addTreasuryTransaction(shopId, 'expense', Math.abs(variance), 'تسوية عجز وردية', `تسوية عجز نقدي عند إقفال الوردية بواسطة ${userId}`, userId);
      if (!okVar) throw new Error("Failed to log shift shortage settlement");
    } else if (variance > 0) {
      const okVar = await addTreasuryTransaction(shopId, 'income', variance, 'تسوية زيادة وردية', `تسوية زيادة نقدية عند إقفال الوردية بواسطة ${userId}`, userId);
      if (!okVar) throw new Error("Failed to log shift surplus settlement");
      // Also pull out the surplus cash along with actualNum if it was physically handed over
      const okSurplusOut = await addTreasuryTransaction(shopId, 'expense', variance, 'تسليم زيادة وردية', `تسليم فائض عد الدرج مع عهدة ${userId}`, userId);
      if (!okSurplusOut) throw new Error("Failed to log shift surplus handover");
    }
    
    // 3. Add the float amount for the next shift if > 0
    if (floatNum > 0) {
      const okFloat = await addTreasuryTransaction(shopId, 'income', floatNum, 'رصيد افتتاحي', `فكة متبقية في الدرج للوردية الجديدة`, userId);
      if (!okFloat) throw new Error("Failed to log next shift opening float");
    }

    return true;
  } catch (e) {
    console.error("Error closing shift:", e);
    return false;
  }
}

// ==========================================
// INVOICES & REPORTS MODULE (الفواتير والتقارير)
// ==========================================

async function saveInvoiceData(invoiceHeader, invoiceItems) {
  if (!isDbConnected()) return false;
  try {
    // 1. Save Header
    const { data: headerData, error: headerError } = await window.supabaseDb
      .from("invoices")
      .insert([invoiceHeader])
      .select();
      
    if (headerError) throw headerError;
    
    if (headerData && headerData.length > 0) {
      const invoiceId = headerData[0].id;
      
      // 2. Prepare items with invoice_id
      const itemsToInsert = invoiceItems.map(item => ({
        invoice_id: invoiceId,
        product_id: item.product_id,
        product_name: item.product_name,
        qty: item.qty,
        cost_price: item.cost_price || 0,
        sale_price: item.sale_price,
        total_price: item.total_price
      }));
      
      // 3. Save Items
      if (itemsToInsert.length > 0) {
        const { error: itemsError } = await window.supabaseDb
          .from("invoice_items")
          .insert(itemsToInsert);
          
        if (itemsError) throw itemsError;
      }
    }
    
    return true;
  } catch (e) {
    console.error("Error saving invoice:", e);
    return false;
  }
}

async function getAdvancedReportsData(shopId, period = 'today') {
  if (!isDbConnected()) return null;
  try {
    // Build time filter
    const now = new Date();
    let startDate = new Date();
    
    if (period === 'today') {
      startDate.setHours(0,0,0,0);
    } else if (period === 'week') {
      const day = startDate.getDay();
      const diff = startDate.getDate() - day + (day == 0 ? -6:1); // adjust when day is sunday
      startDate = new Date(startDate.setDate(diff));
      startDate.setHours(0,0,0,0);
    } else if (period === 'month') {
      startDate.setDate(1);
      startDate.setHours(0,0,0,0);
    } else if (period === 'all') {
      startDate = new Date('2000-01-01');
    }
    
    // Fetch Invoices
    const { data: invoices, error: invError } = await window.supabaseDb
      .from("invoices")
      .select(`
        id, created_at, type, subtotal, discount, vat, final_total,
        invoice_items (
          qty, cost_price, sale_price, total_price, product_name
        )
      `)
      .eq("shop_id", shopId)
      .eq("type", "sales")
      .gte("created_at", startDate.toISOString());
      
    if (invError) throw invError;
    
    let totalSales = 0; // Net sales excluding VAT
    let totalCost = 0;
    let totalProfit = 0;
    let invoicesCount = invoices ? invoices.length : 0;
    let topProducts = {};
    
    if (invoices) {
      invoices.forEach(inv => {
        const finalVal = parseFloat(inv.final_total) || 0;
        const vatVal = parseFloat(inv.vat) || 0;
        totalSales += Math.max(0, finalVal - vatVal);
        if (inv.invoice_items) {
          inv.invoice_items.forEach(item => {
            const itemQty = parseFloat(item.qty) || 0;
            const itemCost = (parseFloat(item.cost_price) || 0) * itemQty;
            const itemSale = parseFloat(item.total_price) || 0;
            
            totalCost += itemCost;
            
            // Collect top products
            if (!topProducts[item.product_name]) {
              topProducts[item.product_name] = { qty: 0, revenue: 0 };
            }
            topProducts[item.product_name].qty += itemQty;
            topProducts[item.product_name].revenue += itemSale;
          });
        }
      });
    }
    
    totalProfit = totalSales - totalCost;
    
    // Sort top products
    const sortedProducts = Object.entries(topProducts)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 10);
      
    return {
      totalSales,
      totalCost,
      totalProfit,
      invoicesCount,
      sortedProducts
    };
    
  } catch (e) {
    console.error("Error fetching reports:", e);
    return null;
  }
}

// ==========================================
// E-WALLETS & MONEY TRANSFERS LOGIC
// ==========================================

async function getEWallets(shopId) {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("e_wallets")
      .select("*")
      .eq("shop_id", shopId)
      .order("created_at", { ascending: true });
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Error fetching e_wallets:", e);
    return [];
  }
}

async function addEWallet(shopId, name, network, initialBalance) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("e_wallets")
      .insert([{
        shop_id: shopId,
        wallet_name: name,
        network: network,
        electronic_balance: initialBalance
      }]);
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error adding e_wallet:", e);
    return false;
  }
}

async function updateEWalletBalance(walletId, amountChange) {
  if (!isDbConnected()) return false;
  try {
    const { data: wallet, error: fetchErr } = await window.supabaseDb
      .from("e_wallets")
      .select("electronic_balance")
      .eq("id", walletId)
      .single();
    if (fetchErr) throw fetchErr;
    
    let newBalance = parseFloat(wallet.electronic_balance) + parseFloat(amountChange);
    
    const { error: updateErr } = await window.supabaseDb
      .from("e_wallets")
      .update({ electronic_balance: newBalance })
      .eq("id", walletId);
      
    if (updateErr) throw updateErr;
    return true;
  } catch (e) {
    console.error("Error updating wallet balance:", e);
    return false;
  }
}

async function processMoneyTransfer(transferData) {
  if (!isDbConnected()) return false;
  try {
    const amount = parseFloat(transferData.amount) || 0;
    const balanceDelta = transferData.type === "send" ? -amount : amount;

    // 1. Check current wallet balance & update it atomically enough for client-side flow
    const { data: wallet, error: fetchErr } = await window.supabaseDb
      .from("e_wallets")
      .select("electronic_balance")
      .eq("id", transferData.wallet_id)
      .single();
    if (fetchErr) throw fetchErr;

    const currentBal = parseFloat(wallet.electronic_balance) || 0;
    if (transferData.type === "send" && currentBal < amount) {
      throw new Error("Insufficient electronic wallet balance");
    }

    const updatedBal = currentBal + balanceDelta;
    const { error: balErr } = await window.supabaseDb
      .from("e_wallets")
      .update({ electronic_balance: updatedBal })
      .eq("id", transferData.wallet_id);
    if (balErr) throw balErr;

    // 2. Save Transfer Record
    const { error: insertError } = await window.supabaseDb
      .from("money_transfers")
      .insert([transferData]);
    if (insertError) {
      // Rollback wallet balance if transfer insert fails
      await window.supabaseDb
        .from("e_wallets")
        .update({ electronic_balance: currentBal })
        .eq("id", transferData.wallet_id);
      throw insertError;
    }
    return true;
  } catch (e) {
    console.error("Error processing transfer:", e);
    return false;
  }
}

async function getRecentMoneyTransfers(shopId, limit = 50) {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("money_transfers")
      .select(`
        *,
        e_wallets (
          wallet_name,
          network
        )
      `)
      .eq("shop_id", shopId)
      .order("created_at", { ascending: false })
      .limit(limit);
      
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Error fetching money transfers:", e);
    return [];
  }
}

// ==========================================
// CUSTOMERS & DEBTS LOGIC (إدارة العملاء والديون)
// ==========================================

async function getCustomers(shopId) {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("customers")
      .select("*")
      .eq("shop_id", shopId)
      .order("name", { ascending: true });
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Error fetching customers:", e);
    return [];
  }
}

async function addCustomer(shopId, name, phone, type, creditLimit) {
  if (!isDbConnected()) return false;
  try {
    const { error } = await window.supabaseDb
      .from("customers")
      .insert([{
        shop_id: shopId,
        name: name,
        phone: phone,
        customer_type: type,
        credit_limit: creditLimit,
        total_debt: 0
      }]);
    if (error) throw error;
    return true;
  } catch (e) {
    console.error("Error adding customer:", e);
    return false;
  }
}

async function getCustomerTransactions(customerId) {
  if (!isDbConnected()) return [];
  try {
    const { data, error } = await window.supabaseDb
      .from("customer_transactions")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Error fetching customer transactions:", e);
    return [];
  }
}

async function processCustomerPayment(shopId, customerId, amount, notes, userId) {
  if (!isDbConnected()) return false;
  try {
    // 1. Get current debt
    const { data: cust, error: fetchErr } = await window.supabaseDb
      .from("customers")
      .select("total_debt, name")
      .eq("id", customerId)
      .single();
    if (fetchErr) throw fetchErr;
    
    let newDebt = parseFloat(cust.total_debt) - parseFloat(amount);
    
    // 2. Update debt
    const { error: updateErr } = await window.supabaseDb
      .from("customers")
      .update({ total_debt: newDebt })
      .eq("id", customerId);
    if (updateErr) throw updateErr;
    
    // 3. Record Payment Transaction
    const { error: transErr } = await window.supabaseDb
      .from("customer_transactions")
      .insert([{
        shop_id: shopId,
        customer_id: customerId,
        type: 'payment',
        amount: amount,
        notes: notes || 'سداد دفعة نقدية',
        user_id: userId
      }]);
    if (transErr) throw transErr;
    
    return { success: true, customerName: cust.name };
  } catch (e) {
    console.error("Error processing customer payment:", e);
    return { success: false };
  }
}

async function processCustomerCharge(shopId, customerId, amount, referenceId, userId) {
  if (!isDbConnected()) return false;
  try {
    // 1. Get current debt
    const { data: cust, error: fetchErr } = await window.supabaseDb
      .from("customers")
      .select("total_debt, credit_limit")
      .eq("id", customerId)
      .single();
    if (fetchErr) throw fetchErr;
    
    let newDebt = parseFloat(cust.total_debt) + parseFloat(amount);
    
    // Check credit limit if > 0
    if (parseFloat(cust.credit_limit) > 0 && newDebt > parseFloat(cust.credit_limit)) {
      return { success: false, reason: "limit_exceeded" };
    }
    
    // 2. Update debt
    const { error: updateErr } = await window.supabaseDb
      .from("customers")
      .update({ total_debt: newDebt })
      .eq("id", customerId);
    if (updateErr) throw updateErr;
    
    // 3. Record Charge Transaction
    const { error: transErr } = await window.supabaseDb
      .from("customer_transactions")
      .insert([{
        shop_id: shopId,
        customer_id: customerId,
        type: 'charge',
        amount: amount,
        reference_id: referenceId,
        notes: 'سحب بضاعة آجل',
        user_id: userId
      }]);
    if (transErr) throw transErr;
    
    return { success: true };
  } catch (e) {
    console.error("Error processing customer charge:", e);
    return { success: false };
  }
}
