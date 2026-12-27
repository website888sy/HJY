# ARCHITECTURE.md — الخريطة التقنية لمشروع HJY LAB

> اقرأ `AGENTS.md` أولًا. هذا الملف يشرح **كيف يعمل الكود** وأين تجد كل مسؤولية.
> آخر تحديث: 2026-12-27 — الموقع: `main.css?v=22`, `main.js?v=32`, `sw.js hjy-site-v27` — ADMIN: `admin.js?v=50`, `admin-pro.css?v=4`, `admin/sw v52`.

---

## 1) نظرة عامة

```text
GitHub Pages (static)
  ├─ index.html  ← SPA عربي RTL
  ├─ css/main.css
  ├─ js/main.js
  ├─ sw.js + manifest.json (PWA)
  ├─ data/                   إعدادات عامة (CSV/TXT/JSON)
  ├─ data-csv/               منتجات (CSV متعددة + files.txt)
  ├─ photo/                  صور المنتجات + files.txt
  ├─ about/ , QA/            محتوى نصي
  └─ customer_photo/ , photo-stouk/

جهاز المستخدم المحلي
  ├─ admin/server.py         خادم محلي 127.0.0.1:8333
  ├─ admin/index.html        لوحة الإدارة الرئيسية
  ├─ admin/site.html         إدارة صفحات الموقع
  ├─ admin/js/admin.js       منطق ADMIN الأساسي
  ├─ admin/js/admin-photo-utils.js  وحدة الصور (مستخرجة)
  ├─ admin/js/admin-pro.js   طبقة التفاعل/اللمسات
  ├─ admin/css/admin.css + admin-pro.css
  ├─ admin/js/vendor/        Tailwind Play + PapaParse محليًا
  └─ LocalSync + drafts      تعديلات محلية تُنشر عبر «نشر التعديلات»

GitHub
  ├─ main branch (website888sy/HJY)
  ├─ GitHub Pages build
  ├─ GitHub Actions: تحديث data/usd-rate.json مرتين يوميًا
  └─ GitHub API: القراءة/النشر (Token محلي في admin/github-settings.json)
```

**لا يوجد backend للبيانات**: الموقع يقرأ ملفات ثابتة. الطلبات تُنسخ/تُرسل عبر واتساب/تيليغرام/النسخ كما في الكود.

---

## 2) الموقع العام (`index.html` + `css/main.css` + `js/main.js`)

### 2.1 التوجيه (Routing)
- SPA يعتمد على الهاش (`location.hash`) و`applyHashRoute()`.
- المسارات الأساسية: `home`, `shop`, `shop&cat=...`, `product=CODE`, `checkout`, `info=...`, `qa`, `orders`.
- `setHash()` / `setShopHashWithCategory()` تغيّر الهاش، و`hashchange` يعيد الرسم.
- بعض قيم `info` تُحوَّل إلى slug (مثل `فروع مسارات` → `masarat-branches`، `فروع الشحن` → `shipping-branches`، `آخر الأخبار` → `latest-news`، `عروض جديد` → `new-offer`) وتُفك عبر خريطة `hjyHashValue("info", ...)`.
- **الشريط العلوي:** بجانب `catHomeBtn` و`catAllBtn` يوجد `catNewsBtn` («آخر الأخبار») و`catOfferBtn` («عروض جديد») يفتحان `info=آخر الأخبار` / `info=عروض جديد` كصفحتين مستقلتين داخل `infoView`، بينما يبقى المحتوى ظاهرًا أسفل الرئيسية (`#newOfferSection` / `#whatNewSection`). زر الرجوع في هاتين الصفحتين يعود إلى الرئيسية عبر `state.infoReturnHash`.

### 2.2 الإقلاع (Boot) — `loadProducts(fxPromise)`
1. `index.html` يحمّل `main.js` في نهاية الصفحة.
2. في نهاية `main.js`:
   - يبدأ `loadFxRate()` (سعر الصرف) بالتوازي.
   - يبدأ `loadProducts(fxPromise)`.
   - يبدأ `loadAboutIndex()`, `loadQaIndex()`, `loadPromoText()`.
3. داخل `loadProducts`:
   - يبدأ `loadCategorization()` (categories.csv + SubcategoriesA/B بالتوازي).
   - يبدأ `loadPhotoIndex()` (فهرس الصور؛ Promise مشترك).
   - `resolveDataFiles()`: manifest + GitHub listing (بسقف 1.2 ثانية لقائمة API).
   - جلب كل ملفات CSV بالتوازي عبر `Promise.all`.
   - تحليل CSV وبناء `state.allProducts` بعد انتظار الفئات.
   - انتظار `photoPromise` + `fxPromise` قبل أول رسم.
   - `renderHome()`, `applyHashRoute()`, إخفاء شاشة الإقلاع.

### 2.3 مصادر البيانات

| المسار | الغرض |
|---|---|
| `data-csv/files.txt` | فهرس ملفات المنتجات (سطر لكل ملف) |
| `photo/thumbs.txt` | فهرس الصور المصغرة للبطاقات (`photo/thumbs/thumb_<CODE>.webp`)، يُنتج عبر `tools/generate_photo_thumbs.py` |
| `data-csv/*.csv` | منتجات: أعمدة متوقعة `code;name;about1;about2;price;photo;dis` (الفاصل يحدده `parseCsvText`) |
| `data/categories.csv` | أعمدة ثابتة: `منتهي كمية`, `رائج`, `صفحة رئيسية`, `غير متوفر`, `قريباً`, `توصية مسبقاً` + أعمدة فئات مخصصة |
| `data/soon_dates.csv` | تواريخ وصول المنتجات «قريباً» (`CODE;DATE`) — يُدار من محرر المنتج في ADMIN |
| `data/preorder.csv` | بطاقات «توصية مسبقاً» المستقلة: `CODE;AIR;SEA;MIN_QTY;QTY_NOTE;TIERS` — الأسعار بالدولار، `TIERS` بصيغة `qty:air:sea\|qty:air:sea` — تُدار من `PreorderManager` في ADMIN |
| `data/SubcategoriesA.csv` | الفئات الرئيسية → الفئات الفرعية |
| `data/SubcategoriesB.csv` | الفئات الفرعية → أكواد المنتجات |
| `data/home.txt` | أكواد المنتجات الرئيسية (بالترتيب) |
| `data/promo.txt`, `what_new.txt`, `new_offer.txt` | نصوص العرض/الجديد |
| `data/governorates.csv`, `carriers.csv`, `branches.csv` | بيانات الشحن |
| `data/usd-rate.json` | سعر صرف USD/SYP (محدّث عبر GitHub Actions) |
| `data/about_files.txt`, `data/qa_files.txt` | فهارس ملفات `about/` و`QA/` |
| `photo/files.txt` | فهرس صور المنتجات |
| `data-csv/hot-price.csv`, `out_products.csv` | ملفات قديمة/مساندة (راجع الكود قبل الاعتماد عليها) |

### 2.4 السعر والعملة
- `loadFxRate()` يقرأ `data/usd-rate.json` (مهلة 5 ثوانٍ، ثم `FX_FALLBACK_RATE` = 153).
- `effectiveFxRate()` = `state.fxRate` أو fallback.
- `toSyp(usd)` = `Math.round(usd * rate)`.
- `sypText(usd)` و`sypRangeText(low, high)` هما المسؤولان عن عرض السعر.
- `productPriceInfo(p)`:
  - للمنتج العادي: `high` = سعر qty=1 (بعد قواعد `dis` إن وجدت)، `low` = أقل سعر بعد تطبيق أفضل قاعدة كمية.
  - لبطاقة «توصية مسبقاً»: `high` = أعلى سعر أساسي (الجوي أساسًا)، `low` = أقل سعر بين الجوي/البحري وجدول الكميات (أفضل خصم كمية)؛ `hasRange`/`text` عبر `sypRangeText` أو `sypText`.
  - إن وُجد نطاق حقيقي → `sypRangeText(low, high)`، وإلا `sypText(high)`.
- **حالات المنتج:** `loadCategorization` يقرأ أعمدة `منتهي كمية`/`غير متوفر`/`قريباً` إلى مجموعات (`outSet`, `unavailableSet`, `soonSet`) ويقرأ `soon_dates.csv` إلى `soonDates` (مفتاح lowercase). `loadProducts` يضبط `isUnavailable`, `isSoon`, `isOut`, `arrivalDate` مع أولوية: غير متوفر > قريباً > منتهي كمية.
- **الترتيب:** `productStatusRank` / `sortProductsByStatus`: متوفر/قريباً (1) ← منتهي كمية (2) ← غير متوفر (3). أُزيلت أولوية «قريباً» (لم تعد rank 0) ليظهر ترتيبًا طبيعيًا حسب البحث/الترتيب.
  - نتائج البحث والمتجر (ALL): تُظهر الكل مع الترتيب أعلاه (غير متوفر في الآخر).
  - صفحات الفئات (CAT/SUB/HOT/FAVORITES): تستبعد «غير متوفر»؛ صفحة CAT تستبعده أيضًا في `renderCategoryPage`. بطاقات «توصية مسبقاً» (بكود افتراضي `PRE-<CODE>`) لا تنتمي لأي فئة أخرى ولا تظهر في صفحات CAT/SUB/HOT/OUT، وتظهر في فئة `PREORDER` ونتائج المتجر/البحث.
  - «قريباً» له زر فئة جانبي `SOON` (`.pill-soon`) وصفحة `#shop&cat=SOON` مرتبة بالتاريخ.
  - الرئيسية تستبعد «غير متوفر» (ولا تتضمن بطاقات «توصية مسبقاً» إلا إذا أُضيف كودها الأصلي للرئيسية).
  - `computeSuggestedProducts` يستبعد `isOut` و`isUnavailable` و`isPreorder`، و`addToCart`/`loadCart` يمنعان out/unavailable/soon.
- **الوصف التلقائي لغير متوفر:** `UNAVAILABLE_ABOUT_TEXT` يظهر كأول فقرة داخل تفاصيل المنتج (`.unavailable-notice`) قبل about1/about2 الأصليين.
- **توصية مسبقاً (الموقع):**
  - `loadCategorization` يجلب `data/preorder.csv` بالتوازي مع `categories.csv`/`soon_dates.csv`، يبني `preorderMap` (مفتاح lowercase) و`preorderSet` من العمود الثابت «توصية مسبقاً».
  - `loadProducts` يبني لكل منتج مطابق نسخة مستقلة: `code = "PRE-<CODE>"`, `displayCode`, `preorderParentCode`, `isPreorder: true`, `preorder` (AIR/SEA/MIN_QTY/QTY_NOTE/TIERS)، مع تجاهل حالات المخزون الأصلية.
  - helpers: `preorderMinQty`, `preorderTierPrice` (أكبر كمية ≤ المطلوبة)، `preorderPriceRange`, `preorderMethodLabel`.
  - `applyFilters`: حالة `PREORDER` تصفي `p.isPreorder`؛ البحث العام يبقي الكل.
  - `renderCard`: `.card.is-preorder` + شارة `.preorder-badge` + `.preorder-meta` (أقل كمية + ملاحظة الكمية)، زر «اختر الشحن» يفتح التفاصيل؛ الصور تُبنى من `preorderParentCode`.
  - `renderProductDetails`: نص `PREORDER_ABOUT_TEXT` كأول فقرة (`.preorder-notice`) قبل about1/about2؛ `preorderPurchaseHtml` يعرض خيارَي الجوي/البحري، حقل الكمية (min = أقل كمية)، جدول الأسعار، تحديث السعر عبر `updatePreorderDetailsUI`، وزر `data-add-preorder`.
  - `addPreorderToCart(code, method, qty)` يتحقق من الشحن والكمية الدنيا ثم يضيف نسخة بسعر الشحن المختار؛ `cartKey(p)` للمنتج العادي = الكود lowercase، وللتوصية = `code|air|sea` حتى يفصل السطرين. `loadCart/saveCart` يحفظان `preorderShipping`؛ `setCartQty` يفرض أقل كمية مع toast؛ `unitPriceForQty` يطبق جدول الكميات على النسخة حسب `selectedShipping`.
  - السلة/الفاتورة تعرضان «الكود — شحن جوي/بحري» لتمييز السطر، دون نصوص «توصية مسبقاً» الطويلة؛ مشاركة المنتج تتضمن تفاصيل الشحن والكميات.
  - السلة/الطلبات: `historyEntry.items` تحفظ `preorderShipping` لإعادة الإضافة؛ `renderCart`/`renderCheckoutCartSummary` يستخدمان `cartKey(p)` في `data-remove/inc/dec/qty`.
- قواعد `dis`: صيغة النسبة `qty P = percent%` وصيغة السعر `qty +p = price` مع ملاحظات بين علامات تنصيص أو `--...--`.
- الأسعار في الموقع بالليرة السورية فقط؛ لا تُعرض USD في البطاقات.

### 2.5 البحث والفلاتر والعرض
- البحث عام من أي قسم (`buildSearchTokens` + مطابقة تقريبية).
- الفلتر `applyFilters()`:
  - `FAVORITES` → المفضلة.
  - `HOT` → `isHotCode(code)` (من `state.hotSet`).
  - `OUT` → `p.isOut` (من `state.outSet`).
  - `CAT:...` / `SUB:...` → الفئات.
- `SOON` → `p.isSoon` (مرتبة بالتاريخ)، `PREORDER` → `p.isPreorder` (بطاقات «توصية مسبقاً»).
- ترتيب النتائج: المتاح/قريباً/توصية مسبقاً (ترتيب طبيعي) ← منتهي كمية ← غير متوفر.
- `renderCard(p, eager)` هي دالة بطاقة المنتج (تُستخدم في الرئيسية والمتجر والأقسام والمفضلة).
  - تضيف `is-hot` إذا كان المنتج HOT، و`is-out` إذا كان `isOut`، مع `data-hot` و`data-out`.
  - زر الإضافة يكون معطلًا ونصه «منتهي الكمية» للمنتج غير المتوفر.
- `renderMiniProductCard(p)` بطاقات المنتجات المقترحة داخل صفحة المنتج؛ تدعم `is-out` أيضًا.
- أوضاع العرض: `default`, `grid`, `compact`, `brief`, `list` (عبر `state.viewMode`).

### 2.6 تنسيقات الحالة (Design Tokens)
في `:root` داخل `css/main.css`:
- `--royal-gold: #c9a227` / `--royal-gold-bright: #d4af37` / `--royal-gold-deep: #6b4e00` / `--royal-gold-soft: #fffbeb`: للعروض المغرية (ذهب ملكي غير برتقالي).
- `--fav-red: #c62828` / `--fav-red-deep: #9f1c1c` / `--fav-red-soft: #fdecec`: للمفضلة.
- `--out-stock-gray: #9ca3af`: حدود المنتجات غير المتوفرة.
- `--preorder: #7c3aed` / `--preorder-deep: #5b21b6` / `--preorder-soft: #f5f3ff`: بطاقات وزر «توصية مسبقاً» (`.card.is-preorder`, `.preorder-badge`, `.pill-preorder`, `.preorder-notice`, `.preorder-purchase`, `.preorder-ship-option`, `.preorder-tiers`).
- `--primary`, `--primary-2`, `--primary-3`, `--danger`, `--success`, `--border`, `--muted`, `--shadow`, `--ring`.

قواعد الحالة الحالية:
- `.card.is-hot` / `.card[data-hot="true"]`: حدود `2px solid var(--royal-gold)`، **بدون box-shadow** (لا توهج).
- `.card.is-out`: حدود `1px solid var(--out-stock-gray)`، بدون توهج؛ تتغلب على `is-hot` عند اجتماعهما.
- `.hot-badge`: شارة «مميز» بلون ذهبي ملكي.
- `.pill.pill-hot` (عروض مغرية)، `.pill.pill-out` (منتهي كمية)، و`.pill.pill-fav` (مفضلة): تُطبَّق على أزرار الفئات في الشريط العلوي (إن وُجد) وقائمة الفئات الجانبية `#catsSidebarList`، بما في ذلك حالة `aria-pressed="true"`.
- `.fav-btn` (قلب المفضلة على البطاقات) و`.btn.btn-fav` (`#homeFavoritesBtn`): أحمر؛ حالة `aria-pressed="true"` للقلب خلفية حمراء وقلب أبيض.
- **محاذاة البطاقات:** `.grid:not([data-view="list"]) .card { grid-template-rows: auto 1fr; }`، و`.card-body` يصبح flex عموديًا، و`.prices { margin-top: auto; }` ثم `.actions` أسفله مباشرة؛ الاسم كامل بدون `line-clamp`/`...` (أُزيل القص من default وباقي الأوضاع) مع `min-height` أدنى للاسم. هذا يثبّت حقول الأسعار والأزرار أسفل كل بطاقة في الصف، وارتفاع البطاقة يتمدد حسب طول الاسم. وضع `list` يبقى بتخطيطه الأفقي.
- زر واتساب في الشريط العلوي: النص الظاهر «واتساب» فقط.

### 2.7 الشحن والفروع
- `loadShippingData()` يقرأ `governorates.csv`, `carriers.csv`, `branches.csv` (Promise واحد مشترك يمنع التحميل المزدوج).
- `branches.csv` فاصل `;`: `company;governorate;branch;note`.
- `carriers.csv`: `اسم الشركة` أو `اسم الشركة;ملاحظة عامة` (الشركات الحالية: مسارات، قدموس، العودة، المفتي).
- شركة **مسارات**: ملاحظتها العامة «يتوفر خدمة توصيل (ديلفري) بأجور بسيطة حسب حجم الطرد، ويوصل للمكان الذي تريده.»، ولها **47 فرعًا** في 17 مجموعة محافظة، مع العنوان والهاتف في `note` لكل فرع (أُضيف فرعا المنطقة الصناعية/جبلة والصنمين، وأُزيل التكرار «جبلة كراج قديم»).
- شركة **المفتي** (`ALMUFTI`): ملاحظتها العامة «شركة المفتي الدولية للشحن الدولي والداخلي (ALMUFTI)»، ولها 33 فرعًا في 15 محافظة/منطقة (دمشق، ريف دمشق، حلب، ريف حلب، حمص، طرطوس، ريف طرطوس، إدلب، ريف إدلب، درعا، ريف درعا، حماة، ريف حماة، لاذقية، ريف لاذقية)، والعنوان والهاتف داخل عمود `note` لكل فرع. (أُزيلت لاحقًا الفروع بلا ملاحظة/تفاصيل: كراج الراموسة، الكراج الشمالي، دوار الشعلة، الخراب.)
- ADMIN يدعم إضافة/تعديل/حذف الشركات والفروع وملاحظة عامة للشركة وملاحظة لكل فرع (`ShippingManager`).
- `renderCompanyBranchesPage(company)`:
  - `branchPageState.gov` يبدأ فارغًا (لا محافظة افتراضية).
  - `branchPageResultsHtml()`:
    - بدون اختيار وبدون بحث → رسالة اختيار المحافظة.
    - بحث بدون اختيار → نتائج من كل المحافظات.
    - `__ALL__` → كل المجموعات.
    - محافظة محددة → فروعها + محافظات أخرى (حسب البحث/الطي).
  - CSS الفروع في `css/main.css` (قسم COMPANY BRANCHES PAGE + BRANCH PAGE SEARCH).
- `shippingCompaniesList()`: يبني قائمة موحّدة من `state.carriers` + الشركات الموجودة في `state.branches`.
- `renderCompanyFooterLinks()`:
  - الفوتر يحتوي زرًا واحدًا فقط `#footerBranchesBtn` نصه «فروع الشحن» داخل العمود `#footerBranchesCol`.
  - الزر يفتح صفحة فهرس الشركات `info=فروع الشحن` (slug: `shipping-branches`).
  - يُخفى العمود إذا لا توجد شركات، ويُربط الزر مرة واحدة (`dataset.wired`).
- صفحة فهرس الشركات في `renderInfo(k === "فروع الشحن")`: تعرض بطاقات الشركات مع عدد الفروع والملاحظة، والضغط على شركة يفتح `info=فروع <الشركة>`.

### 2.8 الصور
- `loadPhotoIndex()` (Promise مشترك) يحمّل `photo/files.txt` (أو GitHub API عند الفشل) ويبني `photoIndexMap` (مفتاح lowercase للاسم بدون امتداد → مسارات).
- يحمّل أيضًا `photo/thumbs.txt` **بالتوازي** ويضيف مفاتيح `thumb_<CODE>` إلى `photoIndexMap`؛ لا تُضاف المصغرات إلى `photo/files.txt` حتى لا تتأثر مكتبة صور ADMIN.
- `buildPhotoCandidates(code, extraCodes, isThumb)`:
  - يجرّب `thumb_` أولًا عند `isThumb=true` ثم الاسم الأصلي (بطاقات المنتجات تستخدم `isThumb=true`؛ صفحة تفاصيل المنتج تستخدم `isThumb=false`).
  - يستخدم فهرس الصور أولًا؛ إن وُجد الفهرس فلا يخمّن مسارات مفقودة.
  - يضيف `-1` كصورة ثانوية.
  - الحد الأقصى 24 رابطًا.
- **توليد المصغرات:** `tools/generate_photo_thumbs.py` يقرأ المنتجات وصورها الأساسية، يولّد `photo/thumbs/thumb_<CODE>.webp` بحد أقصى 420×420 وجودة 72، ويكتب `photo/thumbs.txt`. المنتجات بلا صورة مصدر (حاليًا 4: `LDR01`, `EVE72-30`, `RX16`, `SB200-48-A`) تُستثنى وتظهر بالصورة البديلة.
- `window.__hjyImgFallback` يجرّب الروابط التالية عند فشل الصورة ثم يعرض `PLACEHOLDER_IMG`.

### 2.9 العناوين وSEO
- `updateOGMeta(p)` يضبط `document.title` و`og:*` و`twitter:*` و`meta description` لصفحة المنتج.
- `resetPageMeta()` يعيد كل ذلك للقيم الافتراضية عند الرئيسية/المتجر/الدفع/المعلومات/الأسئلة/الطلبات وعند بداية عرض المنتج؛ لذلك لا يبقى عنوان المنتج بعد الرجوع.
- إعداد viewport هو `width=device-width, initial-scale=1.0` (بدون تعطيل التكبير)، وحقول الإدخال الديناميكية تحمل `aria-label`.

### 2.10 الطلب والفاتورة
- السلة في `state.cart` (localStorage).
- `buildInvoiceText(details)` يبني نص الفاتورة/الطلب.
- **لا يوجد سطر دفع** في الفاتورة، ولا `payCurrency` (أُزيل 2026-12-26).
- رابط الخريطة يُضاف فقط إذا ضغط العميل «ارسل موقعي» (GPS) وبصيغة `https://www.google.com/maps?q=lat,lng`.
  - بعد نجاح تحديد الموقع يظهر حقل `#gpsLinkInput` (readonly) داخل `#gpsLinkWrap` ويحتوي الرابط، مع زر `#copyGpsLinkBtn` للنسخ.
  - `resetGpsLinkUi()` يخفي الحقل ويمسح الرابط عند حذف بيانات العميل أو نجاح الطلب.
- إرسال الطلب يعتمد على واتساب/النسخ/التخزين المحلي حسب التدفق الحالي في `js/main.js`.

### 2.11 Service Worker (`sw.js`)
- `VERSION = "hjy-site-v27"`.
- `STATIC_CACHE` و`PHOTO_CACHE` مشتقان من الإصدار.
- استراتيجية الطلبات:
  - **Navigation:** network-first مع مهلة 1.8 ثانية ثم cached `index.html` وتحديث بالخلفية.
  - **JS/CSS:** stale-while-revalidate (cached فورًا + تحديث بالخلفية) مع الاعتماد على `?v=` في HTML.
  - **الصور/الأصول الثابتة:** cache-first؛ تُجلب من الشبكة فقط عند عدم وجودها.
- `index.html` يستدعي `serviceWorker.register('sw.js')` عند `load`.

---

## 3) لوحة الإدارة (`admin/`) — لا تُعدّل إلا بطلب

- **الخادم:** `admin/server.py` على `127.0.0.1:8333`؛ يخدم الملفات المحلية ونقاط النهاية المحلية (منها إعدادات GitHub وسعر الصرف).
- **الصفحات:** `admin/index.html` (المنتجات/الأقسام/الشحن/الصور/الإعدادات)، `admin/site.html` (صفحات الموقع).
- **الخط:** `admin/css/admin-pro.css` يعرّف `@font-face` لـ `IOS 15 Heavy` من `../../ios-15-heavy.ttf` ويطبقه على `body` والأزرار والحقول؛ الصفحتان تعملان preload للملف.
- **حالات المنتج في ADMIN:**
  - أعمدة الفئات الثابتة: `منتهي كمية`, `رائج`, `صفحة رئيسية`, `غير متوفر`, `قريباً`, `توصية مسبقاً`.
  - محرر المنتج: `cat_out`, `cat_unavailable`, `cat_soon` (حصرية عبر `Products.onStatusCheckboxChange`)، و`f_arrival` (تاريخ الوصول) يظهر فقط عند تفعيل «قريباً». عند الحفظ تُحفظ عضوية «توصية مسبقاً» دون تغيير، وإذا تغيّر كود المنتج يُنقل سطر `preorder.csv` للكود الجديد.
  - جدول المنتجات: `renderTable` يرتب صفوف «غير متوفر» في آخر الجدول تلقائيًا (عرض فقط، ترتيب CSV لا يتغير)، ويعرض شارات للحالات بما فيها شارة «توصية مسبقاً» البنفسجية.
  - تواريخ الوصول: `App.soonDates` + `App.soonDatesDirty` + `buildSoonDatesCsv()`؛ تُحفظ كمسودة `data/soon_dates.csv` وتُنشر مع بقية المسودات.
  - زر التوفير السريع `toggleStock` يخص «منتهي كمية» فقط، وعند تفعيله يزيل المنتج من «غير متوفر» و«قريباً» ويحذف تاريخ وصوله.
- **توصية مسبقاً في ADMIN (`PreorderManager`):**
  - زر جانبي «توصية مسبقاً (شحن جوي/بحري)» يفتح `#preorderModal` (صفحة مستقلة داخل اللوحة)؛ النموذج يختار منتجًا موجودًا من `App.globalIndex` عبر `datalist` (250 منتجًا)، ويُدخل سعر الجوي $، سعر البحري $، أقل كمية، ملاحظة كمية، وجدول صفوف (كمية/جوي/بحري).
  - `App.loadPreorder()`/`buildPreorderCsv()`/`preorderDirty` تتعامل مع `data/preorder.csv` بالمسودات؛ إضافة/حذف البطاقة تحدّث أيضًا العمود الثابت «توصية مسبقاً» في `data/categories.csv` وتضبط `categoriesDirty`.
  - الحذف/النسخ/تعديل المنتج تنظّف أو تنقل `preorder` تلقائيًا؛ التصنيف الجماعي بوضع «استبدال» لا يمس عضوية «توصية مسبقاً».
  - عند النشر تُرفع `data/preorder.csv` مع بقية المسودات، ثم يُعاد تحميلها؛ `LocalSync.syncAll` يكتبها محليًا.
- **الوحدات:**
  - `admin/js/admin.js` — المنطق الرئيسي (كبير؛ قيد التقسيم التدريجي).
  - `admin/js/admin-photo-utils.js` — `genPhotoCandidates`، معاينة الصور المعلّقة، fallback.
  - `admin/js/admin-pro.js` + `admin/css/admin-pro.css` — طبقة الشكل Soft Pro والتفاعلات.
  - `admin/css/admin.css` — تنسيقات قديمة تُحمّل أولًا.
  - `admin/js/vendor/tailwind-play.min.js` + `papaparse.min.js` — مكتبات محلية.
- **المسودات والنشر:**
  - كل تعديل يُحفظ محليًا (LocalSync/drafts) ويظهر كـ «تعديلات غير منشورة».
  - لا يُرفع لـ GitHub إلا بزر «نشر التعديلات».
  - تعدد النوافذ محمي عبر `BroadcastChannel('hjy_admin_publish')`.
- **الصور:** `genPhotoCandidates` في `admin-photo-utils.js` محدود بـ 24 رابطًا ويعتمد على `App.photoIndexMap`. `GH.regenerateManifests()` يستبعد `photo/thumbs/` و`photo/thumbs.txt` من `photo/files.txt` حتى لا تتلوث مكتبة الصور بالمصغرات.
- **الكاش:** `admin/sw.js` يحمل `CACHE_NAME = 'hjy-admin-cache-v53'`؛ يجب رفعه عند تغيير أصول ADMIN.
- **الفحص:** `admin/check_data.py` يتحقق من فهارس المنتجات/الصور/about/QA/الأيقونات.

---

## 4) النشر (Deployment)

- **GitHub Pages** يبني من `main`؛ التحقق عبر:
  `GET /repos/website888sy/HJY/pages/builds/latest` (يتطلب Token).
- **GitHub Actions:** `.github/workflows/update-usd-rate.yml` يشغّل `sy-api/update_rate.py` مرتين يوميًا ويحدّث `data/usd-rate.json`. يستخدم `secrets.SPTODAY_API_KEY`.
- **نشر الكود من وكيل:** عبر GitHub Contents API بملفات محددة فقط، مع `sha` الحالي للتحديث، ثم انتظار `built`.
- **ملفات لا تُرفع:** `admin/github-settings.json`, `token-github.txt`, `admin/venv/**`, `admin/.runtime/**`, ومجلدات النسخ الاحتياطية غير المطلوبة.

---

## 5) التوثيق

| الملف | الدور |
|---|---|
| `AGENTS.md` | عقد الوكلاء: القواعد، البروتوكول، قائمة الإنجاز |
| `docs/ARCHITECTURE.md` | هذا الملف: الخريطة التقنية وتدفق البيانات |
| `PROJECT_LOG.md` | سجل القرارات والتعديلات التاريخي (أحدث مدخل في الأعلى) |
| `README.md` | نظرة عامة بشرية + التشغيل السريع + روابط التوثيق |

عند أي تعديل مستقبلي: حدّث `PROJECT_LOG.md` أولًا، ثم `README.md`/`ARCHITECTURE.md` عند الحاجة.

---

## 6) قيود وديون تقنية معروفة

- `js/main.js` ملف كبير (Monolith) — التقسيم التدريجي ممكن لكنه يحتاج اختبارًا دقيقًا.
- `admin/js/admin.js` كبير أيضًا؛ بدأ فصله (`admin-photo-utils.js`, `admin-pro.js`).
- صور المنتجات: تستخدم البطاقات `photo/thumbs/` (245 صورة) بينما تستخدم التفاصيل الصور الكاملة.
- Google Analytics خارجي (async) وأداء أول زيارة يتأثر بشبكة العميل.
- لا يوجد Git محلي؛ التتبع يعتمد على GitHub + سجلات المشروع.
- بعض ملاحظات `README`/`PROJECT_LOG` القديمة تاريخية وقد لا تعكس الحالة الحالية؛ **الأحدث في الأعلى هو المرجع**.
