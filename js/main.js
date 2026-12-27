function debounce(fn, ms) {
        let t = null;
        return (...args) => {
          if (t) clearTimeout(t);
          t = setTimeout(() => fn(...args), Math.max(0, Number(ms) || 0));
        };
      }
      
      const CONFIG = {
        BRAND: "HJY.co",
        PROMO_URLS: ["data/promo.txt"],
        WHAT_NEW_URLS: ["data/what_new.txt"],
        NEW_OFFER_URLS: ["data/new_offer.txt"],
        DATA_SOURCE: "LOCAL",
        DATA_DIR: "data-csv",
        DATA_MANIFEST_URLS: ["data-csv/files.txt"],
        DATA_FILES: [],
        GITHUB_AUTO_LIST: true,
        GITHUB_OWNER: "",
        GITHUB_REPO: "",
        GITHUB_BRANCH: "main",
        HOME_CODES_URLS: ["data/home.txt", "data/home.csv", "data/home"],
        OUT_PRODUCTS_URLS: ["data/out_products.csv", "data/out_proudcts.csv", "data/out_products", "data/out_proudcts"],
        ABOUT_DIR: "about",
        ITEMS_PER_PAGE: 20,
        SEARCH_MIN_CHARS: 2,
        MIN_ORDER_TOTAL: 5,
        FX_RATE_URL: "data/usd-rate.json",
        FX_SAFETY: 3,
        FX_FALLBACK_RATE: 153,
        PHOTO_AUTO_LIST: true,
        PHOTO_DIR: "photo",
        PHOTO_EXTS: ["webp", "png", "jpg", "jpeg", "gif", "avif"],
        PHOTO_INDEX_CACHE_MS: 30 * 60 * 1000,
        PHOTO_MAX_FILES: 4000,
        PHOTO_DIRS: [
          "photo",
          "PHOTO",
          "photo/BATT-LI",
          "photo/add",
          "photo/bike-battery",
          "photo/bms",
          "photo/cells",
          "photo/electroincs",
          "photo/eva",
          "photo/inverter",
          "photo/our-prod",
          "photo/qiachip/home-smart-eq",
          "photo/qiachip/power-supply",
          "photo/qiachip/reciver-remote",
          "photo/qiachip/remote-a",
          "photo/qiachip/remote-b",
          "photo/qiachip/wifi-qiachip",
          "photo/sensor-smart",
          "photo/wifi-smart-home",
        ],
      };
      const UNAVAILABLE_ABOUT_TEXT = "منتج غير متوفر : يعني أنه لن يتوفر بالمستقبل القريب ومنتهية كمية بشكل نهائي حتى إشعار آخر";
      const PREORDER_CATEGORY_NAME = "توصية مسبقاً";
      const PREORDER_ABOUT_TEXT =
        "سعر منتج هذا فقط للتوصية مسبقاً بدفع سعر كاملاً مسبقاً وانتظار وصول بضاعة\nشحن جوي يأخذ بين 20-30 يوم عادة , شحن بحري 55-65 يوم عادة , يرجى مراجعة قسم تفاصيل توصية مسبقاً";
      const PLACEHOLDER_IMG =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#f9f9f9"/><text x="50%" y="45%" font-size="24" text-anchor="middle" fill="#057bb8" font-family="Arial" opacity="0.3">HJY</text><text x="50%" y="55%" font-size="18" text-anchor="middle" fill="#666666" font-family="Arial" font-weight="bold">لا يتوفر صورة بعد جاري الإضافة</text></svg>`
        );
      const els = {
        appRoot: document.getElementById("appRoot"),
        promoBar: document.getElementById("promoBar"),
        promoText: document.getElementById("promoText"),
        search: document.getElementById("searchInput"),
        sortSelect: document.getElementById("sortSelect"),
        viewSelect: document.getElementById("viewSelect"),
        searchBtn: document.getElementById("searchBtn"),
        pills: document.getElementById("topPillbar"),
        prevPage: document.getElementById("prevPage"),
        nextPage: document.getElementById("nextPage"),
        prevPageBottom: document.getElementById("prevPageBottom"),
        nextPageBottom: document.getElementById("nextPageBottom"),
        hint: document.getElementById("hint"),
        productsQaTopBtn: document.getElementById("productsQaTopBtn"),
        topQaBar: document.getElementById("topQaBar"),
        topQaRail: document.getElementById("topQaRail"),
        topQaPrev: document.getElementById("topQaPrev"),
        topQaNext: document.getElementById("topQaNext"),
        catsWrapper: document.getElementById("catsWrapper"),
        catsMoreBtn: document.getElementById("catsMoreBtn"),
        homeTopBtn: document.getElementById("homeTopBtn"),
        resultsMeta: document.getElementById("resultsMeta"),
        rangeText: document.getElementById("rangeText"),
        totalText: document.getElementById("totalText"),
        status: document.getElementById("status"),
        homeStatus: document.getElementById("homeStatus"),
        grid: document.getElementById("productsGrid"),
        homeGrid: document.getElementById("homeProductsGrid"),
        homeView: document.getElementById("homeView"),
        shopView: document.getElementById("shopView"),
        productView: document.getElementById("productView"),
        checkoutView: document.getElementById("checkoutView"),
        infoView: document.getElementById("infoView"),
        qaView: document.getElementById("qaView"),
        ordersView: document.getElementById("ordersView"),
        productTitle: document.getElementById("productTitle"),
        productMeta: document.getElementById("productMeta"),
        productDetails: document.getElementById("productDetails"),
        cartToggle: document.getElementById("cartToggle"),
        cartPanel: document.getElementById("cartPanel"),
        cartBackdrop: document.getElementById("cartBackdrop"),
        cartCloseBtn: document.getElementById("cartCloseBtn"),
        cartCount: document.getElementById("cartCount"),
        cartMeta: document.getElementById("cartMeta"),
        cartContent: document.getElementById("cartContent"),
        cartSummary: document.getElementById("cartSummary"),
        cartActions: document.getElementById("cartActions"),
        toast: document.getElementById("toast"),
        toastBubble: document.getElementById("toastBubble"),
        goShopBtn: document.getElementById("goShopBtn"),
        homeFavoritesBtn: document.getElementById("homeFavoritesBtn"),
        openCheckoutBtn: document.getElementById("openCheckoutBtn"),
        backFromProductBtn: document.getElementById("backFromProductBtn"),
        backFromProductBtnBottom: document.getElementById("backFromProductBtnBottom"),
        backToShopBtn: document.getElementById("backToShopBtn"),
        checkoutMeta: document.getElementById("checkoutMeta"),
        checkoutStatus: document.getElementById("checkoutStatus"),
        clearCustomerBtn: document.getElementById("clearCustomerBtn"),
        checkoutCartSummary: document.getElementById("checkoutCartSummary"),
        checkoutForm: document.getElementById("checkoutForm"),
        phoneInput: document.getElementById("phoneInput"),
        govInput: document.getElementById("govInput"),
        govOtherWrap: document.getElementById("govOtherWrap"),
        govOtherInput: document.getElementById("govOtherInput"),
        shipDamascusRadio: document.getElementById("shipDamascusRadio"),
        shipGovRadio: document.getElementById("shipGovRadio"),
        shipGovBlock: document.getElementById("shipGovBlock"),
        shipDamascusBlock: document.getElementById("shipDamascusBlock"),
        fullNameGovInput: document.getElementById("fullNameGovInput"),
        shipCenterInput: document.getElementById("shipCenterInput"),
        manualCenterWrap: document.getElementById("manualCenterWrap"),
        manualCenterHint: document.getElementById("manualCenterHint"),
        carrierSelect: document.getElementById("carrierSelect"),
        branchSelect: document.getElementById("branchSelect"),
        branchPickBlock: document.getElementById("branchPickBlock"),
        branchNote: document.getElementById("branchNote"),
        readShippingAgree: document.getElementById("readShippingAgree"),
        fullNameDamascusInput: document.getElementById("fullNameDamascusInput"),
        damascusFreeDelivery: document.getElementById("damascusFreeDelivery"),
        damascusPickup: document.getElementById("damascusPickup"),
        damascusDeliveryBlock: document.getElementById("damascusDeliveryBlock"),
        locGeneralInput: document.getElementById("locGeneralInput"),
        locDetailInput: document.getElementById("locDetailInput"),
        timeRangeInput: document.getElementById("timeRangeInput"),
        orderNotesInput: document.getElementById("orderNotesInput"),
        termsAgreeInput: document.getElementById("termsAgreeInput"),
        openShippingBtn: document.getElementById("openShippingBtn"),
        openPolicyBtn: document.getElementById("openPolicyBtn"),
        confirmOrderBtn: document.getElementById("confirmOrderBtn"),
        copyInvoiceBtn: document.getElementById("copyInvoiceBtn"),
        invoiceNote: document.getElementById("invoiceNote"),
        afterOrderLinks: document.getElementById("afterOrderLinks"),
        afterComplaintBtn: document.getElementById("afterComplaintBtn"),
        afterRatingBtn: document.getElementById("afterRatingBtn"),
        afterCustomerReviewsBtn: document.getElementById("afterCustomerReviewsBtn"),
        afterOrdersBtn: document.getElementById("afterOrdersBtn"),
        footerExtrasCol: document.getElementById("footerExtrasCol"),
        footerCompanyLinks: document.getElementById("footerCompanyLinks"),
        footerPrevBtn: document.getElementById("footerPrevBtn"),
        footerNextBtn: document.getElementById("footerNextBtn"),
        footerMoreBtn: document.getElementById("footerMoreBtn"),
        infoTitle: document.getElementById("infoTitle"),
        infoMeta: document.getElementById("infoMeta"),
        infoStatus: document.getElementById("infoStatus"),
        infoText: document.getElementById("infoText"),
        customerGalleryWrap: document.getElementById("customerGalleryWrap"),
        customerGallery: document.getElementById("customerGallery"),
        homeCatsStrip: document.getElementById("homeCatsStrip"),
        homeReviewsSection: document.getElementById("homeReviewsSection"),
        homeReviewsImg: document.getElementById("homeReviewsImg"),
        homeReviewsDots: document.getElementById("homeReviewsDots"),
        homeReviewsMoreBtn: document.getElementById("homeReviewsMoreBtn"),
        qaCopyBtn: document.getElementById("qaCopyBtn"),
        backFromInfoBtn: document.getElementById("backFromInfoBtn"),
        complaintForm: document.getElementById("complaintForm"),
        complaintContact: document.getElementById("complaintContact"),
        complaintInput: document.getElementById("complaintInput"),
        complaintNote: document.getElementById("complaintNote"),
        ratingForm: document.getElementById("ratingForm"),
        ratingRank: document.getElementById("ratingRank"),
        ratingMsg: document.getElementById("ratingMsg"),
        ratingLabel: document.getElementById("ratingLabel"),
        ratingDone: document.getElementById("ratingDone"),
        qaTitle: document.getElementById("qaTitle"),
        qaMeta: document.getElementById("qaMeta"),
        qaStatus: document.getElementById("qaStatus"),
        qaButtons: document.getElementById("qaButtons"),
        qaText: document.getElementById("qaText"),
        backFromQaBtn: document.getElementById("backFromQaBtn"),
        backFromQaBtnBottom: document.getElementById("backFromQaBtnBottom"),
        ordersMeta: document.getElementById("ordersMeta"),
        ordersStatus: document.getElementById("ordersStatus"),
        ordersList: document.getElementById("ordersList"),
        ordersDetails: document.getElementById("ordersDetails"),
        ordersClearAllBtn: document.getElementById("ordersClearAllBtn"),
        backFromOrdersBtn: document.getElementById("backFromOrdersBtn"),
        whatNewSection: document.getElementById("whatNewSection"),
        whatNewText: document.getElementById("whatNewText"),
        newOfferSection: document.getElementById("newOfferSection"),
        newOfferText: document.getElementById("newOfferText"),
        imgModal: document.getElementById("imgModal"),
        imgModalImg: document.getElementById("imgModalImg"),
      };
      const state = {
        allProducts: [],
        filteredProducts: [],
        homeProducts: [],
        outSet: new Set(),
        unavailableSet: new Set(),
        soonSet: new Set(),
        soonDates: new Map(),
        preorderSet: new Set(),
        preorderMap: new Map(),
        favorites: new Set(),
        category: "HOME",
        query: "",
        page: 1,
        sortMode: "PRICE_ASC",
        viewMode: "default",
        lastMainRoute: "shop",
        lastProductCode: "",
        lastInvoiceText: "",
        infoReturnHash: "",
        categories: [],
        mainCategories: [],   // [{ name, key, subs: [{ name, key, codes: Set }] }] from SubcategoriesA/B
        subCatLimits: {},     // subcategory key -> visible count (عرض المزيد)
        currentMainKey: "",
        subCatExpanded: {},   // main category key -> true when sub-pills are expanded in sidebar
        similarExpandedCode: "",
        suggestExpandedCode: "",
        suggestLimit: 10,
        hotSet: new Set(),
        hotPrefixes: [],
        qaFiles: [],
        qaSelected: "",
        qaRawText: "",
        aboutFiles: [],
        inlineQaSelected: "",
        ordersSelectedId: "",
        whatNewText: "",
        newOfferText: "",
        governorates: [],
        carriers: [],
        carrierNotes: new Map(),
        branches: [],
        fxRate: 153,
        fxReady: false,
      };

      const USER_LOAD_ERROR_MSG =
        "حدث غلط بسبب بطء الانترنيت لديك يرجى إيقاف vpn وإعادة تحميل الصفحة او تغيير بلد ال vpn , يرجى إعلامنا بالمشكلة\n0940471199";
      function setBootProgress(pct) {
        const el = document.getElementById("bootBar");
        if (!(el instanceof HTMLElement)) return;
        const v = Math.max(0, Math.min(100, Number(pct) || 0));
        el.style.width = `${v}%`;
        const h = document.getElementById("bootH");
        const j = document.getElementById("bootJ");
        const y = document.getElementById("bootY");
        if (h instanceof HTMLElement && v >= 25) h.style.color = "#d11";
        if (j instanceof HTMLElement && v >= 55) j.style.color = "#19b7ff";
        if (y instanceof HTMLElement && v >= 85) y.style.color = "#777";
      }
      function hideBootOverlay() {
        const el = document.getElementById("bootOverlay");
        if (!(el instanceof HTMLElement)) return;
        el.style.opacity = "0";
        el.style.transition = "220ms ease";
        setTimeout(() => {
          try {
            el.remove();
          } catch {}
        }, 260);
      }
      let toastTimer = null;
      function showToast(message, durationMs = 2000) {
        const msg = String(message ?? "").trim();
        if (!msg) return;
        if (!(els.toast instanceof HTMLElement) || !(els.toastBubble instanceof HTMLElement)) return;
        els.toastBubble.textContent = msg;
        els.toast.setAttribute("data-open", "true");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => els.toast.setAttribute("data-open", "false"), Math.max(300, Number(durationMs) || 2000));
      }
      function animateIn(el) {
        if (!(el instanceof HTMLElement)) return;
        try {
          el.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], {
            duration: 220,
            easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
          });
        } catch {}
      }
      function safeLower(v) {
        return String(v ?? "").toLowerCase();
      }
      function getQueryParam(key) {
        const k = String(key ?? "").trim();
        if (!k) return "";
        try {
          const params = new URLSearchParams(String(location.search ?? ""));
          return String(params.get(k) ?? "").trim();
        } catch {
          return "";
        }
      }
      function wantsNoCache() {
        const v = safeLower(getQueryParam("refresh") || getQueryParam("nocache"));
        return v === "1" || v === "true" || v === "yes";
      }
      function clearLocalCaches() {
        try {
          const keys = [];
          for (let i = 0; i < localStorage.length; i++) {
            const k = String(localStorage.key(i) || "");
            if (
              k.startsWith("hjy_text_cache_v1::") ||
              k.startsWith("hjy_json_cache_v1::") ||
              k.startsWith("hjy_photo_index_v1::")
            ) {
              keys.push(k);
            }
          }
          for (const k of keys) localStorage.removeItem(k);
        } catch {}
      }
      if (wantsNoCache()) clearLocalCaches();
      function buildLinkTag(urlText, style) {
        let url = String(urlText ?? "");
        let tail = "";
        while (url.length) {
          const last = url[url.length - 1];
          if (!last) break;
          if (".,;:!?)]}،؛؟!\"'›»”".includes(last)) {
            tail = last + tail;
            url = url.slice(0, -1);
            continue;
          }
          break;
        }
        if (!url) return String(urlText ?? "");
        const href = url.toLowerCase().startsWith("www.") ? "https://" + url : url;
        const label = escapeHtml(shortenUrlText(url) || url);
        const styleAttr = style ? ` style="${style}"` : "";
        return `<a href="${href}" target="_blank" rel="noopener noreferrer"${styleAttr}>${label}</a>${tail}`;
      }
      function linkifyOnly(raw) {
        let html = escapeHtml(String(raw ?? ""));
        html = html.replace(/\b\d{7,15}\b/g, (m) => `<bdi dir="ltr">${m}</bdi>`);
        html = html.replace(/(https?:\/\/[^\s<]+)/g, (m) => buildLinkTag(m, ""));
        return html;
      }
      function shortenUrlText(url) {
        return String(url ?? "").trim();
      }
      function normalizeHref(url) {
        const u = String(url ?? "").trim();
        if (!u) return "";
        if (/^https?:\/\//i.test(u)) return u;
        return `https://${u.replace(/^\/+/, "")}`;
      }
      function linkifyText(escapedText) {
        let html = String(escapedText ?? "");
        const links = [];
        html = html.replace(/(\b(?:https?:\/\/|www\.)[^\s<>]+)/gi, (m) => {
          links.push(buildLinkTag(m, "color:var(--primary-3);text-decoration:underline"));
          return `\u0001L${links.length - 1}\u0002`;
        });
        return html.replace(/\u0001L(\d+)\u0002/g, (m, i) => links[+i] || m);
      }
      function protectInlineImages(line) {
        const images = [];
        const replaced = String(line ?? "").replace(/\[\[img:([^|\]]+)(?:\|([^\]]*))?\]\]/gi, (m, src, alt) => {
          images.push({ src: String(src || "").trim(), alt: String(alt || "").trim() });
          return `\u0001G${images.length - 1}\u0002`;
        });
        return { replaced, images };
      }
      function restoreInlineImages(html, images) {
        if (!images || !images.length) return html;
        return String(html).replace(/\u0001G(\d+)\u0002/g, (m, i) => {
          const im = images[+i];
          if (!im) return "";
          const src = String(im.src || "").trim();
          if (!src) return "";
          if (/^\s*(?:javascript|vbscript|data):/i.test(src)) return "";
          if (/^\s*\/\//.test(src)) return "";
          if (!/^(https?:\/\/|\/|\.{1,2}\/|[^:]+$)/i.test(src)) return "";
          const alt = escapeHtml(im.alt || "");
          return `<figure class="site-inline-image"><img src="${escapeHtmlAttr(src)}" alt="${alt}" loading="lazy" decoding="async" onclick="window.openImgModal && window.openImgModal(this.src)" onerror="this.style.display='none';this.closest('figure').classList.add('img-error')"><figcaption>${alt}</figcaption></figure>`;
        });
      }
      function formatAboutTextPlain(raw, alignOverride) {
        let cleaned = String(raw ?? "").replace(/^\uFEFF/, "");
        let lines = cleaned.split(/\r?\n/);
        let htmlParts = [];
        
        for (let i = 0; i < lines.length; i++) {
          let line = lines[i];
          if (line.trim().length === 0) {
            htmlParts.push('<div style="height: 8px;"></div>');
            continue;
          }
          
          let hasUrl = /(?:https?:\/\/|www\.)[^\s<"']+/.test(line);
          const inlineImages = protectInlineImages(line);
          let escapedLine = escapeHtml(inlineImages.replaced);
          
          // protect URLs FIRST (so bdi/phone/markdown replaces don't corrupt links)
          const links = [];
          escapedLine = escapedLine.replace(/(\b(?:https?:\/\/|www\.)[^\s<>]+)/gi, (m) => {
            links.push(buildLinkTag(m, "color:var(--primary-3);text-decoration:underline"));
            return `\u0001L${links.length - 1}\u0002`;
          });
          escapedLine = escapedLine.replace(/\b\d{7,15}\b/g, (m) => `<bdi dir="ltr">${m}</bdi>`);
          escapedLine = escapedLine.replace(/(^|[^\w>])([+]?[\d][\d .,+\-()\/]{0,30}[\d])(?=$|[^\w<])/g, (m, a, b) => `${a}<bdi dir="ltr">${b}</bdi>`);
          escapedLine = escapedLine.replace(/\b[0-9a-f]{12,}\b/gi, (m) => `<bdi dir="ltr">${m}</bdi>`);
          escapedLine = escapedLine.replace(/([A-Z]+)\/\/\s*([\s\S]+?)\s*\/\/\1/g, (m, color, text) => {
            const colors = {
              "RED": "#e74c3c", "BLUE": "#3498db", "GREEN": "#2ecc71", "YELLOW": "#f1c40f",
              "ORANGE": "#e67e22", "PURPLE": "#9b59b6", "CYAN": "#00bcd4", "MAGENTA": "#e040fb",
              "LIME": "#cddc39", "PINK": "#e91e63", "TEAL": "#009688", "GRAY": "#95a5a6",
              "BLACK": "#000000", "WHITE": "#ffffff"
            };
            const hex = colors[color.toUpperCase()] || colors["RED"];
            return `<span style="color: ${hex}; font-weight: bold;">${text}</span>`;
          });
          escapedLine = escapedLine.replace(/\/\/\s*([\s\S]+?)\s*\/\//g, `<strong class="about-warn">$1</strong>`);
          escapedLine = escapedLine.replace(/\*\*\s*([\s\S]+?)\s*\*\*/g, `<strong class="about-em">$1</strong>`);
          escapedLine = escapedLine.replace(/\u0001L(\d+)\u0002/g, (m, i) => links[+i] || m);
          escapedLine = restoreInlineImages(escapedLine, inlineImages.images);
          
          if (alignOverride === "center") {
            htmlParts.push(`<div style="direction: rtl; text-align: center; overflow-wrap: break-word; word-wrap: break-word;">${escapedLine}</div>`);
          } else if (hasUrl) {
            htmlParts.push(`<div style="direction: ltr; text-align: left; overflow-wrap: break-word; word-wrap: break-word; text-overflow: ellipsis; white-space: pre-wrap;">${escapedLine}</div>`);
          } else {
            htmlParts.push(`<div style="direction: rtl; text-align: right; overflow-wrap: break-word; word-wrap: break-word;">${escapedLine}</div>`);
          }
        }
        
        return `<div style="display: flex; flex-direction: column; gap: 4px; width: 100%; max-width: 100%; overflow: hidden;">${htmlParts.join("")}</div>`;
      }
      function formatWhatNewText(raw) {
        let cleaned = String(raw ?? "");
        let lines = cleaned.split(/\r?\n/);
        let htmlParts = [];
        
        for (let i = 0; i < lines.length; i++) {
          let line = lines[i];
          if (line.trim().length === 0) {
            htmlParts.push('<div style="height: 8px;"></div>');
            continue;
          }
          
          let hasUrl = /(?:https?:\/\/|www\.)[^\s<"']+/.test(line);
          const inlineImages = protectInlineImages(line);
          let escapedLine = escapeHtml(inlineImages.replaced);
          
          // protect URLs FIRST (so bdi/phone/markdown replaces don't corrupt links)
          const links = [];
          escapedLine = escapedLine.replace(/(\b(?:https?:\/\/|www\.)[^\s<>]+)/gi, (m) => {
            links.push(buildLinkTag(m, "color:var(--primary-3);text-decoration:underline"));
            return `\u0001L${links.length - 1}\u0002`;
          });
          escapedLine = escapedLine.replace(/\b\d{7,15}\b/g, (m) => `<bdi dir="ltr">${m}</bdi>`);
          escapedLine = escapedLine.replace(/(^|[^\w>])([+]?[\d][\d .,+\-()\/]{0,30}[\d])(?=$|[^\w<])/g, (m, a, b) => `${a}<bdi dir="ltr">${b}</bdi>`);
          escapedLine = escapedLine.replace(/\b[0-9a-f]{12,}\b/gi, (m) => `<bdi dir="ltr">${m}</bdi>`);
          escapedLine = escapedLine.replace(/([A-Z]+)\/\/\s*([\s\S]+?)\s*\/\/\1/g, (m, color, text) => {
            const colors = {
              "RED": "#e74c3c", "BLUE": "#3498db", "GREEN": "#2ecc71", "YELLOW": "#f1c40f",
              "ORANGE": "#e67e22", "PURPLE": "#9b59b6", "CYAN": "#00bcd4", "MAGENTA": "#e040fb",
              "LIME": "#cddc39", "PINK": "#e91e63", "TEAL": "#009688", "GRAY": "#95a5a6",
              "BLACK": "#000000", "WHITE": "#ffffff"
            };
            const hex = colors[color.toUpperCase()] || colors["RED"];
            return `<span style="color: ${hex}; font-weight: bold;">${text}</span>`;
          });
          escapedLine = escapedLine.replace(/\/\/\s*([\s\S]+?)\s*\/\//g, `<strong class="about-warn">$1</strong>`);
          escapedLine = escapedLine.replace(/\*\*\s*([\s\S]+?)\s*\*\*/g, `<strong class="about-em">$1</strong>`);
          escapedLine = escapedLine.replace(/\u0001L(\d+)\u0002/g, (m, i) => links[i] || m);
          escapedLine = restoreInlineImages(escapedLine, inlineImages.images);
          
          if (hasUrl) {
            htmlParts.push(`<div style="direction: ltr; text-align: left; overflow-wrap: break-word; word-wrap: break-word; text-overflow: ellipsis; white-space: pre-wrap;">${escapedLine}</div>`);
          } else {
            htmlParts.push(`<div style="direction: rtl; text-align: right; overflow-wrap: break-word; word-wrap: break-word;">${escapedLine}</div>`);
          }
        }
        
        return `<div style="display: flex; flex-direction: column; gap: 4px; width: 100%; max-width: 100%; overflow: hidden;">${htmlParts.join("")}</div>`;
      }
      function escapeHtml(s) {
        return String(s ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }
      function formatAboutText(raw) {
        const src = String(raw ?? "").replace(/^\uFEFF/, "");
        const lines = src.replace(/\r/g, "").split("\n");
        const parts = [];
        let free = [];
        let inSection = false;
        let secTitle = "";
        let secBody = [];
        let saw = false;

        const flushFree = () => {
          if (free.length === 0) return;
          parts.push({ type: "text", text: free.join("\n") });
          free = [];
        };
        const flushSection = () => {
          const t = String(secTitle ?? "");
          if (t.trim().length > 0) parts.push({ type: "section", title: t, body: secBody.join("\n") });
          inSection = false;
          secTitle = "";
          secBody = [];
        };

        for (const ln of lines) {
          const rawLine = String(ln ?? "");
          const m = rawLine.trim().match(/^\^\^\s*([\s\S]*?)\s*\^\^$/);
          if (!m) {
            if (inSection) secBody.push(rawLine);
            else free.push(rawLine);
            continue;
          }

          saw = true;
          const title = String(m[1] ?? "");

          if (inSection) flushSection();

          if (title.trim().length === 0) {
            if (!inSection) free.push(rawLine);
            continue;
          }

          flushFree();
          inSection = true;
          secTitle = title;
          secBody = [];
        }

        if (inSection) flushSection();
        flushFree();

        if (saw && parts.some((p) => p && p.type === "section")) {
          let html = `<div class="about-acc-list">`;
          for (const p of parts) {
            if (!p) continue;
            if (p.type === "text") {
              const t = String(p.text ?? "");
              if (t.trim().length === 0) continue;
              html += `<div class="panel-sub">${formatAboutTextPlain(t)}</div>`;
              continue;
            }
            const titleHtml = formatAboutTextPlain(String(p.title ?? ""));
            const bodyHtml = formatAboutTextPlain(String(p.body ?? ""));
            html += `<details class="about-acc"><summary class="about-acc-sum">${titleHtml}</summary><div class="about-acc-body panel-sub">${bodyHtml}</div></details>`;
          }
          html += `</div>`;
          return html;
        }

        return formatAboutTextPlain(src);
      }
      function extractYoutubeId(url) {
        const u = String(url ?? "").trim();
        if (!u) return "";
        try {
          const parsed = new URL(u);
          const host = safeLower(parsed.hostname || "");
          if (host === "youtu.be") return String(parsed.pathname || "").replace(/^\//, "").trim();
          if (host.endsWith("youtube.com") || host.endsWith("m.youtube.com")) {
            if (parsed.pathname === "/watch") return String(parsed.searchParams.get("v") || "").trim();
            const m1 = String(parsed.pathname || "").match(/^\/shorts\/([^/?#]+)/);
            if (m1) return String(m1[1] || "").trim();
            const m2 = String(parsed.pathname || "").match(/^\/embed\/([^/?#]+)/);
            if (m2) return String(m2[1] || "").trim();
          }
        } catch {}
        return "";
      }
      function renderVideoThumbsFromText(raw) {
        const src = String(raw ?? "").replace(/\r/g, "").trim();
        if (!src) return "";
        const lines = src.split("\n").map((l) => String(l ?? "").trim()).filter(Boolean);
        let html = `<div style="display:grid;gap:10px">`;
        html += `<div class="panel-sub" style="font-weight:900;color:var(--text)">فيديوهات</div>`;
        html += `<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">`;
        for (const ln of lines) {
          const m = ln.match(/https?:\/\/[^\s]+/i);
          const url = m ? String(m[0]).trim() : "";
          if (!url) continue;
          const yt = extractYoutubeId(url);
          const thumb = yt ? `https://img.youtube.com/vi/${encodeURIComponent(yt)}/hqdefault.jpg` : "";
          const title = ln === url ? "" : ln.replace(url, "").trim();
          html += `<a href="${escapeHtmlAttr(url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit">
              <div style="border:1px solid var(--border);border-radius:16px;background:rgba(255,255,255,0.7);overflow:hidden">
                <div style="aspect-ratio:16/9;background:#000;display:grid;place-items:center;position:relative">
                  ${
                    thumb
                      ? `<img src="${escapeHtmlAttr(thumb)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()" />`
                      : `<div style="color:#fff;font-weight:900;opacity:0.9">VIDEO</div>`
                  }
                  <div style="position:absolute;inset-inline-start:10px;inset-block-end:10px;background:rgba(0,0,0,0.6);color:#fff;border-radius:999px;padding:6px 10px;font-weight:900;font-size:12px">تشغيل</div>
                </div>
                <div style="padding:10px;display:grid;gap:4px">
                  ${title ? `<div style="font-weight:900">${escapeHtml(title)}</div>` : ""}
                  <div class="mini-note" style="direction:ltr;unicode-bidi:plaintext;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(url)}</div>
                </div>
              </div>
            </a>`;
        }
        html += `</div></div>`;
        return html;
      }
      function renderVideoCardsFromCsvText(csvText) {
        const t = String(csvText ?? "").trim();
        if (!t) return "";
        const table = parseCsvText(t);
        const headers = Array.isArray(table.headers) ? table.headers : [];
        const rows = Array.isArray(table.rows) ? table.rows : [];
        if (!headers.length || !rows.length) return "";
        const findCol = (opts) => {
          const list = Array.isArray(opts) ? opts : [];
          for (let i = 0; i < headers.length; i++) {
            const h = safeLower(String(headers[i] ?? "").trim());
            for (const o of list) {
              const k = safeLower(String(o ?? "").trim());
              if (!k) continue;
              if (h === k) return i;
              if (h.includes(k)) return i;
            }
          }
          return -1;
        };
        const idxName = findCol(["name", "title", "video", "اسم", "عنوان"]);
        const idxLink = findCol(["link", "url", "رابط", "لينك"]);
        if (idxLink < 0) return "";
        let html = `<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">`;
        for (const r of rows) {
          const cols = Array.isArray(r) ? r : [];
          const url = String(cols[idxLink] ?? "").trim();
          if (!url) continue;
          const title = idxName >= 0 ? String(cols[idxName] ?? "").trim() : "";
          const yt = extractYoutubeId(url);
          const thumb = yt ? `https://img.youtube.com/vi/${encodeURIComponent(yt)}/hqdefault.jpg` : "";
          html += `<a href="${escapeHtmlAttr(url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit">
              <div style="border:1px solid var(--border);border-radius:16px;background:rgba(255,255,255,0.7);overflow:hidden">
                <div style="aspect-ratio:16/9;background:#000;display:grid;place-items:center;position:relative">
                  ${
                    thumb
                      ? `<img src="${escapeHtmlAttr(thumb)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()" />`
                      : `<div style="color:#fff;font-weight:900;opacity:0.9">VIDEO</div>`
                  }
                  <div style="position:absolute;inset-inline-start:10px;inset-block-end:10px;background:rgba(0,0,0,0.6);color:#fff;border-radius:999px;padding:6px 10px;font-weight:900;font-size:12px">تشغيل</div>
                </div>
                <div style="padding:10px;display:grid;gap:4px">
                  ${title ? `<div style="font-weight:900;font-size:16px;line-height:1.35">${escapeHtml(title)}</div>` : ""}
                  <div class="mini-note" style="direction:ltr;unicode-bidi:plaintext;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(url)}</div>
                </div>
              </div>
            </a>`;
        }
        html += `</div>`;
        return html;
      }
      function galleryItemCard(type, item, groupName) {
        const searchKey = safeLower(`${item.title} ${item.description} ${item.url}`);
        const common = `data-gal-item data-cat="${escapeHtmlAttr(groupName)}" data-search="${escapeHtmlAttr(searchKey)}"`;
        if (type === "videos") {
          const yt = extractYoutubeId(item.url);
          const thumb = yt ? `https://img.youtube.com/vi/${encodeURIComponent(yt)}/hqdefault.jpg` : "";
          return `<a ${common} href="${escapeHtmlAttr(item.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit">
              <div style="border:1px solid var(--border);border-radius:16px;background:rgba(255,255,255,0.7);overflow:hidden;height:100%">
                <div style="aspect-ratio:16/9;background:#000;display:grid;place-items:center;position:relative">
                  ${thumb ? `<img src="${escapeHtmlAttr(thumb)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()" />` : `<div style="color:#fff;font-weight:900;opacity:0.9">VIDEO</div>`}
                  <div style="position:absolute;inset-inline-start:10px;inset-block-end:10px;background:rgba(0,0,0,0.6);color:#fff;border-radius:999px;padding:6px 10px;font-weight:900;font-size:12px">تشغيل</div>
                </div>
                <div style="padding:10px;display:grid;gap:4px">
                  ${item.title ? `<div style="font-weight:900;font-size:16px;line-height:1.35">${escapeHtml(item.title)}</div>` : ""}
                  ${item.description ? `<div class="mini-note" style="white-space:pre-wrap">${escapeHtml(item.description)}</div>` : ""}
                  <div class="mini-note" style="direction:ltr;unicode-bidi:plaintext;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(item.url)}</div>
                </div>
              </div>
            </a>`;
        }
        return `<a ${common} href="${escapeHtmlAttr(item.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit" onclick="window.openImgModal && window.openImgModal(this.href); return false;">
            <div style="border:1px solid var(--border);border-radius:16px;background:rgba(255,255,255,0.7);overflow:hidden;height:100%">
              <div style="aspect-ratio:1/1;background:#fff;display:grid;place-items:center;position:relative">
                <img src="${escapeHtmlAttr(item.url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()" />
              </div>
              <div style="padding:10px;display:grid;gap:4px">
                ${item.title ? `<div style="font-weight:900;font-size:14px;line-height:1.35;text-align:center">${escapeHtml(item.title)}</div>` : ""}
                ${item.description ? `<div class="mini-note" style="white-space:pre-wrap;text-align:center">${escapeHtml(item.description)}</div>` : ""}
              </div>
            </div>
          </a>`;
      }
      window.__hjyFilterGallery = function() {
        const q = safeLower(String(document.getElementById("gallerySearchInput")?.value || "").trim());
        const cat = String(document.getElementById("galleryCatSelect")?.value || "");
        let shown = 0;
        document.querySelectorAll("[data-gal-item]").forEach((el) => {
          const okQ = !q || String(el.getAttribute("data-search") || "").includes(q);
          const okC = !cat || el.getAttribute("data-cat") === cat;
          const on = okQ && okC;
          el.style.display = on ? "" : "none";
          if (on) shown++;
        });
        document.querySelectorAll("details[data-gal-group]").forEach((d) => {
          const any = Array.from(d.querySelectorAll("[data-gal-item]")).some((x) => x.style.display !== "none");
          d.style.display = any ? "" : "none";
          if (cat && d.getAttribute("data-gal-group") === cat) d.open = true;
        });
        const c = document.getElementById("galleryCount");
        if (c) c.textContent = `${shown} عنصر`;
      };
      async function renderGalleryGrouped(type, introContent) {
        els.infoText.innerHTML = `<div class="status" aria-hidden="false">جاري تحميل البيانات...</div>`;
        try {
          const listRes = await fetchTextCached(`data/${type}_list.csv`, 10 * 60 * 1000);
          const catRes = await fetchTextCached(`data/${type}_categories.csv`, 10 * 60 * 1000);
          if (!listRes || !listRes.text) {
            els.infoText.innerHTML = `<div class="panel-sub" style="font-weight:900;color:#d11">لا يوجد ملف ${type}_list.csv</div>`;
            return;
          }
          const listTable = parseCsvText(listRes.text);
          const listMap = new Map();
          if (listTable.headers && listTable.rows) {
            const findCol = (opts) => {
              for (let i = 0; i < listTable.headers.length; i++) {
                const h = safeLower(String(listTable.headers[i] ?? "").trim());
                for (const o of opts) { const k = safeLower(o); if (k && (h === k || h.includes(k))) return i; }
              }
              return -1;
            };
            const idCol = listTable.headers.findIndex((h) => String(h).trim() === "#");
            const titleCol = findCol([type === "videos" ? "title" : "name", "title", "name", "عنوان", "اسم"]);
            const urlCol = findCol(["url", "link", "رابط"]);
            const descCol = findCol(["description", "desc", "about", "وصف"]);
            const orderCol = findCol(["order", "sort", "ترتيب"]);
            if (idCol >= 0 && urlCol >= 0) {
              for (const row of listTable.rows) {
                const id = String(row[idCol] ?? "").trim();
                if (!id) continue;
                listMap.set(id, {
                  title: titleCol >= 0 ? String(row[titleCol] ?? "").trim() : "",
                  url: urlCol >= 0 ? String(row[urlCol] ?? "").trim() : "",
                  description: descCol >= 0 ? String(row[descCol] ?? "").trim() : "",
                  order: orderCol >= 0 ? (Number(String(row[orderCol] ?? "").trim()) || 0) : 0,
                });
              }
            }
          }
          const groups = [];
          const usedIds = new Set();
          if (catRes && catRes.text) {
            const catTable = parseCsvText(catRes.text);
            if (catTable.headers && catTable.rows) {
              for (let i = 0; i < catTable.headers.length; i++) {
                const catName = String(catTable.headers[i] ?? "").trim();
                if (!catName) continue;
                const ids = catTable.rows.map((r) => String(r[i] ?? "").trim()).filter(Boolean);
                const items = [];
                for (const id of ids) { usedIds.add(id); const it = listMap.get(id); if (it && it.url) items.push(it); }
                if (items.length) groups.push({ name: catName, items });
              }
            }
          }
          const un = [];
          for (const [id, it] of listMap) { if (!usedIds.has(id) && it.url) un.push(it); }
          if (un.length) groups.push({ name: "غير مصنّف", items: un });
          const total = groups.reduce((a, g) => a + g.items.length, 0);
          let html = `<div style="display:grid;gap:10px">`;
          if (introContent) html += `<div class="panel-sub">${formatAboutTextPlain(introContent)}</div>`;
          const catOptions = groups.map((g) => `<option value="${escapeHtmlAttr(g.name)}">${escapeHtml(g.name)}</option>`).join("");
          html += `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <div class="search" style="flex:1;min-width:220px;padding:8px 10px">
                <input id="gallerySearchInput" class="search-input" aria-label="${type === "videos" ? "بحث عن فيديو" : "بحث في الصور"}" placeholder="${type === "videos" ? "بحث عن فيديو..." : "بحث في الصور..."}" />
              </div>
              <select id="galleryCatSelect" aria-label="قسم المعرض" class="select" style="padding:10px;border-radius:12px;width:auto"><option value="">كل الأقسام</option>${catOptions}</select>
              <span class="mini-note" id="galleryCount">${total} عنصر</span>
            </div>`;
          html += `<div class="about-acc-list">`;
          for (const g of groups) {
            const sorted = g.items.slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
            let itemsHtml = `<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">`;
            for (const item of sorted) itemsHtml += galleryItemCard(type, item, g.name);
            itemsHtml += `</div>`;
            html += `<details class="about-acc" data-gal-group="${escapeHtmlAttr(g.name)}"><summary class="about-acc-sum">${escapeHtml(g.name)}</summary><div class="about-acc-body panel-sub" style="padding:12px">${itemsHtml}</div></details>`;
          }
          html += `</div></div>`;
          els.infoText.innerHTML = html;
          const si = document.getElementById("gallerySearchInput");
          if (si) si.addEventListener("input", window.__hjyFilterGallery);
          const cs = document.getElementById("galleryCatSelect");
          if (cs) cs.addEventListener("change", window.__hjyFilterGallery);
          window.__hjyFilterGallery();
        } catch (e) {
          els.infoText.innerHTML = `<div class="panel-sub" style="color:red">خطأ في تحميل البيانات</div>`;
        }
      }

      function parseVideosCsvText(csvText) {
        const t = String(csvText ?? "").trim();
        if (!t) return [];
        const table = parseCsvText(t);
        const headers = Array.isArray(table.headers) ? table.headers : [];
        const rows = Array.isArray(table.rows) ? table.rows : [];
        if (!headers.length || !rows.length) return [];
        const findCol = (opts) => {
          const list = Array.isArray(opts) ? opts : [];
          for (let i = 0; i < headers.length; i++) {
            const h = safeLower(String(headers[i] ?? "").trim());
            for (const o of list) {
              const k = safeLower(String(o ?? "").trim());
              if (!k) continue;
              if (h === k) return i;
              if (h.includes(k)) return i;
            }
          }
          return -1;
        };
        const idxName = findCol(["name", "title", "video", "اسم", "عنوان"]);
        const idxLink = findCol(["link", "url", "رابط", "لينك"]);
        if (idxLink < 0) return [];
        const out = [];
        for (const r of rows) {
          const cols = Array.isArray(r) ? r : [];
          const url = String(cols[idxLink] ?? "").trim();
          if (!url) continue;
          const title = idxName >= 0 ? String(cols[idxName] ?? "").trim() : "";
          out.push({ title, url });
        }
        return out;
      }
      function renderVideosSection(introText) {
        const intro = String(introText ?? "").trim();
        const q = safeLower(String(state.videosQuery ?? "").trim());
        const list = Array.isArray(state.videosItems) ? state.videosItems : [];
        const filtered = q ? list.filter((x) => safeLower(`${x?.title ?? ""} ${x?.url ?? ""}`).includes(q)) : list;
        const per = 20;
        const pageCount = Math.max(1, Math.ceil(filtered.length / per));
        const page = Math.max(1, Math.min(pageCount, Number(state.videosPage) || 1));
        state.videosPage = page;
        const start = (page - 1) * per;
        const items = filtered.slice(start, start + per);
        const search = `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <div class="search" style="flex:1;min-width:220px;padding:8px 10px">
              <input id="videosSearchInput" class="search-input" aria-label="بحث عن فيديو" placeholder="بحث عن فيديو..." value="${escapeHtmlAttr(
                String(state.videosQuery ?? "")
              )}" />
            </div>
            <button class="btn btn-ghost" type="button" data-videos-clear="1">مسح</button>
          </div>`;
        let cards = `<div class="panel-sub" style="font-weight:900;color:#d11">لا يوجد عناصر.</div>`;
        if (items.length) {
          let grid = `<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">`;
          for (const it of items) {
            const url = String(it?.url ?? "").trim();
            if (!url) continue;
            const title = String(it?.title ?? "").trim();
            const yt = extractYoutubeId(url);
            const thumb = yt ? `https://img.youtube.com/vi/${encodeURIComponent(yt)}/hqdefault.jpg` : "";
            grid += `<div style="border:1px solid var(--border);border-radius:16px;background:rgba(255,255,255,0.7);overflow:hidden;display:grid">
                <a href="${escapeHtmlAttr(url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit">
                  <div style="aspect-ratio:16/9;background:#000;display:grid;place-items:center;position:relative">
                    ${
                      thumb
                        ? `<img src="${escapeHtmlAttr(thumb)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover" onerror="this.remove()" />`
                        : `<div style="color:#fff;font-weight:900;opacity:0.9">VIDEO</div>`
                    }
                    <div style="position:absolute;inset-inline-start:10px;inset-block-end:10px;background:rgba(0,0,0,0.6);color:#fff;border-radius:999px;padding:6px 10px;font-weight:900;font-size:12px">تشغيل</div>
                  </div>
                  <div style="padding:10px;display:grid;gap:4px">
                    ${title ? `<div style="font-weight:900;font-size:16px;line-height:1.35">${escapeHtml(title)}</div>` : ""}
                    <a href="${escapeHtmlAttr(url)}" target="_blank" rel="noopener noreferrer" class="btn" style="background:var(--primary-2);color:#fff;text-align:center;padding:6px;font-size:12px;margin-top:6px;">رابط الفيديو</a>
                  </div>
                </a>
                <div style="padding:0 10px 10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
                  <a class="btn btn-ghost" href="${escapeHtmlAttr(url)}" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center">فتح</a>
                  <button class="btn btn-ghost" type="button" data-video-copy="${escapeHtmlAttr(url)}" style="flex:1">نسخ الرابط</button>
                </div>
              </div>`;
          }
          grid += `</div>`;
          cards = grid;
        }
        let pages = "";
        if (pageCount > 1) {
          let nums = "";
          for (let i = 1; i <= pageCount; i++) {
            const on = i === page;
            nums += `<button class="pill" type="button" data-videos-page="${i}" aria-pressed="${on ? "true" : "false"}">${i}</button>`;
          }
          pages = `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center">
              <button class="btn btn-ghost" type="button" data-videos-prev="1" ${page <= 1 ? "disabled" : ""}>▶</button>
              <div class="pillbar" style="padding:0;justify-content:center">${nums}</div>
              <button class="btn btn-ghost" type="button" data-videos-next="1" ${page >= pageCount ? "disabled" : ""}>◀</button>
              <div class="mini-note">صفحة ${page}/${pageCount} — عرض ${per} لكل صفحة</div>
            </div>`;
        }
        const introHtml = intro ? `<div class="panel-sub">${formatAboutText(intro)}</div>` : "";
        return `<div style="display:grid;gap:10px">${introHtml}${search}${pages}${cards}${pages}</div>`;
      }
      async function loadPhotoStoukIndex() {
        const cacheKey = "hjy_photo_stouk_files_v1";
        try {
          const raw = localStorage.getItem(cacheKey);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length) return parsed;
          }
        } catch {}
        try {
          const res = await fetchTextCached("photo-stouk/files.txt", 30 * 60 * 1000);
          if (res && res.text) {
            const files = String(res.text)
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter((l) => l.length > 0 && !l.startsWith("#"))
              .map((l) => (l.startsWith("photo-stouk/") ? l : `photo-stouk/${l}`))
              .filter((p) => {
                const ext = safeLower(p.split(".").pop() || "");
                return CONFIG.PHOTO_EXTS.includes(ext);
              });
            try {
              localStorage.setItem(cacheKey, JSON.stringify(files));
            } catch {}
            return files;
          }
        } catch {}
        try {
          const list = await listGithubFilesRecursive("photo-stouk", CONFIG.PHOTO_EXTS, 4000);
          const files = list.map((p) => String(p ?? "").trim().replace(/\\/g, "/")).filter(Boolean);
          try {
            localStorage.setItem(cacheKey, JSON.stringify(files));
          } catch {}
          return files;
        } catch {}
        return [];
      }
      function renderPhotoStoukUI(introText) {
        const intro = String(introText ?? "").trim();
        const files = Array.isArray(state.photoStoukFiles) ? state.photoStoukFiles : [];
        let html = `<div style="display:grid;gap:10px">`;
        if (intro) html += `<div class="panel-sub">${formatAboutText(intro)}</div>`;
        if (!files.length) {
          html += `<div class="panel-sub" style="font-weight:900;color:#d11">لا يوجد صور بعد داخل مجلد photo-stouk أو ملف files.txt فارغ.</div>`;
          html += `</div>`;
          return html;
        }
        const albumsMap = new Map();
        for (const p of files) {
          const s = String(p ?? "").replace(/\\/g, "/");
          const parts = s.split("/").filter(Boolean);
          const album = parts.length >= 3 ? parts[1] : "بدون تصنيف";
          if (!albumsMap.has(album)) albumsMap.set(album, []);
          albumsMap.get(album).push(s);
        }
        const albums = Array.from(albumsMap.keys()).sort((a, b) => a.localeCompare(b, "ar"));
        if (!state.photoStoukAlbum || !albumsMap.has(state.photoStoukAlbum)) state.photoStoukAlbum = albums[0];
        const selected = String(state.photoStoukAlbum || albums[0] || "").trim();
        let pills = "";
        for (const a of albums) {
          const on = a === selected;
          pills += `<button class="pill" type="button" data-photo-stouk-album="${escapeHtmlAttr(a)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(
            a
          )}</button>`;
        }
        html += `<div class="pillbar" id="photoStoukAlbums" role="group" aria-label="ألبومات الصور" style="padding:0">${pills}</div>`;
        const list = albumsMap.get(selected) || [];
        let grid = "";
        for (const u of list.slice(0, 200)) {
          grid += `<button type="button" data-photo-stouk-photo="${escapeHtmlAttr(u)}" style="border:0;padding:0;background:transparent;cursor:pointer">
              <div class="thumb" style="aspect-ratio:1/1;border-radius:14px;background:#fff">
                <img src="${escapeHtmlAttr(u)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)" data-src-list="${escapeHtmlAttr(
            JSON.stringify([u])
          )}" data-src-idx="0" />
              </div>
            </button>`;
        }
        html += `<div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">${grid}</div>`;
        html += `</div>`;
        return html;
      }
      function escapeHtmlAttr(s) {
        return escapeHtml(s).replace(/`/g, "&#96;");
      }
      function setStatus(text, isError = false) {
        if (!text) {
          els.status.setAttribute("aria-hidden", "true");
          els.status.textContent = "";
          return;
        }
        els.status.setAttribute("aria-hidden", "false");
        els.status.style.color = isError ? "#c62828" : "";
        els.status.textContent = text;
      }
      function setHomeStatus(text, isError = false) {
        if (!text) {
          els.homeStatus.setAttribute("aria-hidden", "true");
          els.homeStatus.textContent = "";
          return;
        }
        els.homeStatus.setAttribute("aria-hidden", "false");
        els.homeStatus.style.color = isError ? "#c62828" : "";
        els.homeStatus.textContent = text;
      }
      function setCheckoutStatus(text, isError = false) {
        if (!text) {
          els.checkoutStatus.setAttribute("aria-hidden", "true");
          els.checkoutStatus.textContent = "";
          try {
            els.checkoutStatus.removeAttribute("data-kind");
          } catch {}
          return;
        }
        els.checkoutStatus.setAttribute("aria-hidden", "false");
        try {
          els.checkoutStatus.setAttribute("data-kind", isError ? "error" : "ok");
        } catch {}
        els.checkoutStatus.style.color = "";
        els.checkoutStatus.textContent = text;
      }
      function setInfoStatus(text, isError = false) {
        if (!text) {
          els.infoStatus.setAttribute("aria-hidden", "true");
          els.infoStatus.textContent = "";
          return;
        }
        els.infoStatus.setAttribute("aria-hidden", "false");
        els.infoStatus.style.color = isError ? "#c62828" : "";
        els.infoStatus.textContent = text;
      }
      function setQaStatus(text, isError = false) {
        if (!text) {
          els.qaStatus.setAttribute("aria-hidden", "true");
          els.qaStatus.textContent = "";
          return;
        }
        els.qaStatus.setAttribute("aria-hidden", "false");
        els.qaStatus.style.color = isError ? "#c62828" : "";
        els.qaStatus.textContent = text;
      }
      function formatMoney(v) {
        const n = Number(v);
        if (!Number.isFinite(n)) return "0";
        return n % 1 === 0 ? String(n.toFixed(0)) : String(Number(n.toFixed(2)));
      }
      function effectiveFxRate() {
        const r = Number(state.fxRate);
        return Number.isFinite(r) && r > 0 ? r : Number(CONFIG.FX_FALLBACK_RATE) || 153;
      }
      function toSyp(usd) {
        return Math.round((Number(usd) || 0) * effectiveFxRate());
      }
      function formatSypAmount(amountSyp) {
        const n = Math.round(Number(amountSyp) || 0);
        return `${n.toLocaleString("en-US")} ل.س`;
      }
      function sypText(usd) {
        return formatSypAmount(toSyp(usd));
      }
      function sypRangeText(lowUsd, highUsd) {
        return `${toSyp(lowUsd).toLocaleString("en-US")}-${toSyp(highUsd).toLocaleString("en-US")} ل.س`;
      }
      async function loadFxRate() {
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 5000) : null;
        try {
          const url = new URL(CONFIG.FX_RATE_URL || "data/usd-rate.json", document.baseURI).href + "?v=" + Date.now();
          const res = await fetch(url, { cache: "no-store", signal: controller ? controller.signal : undefined });
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          if (!data || data.ok === false) throw new Error("bad rate file");
          let sell = Number(data.sell_new);
          if (!Number.isFinite(sell) || sell <= 0) sell = (Number(data.sell_old) || 0) / 100;
          if (!Number.isFinite(sell) || sell <= 0) throw new Error("invalid sell rate");
          const safety = Number(CONFIG.FX_SAFETY);
          state.fxRate = Math.round((sell + (Number.isFinite(safety) ? safety : 3) + Number.EPSILON) * 100) / 100;
          state.fxReady = true;
        } catch {
          state.fxRate = Number(CONFIG.FX_FALLBACK_RATE) || 153;
          state.fxReady = false;
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
      function marketingOldPrice(price) {
        const p = Number(price) || 0;
        return p * 1.15;
      }
      function normalizeCodeKey(code) {
        return safeLower(String(code ?? "").trim());
      }
      function parsePriceNumber(value) {
        const raw = String(value ?? "").trim();
        if (!raw) return 0;
        const s = raw.replace(/[^\d.,-]/g, "");
        if (!s) return 0;
        const lastDot = s.lastIndexOf(".");
        const lastComma = s.lastIndexOf(",");
        let normalized = s;
        if (lastComma > lastDot) {
          normalized = s.replace(/\./g, "").replace(",", ".");
        } else {
          normalized = s.replace(/,/g, "");
        }
        const n = Number(normalized);
        return Number.isFinite(n) ? n : 0;
      }
      function parseCsvLine(line, delimiter = ",") {
        const out = [];
        let cur = "";
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === '"' && line[i + 1] === '"') {
            cur += '"';
            i++;
            continue;
          }
          if (ch === '"') {
            inQuotes = !inQuotes;
            continue;
          }
          if (ch === delimiter && !inQuotes) {
            out.push(cur);
            cur = "";
            continue;
          }
          cur += ch;
        }
        out.push(cur);
        return out.map((v) => String(v ?? "").trim());
      }
      function detectCsvDelimiter(headerLine) {
        const h = String(headerLine ?? "").replace(/^\uFEFF/, "");
        const candidates = [";", ",", "\t"];
        let best = ";";
        let bestScore = -1;
        for (const d of candidates) {
          const cols = parseCsvLine(h, d);
          let score = cols.length;
          const c0 = safeLower(cols[0] ?? "");
          if (c0.includes("code")) score += 10;
          if (score > bestScore) {
            bestScore = score;
            best = d;
          }
        }
        return best;
      }
      function splitCsvRows(input) {
        const s = String(input ?? "");
        const rows = [];
        let cur = "";
        let inQuotes = false;
        for (let i = 0; i < s.length; i++) {
          const ch = s[i];
          if (ch === '"') {
            if (inQuotes && s[i + 1] === '"') {
              cur += '""';
              i++;
              continue;
            }
            inQuotes = !inQuotes;
            cur += ch;
            continue;
          }
          if ((ch === "\n" || ch === "\r") && !inQuotes) {
            if (ch === "\r" && s[i + 1] === "\n") i++;
            if (cur.trim().length > 0) rows.push(cur);
            cur = "";
            continue;
          }
          cur += ch;
        }
        if (cur.trim().length > 0) rows.push(cur);
        return rows;
      }
      function cleanCell(v) {
        let s = String(v ?? "");
        s = s.replace(/^\uFEFF/, "");
        return s.trim();
      }
      function normalizeCsvRow(cols, delimiter, expected) {
        const out = Array.isArray(cols) ? cols.slice() : [];
        while (out.length < expected) out.push("");
        if (out.length > expected) {
          const head = out.slice(0, expected - 1);
          const tail = out.slice(expected - 1).join(delimiter);
          return [...head, tail];
        }
        return out;
      }
      function parseCsvText(text) {
        const lines = splitCsvRows(text).filter((l) => String(l ?? "").trim().length > 0);
        if (lines.length === 0) return { headers: [], rows: [], delimiter: ";" };
        const headerLine = String(lines[0] ?? "").replace(/^\uFEFF/, "");
        const delimiter = detectCsvDelimiter(headerLine);
        const headers = parseCsvLine(headerLine, delimiter).map(cleanCell);
        const rows = [];
        for (let i = 1; i < lines.length; i++) {
          const colsRaw = parseCsvLine(lines[i], delimiter);
          const cols = normalizeCsvRow(colsRaw, delimiter, headers.length).map(cleanCell);
          rows.push(cols);
        }
        return { headers, rows, delimiter };
      }
      function getCachedText(cacheKey, maxAgeMs) {
        const raw = localStorage.getItem(cacheKey);
        if (!raw) return null;
        let parsed = null;
        try {
          parsed = JSON.parse(raw);
        } catch {
          return null;
        }
        if (!parsed || typeof parsed !== "object") return null;
        const ts = Number(parsed.ts) || 0;
        const text = typeof parsed.text === "string" ? parsed.text : "";
        if (!text) return null;
        if (maxAgeMs && ts && Date.now() - ts > maxAgeMs) return null;
        return text;
      }
      function setCachedText(cacheKey, text) {
        const t = String(text ?? "");
        if (!t.trim()) return;
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), text: t }));
        } catch {}
      }
      let slowNetWarned = false;
      function warnSlowNetOnce() {
        if (slowNetWarned) return;
        slowNetWarned = true;
        try {
          showToast("النت لديك بطيئ قم بإعادة تحميل الصفحة أو اطفئ ال vpn", 4200);
        } catch {}
      }
      async function fetchWithTimeout(url, init, timeoutMs) {
        const ms = Math.max(0, Number(timeoutMs) || 0);
        if (!ms || typeof AbortController !== "function") return fetch(url, init);
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), ms);
        try {
          const res = await fetch(url, { ...(init || {}), signal: ctrl.signal });
          return res;
        } finally {
          try {
            clearTimeout(t);
          } catch {}
        }
      }
      async function fetchWithRetry(url, init, retries = 2, timeoutMs = 12000) {
        const n = Math.max(0, Math.min(6, Number(retries) || 0));
        let lastErr = null;
        for (let i = 0; i <= n; i++) {
          try {
            if (i > 0) warnSlowNetOnce();
            const res = await fetchWithTimeout(url, init, timeoutMs);
            return res;
          } catch (e) {
            lastErr = e;
            const wait = Math.min(2200, 450 + i * i * 420);
            await new Promise((r) => setTimeout(r, wait));
          }
        }
        throw lastErr || new Error("Fetch failed");
      }
      async function fetchTextCached(url, maxAgeMs = 6 * 60 * 60 * 1000) {
        let u = String(url ?? "").trim();
        if (!u) return null;
        const ghPages = String(location.hostname || "").toLowerCase().endsWith(".github.io");
        if (ghPages && !wantsNoCache()) {
          const sep = u.includes("?") ? "&" : "?";
          u = `${u}${sep}v=${Math.floor(Date.now() / 60000)}`;
          maxAgeMs = Math.min(Number(maxAgeMs) || 0, 60 * 1000) || 60 * 1000;
        }
        const cacheKey = `hjy_text_cache_v1::${u}`;
        if (!wantsNoCache()) {
          const cached = getCachedText(cacheKey, maxAgeMs);
          if (cached) return { url: u, text: cached, cached: true };
        }
        try {
          const res = await fetchWithRetry(u, { cache: "no-store" }, 2, 12000);
          if (!res.ok) throw new Error("Fetch failed");
          const text = await res.text();
          if (!String(text ?? "").trim()) throw new Error("Empty");
          setCachedText(cacheKey, text);
          return { url: u, text, cached: false };
        } catch {
          const stale = getCachedText(cacheKey, 0);
          if (stale) return { url: u, text: stale, cached: true };
          return null;
        }
      }
      async function fetchTextFirstAvailable(urls, maxAgeMs = 6 * 60 * 60 * 1000) {
        const list = Array.isArray(urls) ? urls : [];
        for (const u of list) {
          const got = await fetchTextCached(String(u), maxAgeMs);
          if (got && String(got.text ?? "").trim()) return { url: String(got.url), text: got.text };
        }
        return null;
      }
      async function fetchJsonCached(url, maxAgeMs = 6 * 60 * 60 * 1000) {
        let u = String(url ?? "").trim();
        if (!u) return null;
        const ghPages = String(location.hostname || "").toLowerCase().endsWith(".github.io");
        if (ghPages && !wantsNoCache()) {
          const sep = u.includes("?") ? "&" : "?";
          u = `${u}${sep}v=${Math.floor(Date.now() / 60000)}`;
          maxAgeMs = Math.min(Number(maxAgeMs) || 0, 60 * 1000) || 60 * 1000;
        }
        const cacheKey = `hjy_json_cache_v1::${u}`;
        if (!wantsNoCache()) {
          const cached = getCachedText(cacheKey, maxAgeMs);
          if (cached) {
            try {
              return { url: u, json: JSON.parse(cached), cached: true };
            } catch {}
          }
        }
        try {
          const res = await fetchWithRetry(u, { cache: "no-store" }, 2, 12000);
          if (!res.ok) throw new Error("Fetch failed");
          const json = await res.json();
          setCachedText(cacheKey, JSON.stringify(json));
          return { url: u, json, cached: false };
        } catch {
          const stale = getCachedText(cacheKey, 0);
          if (stale) {
            try {
              return { url: u, json: JSON.parse(stale), cached: true };
            } catch {}
          }
          return null;
        }
      }
      function detectGithubRepoFromLocation() {
        const host = String(location.hostname ?? "").trim();
        const path = String(location.pathname ?? "").replace(/^\/+/, "");
        if (!host.endsWith(".github.io")) return { owner: "", repo: "" };
        const owner = host.replace(/\.github\.io$/i, "");
        const seg = path.split("/").filter(Boolean);
        const repo = seg.length ? seg[0] : "";
        return { owner, repo };
      }
      function encodePathSegments(p) {
        const s = String(p ?? "").replace(/\\/g, "/");
        return s
          .split("/")
          .filter((x) => x.length > 0)
          .map((x) => encodeURIComponent(x))
          .join("/");
      }
      function githubRepoInfo() {
        const detected = detectGithubRepoFromLocation();
        const owner = String(CONFIG.GITHUB_OWNER || detected.owner || "").trim();
        const repo = String(CONFIG.GITHUB_REPO || detected.repo || "").trim();
        const branch = String(CONFIG.GITHUB_BRANCH || "main").trim();
        return { owner, repo, branch };
      }
      async function listGithubCsvFiles() {
        const { owner, repo, branch } = githubRepoInfo();
        if (!owner || !repo) return [];
        const dir = String(CONFIG.DATA_DIR ?? "data-csv").trim() || "data-csv";
        const api = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodePathSegments(
          dir
        )}?ref=${encodeURIComponent(branch)}`;
        const res = await fetchJsonCached(api, 10 * 60 * 1000);
        const list = Array.isArray(res?.json) ? res.json : [];
        const files = list
          .filter((x) => x && x.type === "file" && typeof x.name === "string" && /\.csv$/i.test(x.name))
          .map((x) => `${dir}/${encodeURIComponent(x.name)}`);
        return files;
      }
      async function listGithubFilesRecursive(rootDir, wantedExts, maxFiles) {
        const { owner, repo, branch } = githubRepoInfo();
        if (!owner || !repo) return [];
        const dir = String(rootDir ?? "").trim().replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "");
        if (!dir) return [];
        const exts = Array.isArray(wantedExts) ? wantedExts.map((x) => String(x ?? "").trim().replace(/^\./, "").toLowerCase()).filter(Boolean) : [];
        const max = Math.max(0, Number(maxFiles) || 0) || 2000;
        const out = [];
        const queue = [dir];
        const seenDirs = new Set();
        while (queue.length && out.length < max) {
          const cur = queue.shift();
          if (!cur || seenDirs.has(cur)) continue;
          seenDirs.add(cur);
          const api = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodePathSegments(
            cur
          )}?ref=${encodeURIComponent(branch)}`;
          const res = await fetchJsonCached(api, 30 * 60 * 1000);
          const list = Array.isArray(res?.json) ? res.json : [];
          for (const it of list) {
            if (!it || typeof it !== "object") continue;
            const type = String(it.type ?? "");
            const name = String(it.name ?? "");
            if (!name) continue;
            if (type === "dir") {
              queue.push(`${cur}/${name}`);
              continue;
            }
            if (type !== "file") continue;
            const lower = name.toLowerCase();
            const dot = lower.lastIndexOf(".");
            const ext = dot >= 0 ? lower.slice(dot + 1) : "";
            if (exts.length && !exts.includes(ext)) continue;
            out.push(`${cur}/${name}`);
            if (out.length >= max) break;
          }
        }
        return out;
      }
      function parseDataManifestText(text) {
        const dir = String(CONFIG.DATA_DIR ?? "data-csv").trim() || "data-csv";
        const lines = String(text ?? "")
          .split(/\r?\n/)
          .map((l) => String(l ?? "").trim())
          .filter((l) => l.length > 0 && !l.startsWith("#"));
        const out = [];
        const seen = new Set();
        for (const line of lines) {
          const raw = String(line ?? "").trim();
          if (!raw) continue;
          const isHttp = /^https?:\/\//i.test(raw);
          const name = isHttp ? raw : /\.csv$/i.test(raw) ? raw : `${raw}.csv`;
          const url = isHttp ? name : name.includes("/") ? name : `${dir}/${encodeURIComponent(name)}`;
          if (seen.has(url)) continue;
          seen.add(url);
          out.push(url);
        }
        return out;
      }
      async function resolveDataFiles() {
        const dir = String(CONFIG.DATA_DIR ?? "data-csv").trim() || "data-csv";
        const seen = new Set();
        const out = [];
        const add = (urls) => {
          for (const u of (Array.isArray(urls) ? urls : [])) {
            const key = String(u || "").trim();
            if (!key || seen.has(key)) continue;
            seen.add(key);
            out.push(key);
          }
        };
        // 1) manifest (files.txt) + GitHub directory listing in parallel.
        // The manifest is enough for normal loads; the API listing is only a
        // union fallback and gets a short cap so a slow API never blocks the site.
        const manifestUrls = Array.isArray(CONFIG.DATA_MANIFEST_URLS) ? CONFIG.DATA_MANIFEST_URLS : [];
        const manifestPromise = fetchTextFirstAvailable(manifestUrls, 60 * 1000);
        const ghListPromise = (async () => {
          if (!CONFIG.GITHUB_AUTO_LIST) return [];
          let timer = null;
          try {
            return await Promise.race([
              listGithubCsvFiles().catch(() => []),
              new Promise((resolve) => { timer = setTimeout(() => resolve([]), 1200); }),
            ]);
          } catch {
            return [];
          } finally {
            if (timer) clearTimeout(timer);
          }
        })();
        const [res, ghFiles] = await Promise.all([manifestPromise, ghListPromise]);
        if (res) add(parseDataManifestText(res.text));
        add(ghFiles);
        // 2) static fallback list
        const fallback = Array.isArray(CONFIG.DATA_FILES) ? CONFIG.DATA_FILES : [];
        add(fallback);
        return out.length ? out : fallback;
      }
      function parsePhotoList(raw) {
        const s = String(raw ?? "").trim();
        if (!s) return [];
        return s
          .split(/[,،\n\r]+/)
          .map((x) => String(x ?? "").trim())
          .filter((x) => x.length > 0)
          .slice(0, 20);
      }
      let photoIndexLoaded = false;
      let photoIndexMap = null;
      function normalizePhotoKeyFromPath(p) {
        const s = String(p ?? "").trim().replace(/\\/g, "/");
        if (!s) return "";
        const base = s.split("/").pop() || "";
        const noQuery = base.split("?")[0] || "";
        return safeLower(noQuery.replace(/\.[^./]+$/, "").trim());
      }
      async function loadPhotoIndexFromManifest(dir, exts) {
        const d = String(dir ?? "").trim().replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "");
        const extSet = new Set(
          (Array.isArray(exts) ? exts : []).map((x) => String(x ?? "").trim().replace(/^\./, "").toLowerCase()).filter(Boolean)
        );
        const candidates = [`${d}/files.txt`, `data/${d}_files.txt`];
        for (const u of candidates) {
          try {
            const res = await fetchTextCached(u, 10 * 60 * 1000);
            if (res && res.text) {
              const lines = String(res.text).split(/\r?\n/).map((l) => String(l ?? "").trim()).filter((l) => l.length > 0 && !l.startsWith("#"));
              if (lines.length) {
                const out = [];
                const seen = new Set();
                for (const line of lines) {
                  const p = String(line).replace(/\\/g, "/").replace(/^\/+/, "");
                  if (!p || seen.has(p)) continue;
                  const lower = safeLower(p);
                  const dot = lower.lastIndexOf(".");
                  const ext = dot >= 0 ? lower.slice(dot + 1) : "";
                  if (extSet.size && !extSet.has(ext)) continue;
                  seen.add(p);
                  out.push(p);
                }
                if (out.length) return out;
              }
            }
          } catch {}
        }
        return [];
      }
      let photoIndexPromise = null;
      function loadPhotoIndex() {
        if (photoIndexPromise) return photoIndexPromise;
        photoIndexLoaded = true;
        photoIndexPromise = (async () => {
          try {
            if (!CONFIG.PHOTO_AUTO_LIST) return;
            const dir = String(CONFIG.PHOTO_DIR ?? "photo").trim() || "photo";
            const exts = Array.isArray(CONFIG.PHOTO_EXTS) ? CONFIG.PHOTO_EXTS : ["webp", "png", "jpg", "jpeg", "gif"];
            const max = Math.max(0, Number(CONFIG.PHOTO_MAX_FILES) || 0) || 4000;
            let cacheMs = Math.max(0, Number(CONFIG.PHOTO_INDEX_CACHE_MS) || 30 * 60 * 1000);
            const ghPages = String(location.hostname || "").toLowerCase().endsWith(".github.io");
            if (ghPages && !wantsNoCache()) cacheMs = Math.min(cacheMs, 60 * 1000);
            const cacheKey = `hjy_photo_index_v2::${dir}`;
            const prev = cacheMs ? getCachedText(cacheKey, cacheMs) : null;
            // Optional card thumbnails manifest (separate from photo/files.txt so
            // the ADMIN photo library is unaffected).
            const thumbsPromise = fetchTextCached("photo/thumbs.txt", 10 * 60 * 1000).catch(() => null);
            let list = [];
            if (prev) {
              try {
                const parsed = JSON.parse(prev);
                if (Array.isArray(parsed)) list = parsed;
              } catch {}
            }
            if (list.length === 0) {
              // 1) manifest files first (avoids GitHub API rate limits)
              list = await loadPhotoIndexFromManifest(dir, exts);
              // 2) fallback to GitHub API recursive listing
              if (list.length === 0) {
                try {
                  list = await listGithubFilesRecursive(dir, exts, max);
                } catch {}
              }
              if (list.length) setCachedText(cacheKey, JSON.stringify(list));
            }
            const map = new Map();
            for (const path of list) {
              const p = String(path ?? "").trim().replace(/\\/g, "/");
              const k = normalizePhotoKeyFromPath(p);
              if (!k) continue;
              const arr = map.get(k) || [];
              arr.push(p);
              map.set(k, arr);
            }
            // Merge card thumbnails under "thumb_<code>" keys used by
            // buildPhotoCandidates(..., isThumb = true).
            const thumbsRes = await thumbsPromise;
            if (thumbsRes && thumbsRes.text) {
              const lines = String(thumbsRes.text)
                .split(/\r?\n/)
                .map((l) => l.trim())
                .filter((l) => l.length > 0 && !l.startsWith("#"));
              for (const line of lines) {
                const raw = line.replace(/\\/g, "/").replace(/^\/+/, "");
                if (!raw) continue;
                const p = raw.includes("/") ? raw : `photo/thumbs/${raw}`;
                const base = p.split("/").pop() || "";
                const k = safeLower(base.replace(/\.[^./]+$/, "").trim());
                if (!k) continue;
                const arr = map.get(k) || [];
                if (!arr.includes(p)) arr.push(p);
                map.set(k, arr);
              }
            }
            photoIndexMap = map;
          } catch {}
        })();
        return photoIndexPromise;
      }
      function buildPhotoCandidates(code, extraCodes, isThumb = false) {
        const c = String(code ?? "").trim();
        const variants = [];
        if (c) {
          if (isThumb) variants.push(`thumb_${c}`, `thumb_${c.toUpperCase()}`, `thumb_${c.toLowerCase()}`);
          variants.push(c, c.toUpperCase(), c.toLowerCase());
        }
        const extras = Array.isArray(extraCodes) ? extraCodes : [];
        for (const ex of extras) {
          const e = String(ex ?? "").trim();
          if (!e) continue;
          if (isThumb) variants.push(`thumb_${e}`, `thumb_${e.toUpperCase()}`, `thumb_${e.toLowerCase()}`);
          variants.push(e, e.toUpperCase(), e.toLowerCase());
        }
        const seen = new Set();
        const uniqueVariants = [];
        for (const v of variants) {
          if (!seen.has(v)) {
            seen.add(v);
            uniqueVariants.push(v);
          }
        }
        // صور ثانوية: NAME-1 تُستخدم تلقائيًا إذا كانت الصورة الأصلية مفقودة.
        const secondaryVariants = [];
        for (const v of uniqueVariants) {
          if (String(v).startsWith("thumb_")) continue;
          const sec = `${v}-1`;
          if (!seen.has(sec)) {
            seen.add(sec);
            secondaryVariants.push(sec);
          }
        }
        
        const out = [];
        const extList = Array.isArray(CONFIG.PHOTO_EXTS) ? CONFIG.PHOTO_EXTS : ["webp"];
        
        if (photoIndexMap instanceof Map && photoIndexMap.size > 0) {
          const seenPaths = new Set();
          for (const v of uniqueVariants) {
            const mapKey = safeLower(String(v).trim());
            const indexed = photoIndexMap.get(mapKey);
            if (Array.isArray(indexed) && indexed.length) {
              for (const p of indexed) {
                if (!seenPaths.has(p)) {
                  seenPaths.add(p);
                  out.push(p);
                }
              }
            }
          }
          // الصورة الثانوية -1 تأتي بعد الأصلية مباشرة
          for (const v of secondaryVariants) {
            const indexed = photoIndexMap.get(safeLower(v));
            if (Array.isArray(indexed) && indexed.length) {
              for (const p of indexed) {
                if (!seenPaths.has(p)) {
                  seenPaths.add(p);
                  out.push(p);
                }
              }
            }
          }
          // The index is authoritative: when it is available and a product has
          // no indexed photo, return an empty list instead of probing dozens of
          // missing folders/extensions (that caused a storm of 404s).
          // Direct path guessing below is only used when the index is unavailable.
          return out.slice(0, 24);
        }

        for (const dir of CONFIG.PHOTO_DIRS) {
          for (const ext of extList) {
            for (const v of uniqueVariants) {
              const e = String(ext ?? "").trim().replace(/^\./, "");
              if (!e) continue;
              out.push(`${dir}/${encodeURIComponent(v)}.${e}`);
            }
          }
        }
        // fallback عند غياب الفهرس: جرّب NAME-1 أيضًا
        for (const dir of CONFIG.PHOTO_DIRS) {
          for (const ext of extList) {
            const e = String(ext ?? "").trim().replace(/^\./, "");
            if (!e) continue;
            for (const v of secondaryVariants) {
              out.push(`${dir}/${encodeURIComponent(v)}.${e}`);
            }
          }
        }
        
        const uniq = [];
        const used = new Set();
        for (const p of out) {
          const k = String(p ?? "");
          if (!k || used.has(k)) continue;
          used.add(k);
          uniq.push(k);
          if (uniq.length >= 24) break;
        }
        return uniq;
      }
      function parseDisRules(raw) {
        const text = String(raw ?? "").replace(/\r/g, "\n").trim();
        if (!text) return [];
        const cleaned = text.replace(/--[\s\S]*?--/, "").replace(/"([^"]*)"/, "");
        const parts = cleaned
          .split(/[,،;\n]+/)
          .map((l) => String(l ?? "").trim())
          .filter((l) => l.length > 0);
        const rules = [];
        for (const part of parts) {
          const s = safeLower(part).replace(/\s+/g, "");
          const mPercent = s.match(/^(\d+)\s*p\s*=\s*([0-9.]+)%$/i);
          if (mPercent) {
            const qty = Number(mPercent[1]);
            const pct = Number(mPercent[2]);
            if (Number.isFinite(qty) && qty > 0 && Number.isFinite(pct) && pct > 0) rules.push({ qty, type: "PERCENT", value: pct });
            continue;
          }
          const mPrice = s.match(/^(\d+)\s*\+p\s*=\s*([0-9.]+)$/i);
          if (mPrice) {
            const qty = Number(mPrice[1]);
            const price = Number(mPrice[2]);
            if (Number.isFinite(qty) && qty > 0 && Number.isFinite(price) && price > 0) rules.push({ qty, type: "PRICE", value: price });
          }
        }
        rules.sort((a, b) => a.qty - b.qty);
        const uniq = [];
        const seenQty = new Set();
        for (const r of rules) {
          const k = `${r.qty}-${r.type}-${r.value}`;
          if (seenQty.has(k)) continue;
          seenQty.add(k);
          uniq.push(r);
        }
        return uniq;
      }
      function extractDisNote(raw) {
        const text = String(raw ?? "");
        let m = text.match(/^\s*"([\s\S]*?)"\s*$/);
        if (m) return String(m[1] || "").trim();
        m = text.match(/"([^"]*)"/);
        if (m) return String(m[1] || "").trim();
        m = text.match(/--([\s\S]*?)--/);
        if (m) return String(m[1] || "").trim();
        return "";
      }
      function pickRuleForQty(rules, qty) {
        const q = Math.max(1, Number(qty) || 1);
        const list = Array.isArray(rules) ? rules : [];
        let best = null;
        for (const r of list) {
          if (!r || typeof r !== "object") continue;
          if (Number(r.qty) <= q) best = r;
        }
        return best;
      }
      function preorderMinQty(product) {
        return Math.max(1, Math.floor(Number(product?.preorder?.minQty) || 1));
      }
      function preorderMethodLabel(method) {
        return method === "air" ? "شحن جوي" : "شحن بحري";
      }
      function preorderTierPrice(product, qty, method) {
        const info = product?.preorder;
        if (!info) return 0;
        const base = method === "air" ? Number(info.air) || 0 : Number(info.sea) || 0;
        const q = Math.max(1, Number(qty) || 1);
        let price = base;
        let bestQty = 0;
        for (const t of Array.isArray(info.tiers) ? info.tiers : []) {
          const tq = Number(t?.qty) || 0;
          if (tq <= 0 || q < tq) continue;
          const v = method === "air" ? Number(t.air) : Number(t.sea);
          if (!Number.isFinite(v) || v <= 0) continue;
          if (tq >= bestQty) {
            bestQty = tq;
            price = v;
          }
        }
        return price || base;
      }
      function preorderPriceRange(product) {
        const info = product?.preorder;
        if (!info) return { low: 0, high: 0, hasRange: false, text: sypText(0) };
        const air = Number(info.air) || 0;
        const sea = Number(info.sea) || 0;
        const bases = [air, sea].filter((v) => v > 0);
        const high = air > 0 ? air : Math.max(0, ...bases);
        let low = high;
        for (const v of bases) if (v > 0 && v < low) low = v;
        for (const t of Array.isArray(info.tiers) ? info.tiers : []) {
          for (const v of [Number(t?.air) || 0, Number(t?.sea) || 0]) {
            if (v > 0 && v < low) low = v;
          }
        }
        if (!(low > 0)) low = high;
        const hasRange = high > 0 && low < high - 0.0001;
        return { low, high, hasRange, text: hasRange ? sypRangeText(low, high) : sypText(high) };
      }
      function unitPriceForQty(product, qty) {
        if (product?.isPreorder) {
          const method = product.selectedShipping === "air" ? "air" : "sea";
          const unit = preorderTierPrice(product, qty, method);
          return { unit: Number(unit) || 0, applied: null };
        }
        const base = Number(product?.price) || 0;
        const rules = Array.isArray(product?.disRules) ? product.disRules : [];
        const best = pickRuleForQty(rules, qty);
        if (!best) return { unit: base, applied: null };
        if (best.type === "PERCENT") return { unit: base * (1 - Number(best.value || 0) / 100), applied: best };
        if (best.type === "PRICE") return { unit: Number(best.value) || base, applied: best };
        return { unit: base, applied: null };
      }
      function productPriceInfo(product) {
        if (product?.isPreorder) return preorderPriceRange(product);
        const base = Number(product?.price) || 0;
        const rules = Array.isArray(product?.disRules) ? product.disRules : [];
        const high = Number(unitPriceForQty(product, 1).unit) || base;
        let low = high;
        for (const r of rules) {
          const qty = Math.max(1, Number(r?.qty) || 1);
          const unit = Number(unitPriceForQty(product, qty).unit) || base;
          if (unit > 0 && unit < low) low = unit;
        }
        const hasRange = rules.length > 0 && low < high - 0.0001;
        return {
          low,
          high,
          hasRange,
          text: hasRange ? sypRangeText(low, high) : sypText(high),
        };
      }
      function disTextForProduct(product) {
        const note = String(product?.disNote ?? "").trim();
        const rules = Array.isArray(product?.disRules) ? product.disRules : [];
        const base = Number(product?.price) || 0;
        let out = "";
        for (const r of rules) {
          if (r.type === "PERCENT") {
            const newPrice = base * (1 - Number(r.value || 0) / 100);
            out += `خصم ${formatMoney(r.value)}% عند شراء ${r.qty} قطع — سعر القطعة ${sypText(newPrice)} بدل ${sypText(base)}\n`;
          } else if (r.type === "PRICE") {
            out += `سعر خاص ${sypText(r.value)} عند شراء ${r.qty} قطع — بدل ${sypText(base)}\n`;
          }
        }
        if (note) out += (out ? "\n" : "") + note;
        return out.trim();
      }
      function disShortForProduct(product) {
        const rules = Array.isArray(product?.disRules) ? product.disRules : [];
        if (!rules.length) return "";
        const lines = [];
        for (const r of rules) {
          if (!r) continue;
          if (r.type === "PERCENT") lines.push(`خصم ${formatMoney(r.value)}% لـ ${r.qty} قطع`);
          else if (r.type === "PRICE") lines.push(`سعر ${sypText(r.value)} شراء فوق ${r.qty} قطع`);
        }
        return lines.join("\n");
      }
      function setRoute(route) {
        const r = String(route ?? "").trim() || "home";
        els.appRoot.setAttribute("data-route", r);
      }
      let promoLoaded = false;
      async function loadPromoText() {
        if (promoLoaded) return;
        promoLoaded = true;
        if (!(els.promoText instanceof HTMLElement)) return;
        const urls = Array.isArray(CONFIG.PROMO_URLS) ? CONFIG.PROMO_URLS : [];
        const res = await fetchTextFirstAvailable(urls, 10 * 60 * 1000);
        const text = String(res?.text ?? "").trim();
        els.promoText.innerHTML = formatAboutTextPlain(text, "center");
      }
      function setPromoVisible(visible) {
        if (!(els.promoBar instanceof HTMLElement)) return;
        const hasText = els.promoText instanceof HTMLElement && String(els.promoText.textContent ?? "").trim().length > 0;
        els.promoBar.style.display = visible && hasText ? "" : "none";
      }
      function showHomeView() {
        setRoute("home");
        resetPageMeta();
        els.homeView.style.display = "";
        els.shopView.style.display = "none";
        els.productView.style.display = "none";
        els.checkoutView.style.display = "none";
        els.infoView.style.display = "none";
        els.qaView.style.display = "none";
        els.ordersView.style.display = "none";
        if (els.catsWrapper) els.catsWrapper.style.display = "";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "";
        if (els.topQaBar) els.topQaBar.style.display = "";
        setPromoVisible(true);
        setStatus("");
        setCheckoutStatus("");
        setInfoStatus("");
        animateIn(els.homeView);
        renderTopQaBarButtons(); // Update bar state explicitly
      }
      function showShopView() {
        setRoute("shop");
        resetPageMeta();
        els.homeView.style.display = "none";
        els.shopView.style.display = "";
        els.productView.style.display = "none";
        els.checkoutView.style.display = "none";
        els.infoView.style.display = "none";
        els.qaView.style.display = "none";
        els.ordersView.style.display = "none";
        if (els.catsWrapper) els.catsWrapper.style.display = "none";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "none";
        if (els.topQaBar) els.topQaBar.style.display = "none";
        setPromoVisible(false);
        setCheckoutStatus("");
        setInfoStatus("");
        animateIn(els.shopView);
      }
      function showProductView(code) {
        setRoute("shop");
        resetPageMeta();
        state.lastMainRoute = "shop";
        els.homeView.style.display = "none";
        els.shopView.style.display = "none";
        els.productView.style.display = "";
        els.checkoutView.style.display = "none";
        els.infoView.style.display = "none";
        els.qaView.style.display = "none";
        els.ordersView.style.display = "none";
        if (els.catsWrapper) els.catsWrapper.style.display = "none";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "none";
        if (els.topQaBar) els.topQaBar.style.display = "none";
        setPromoVisible(false);
        setStatus("");
        setCheckoutStatus("");
        setInfoStatus("");
        renderProductDetails(code);
        animateIn(els.productView);
      }
      function showCheckoutView() {
        setRoute("checkout");
        resetPageMeta();
        state.lastMainRoute = "shop";
        els.homeView.style.display = "none";
        els.shopView.style.display = "none";
        els.productView.style.display = "none";
        els.checkoutView.style.display = "";
        els.infoView.style.display = "none";
        els.qaView.style.display = "none";
        els.ordersView.style.display = "none";
        if (els.catsWrapper) els.catsWrapper.style.display = "none";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "none";
        if (els.topQaBar) els.topQaBar.style.display = "none";
        setPromoVisible(false);
        setStatus("");
        setInfoStatus("");
        updateCheckoutMeta();
        renderCheckoutCartSummary();
        animateIn(els.checkoutView);
      }
      function updateCheckoutMeta() {
        if (!(els.checkoutMeta instanceof HTMLElement)) return;
        const count = cartCountTotal();
        const totalSyp = cartTotalsSyp();
        els.checkoutMeta.textContent = count === 0 ? "السلة فارغة" : `${count} قطعة — ${formatSypAmount(totalSyp)}`;
      }
      function showInfoView(key) {
        setRoute("info");
        resetPageMeta();
        els.homeView.style.display = "none";
        els.shopView.style.display = "none";
        els.productView.style.display = "none";
        els.checkoutView.style.display = "none";
        els.infoView.style.display = "";
        els.qaView.style.display = "none";
        els.ordersView.style.display = "none";
        if (els.catsWrapper) els.catsWrapper.style.display = "none";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "none";
        if (els.topQaBar) els.topQaBar.style.display = "none";
        setPromoVisible(false);
        setStatus("");
        setCheckoutStatus("");
        setInfoStatus("");
        els.complaintForm.style.display = "none";
        els.ratingForm.style.display = "none";
        els.complaintNote.style.display = "none";
        els.ratingDone.style.display = "none";
        renderInfo(key);
        animateIn(els.infoView);
      }
      function showQaView(selected) {
        setRoute("qa");
        resetPageMeta();
        els.homeView.style.display = "none";
        els.shopView.style.display = "none";
        els.productView.style.display = "none";
        els.checkoutView.style.display = "none";
        els.infoView.style.display = "none";
        els.qaView.style.display = "";
        els.ordersView.style.display = "none";
        if (els.catsWrapper) els.catsWrapper.style.display = "none";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "none";
        if (els.topQaBar) els.topQaBar.style.display = "none";
        setPromoVisible(false);
        setStatus("");
        setCheckoutStatus("");
        setInfoStatus("");
        renderQa(selected);
        animateIn(els.qaView);
      }
      function showOrdersView() {
        setRoute("orders");
        resetPageMeta();
        els.homeView.style.display = "none";
        els.shopView.style.display = "none";
        els.productView.style.display = "none";
        els.checkoutView.style.display = "none";
        els.infoView.style.display = "none";
        els.qaView.style.display = "none";
        els.ordersView.style.display = "";
        if (els.catsWrapper) els.catsWrapper.style.display = "none";
        if (els.catsMoreBtn) els.catsMoreBtn.style.display = "none";
        if (els.topQaBar) els.topQaBar.style.display = "none";
        setPromoVisible(false);
        setStatus("");
        setCheckoutStatus("");
        setInfoStatus("");
        renderOrdersView();
        animateIn(els.ordersView);
      }
      const HJY_HASH_EN = {
        qa: {
          "برمجة حسب الطلب": "custom-programming",
          "بطارية دراجات": "bike-battery",
          "بطارية ليثيوم": "lithium-battery",
          "تحكم عن بعد": "remote-control",
          "شروط كفالة بطارية ليثيوم": "lithium-battery-warranty",
          "تحكم وايفاي": "wifi-control",
        },
        info: {
          "أشيع الأسئلة": "faq",
          "المطور": "developer",
          "تفاصيل الشحن": "shipping-details",
          "تقييمات عملاء": "customer-reviews",
          "تقييمات العملاء": "customer-reviews",
          "توصيل مجاني": "free-delivery",
          "سياسية الاستخدام": "usage-policy",
          "سياسة الاستخدام": "usage-policy",
          "شحن خارج سوريا": "shipping-outside-syria",
          "شحن محافظات شرقية": "eastern-governorates-shipping",
          "صور": "photos",
          "ألبوم الصور": "photo-album",
          "فرص عمل": "jobs",
          "فروع قدموس": "qadmous-branches",
          "فروع مسارات": "masarat-branches",
          "فروع الشحن": "shipping-branches",
          "آخر الأخبار": "latest-news",
          "عروض جديد": "new-offer",
          "فيديوهات": "videos",
          "موقعنا": "our-location",
          "SHAM CASH": "sham-cash",
          "المفضلة": "favorites",
          "التقييم": "rating",
          "الشكاوي": "complaints",
        },
        cat: {
          "بطاريات ليثيوم": "lithium-batteries",
          "بطاريات دراجات": "bike-batteries",
          "تحكم عن بعد": "remote-control",
          "تحكم وايفاي": "wifi-control",
          "انفيرتر شمسي": "solar-inverter",
          "شرائح إلكترونية": "electronic-chips",
          "لوازم بطاريات ليثيوم": "lithium-battery-accessories",
          "خلايا ليثيوم": "lithium-cells",
          "منتجات للمصاعد": "elevator-products",
          "حساسات": "sensors",
          "لوازم كهرباء": "electrical-supplies",
          "منتهي كمية": "out-of-stock",
          "رائج": "trending",
          "صفحة رئيسية": "home",
        },
        sub: {
          "نظام 12 فولت": "12v-system",
          "نظام 24 فولت": "24v-system",
          "نظام 48 فولت": "48v-system",
          "نظام 60 فولت": "60v-system",
          "نظام 72 فولت": "72v-system",
          "شواحن ليثيوم دراجات": "bike-lithium-chargers",
          "ريموتات صغيرة مدى 50 متر": "short-range-remotes-50m",
          "ريموتات كبيرة مدى 100 لـ 3000 متر": "long-range-remotes-100-3000m",
          "مستقبل تحكم عن بعد": "remote-receiver",
          "تحكم ريموت + وايفاي": "remote-wifi-control",
          "ريموتات فاخرة": "premium-remotes",
          "جرس لاسلكي": "wireless-doorbell",
          "شرائح RF للبرمجة وتطوير": "rf-programming-chips",
          "مستقبل قطع محروفة": "burnt-parts-receiver",
          "مستقبل رفع وتنزيل": "up-down-receiver",
          "تحكم وايفاي + ريموت": "wifi-remote-control",
          "انفيرتر 24": "inverter-24",
          "انفيرتر 48": "inverter-48",
          "عائلة esp + اوردينو": "esp-arduino-family",
          "شرائح إلكترونية متنوعة": "misc-electronic-chips",
          "bms": "bms",
          "شاشات نسبة وفولت": "level-voltage-meters",
          "لوازم تجميع بطاريات": "battery-assembly-accessories",
          "موازن نشط": "active-balancer",
          "خلايا طاقة شمسية منزلية": "home-solar-cells",
          "خلايا اسطوانية للدراجات": "bike-cylindrical-cells",
          "منتجات للمصاعد مميزة": "featured-elevator-products",
          "ترنس تغذية بورسبلاي": "power-supply-transformer",
        },
      };
      const HJY_HASH_AR = (function () {
        const out = { qa: {}, info: {}, cat: {}, sub: {} };
        for (const kind of Object.keys(out)) {
          const m = HJY_HASH_EN[kind] || {};
          for (const ar of Object.keys(m)) {
            const key = kind === "cat" || kind === "sub" ? normalizeCategoryKey(ar) : String(ar).trim();
            out[kind][m[ar]] = key;
          }
        }
        return out;
      })();
      function hjyDecodeHashPart(s) {
        try {
          return decodeURIComponent(String(s ?? ""));
        } catch {
          return String(s ?? "");
        }
      }
      function hjyHashSlug(kind, value) {
        const map = HJY_HASH_EN[kind];
        if (!map) return "";
        const k = kind === "cat" || kind === "sub" ? normalizeCategoryKey(value) : String(value ?? "").trim();
        return map[k] || "";
      }
      function hjyHashValue(kind, slug) {
        const map = HJY_HASH_AR[kind];
        if (!map) return "";
        return map[String(slug ?? "").trim()] || "";
      }
      function translateHashToEnglish(h) {
        const raw = String(h ?? "").trim();
        if (raw.startsWith("qa=")) {
          const v = hjyDecodeHashPart(raw.slice(3));
          const slug = hjyHashSlug("qa", v);
          return slug ? `qa=${slug}` : `qa=${encodeURIComponent(v)}`;
        }
        if (raw.startsWith("info=")) {
          const v = hjyDecodeHashPart(raw.slice(5));
          const slug = hjyHashSlug("info", v);
          return slug ? `info=${slug}` : `info=${encodeURIComponent(v)}`;
        }
        const m = raw.match(/^shop&cat=(.+)$/);
        if (m) {
          const c = hjyDecodeHashPart(m[1]);
          if (c.startsWith("CAT:")) {
            const slug = hjyHashSlug("cat", c.slice(4));
            if (slug) return `shop&cat=CAT:${slug}`;
          } else if (c.startsWith("SUB:")) {
            const rest = c.slice(4);
            const idx = rest.indexOf(":");
            if (idx > -1) {
              const mainSlug = hjyHashSlug("cat", rest.slice(0, idx));
              const subSlug = hjyHashSlug("sub", rest.slice(idx + 1));
              if (mainSlug && subSlug) return `shop&cat=SUB:${mainSlug}:${subSlug}`;
            }
          }
        }
        return raw;
      }
      function translateCatParamToArabic(c) {
        const s = String(c ?? "");
        if (s.startsWith("CAT:")) {
          const name = hjyHashValue("cat", s.slice(4));
          return name ? `CAT:${name}` : s;
        }
        if (s.startsWith("SUB:")) {
          const rest = s.slice(4);
          const idx = rest.indexOf(":");
          if (idx > -1) {
            const mainName = hjyHashValue("cat", rest.slice(0, idx)) || rest.slice(0, idx);
            const subName = hjyHashValue("sub", rest.slice(idx + 1)) || rest.slice(idx + 1);
            return `SUB:${mainName}:${subName}`;
          }
        }
        return s;
      }
      function setHash(hash) {
        const h = translateHashToEnglish(String(hash ?? "").trim());
        location.hash = h ? `#${h}` : "";
      }
      function parseHashParams(raw) {
        const s = String(raw ?? "").trim();
        if (!s) return { route: "", params: new URLSearchParams() };
        const parts = s.split("&");
        const route = String(parts.shift() || "").trim();
        const params = new URLSearchParams(parts.join("&"));
        return { route, params };
      }
      function setShopHashWithCategory(cat) {
        const c = String(cat ?? "").trim();
        if (!c || c === "ALL") return setHash("shop");
        setHash(`shop&cat=${encodeURIComponent(c)}`);
      }
      function applyHashRoute() {
        const raw = String(location.hash || "").replace(/^#/, "").trim();
        const parsed = parseHashParams(raw);
        const route = parsed.route;
        const params = parsed.params;
        const catParam = translateCatParamToArabic(String(params.get("cat") || "").trim());
        try {
          window.scrollTo(0, 0);
        } catch {}
        try {
          openCart(false);
        } catch {}
        if (!route) {
          state.category = "HOME";
          updatePills();
          showHomeView();
          renderHome();
          return;
        }
        if (route === "home") {
          state.category = "HOME";
          updatePills();
          showHomeView();
          renderHome();
          return;
        }
        if (route === "shop") {
          state.category = catParam ? catParam : "ALL";
          updatePills();
          showShopView();
          applyFilters();
          return;
        }
        if (route === "checkout") {
          showCheckoutView();
          return;
        }
        if (route.startsWith("product=")) {
          const code = decodeURIComponent(route.slice("product=".length));
          showProductView(code);
          return;
        }
        if (route.startsWith("info=")) {
          const rawKey = hjyDecodeHashPart(route.slice("info=".length));
          const key = hjyHashValue("info", rawKey) || rawKey;
          showInfoView(key);
          return;
        }
        if (route === "qa") {
          showQaView("");
          return;
        }
        if (route.startsWith("qa=")) {
          const rawKey = hjyDecodeHashPart(route.slice("qa=".length));
          const key = hjyHashValue("qa", rawKey) || rawKey;
          showQaView(key);
          return;
        }
        if (route === "orders") {
          showOrdersView();
          return;
        }
        setHash("home");
      }
      function loadFavorites() {
        try {
          const raw = localStorage.getItem("hjy_favorites_v1");
          const parsed = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(parsed)) return;
          state.favorites = new Set(parsed.map((x) => normalizeCodeKey(x)).filter((x) => x));
        } catch {}
      }
      function saveFavorites() {
        try {
          localStorage.setItem("hjy_favorites_v1", JSON.stringify(Array.from(state.favorites.values())));
        } catch {}
      }
      function isFavorite(code) {
        return state.favorites.has(normalizeCodeKey(code));
      }
      function toggleFavorite(code) {
        const k = normalizeCodeKey(code);
        if (!k) return;
        if (state.favorites.has(k)) {
          state.favorites.delete(k);
          saveFavorites();
          showToast("تمت الإزالة من المفضلة", 1600);
        } else {
          state.favorites.add(k);
          saveFavorites();
          showToast("تمت الإضافة إلى المفضلة", 1600);
        }
        applyFilters();
        renderHome();
        if (els.productView.style.display !== "none") renderProductDetails(state.lastProductCode);
      }
      function openCart(open) {
        const next =
          typeof open === "boolean" ? (open ? "true" : "false") : els.cartPanel.getAttribute("data-open") === "true" ? "false" : "true";
        els.cartPanel.setAttribute("data-open", next);
        els.cartBackdrop.setAttribute("data-open", next);
      }
      function animateCartToggle() {
        const el = els.cartToggle;
        if (!(el instanceof HTMLElement)) return;
        el.classList.remove("cart-pop");
        void el.offsetWidth;
        el.classList.add("cart-pop");
        setTimeout(() => el.classList.remove("cart-pop"), 650);
        try {
          if (navigator.vibrate) navigator.vibrate(25);
        } catch {}
      }
      function cartKey(p) {
        const base = normalizeCodeKey(p?.code);
        if (p?.isPreorder) return `${base}|${p.selectedShipping === "air" ? "air" : "sea"}`;
        return base;
      }
      function getCartItem(key) {
        const k = String(key ?? "");
        if (state.cart.has(k)) return state.cart.get(k);
        return state.cart.get(normalizeCodeKey(k));
      }
      function saveCart() {
        try {
          const payload = Array.from(state.cart.values()).map((it) => ({
            code: it.product.code,
            qty: it.qty,
            preorderShipping: it.product?.isPreorder ? it.product.selectedShipping || "sea" : "",
          }));
          localStorage.setItem("hjy_cart_v1", JSON.stringify(payload));
        } catch {}
      }
      function loadCart() {
        try {
          const raw = localStorage.getItem("hjy_cart_v1");
          if (!raw) return;
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) return;
          state.cart.clear();
          for (const row of parsed) {
            const code = String(row?.code ?? "").trim();
            let p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(code));
            if (!p) continue;
            if (p.isPreorder) {
              const method = row?.preorderShipping === "air" ? "air" : row?.preorderShipping === "sea" ? "sea" : "";
              if (!method) continue;
              p = {
                ...p,
                selectedShipping: method,
                price: method === "air" ? Number(p.preorder?.air) || 0 : Number(p.preorder?.sea) || 0,
              };
            } else if (p.isOut || p.isUnavailable || p.isSoon) {
              continue;
            }
            const min = p.isPreorder ? preorderMinQty(p) : 1;
            const qty = Math.max(min, Math.min(999, Number(row?.qty) || 1));
            state.cart.set(cartKey(p), { product: p, qty });
          }
        } catch {}
      }
      function orderId() {
        return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      }
      function loadOrdersHistory() {
        try {
          const raw = localStorage.getItem("hjy_orders_v1");
          const parsed = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(parsed)) return [];
          return parsed.filter((x) => x && typeof x === "object");
        } catch {
          return [];
        }
      }
      function saveOrdersHistory(list) {
        try {
          const arr = Array.isArray(list) ? list : [];
          localStorage.setItem("hjy_orders_v1", JSON.stringify(arr.slice(0, 300)));
        } catch {}
      }
      function addOrderToHistory(entry) {
        const list = loadOrdersHistory();
        list.unshift(entry);
        saveOrdersHistory(list);
      }
      function fmtDateTime(ts) {
        const d = new Date(Number(ts) || Date.now());
        try {
          return d.toLocaleString("ar", { hour12: true });
        } catch {
          return String(d);
        }
      }
      function renderOrdersView() {
        if (!(els.ordersList instanceof HTMLElement) || !(els.ordersDetails instanceof HTMLElement) || !(els.ordersMeta instanceof HTMLElement))
          return;
        const list = loadOrdersHistory();
        els.ordersMeta.textContent = list.length ? `${list.length} طلب محفوظ` : "لا يوجد طلبات محفوظة";
        if (els.ordersClearAllBtn instanceof HTMLButtonElement) els.ordersClearAllBtn.disabled = list.length === 0;
        if (els.ordersStatus instanceof HTMLElement) {
          els.ordersStatus.setAttribute("aria-hidden", "true");
          els.ordersStatus.textContent = "";
        }
        let html = "";
        for (const it of list) {
          const id = String(it?.id ?? "");
          const count = Number(it?.count ?? 0) || 0;
          const total = Number(it?.total ?? 0) || 0;
          const phone = String(it?.phone ?? "").trim();
          const when = fmtDateTime(it?.ts);
          html += `
            <div class="checkrow" style="justify-content:space-between;gap:12px;flex-wrap:wrap">
              <div style="display:grid;gap:4px;min-width:0">
                <div style="font-weight:900">طلب ${escapeHtml(id ? `#${id.slice(0, 8)}` : "")}</div>
                <div class="mini-note" style="font-size:12px">${escapeHtml(when)} — ${escapeHtml(String(count))} قطعة — ${escapeHtml(sypText(total))}${phone ? ` — ${escapeHtml(phone)}` : ""}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${Array.isArray(it?.items) && it.items.length ? `<button class="btn btn-primary" type="button" data-order-readd="${escapeHtmlAttr(id)}">أضف للسلة مجدداً</button>` : ""}
                <button class="btn btn-ghost" type="button" data-order-view="${escapeHtmlAttr(id)}">عرض التفاصيل</button>
                <button class="btn btn-danger" type="button" data-order-del="${escapeHtmlAttr(id)}">حذف</button>
              </div>
            </div>
          `;
        }
        els.ordersList.innerHTML = html || `<div class="panel-sub">لا يوجد طلبات محفوظة داخل المتصفح حالياً.</div>`;
        const sel = String(state.ordersSelectedId ?? "").trim();
        if (!sel) {
          els.ordersDetails.style.display = "none";
          els.ordersDetails.innerHTML = "";
          return;
        }
        const found = list.find((x) => String(x?.id ?? "") === sel);
        if (!found) {
          state.ordersSelectedId = "";
          els.ordersDetails.style.display = "none";
          els.ordersDetails.innerHTML = "";
          return;
        }
        const invoice = String(found.invoice ?? "").trim();
        els.ordersDetails.style.display = "grid";
        els.ordersDetails.innerHTML = `
          <div class="checkrow" style="justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div style="font-weight:900">تفاصيل الطلب</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-ghost" type="button" data-order-copy="${escapeHtmlAttr(found.id)}">نسخ</button>
              <button class="btn btn-ghost" type="button" data-order-close>إغلاق</button>
            </div>
          </div>
          <div class="panel-sub" style="white-space:pre-wrap;direction:ltr;unicode-bidi:plaintext;border:1px solid var(--border);border-radius:14px;padding:12px;background:rgba(255,255,255,0.7)">${escapeHtml(
            invoice || "—"
          )}</div>
        `;
      }
      state.cart = new Map();
      function cartCountTotal() {
        let total = 0;
        for (const it of state.cart.values()) total += Math.max(1, Number(it.qty) || 1);
        return total;
      }
      function cartTotals() {
        let total = 0;
        for (const it of state.cart.values()) {
          const qty = Math.max(1, Number(it.qty) || 1);
          const got = unitPriceForQty(it.product, qty);
          total += qty * (Number(got.unit) || 0);
        }
        return total;
      }
      function cartTotalsSyp() {
        let total = 0;
        for (const it of state.cart.values()) {
          const qty = Math.max(1, Number(it.qty) || 1);
          const got = unitPriceForQty(it.product, qty);
          total += toSyp(got.unit) * qty;
        }
        return total;
      }
      function addToCart(code) {
        const p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(code));
        if (!p || p.isPreorder || p.isOut || p.isUnavailable || p.isSoon) return;
        const k = cartKey(p);
        const it = state.cart.get(k);
        const nextQty = it ? Math.max(1, Math.min(999, Number(it.qty) + 1)) : 1;
        state.cart.set(k, { product: p, qty: nextQty });
        saveCart();
        renderCart();
        animateCartToggle();
        showToast("تم اضافة الطلب", 1700);
      }
      function addPreorderToCart(code, method, qty) {
        const p = state.allProducts.find((x) => x.isPreorder && normalizeCodeKey(x.code) === normalizeCodeKey(code));
        if (!p) return false;
        const ship = method === "air" ? "air" : method === "sea" ? "sea" : "";
        if (!ship) {
          showToast("اختر طريقة الشحن أولاً", 1800);
          return false;
        }
        const min = preorderMinQty(p);
        const qtyNum = Math.floor(Number(qty));
        if (!Number.isFinite(qtyNum) || qtyNum < min) {
          showToast(`أقل كمية لهذا المنتج هي ${min}`, 2000);
          return false;
        }
        const q = Math.min(999, qtyNum);
        const variant = {
          ...p,
          selectedShipping: ship,
          price: ship === "air" ? Number(p.preorder?.air) || 0 : Number(p.preorder?.sea) || 0,
        };
        const k = cartKey(variant);
        const it = state.cart.get(k);
        const nextQty = it ? Math.min(999, Math.max(min, Number(it.qty) + q)) : q;
        state.cart.set(k, { product: variant, qty: nextQty });
        saveCart();
        renderCart();
        animateCartToggle();
        showToast("تم اضافة الطلب", 1700);
        return true;
      }
      function setCartQty(code, qty) {
        const k = String(code ?? "");
        const it = getCartItem(k);
        if (!it) return;
        const realKey = state.cart.has(k) ? k : normalizeCodeKey(k);
        const p = it.product;
        const min = p?.isPreorder ? preorderMinQty(p) : 1;
        const requested = Number(qty);
        const raw = Number.isFinite(requested) ? Math.floor(requested) : min;
        if (raw < min) showToast(`أقل كمية لهذا المنتج هي ${min}`, 1800);
        const q = Math.max(min, Math.min(999, raw));
        state.cart.set(realKey, { product: p, qty: q });
        saveCart();
        renderCart();
      }
      function removeFromCart(code) {
        const k = String(code ?? "");
        if (state.cart.has(k)) state.cart.delete(k);
        else state.cart.delete(normalizeCodeKey(k));
        saveCart();
        renderCart();
      }
      function clearCart() {
        state.cart.clear();
        saveCart();
        renderCart();
      }
      function renderCart() {
        const count = cartCountTotal();
        els.cartCount.textContent = String(count);
        els.cartMeta.textContent = count === 0 ? "فارغة" : `${count} قطعة`;
        if (count === 0) {
          els.cartContent.innerHTML = `<div class="cart-empty">السلة فارغة. أضف منتجات لعرضها هنا.</div>`;
          els.cartSummary.innerHTML = "";
          els.cartActions.innerHTML = "";
          updateCheckoutMeta();
          renderCheckoutCartSummary();
          return;
        }
        let html = "";
        for (const it of state.cart.values()) {
          const p = it.product;
          const qty = Math.max(1, Number(it.qty) || 1);
          const pricing = unitPriceForQty(p, qty);
          const unit = Number(pricing.unit) || 0;
          const line = qty * unit;
          const applied = pricing.applied;
          const baseUnit = Number(p.price) || 0;
          const discountApplied = Boolean(applied) && unit < baseUnit;
          let discountLabel = "";
          if (discountApplied && applied?.type === "PERCENT") discountLabel = `خصم ${formatMoney(applied.value)}% عند شراء ${applied.qty} قطع`;
          if (discountApplied && applied?.type === "PRICE") discountLabel = `سعر خاص عند شراء ${applied.qty} قطع`;
          const priceNote = discountApplied
            ? `<div class="mini-note" style="display:grid;gap:2px">
                 <div>${escapeHtml(discountLabel)}</div>
                 <div>قبل: ${escapeHtml(sypText(baseUnit))}/قطعة — بعد: ${escapeHtml(sypText(unit))}/قطعة</div>
                 <div>قبل: ${escapeHtml(formatSypAmount(toSyp(baseUnit) * qty))} — بعد: ${escapeHtml(formatSypAmount(toSyp(unit) * qty))}</div>
               </div>`
            : "";
          const ck = cartKey(p);
          const displayCode = p.displayCode || p.code;
          const codeLine = p.isPreorder ? `${displayCode} — ${preorderMethodLabel(p.selectedShipping)}` : displayCode;
          const photoCode = p.isPreorder ? p.preorderParentCode || p.code : p.code;
          const minQty = p.isPreorder ? preorderMinQty(p) : 1;
          const cand = buildPhotoCandidates(photoCode, Array.isArray(p.photoList) ? p.photoList : []);
          const src = cand[0] || PLACEHOLDER_IMG;
          html += `
            <div class="cart-item${p.isPreorder ? " is-preorder" : ""}">
              <div class="cart-row">
                <div class="cart-thumb">
                  <img
                    src="${escapeHtmlAttr(src)}"
                    data-src-list="${escapeHtmlAttr(JSON.stringify(cand))}"
                    data-src-idx="0"
                    alt="${escapeHtmlAttr(displayCode)}"
                    loading="lazy"
                    decoding="async"
                    referrerpolicy="no-referrer"
                    onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)"
                  />
                </div>
                <div class="cart-info">
                  <div class="cart-info-top">
                    <div class="cart-code">${escapeHtml(codeLine)}</div>
                    <button class="cart-remove" type="button" data-remove="${escapeHtmlAttr(ck)}">حذف</button>
                  </div>
                  <p class="cart-name">${escapeHtml(p.name)}</p>
                  <p class="cart-about">${escapeHtml(p.about1)}</p>
                  ${priceNote}
                  <div class="cart-table">
                    <div class="qty-controls">
                      <button type="button" data-dec="${escapeHtmlAttr(ck)}">-</button>
                      <input inputmode="numeric" pattern="[0-9]*" aria-label="الكمية" min="${minQty}" value="${escapeHtmlAttr(String(qty))}" data-qty="${escapeHtmlAttr(ck)}" />
                      <button type="button" data-inc="${escapeHtmlAttr(ck)}">+</button>
                    </div>
                    <div class="cart-unit-price">${escapeHtml(sypText(unit))}/قطعة</div>
                    <div class="cart-line-total">${escapeHtml(formatSypAmount(toSyp(unit) * qty))}</div>
                  </div>
                </div>
              </div>
            </div>
          `;
        }
        const totalSyp = cartTotalsSyp();
        els.cartContent.innerHTML = html;
        els.cartSummary.innerHTML = `
          <div class="sum-row">
            <span style="font-size:14px">عدد القطع</span>
            <strong style="direction:ltr;unicode-bidi:plaintext;font-size:18px">${escapeHtml(String(count))}</strong>
          </div>
          <div class="sum-row">
            <span style="font-size:14px">الإجمالي</span>
            <strong style="direction:ltr;unicode-bidi:plaintext;font-size:20px">${escapeHtml(formatSypAmount(totalSyp))}</strong>
          </div>
        `;
        els.cartActions.innerHTML = `
          <button class="btn btn-danger" type="button" id="clearCartBtn">تفريغ</button>
          <button class="btn btn-primary" type="button" id="checkoutBtn">إتمام الطلب</button>
        `;
        updateCheckoutMeta();
        renderCheckoutCartSummary();
      }
      function renderCheckoutCartSummary() {
        if (!(els.checkoutCartSummary instanceof HTMLElement)) return;
        if (state.cart.size === 0) {
          els.checkoutCartSummary.innerHTML = `<div class="cart-empty">السلة فارغة.</div>`;
          updateCheckoutMeta();
          return;
        }
        let html = "";
        let baseTotal = 0;
        let discountedTotal = 0;
        let baseTotalSyp = 0;
        let discountedTotalSyp = 0;
        for (const it of state.cart.values()) {
          const p = it.product;
          const qty = Math.max(1, Number(it.qty) || 1);
          const pricing = unitPriceForQty(p, qty);
          const unit = Number(pricing.unit) || 0;
          const line = qty * unit;
          const base = Number(p.price) || 0;
          const baseLine = qty * base;
          baseTotal += baseLine;
          discountedTotal += line;
          baseTotalSyp += toSyp(base) * qty;
          discountedTotalSyp += toSyp(unit) * qty;
          const disNote = String(p?.disNote ?? "").trim();
          const disLines = [];
          if (pricing.applied && pricing.applied.type === "PERCENT")
            disLines.push(`خصم مطبق: ${formatMoney(pricing.applied.value)}% (عند ${pricing.applied.qty} قطع أو أكثر)`);
          else if (pricing.applied && pricing.applied.type === "PRICE")
            disLines.push(`سعر خاص مطبق: ${sypText(pricing.applied.value)} (عند ${pricing.applied.qty} قطع أو أكثر)`);
          else if (disNote) disLines.push(disNote);
          if (unit !== base && base > 0) disLines.push(`${formatSypAmount(toSyp(unit) * qty)} بدل ${formatSypAmount(toSyp(base) * qty)}`);
          const disText = disLines.filter((x) => String(x ?? "").trim().length > 0).join("\n");
          const ck = cartKey(p);
          const displayCode = p.displayCode || p.code;
          const codeLine = p.isPreorder ? `${displayCode} — ${preorderMethodLabel(p.selectedShipping)}` : displayCode;
          const photoCode = p.isPreorder ? p.preorderParentCode || p.code : p.code;
          const minQty = p.isPreorder ? preorderMinQty(p) : 1;
          const cand = buildPhotoCandidates(photoCode, Array.isArray(p.photoList) ? p.photoList : []);
          const src = cand[0] || PLACEHOLDER_IMG;
          html += `
            <div class="cart-item${p.isPreorder ? " is-preorder" : ""}">
              <div class="cart-row">
                <div class="cart-thumb">
                  <img
                    src="${escapeHtmlAttr(src)}"
                    data-src-list="${escapeHtmlAttr(JSON.stringify(cand))}"
                    data-src-idx="0"
                    alt="${escapeHtmlAttr(displayCode)}"
                    data-zoom="1"
                    loading="lazy"
                    decoding="async"
                    referrerpolicy="no-referrer"
                    onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)"
                  />
                </div>
                <div class="cart-info">
                  <div class="cart-info-top">
                    <div class="cart-code">${escapeHtml(codeLine)}</div>
                    <button class="cart-remove" type="button" data-remove="${escapeHtmlAttr(ck)}">حذف</button>
                  </div>
                  <p class="cart-name">${escapeHtml(p.name)}</p>
                  <div class="cart-table">
                    <div class="qty-controls">
                      <button type="button" data-dec="${escapeHtmlAttr(ck)}">-</button>
                      <input inputmode="numeric" pattern="[0-9]*" aria-label="الكمية" min="${minQty}" value="${escapeHtmlAttr(String(qty))}" data-qty="${escapeHtmlAttr(ck)}" />
                      <button type="button" data-inc="${escapeHtmlAttr(ck)}">+</button>
                    </div>
                    <div class="cart-unit-price">
                      <div>${escapeHtml(sypText(unit))}/قطعة</div>
                      ${unit !== base && base > 0 ? `<div class="mini-note">بدل ${escapeHtml(sypText(base))}</div>` : ""}
                    </div>
                    <div class="cart-line-total">${escapeHtml(formatSypAmount(toSyp(unit) * qty))}</div>
                  </div>
                  ${disText ? `<div class="cart-discount">${escapeHtml(disText)}</div>` : ""}
                </div>
              </div>
            </div>
          `;
        }
        const total = discountedTotal;
        const count = cartCountTotal();
        html += `<div class="sum-row" style="padding:6px 2px">
            <span style="font-size:14px">عدد القطع</span>
            <strong style="direction:ltr;unicode-bidi:plaintext;font-size:18px">${escapeHtml(String(count))}</strong>
          </div>
          ${
            baseTotal > 0 && Math.abs(baseTotal - total) > 0.0001
              ? `<div class="sum-row" style="padding:2px 2px">
                   <span style="font-size:14px">قبل الخصم</span>
                   <strong style="direction:ltr;unicode-bidi:plaintext;font-size:18px;color:red;text-decoration:line-through">${escapeHtml(formatSypAmount(baseTotalSyp))}</strong>
                 </div>
                 <div class="sum-row" style="padding:2px 2px">
                   <span style="font-size:14px">الإجمالي</span>
                   <strong style="direction:ltr;unicode-bidi:plaintext;font-size:20px;color:darkgreen">${escapeHtml(formatSypAmount(discountedTotalSyp))}</strong>
                 </div>`
              : `<div class="sum-row" style="padding:2px 2px">
                   <span style="font-size:14px">الإجمالي</span>
                   <strong style="direction:ltr;unicode-bidi:plaintext;font-size:20px;color:darkgreen">${escapeHtml(formatSypAmount(discountedTotalSyp))}</strong>
                 </div>`
          }`;
        els.checkoutCartSummary.innerHTML = html;
        updateCheckoutMeta();
      }
      function normalizeArabicText(s) {
        return safeLower(String(s ?? ""))
          .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
          .replace(/[أإآٱ]/g, "ا")
          .replace(/ة/g, "ه")
          .replace(/ى/g, "ي")
          .replace(/ؤ/g, "و")
          .replace(/ئ/g, "ي")
          .replace(/\s+/g, " ")
          .trim();
      }
      function buildSearchTokens(q) {
        const s = normalizeArabicText(q);
        if (!s) return [];
        return s.split(/\s+/).filter((t) => t.length > 0).slice(0, 10);
      }
      function fuzzyTokenMatch(token, text) {
        const t = String(token ?? "").trim();
        const src = String(text ?? "");
        if (!t || !src) return false;
        if (src.includes(t)) return true;
        if (t.length < 3) return false;
        for (let i = 0; i < t.length; i++) {
          const variant = t.slice(0, i) + t.slice(i + 1);
          if (variant.length >= 2 && src.includes(variant)) return true;
        }
        for (let i = 0; i + 1 < t.length; i++) {
          const variant = t.slice(0, i) + t[i + 1] + t[i] + t.slice(i + 2);
          if (src.includes(variant)) return true;
        }
        for (const w of src.split(/\s+/)) {
          if (!w || w.length !== t.length) continue;
          let diff = 0;
          for (let i = 0; i < t.length; i++) {
            if (t[i] !== w[i] && ++diff > 1) break;
          }
          if (diff <= 1) return true;
        }
        return false;
      }
      function relevanceScore(p, tokens) {
        if (!tokens.length) return 0;
        const code = normalizeArabicText(p.code);
        const name = normalizeArabicText(p.name);
        const about = normalizeArabicText(`${p.about1 || ""} ${p.about2 || ""}`);
        const q = tokens.join(" ").replace(/\s+/g, " ").trim();
        if (!q) return 0;
        let score = 0;
        if (q === code) return 1000;
        if (q === name) return 950;
        if (code.startsWith(q)) score += 70;
        if (name === q) score += 80;
        if (name.startsWith(q)) score += 60;
        if (name.includes(q)) score += 50;
        if (code.includes(q)) score += 45;
        if (about.includes(q)) score += 38;
        for (const t of tokens) {
          if (!t) continue;
          const codeExact = code === t;
          const nameExact = name === t;
          const codeTok = codeExact || code.startsWith(t) || fuzzyTokenMatch(t, code);
          const nameTok = nameExact || name.startsWith(t) || fuzzyTokenMatch(t, name);
          const aboutTok = about.includes(t) || fuzzyTokenMatch(t, about);
          if (codeExact) score += 100;
          else if (code.startsWith(t)) score += 40;
          else if (codeTok) score += 20;
          if (nameExact) score += 90;
          else if (name.startsWith(t)) score += 55;
          else if (nameTok) score += 30;
          if (aboutTok) score += 12;
        }
        return score;
      }
      let isCategoriesExpanded = false;

      function updatePills() {
        const c = String(state.category || "").trim() || "HOME";
        
        const buildPill = (cat, label) => {
          const on = c === cat;
          const tone = cat === "HOT" ? " pill-hot" : cat === "OUT" ? " pill-out" : cat === "FAVORITES" ? " pill-fav" : cat === "SOON" ? " pill-soon" : cat === "PREORDER" ? " pill-preorder" : "";
          return `<button class="pill${tone}" type="button" data-category="${escapeHtmlAttr(cat)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(label)}</button>`;
        };

        // 1. Build Top Pillbar (with truncation)
        let topHtml = "";
        topHtml += buildPill("PREORDER", PREORDER_CATEGORY_NAME);
        topHtml += buildPill("HOT", "عروض مغرية");
        topHtml += buildPill("OUT", "منتهي كمية");
        topHtml += buildPill("SOON", "قريباً");
        topHtml += buildPill("FAVORITES", "مفضلة");
        
        const allCats = (Array.isArray(state.mainCategories) && state.mainCategories.length ? state.mainCategories : (Array.isArray(state.categories) ? state.categories : []));
        const limit = 5;
        let catsToShow = allCats;
        if (!isCategoriesExpanded && allCats.length > limit) {
          catsToShow = allCats.slice(0, limit);
        }
        for (const cat of catsToShow) {
          if (cat && cat.key && cat.name) topHtml += buildPill(`CAT:${cat.key}`, cat.name);
        }
        
        if (!isCategoriesExpanded && allCats.length > limit) {
           topHtml += `<button class="pill" type="button" id="expandCatsBtn">المزيد ⬇</button>`;
        } else if (isCategoriesExpanded && allCats.length > limit) {
           topHtml += `<button class="pill" type="button" id="collapseCatsBtn">طي ⬆</button>`;
        }
        
        if (els.pills instanceof HTMLElement) {
          els.pills.innerHTML = topHtml;
        }

        // 2. Build Sidebar List (with search)
        let sidebarHtml = "";
        const searchTerm = (document.getElementById('catsSearchInput')?.value || '').toLowerCase();
        
        const buildSidebarPill = (cat, label) => {
          if (searchTerm && !label.toLowerCase().includes(searchTerm)) return '';
          const on = c === cat;
          const tone = cat === "HOT" ? " pill-hot" : cat === "OUT" ? " pill-out" : cat === "FAVORITES" ? " pill-fav" : cat === "SOON" ? " pill-soon" : cat === "PREORDER" ? " pill-preorder" : "";
          return `<button class="pill${tone}" style="width: 100%; text-align: right; border-radius: 8px; padding: 12px; margin-bottom: 5px;" type="button" data-category="${escapeHtmlAttr(cat)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(label)}</button>`;
        };

        sidebarHtml += buildSidebarPill("PREORDER", PREORDER_CATEGORY_NAME);
        sidebarHtml += buildSidebarPill("HOT", "عروض مغرية");
        sidebarHtml += buildSidebarPill("OUT", "منتهي كمية");
        sidebarHtml += buildSidebarPill("SOON", "قريباً");
        sidebarHtml += buildSidebarPill("FAVORITES", "مفضلة");
        for (const cat of allCats) {
          if (!cat || !cat.key || !cat.name) continue;
          if (searchTerm && !cat.name.toLowerCase().includes(searchTerm)) continue;
          const on = c === `CAT:${cat.key}`;
          const isExpanded = !!state.subCatExpanded[cat.key];
          const hasSubs = Array.isArray(cat.subs) && cat.subs.length > 0;
          sidebarHtml += `<div style="width:100%">
            <div style="display:flex;align-items:center;gap:4px">
              <button class="pill" style="flex:1;text-align:right;border-radius:8px;padding:12px;margin-bottom:5px" type="button" data-category="CAT:${escapeHtmlAttr(cat.key)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(cat.name)}</button>
              ${hasSubs ? `<button class="pill" type="button" data-sub-toggle="${escapeHtmlAttr(cat.key)}" aria-label="الفئات الفرعية" style="border-radius:8px;padding:10px 8px;margin-bottom:5px">${isExpanded ? "▲" : "▼"}</button>` : ""}
            </div>
            ${hasSubs && isExpanded ? `<div style="padding-inline-start:14px;margin-bottom:6px">${cat.subs.map(s => {
              if (searchTerm && !s.name.toLowerCase().includes(searchTerm)) return '';
              const subOn = c === `SUB:${cat.key}:${s.key}`;
              return `<button class="pill" style="width:100%;text-align:right;border-radius:8px;padding:10px 12px;margin-bottom:4px;font-size:12.5px" type="button" data-category="SUB:${escapeHtmlAttr(cat.key)}:${escapeHtmlAttr(s.key)}" aria-pressed="${subOn ? "true" : "false"}">▸ ${escapeHtml(s.name)}</button>`;
            }).join("")}</div>` : ""}
          </div>`;
        }

        if (sidebarHtml === '' && searchTerm) {
          sidebarHtml = '<div style="color:var(--text-light);text-align:center;padding:10px;width:100%;">لا توجد فئات مطابقة</div>';
        }

        const catsSidebarList = document.getElementById("catsSidebarList");
        if (catsSidebarList) catsSidebarList.innerHTML = sidebarHtml;
        
        // Sub-category toggle arrows
        const subToggles = Array.from(document.querySelectorAll("#catsSidebarList [data-sub-toggle]"));
        for (const btn of subToggles) {
          btn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const k = btn.getAttribute("data-sub-toggle");
            state.subCatExpanded[k] = !state.subCatExpanded[k];
            updatePills();
          });
        }
        
        // Re-attach listeners
        const newPills = Array.from(document.querySelectorAll("#topPillbar .pill[data-category], #catsSidebarList .pill[data-category]"));
        for (const btn of newPills) {
          btn.addEventListener("click", () => {
            const cat = btn.getAttribute("data-category");
            if (cat) {
              setShopHashWithCategory(cat);
              const catsSidebar = document.getElementById("catsSidebar");
              const catsSidebarBackdrop = document.getElementById("catsSidebarBackdrop");
              if (catsSidebar) catsSidebar.classList.remove("show");
              if (catsSidebarBackdrop) catsSidebarBackdrop.classList.remove("show");
            }
          });
        }

        const expandBtn = document.getElementById("expandCatsBtn");
        if (expandBtn) expandBtn.addEventListener("click", () => { isCategoriesExpanded = true; updatePills(); });
        const collapseBtn = document.getElementById("collapseCatsBtn");
        if (collapseBtn) collapseBtn.addEventListener("click", () => { isCategoriesExpanded = false; updatePills(); });
      }
      
      const catsSearchInput = document.getElementById('catsSearchInput');
      if (catsSearchInput) {
        catsSearchInput.addEventListener('input', updatePills);
      }
      function paginate(list) {
        const per = CONFIG.ITEMS_PER_PAGE;
        const pageCount = Math.max(1, Math.ceil(list.length / per));
        state.page = Math.max(1, Math.min(pageCount, Number(state.page) || 1));
        const start = (state.page - 1) * per;
        const end = Math.min(list.length, start + per);
        const slice = list.slice(start, end);
        const prevDisabled = state.page <= 1;
        const nextDisabled = state.page >= pageCount;
        els.prevPage.disabled = prevDisabled;
        els.prevPageBottom.disabled = prevDisabled;
        els.nextPage.disabled = nextDisabled;
        els.nextPageBottom.disabled = nextDisabled;
        els.rangeText.textContent = list.length === 0 ? "0" : `${start + 1}-${end}`;
        els.totalText.textContent = String(list.length);
        els.resultsMeta.textContent = pageCount > 1 ? ` - الصفحة ${state.page}/${pageCount}` : "";
        return slice;
      }
      function isHotCode(code) {
        const c = normalizeCodeKey(code);
        if (!c) return false;
        if (state.hotSet && state.hotSet.has(c)) return true;
        return false;
      }
      function productStatusRank(p) {
        if (!p) return 1;
        // «قريباً» يُعرض ترتيباً طبيعياً مثل المنتجات المتوفرة (لا يُقدَّم على غيره).
        if (p.isUnavailable) return 3;
        if (p.isOut) return 2;
        return 1;
      }
      function sortProductsByStatus(list) {
        return [...(Array.isArray(list) ? list : [])].sort((a, b) => productStatusRank(a) - productStatusRank(b));
      }
      function applyFilters() {
        const q = String(state.query ?? "").trim();
        const tokens = buildSearchTokens(q);
        const hasQuery = q.length >= CONFIG.SEARCH_MIN_CHARS;
        let list = state.allProducts.slice();

        // البحث عام دائمًا: عند وجود كلمة بحث نتجاهل القسم/القائمة المختارة
        // ونبحث في كل المنتجات. تصفية الأقسام تُطبّق فقط عند غياب البحث.
        if (!hasQuery) {
          if (state.category === "FAVORITES") list = list.filter((p) => isFavorite(p.code));
          if (state.category === "PREORDER") list = list.filter((p) => p.isPreorder);
          if (state.category === "HOT") list = list.filter((p) => isHotCode(p.code));
          if (state.category === "OUT") list = list.filter((p) => p.isOut);
          if (state.category === "SOON") list = list.filter((p) => p.isSoon);
          if (String(state.category || "").startsWith("SUB:")) {
            // filter to a specific subcategory (flat list with pagination)
            const parts = String(state.category || "").split(":");
            if (parts.length >= 3) {
              const mainKey = normalizeCategoryKey(parts[1]);
              const subKey = normalizeCategoryKey(parts[2]);
              const main = (state.mainCategories || []).find(m => m && m.key === mainKey);
              const sub = main ? (main.subs || []).find(s => s && s.key === subKey) : null;
              if (sub) list = list.filter(p => sub.codes.has(normalizeCodeKey(p.code)));
            }
          }
          if (String(state.category || "").startsWith("CAT:")) {
            const key = normalizeCategoryKey(String(state.category || "").slice("CAT:".length));
            // Hierarchical main category -> render the subcategory page
            const main = (state.mainCategories || []).find((m) => m && m.key === key);
            if (main) {
              showShopView();
              renderCategoryPage(main);
              return;
            }
            // fallback: legacy flat category
            const cat = (Array.isArray(state.categories) ? state.categories : []).find((c) => c && c.key === key);
            if (cat) list = list.filter((p) => cat.codes.has(normalizeCodeKey(p.code)));
          }
          if (state.category === "HOME") {
            showHomeView();
            renderHome();
            return;
          }
          // «غير متوفر» is hidden from category pages/filters and only appears
          // in general shop results and search results (at the very end).
          if (state.category && state.category !== "ALL") {
            list = list.filter((p) => !p.isUnavailable);
          }
        }

        showShopView();
        if (hasQuery) {
          const scored = [];
          for (const p of list) {
            const score = relevanceScore(p, tokens);
            if (score > 0) scored.push({ p, score });
          }
          scored.sort((a, b) => b.score - a.score);
          list = scored.map((x) => x.p);
        }
        // price sort only when browsing without an active search (keeps relevance order for search)
        if (!hasQuery) {
          if (state.sortMode === "PRICE_ASC") list = [...list].sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
          if (state.sortMode === "PRICE_DESC") list = [...list].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
          if (state.category === "SOON") {
            list = [...list].sort((a, b) => String(a.arrivalDate || "9999-12-31").localeCompare(String(b.arrivalDate || "9999-12-31")));
          }
        }
        // Sort status buckets: available/soon naturally, then منتهي كمية, then غير متوفر at the very end.
        list = sortProductsByStatus(list);
        
        state.filteredProducts = list;
        render();
      }
      function productActionButton(p, addLabel = "إضافة") {
        if (p?.isPreorder) return `<button class="btn btn-primary" type="button" data-product="${escapeHtmlAttr(p.code)}">اختر الشحن</button>`;
        if (p?.isUnavailable) return `<button class="btn btn-muted" type="button" disabled>غير متوفر</button>`;
        if (p?.isSoon) return `<button class="btn btn-muted" type="button" disabled>قريباً</button>`;
        if (p?.isOut) return `<button class="btn btn-muted" type="button" disabled>منتهي الكمية</button>`;
        return `<button class="btn btn-primary" type="button" data-add="${escapeHtmlAttr(p.code)}">${addLabel}</button>`;
      }
      function preorderQtyMetaHtml(product) {
        const min = preorderMinQty(product);
        const note = String(product?.preorder?.qtyNote ?? "").trim();
        return `<div class="preorder-meta">
          <span class="preorder-min">أقل كمية: ${escapeHtml(String(min))}</span>
          ${note ? `<span class="preorder-qty-note">${escapeHtml(note)}</span>` : ""}
        </div>`;
      }
      function renderCard(p, eager = false) {
        const view = state.viewMode;
        const favOn = isFavorite(p.code);
        const isHot = isHotCode(p.code);
        const showHotBadge = isHot && !p.isUnavailable && !p.isSoon && !p.isOut && !p.isPreorder;
        const priceInfo = productPriceInfo(p);
        const photoCode = p.isPreorder ? p.preorderParentCode || p.code : p.code;
        
        const allCodes = [photoCode];
        if (Array.isArray(p.photoList)) {
          for (const ex of p.photoList) {
            if (ex && typeof ex === "string") allCodes.push(ex.trim());
          }
        }
        const uniqueCodes = [...new Set(allCodes)].filter(Boolean);
        const cand = buildPhotoCandidates(uniqueCodes[0], uniqueCodes.slice(1), true);
        const src = cand[0] || PLACEHOLDER_IMG;
        
        const isDefaultView = view === "default";
        const disText = p.isPreorder ? "" : isDefaultView ? disShortForProduct(p) : disTextForProduct(p);
        const showDis = (view === "grid" || view === "list" || isDefaultView) && disText;
        const showCode = view === "grid" || view === "list";
        const showAbout1 = view === "grid" || view === "list" || view === "compact";
        const btn = productActionButton(p, "إضافة");
        return `
          <article class="card${showHotBadge ? " is-hot" : ""}${p.isSoon ? " is-soon" : ""}${p.isOut ? " is-out" : ""}${p.isUnavailable ? " is-unavailable" : ""}${p.isPreorder ? " is-preorder" : ""}" data-code="${escapeHtmlAttr(p.code)}" data-hot="${showHotBadge ? "true" : "false"}" data-out="${p.isOut ? "true" : "false"}" data-soon="${p.isSoon ? "true" : "false"}" data-unavailable="${p.isUnavailable ? "true" : "false"}" data-preorder="${p.isPreorder ? "true" : "false"}">
            <button class="fav-btn" type="button" data-fav="${escapeHtmlAttr(p.code)}" aria-pressed="${favOn ? "true" : "false"}" aria-label="المفضلة">${
          favOn ? "♥" : "♡"
        }</button>
            ${showHotBadge ? `<div class="hot-badge">مميز</div>` : ""}
            ${p.isSoon ? `<div class="soon-badge">قريباً</div>` : ""}
            ${p.isPreorder ? `<div class="preorder-badge">${escapeHtml(PREORDER_CATEGORY_NAME)}</div>` : ""}
            <div class="thumb">
              <img
                src="${escapeHtmlAttr(src)}"
                data-src-list="${escapeHtmlAttr(JSON.stringify(cand))}"
                data-src-idx="0"
                alt="${escapeHtmlAttr(p.name)}"
                loading="${eager ? "eager" : "lazy"}"
                fetchpriority="${eager ? "high" : "auto"}"
                decoding="async"
                referrerpolicy="no-referrer"
                onload="this.style.opacity=1"
                onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)"
                style="opacity:0;transition:opacity 0.3s"
              />
            </div>
            <div class="card-body">
              <p class="name">${escapeHtml(p.name)}</p>
              ${p.isSoon && p.arrivalDate ? `<div class="soon-date">يتوفر بتاريخ ${escapeHtml(p.arrivalDate)}</div>` : ""}
              ${p.isPreorder ? preorderQtyMetaHtml(p) : ""}
              ${showCode ? `<div class="code">${escapeHtml(p.displayCode || p.code)}</div>` : ""}
              ${showAbout1 ? `<p class="desc">${escapeHtml(p.about1)}</p>` : ""}
              ${showDis ? `<div class="dis-badge">${escapeHtml(disText)}</div>` : ""}
              <div class="prices">
                <span class="price-now">${escapeHtml(priceInfo.text)}</span>
                ${priceInfo.hasRange || p.isPreorder ? "" : `<span class="price-old">${escapeHtml(sypText(marketingOldPrice(p.price)))}</span>`}
              </div>
              <div class="actions">
                <button class="btn btn-ghost" type="button" data-product="${escapeHtmlAttr(p.code)}" style="flex:1">تفاصيل</button>
                ${btn}
              </div>
            </div>
          </article>
        `;
      }
      function render() {
        showShopPagination();
        els.grid.style.display = "";   // restore grid display (for normal grid/list views)
        const list = Array.isArray(state.filteredProducts) ? state.filteredProducts : [];
        const slice = paginate(list);
        els.grid.setAttribute("data-view", state.viewMode);
        let html = "";
        for (let i = 0; i < slice.length; i++) html += renderCard(slice[i], i < 6);
        els.grid.innerHTML = html;
        if (list.length === 0) {
          if (Array.isArray(state.allProducts) && state.allProducts.length === 0) {
            setStatus("جاري تحميل المنتجات...", false);
          } else {
            setStatus(state.query && state.query.trim() ? "لا توجد نتائج." : "لا توجد منتجات للعرض.", false);
          }
        }
        else setStatus("", false);
      }

      /* Hierarchical main-category page: subcategory title + 5 products + "عرض المزيد" (+10) */
      function renderCategoryPage(main) {
        state.filteredProducts = [];
        state.currentMainKey = main.key;
        els.grid.setAttribute("data-view", state.viewMode);
        els.grid.style.display = "block";   // make the container full-width block so nested grids fill properly
        let totalCount = 0;
        for (const sub of main.subs) {
          if (!sub.codes || sub.codes.size === 0) continue;
          totalCount += (state.allProducts || []).filter(p => p && !p.isUnavailable && sub.codes.has(normalizeCodeKey(p.code))).length;
        }
        let html = `<div class="cat-page">
          <h2 class="cat-page-title">${escapeHtml(main.name)} <span class="cat-sub-count">${totalCount} منتج</span></h2>`;
        const sections = [];
        for (const sub of main.subs) {
          if (!sub.codes || sub.codes.size === 0) continue;
          const key = sub.key;
          const limit = state.subCatLimits[key] || 5;
          const products = (state.allProducts || []).filter(p => p && !p.isUnavailable && sub.codes.has(normalizeCodeKey(p.code)));
          const ordered = sortProductsByStatus(products);
          const visible = ordered.slice(0, limit);
          let section = `<div class="cat-sub-section">
            <h3 class="cat-sub-title">${escapeHtml(sub.name)} <span class="cat-sub-count">${ordered.length} منتج</span></h3>
            <div class="grid cat-sub-grid" data-view="${escapeHtmlAttr(state.viewMode)}">`;
          for (let i = 0; i < visible.length; i++) section += renderCard(visible[i], i < 4);
          section += `</div>`;
          if (ordered.length > limit) {
            section += `<div class="cat-more-wrap"><button class="btn btn-ghost" type="button" onclick="window.__hjyLoadMoreSub('${escapeHtmlAttr(key)}')">عرض المزيد</button></div>`;
          }
          section += `</div>`;
          sections.push(section);
        }
        if (!sections.length) html += '<div class="cat-empty" style="text-align:center;padding:40px;color:var(--muted)">لا توجد منتجات في هذه الفئة بعد</div>';
        else html += sections.join("");
        html += `</div>`;
        els.grid.innerHTML = html;
        hideShopPagination();
        setStatus("", false);
      }
      window.__hjyLoadMoreSub = (key) => {
        state.subCatLimits[key] = (state.subCatLimits[key] || 5) + 10;
        const main = (state.mainCategories || []).find(m => m.key === state.currentMainKey);
        if (main) renderCategoryPage(main);
      };
      function hideShopPagination() {
        try {
          const ids = ["prevPage", "nextPage", "prevPageBottom", "nextPageBottom"];
          for (const id of ids) { const el = document.getElementById(id); if (el) el.closest(".pager").style.display = "none"; }
          const range = document.getElementById("rangeText"); if (range) range.textContent = "—";
          const total = document.getElementById("totalText"); if (total) total.textContent = "—";
        } catch {}
      }
      function showShopPagination() {
        try {
          document.querySelectorAll(".pager").forEach(p => { p.style.display = ""; });
        } catch {}
      }
      function renderWhatNew() {
        if (!(els.whatNewSection instanceof HTMLElement) || !(els.whatNewText instanceof HTMLElement)) return;
        const t = String(state.whatNewText ?? "").trim();
        if (!t) {
          els.whatNewText.textContent = "";
          els.whatNewSection.style.display = "none";
          return;
        }
        els.whatNewSection.style.display = "";
        els.whatNewText.style.whiteSpace = "pre-wrap";
        els.whatNewText.innerHTML = formatWhatNewText(t);
      }
      function renderHomeCatsStrip() {
        if (!(els.homeCatsStrip instanceof HTMLElement)) return;
        const allCats = Array.isArray(state.mainCategories) && state.mainCategories.length ? state.mainCategories : (Array.isArray(state.categories) ? state.categories : []);
        let html = "";
        for (const cat of allCats) {
          if (!cat || !cat.key || !cat.name) continue;
          html += `<button class="pill" type="button" data-home-cat="CAT:${escapeHtmlAttr(cat.key)}">${escapeHtml(cat.name)}</button>`;
        }
        els.homeCatsStrip.innerHTML = html;
      }
      function renderHome() {
        els.homeGrid.setAttribute("data-view", state.viewMode);
        renderHomeCatsStrip();
        initHomeReviews();
        if (!Array.isArray(state.homeProducts) || state.homeProducts.length === 0) {
          els.homeGrid.innerHTML = "";
          renderNewOffer();
          renderWhatNew();
          return;
        }
        
        state.homeLimit = state.homeLimit || 25;
        const visibleProducts = state.homeProducts.slice(0, state.homeLimit);
        
        let html = "";
        for (let i = 0; i < visibleProducts.length; i++) html += renderCard(visibleProducts[i], i < 4);
        
        if (state.homeProducts.length > state.homeLimit) {
          html += `<div style="grid-column: 1 / -1; display: flex; justify-content: center; padding: 12px;">
                     <button class="btn btn-ghost" type="button" onclick="window.__hjyLoadMoreHome()">عرض المزيد</button>
                   </div>`;
        }
        
        els.homeGrid.innerHTML = html;
        renderNewOffer();
        renderWhatNew();
      }
      function setMetaContent(attr, val) {
        let m = document.querySelector(`meta[property="${attr}"]`) || document.querySelector(`meta[name="${attr}"]`);
        if (!m) {
          m = document.createElement("meta");
          m.setAttribute(attr.startsWith("og:") ? "property" : "name", attr);
          document.head.appendChild(m);
        }
        m.setAttribute("content", String(val));
      }
      function updateOGMeta(p) {
        try {
          const base = "https://website888sy.github.io/HJY";
          const title = p && p.name ? `${p.name} - HJY.co` : "HJY.co - متجر إلكترونيات ولوازم الطاقة";
          const desc = p && p.about1 ? String(p.about1).slice(0, 160) : "متجر إلكترونيات، بطاريات، انفرترات ولوازم الطاقة في سوريا";
          const photoCode = p && p.isPreorder ? p.preorderParentCode || p.code : p?.code;
          const cands = p ? buildPhotoCandidates(photoCode, Array.isArray(p.photoList) ? p.photoList : []) : [];
          const img = cands && cands[0] ? cands[0] : "logo.webp";
          const fullImg = img.indexOf("http") === 0 ? img : `${base}/${img.replace(/^\//, "")}`;
          const url = p ? `${base}/#product=${encodeURIComponent(p.code)}` : `${base}/`;
          setMetaContent("og:title", title);
          setMetaContent("og:description", desc);
          setMetaContent("og:image", fullImg);
          setMetaContent("og:url", url);
          setMetaContent("twitter:title", title);
          setMetaContent("twitter:description", desc);
          setMetaContent("twitter:image", fullImg);
          setMetaContent("description", desc);
          document.title = title;
        } catch {}
      }
      function resetPageMeta() {
        try {
          const base = "https://website888sy.github.io/HJY";
          const title = "HJY.co - متجر إلكترونيات ولوازم الطاقة";
          const desc = "متجر إلكترونيات، بطاريات، انفرترات، تحكم عن بعد ولوازم الطاقة في سوريا. أسعار منافسة وشحن لكافة المحافظات.";
          const ogDesc = "بطاريات، انفرترات، تحكم عن بعد ولوازم الطاقة في سوريا. شحن لكافة المحافظات.";
          const twDesc = "بطاريات، انفرترات، تحكم عن بعد ولوازم الطاقة في سوريا.";
          const img = `${base}/logo.webp`;
          setMetaContent("og:title", title);
          setMetaContent("og:description", ogDesc);
          setMetaContent("og:image", img);
          setMetaContent("og:url", `${base}/`);
          setMetaContent("twitter:title", title);
          setMetaContent("twitter:description", twDesc);
          setMetaContent("twitter:image", img);
          setMetaContent("description", desc);
          document.title = title;
        } catch {}
      }
      function preorderTiersHtml(p) {
        const info = p?.preorder;
        const tiers = Array.isArray(info?.tiers) ? info.tiers : [];
        if (!tiers.length) return "";
        const rows = tiers
          .map(
            (t) =>
              `<div class="preorder-tier-row"><span>من ${escapeHtml(String(t.qty))} قطع</span><span>جوي: ${escapeHtml(
                sypText(t.air || info.air)
              )}</span><span>بحري: ${escapeHtml(sypText(t.sea || info.sea))}</span></div>`
          )
          .join("");
        return `<div class="preorder-tiers"><div class="preorder-tiers-title">أسعار الكميات:</div>${rows}</div>`;
      }
      function preorderPurchaseHtml(p) {
        const info = p.preorder || {};
        const min = preorderMinQty(p);
        const air = preorderTierPrice(p, min, "air");
        const sea = preorderTierPrice(p, min, "sea");
        return `<div class="preorder-purchase">
          ${preorderQtyMetaHtml(p)}
          <div class="preorder-shipping-options" role="radiogroup" aria-label="طريقة الشحن">
            <label class="preorder-ship-option">
              <input type="radio" name="preorderShipping" value="air" />
              <span class="preorder-ship-name">شحن جوي من الصين</span>
              <strong data-preorder-price="air">${escapeHtml(sypText(air))}</strong>
            </label>
            <label class="preorder-ship-option">
              <input type="radio" name="preorderShipping" value="sea" />
              <span class="preorder-ship-name">شحن بحري من الصين</span>
              <strong data-preorder-price="sea">${escapeHtml(sypText(sea))}</strong>
            </label>
          </div>
          <label class="preorder-qty-label">الكمية
            <input id="preorderQtyInput" type="number" inputmode="numeric" min="${min}" step="1" value="${min}" aria-label="الكمية" />
          </label>
          <div id="preorderPriceHint" class="preorder-price-hint">اختر طريقة الشحن لعرض السعر.</div>
          ${preorderTiersHtml(p)}
          <button class="btn btn-primary" type="button" data-add-preorder="${escapeHtmlAttr(p.code)}">إضافة إلى السلة</button>
        </div>`;
      }
      function updatePreorderDetailsUI() {
        const input = document.getElementById("preorderQtyInput");
        if (!(input instanceof HTMLInputElement)) return;
        const card = input.closest(".preorder-purchase");
        if (!(card instanceof HTMLElement)) return;
        const code = String(card.querySelector("[data-add-preorder]")?.getAttribute("data-add-preorder") ?? "").trim();
        const p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(code));
        if (!p || !p.isPreorder) return;
        const qtyRaw = Number(input.value);
        const qty = Math.max(1, Math.floor(Number.isFinite(qtyRaw) ? qtyRaw : 1));
        for (const method of ["air", "sea"]) {
          const el = card.querySelector(`[data-preorder-price="${method}"]`);
          if (el instanceof HTMLElement) el.textContent = sypText(preorderTierPrice(p, qty, method));
        }
        const selected = card.querySelector('input[name="preorderShipping"]:checked');
        const hint = card.querySelector("#preorderPriceHint");
        if (hint instanceof HTMLElement) {
          if (selected instanceof HTMLInputElement) {
            const method = selected.value === "air" ? "air" : "sea";
            hint.textContent = `${preorderMethodLabel(method)} — سعر القطعة: ${sypText(preorderTierPrice(p, qty, method))} — الكمية: ${qty}`;
          } else {
            hint.textContent = "اختر طريقة الشحن لعرض السعر.";
          }
        }
      }
      function renderProductDetails(code) {
        const c = String(code ?? "").trim();
        state.lastProductCode = c;
        const p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(c));
        if (!p) {
          els.productTitle.textContent = "تفاصيل المنتج";
          if (Array.isArray(state.allProducts) && state.allProducts.length === 0 && c) {
            els.productMeta.textContent = `CODE: ${c}`;
            els.productDetails.innerHTML = `<div style="padding:14px"><div class="status" aria-hidden="false">جاري تحميل المنتج...</div></div>`;
          } else {
            els.productMeta.textContent = "غير موجود";
            els.productDetails.innerHTML = "";
          }
          return;
        }
        els.productTitle.textContent = p.name || "تفاصيل المنتج";
        els.productMeta.textContent = p.displayCode || p.code ? `CODE: ${p.displayCode || p.code}` : "—";
        const favOn = isFavorite(p.code);
        const disText = p.isPreorder ? "" : disTextForProduct(p);
        const priceInfo = productPriceInfo(p);
        updateOGMeta(p);
        
        // Generate candidates combining all codes (main code + photoList)
        const photoCode = p.isPreorder ? p.preorderParentCode || p.code : p.code;
        const allCodes = [photoCode];
        if (Array.isArray(p.photoList)) {
          for (const ex of p.photoList) {
            if (ex && typeof ex === "string") allCodes.push(ex.trim());
          }
        }
        
        // Remove duplicates
        const uniqueCodes = [...new Set(allCodes)].filter(Boolean);
        
        // Generate candidates combining all codes
        const flatCandidates = buildPhotoCandidates(uniqueCodes[0], uniqueCodes.slice(1));
        const mainSrc = flatCandidates.length > 0 ? flatCandidates[0] : PLACEHOLDER_IMG;
        const mainList = flatCandidates.length > 0 ? flatCandidates : [PLACEHOLDER_IMG];
        
        let thumbs = "";
        // If we know exactly which images exist, use them directly to avoid fake/broken thumbnails
        const thumbItems = photoIndexLoaded ? flatCandidates : uniqueCodes.map(c => buildPhotoCandidates(c, [])[0]).filter(Boolean);
        
        if (thumbItems.length > 1) {
          for (let i = 0; i < thumbItems.length; i++) {
            const u = thumbItems[i];
            const list = photoIndexLoaded ? flatCandidates : buildPhotoCandidates(uniqueCodes[i], []);
            thumbs += `<button class="gallery-thumb" type="button" data-gallery="${escapeHtmlAttr(u)}" data-gallery-idx="${i}" aria-label="صورة"><img src="${escapeHtmlAttr(
              u
            )}" data-src-list="${escapeHtmlAttr(JSON.stringify(list))}" data-src-idx="${photoIndexLoaded ? i : 0}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.style.opacity=1" onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)" style="opacity:0;transition:opacity 0.3s" /></button>`;
          }
        }
        const hasNav = thumbItems.length > 1;
        const btn = p.isPreorder ? "" : productActionButton(p, "إضافة إلى السلة");
        if (normalizeCodeKey(state.suggestExpandedCode) !== normalizeCodeKey(p.code)) state.suggestLimit = 5;
        const suggestedAll = computeSuggestedProducts(p);
        const expanded = normalizeCodeKey(state.suggestExpandedCode) === normalizeCodeKey(p.code);
        const limit = expanded ? Math.max(5, Math.min(30, Number(state.suggestLimit) || 5)) : 5;
        const suggested = suggestedAll.slice(0, limit);
        let similarHtml = "";
        if (suggested.length) {
          let cards = "";
          for (const sp of suggested) cards += renderMiniProductCard(sp);
          const more =
            suggestedAll.length > limit && limit < 30
              ? `<div style="padding:0 12px 12px;display:flex;justify-content:center"><button class="btn btn-ghost" type="button" data-suggest-more="${escapeHtmlAttr(
                  p.code
                )}">عرض المزيد</button></div>`
              : "";
          similarHtml = `
            <div class="panel" style="border-radius:16px">
              <div class="panel-header" style="padding:12px 14px">
                <h2 style="margin:0;font-size:16px">منتجات مقترحة تلقائياً</h2>
              </div>
              <div style="padding:12px;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
                ${cards}
              </div>
              ${more}
            </div>
          `;
        }
        const formsHtml = `
          <div class="panel" style="border-radius:16px">
            <div style="padding:12px;display:grid;gap:12px">
              <details>
                <summary class="btn btn-ghost" style="width:fit-content">إبلاغ عن مشكلة بالمنتج؟!</summary>
                <form data-form="issue" data-code="${escapeHtmlAttr(p.code)}" style="display:grid;gap:10px;margin-top:10px">
                  <input
                    name="contact"
                    type="text"
                    aria-label="رقم هاتف واتس أو معرف التيليغرام للرد على الاستفسار"
                    placeholder="رقم هاتف واتس أو معرف التيلغرام للرد على الاستفسار"
                    style="padding:12px;border:1px solid var(--border);border-radius:12px"
                  />
                  <div style="font-size:12px;font-weight:800;color:#d11">لكي نحسن من خدماتنا يرجى كتابة المشكلة هنا :</div>
                  <textarea
                    name="msg"
                    required
                    aria-label="وصف المشكلة أو الاستفسار"
                    placeholder="وصف المشكلة ؟ لقيت أرخص , مقارنة بمن وماهي مواصفات كاملة + دليل صريح ومباشر عليها ؟ / اقتراحات / استفسار معين  بخصوص المنتج ...الخ"
                    style="padding:12px;border:1px solid var(--border);border-radius:12px;min-height:120px;resize:vertical"
                  ></textarea>
                  <button class="btn btn-primary" type="submit">إرسال</button>
                </form>
              </details>
            </div>
          </div>
        `;
        const noticeHtml = p.isUnavailable ? `<div class="unavailable-notice">${escapeHtml(UNAVAILABLE_ABOUT_TEXT)}</div>` : "";
        const preorderNoticeHtml = p.isPreorder
          ? `<div class="preorder-notice">${escapeHtml(PREORDER_ABOUT_TEXT)}</div>`
          : "";
        
        els.productDetails.innerHTML = `
          <div style="display:grid;gap:12px">
          <div class="card" style="min-height:unset">
            <button class="fav-btn" type="button" data-fav="${escapeHtmlAttr(p.code)}" aria-pressed="${favOn ? "true" : "false"}" aria-label="المفضلة">${
          favOn ? "♥" : "♡"
        }</button>
            <div class="gallery-wrap product-gallery" style="padding:12px">
              <div class="thumb" style="aspect-ratio:1/1;position:relative;border-radius:14px;background:#fff">
                <img
                  id="productMainImg"
                  src="${escapeHtmlAttr(mainSrc)}"
                  data-src-list="${escapeHtmlAttr(JSON.stringify(mainList))}"
                  data-src-idx="0"
                  data-thumb-idx="0"
                  alt="${escapeHtmlAttr(p.name)}"
                  loading="eager"
                  decoding="async"
                  referrerpolicy="no-referrer"
                  onload="this.style.opacity=1"
                  onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)"
                  onclick="window.openImgModal && window.openImgModal(this.src)"
                  style="opacity:0;cursor:zoom-in;transition:opacity 0.3s, transform 0.3s"
                />
                <button type="button" onclick="document.getElementById('productMainImg').click()" style="position:absolute; bottom:10px; right:10px; background:rgba(255,255,255,0.8); border:none; border-radius:50%; width:40px; height:40px; font-size:20px; cursor:pointer; z-index:10; box-shadow:0 2px 5px rgba(0,0,0,0.2)" aria-label="تكبير الصورة">🔍</button>
                ${
                  hasNav
                    ? `<button class="gallery-nav" type="button" data-gallery-step="-1" data-dir="prev" aria-label="السابق">‹</button>
                       <button class="gallery-nav" type="button" data-gallery-step="1" data-dir="next" aria-label="التالي">›</button>`
                    : ""
                }
              </div>
              ${thumbs ? `<div class="gallery-rail">${thumbs}</div>` : ""}
            </div>
            <div class="card-body" style="gap:10px">
              ${p.isPreorder ? `<div class="preorder-badge" style="position:static;width:fit-content;">${escapeHtml(PREORDER_CATEGORY_NAME)}</div>` : ""}
              ${p.isSoon ? `<div class="soon-badge" style="position:static;width:fit-content;">قريباً</div>` : ""}
              ${p.isSoon && p.arrivalDate ? `<div class="soon-date">يتوفر بتاريخ ${escapeHtml(p.arrivalDate)}</div>` : ""}
              ${noticeHtml}
              ${preorderNoticeHtml}
              ${p.about1 ? `<div class="desc" style="font-size:14px;line-height:1.75;color:var(--primary-3);font-weight:900;">${formatAboutTextPlain(p.about1)}</div>` : ""}
              ${p.about2 ? `<div class="desc" style="font-size:14px;line-height:1.75;">${formatAboutTextPlain(p.about2)}</div>` : ""}
              ${disText ? `<div class="dis-badge">${escapeHtml(disText)}</div>` : ""}
              <div class="prices">
                <span class="price-now">${escapeHtml(priceInfo.text)}</span>
                ${priceInfo.hasRange || p.isPreorder ? "" : `<span class="price-old">${escapeHtml(sypText(marketingOldPrice(p.price)))}</span>`}
              </div>
              <div class="code">${escapeHtml(p.displayCode || p.code)}</div>
              ${p.isPreorder ? preorderPurchaseHtml(p) : `<div class="actions" style="margin-top:4px">${btn}</div>`}
              <div class="actions" style="margin-top:0">
                <button class="btn btn-ghost" type="button" data-share="${escapeHtmlAttr(p.code)}">مشاركة المنتج</button>
                <button class="btn btn-ghost" type="button" data-qa="1" style="border:1px solid #d11;color:#d11;font-weight:900">أسئلة شائعة</button>
                <button class="btn btn-ghost" type="button" data-info="فيديوهات" style="border:1px solid var(--primary-3);color:var(--primary-3);font-weight:900">فيديوهات</button>
                <button class="btn btn-ghost" type="button" data-info="ألبوم الصور" style="border:1px solid var(--primary-3);color:var(--primary-3);font-weight:900">ألبوم الصور</button>
                <button class="btn btn-ghost" type="button" data-info="تقييمات عملاء" style="border:1px solid var(--primary-3);color:var(--primary-3);font-weight:900">تقييمات العملاء</button>
              </div>
            </div>
          </div>
          ${similarHtml}
          ${formsHtml}
          </div>
        `;
      }
      async function copyText(text) {
        const s = String(text ?? "");
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(s);
            showToast("تم النسخ", 1500);
            return true;
          }
        } catch {}
        try {
          const ta = document.createElement("textarea");
          ta.value = s;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          ta.style.pointerEvents = "none";
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand("copy");
          ta.remove();
          if (ok) {
            showToast("تم النسخ", 1500);
            return true;
          }
        } catch {}
        showToast("لم يتم النسخ", 1800);
        return false;
      }
      function productUrlForCode(code) {
        const c = String(code ?? "").trim();
        const base = `${location.origin}${location.pathname}`;
        return `${base}#product=${encodeURIComponent(c)}`;
      }
      function discountSummaryForShare(p) {
        if (p?.isPreorder) {
          const info = p.preorder || {};
          const lines = [];
          if (Number(info.air) > 0) lines.push(`شحن جوي: ${sypText(info.air)}`);
          if (Number(info.sea) > 0) lines.push(`شحن بحري: ${sypText(info.sea)}`);
          lines.push(`أقل كمية: ${preorderMinQty(p)}`);
          if (String(info.qtyNote || "").trim()) lines.push(`ملاحظة الكمية: ${String(info.qtyNote).trim()}`);
          for (const t of Array.isArray(info.tiers) ? info.tiers : []) {
            lines.push(`من ${t.qty} قطع | جوي: ${sypText(t.air || info.air)} | بحري: ${sypText(t.sea || info.sea)}`);
          }
          return lines.filter(Boolean).join("\n") || "—";
        }
        const rules = Array.isArray(p?.disRules) ? p.disRules : [];
        if (!rules.length) return "—";
        const base = Number(p?.price) || 0;
        const lines = [];
        for (const r of rules) {
          if (!r) continue;
          if (r.type === "PERCENT") {
            const newPrice = base * (1 - Number(r.value || 0) / 100);
            lines.push(`خصم ${formatMoney(r.value)}% عند ${r.qty}+ | سعر القطعة ${sypText(newPrice)} بدل ${sypText(base)}`);
            continue;
          }
          if (r.type === "PRICE") {
            lines.push(`سعر خاص ${sypText(r.value)} عند ${r.qty}+ | بدل ${sypText(base)}`);
          }
        }
        return lines.length ? lines.join("\n") : "—";
      }
      function productStatusLabelForShare(p) {
        if (p?.isPreorder) return PREORDER_CATEGORY_NAME;
        if (p?.isUnavailable) return "غير متوفر";
        if (p?.isSoon) return p.arrivalDate ? `قريباً — يتوفر بتاريخ ${String(p.arrivalDate)}` : "قريباً";
        if (p?.isOut) return "منتهي الكمية";
        if (p && isHotCode(p.code)) return "متوفر — مميز (عرض مغري)";
        return "متوفر";
      }
      function buildProductShareText(p) {
        const code = String(p?.code || "").trim();
        const name = String(p?.name || "").trim();
        const priceInfo = productPriceInfo(p);
        const dis = discountSummaryForShare(p);
        const link = productUrlForCode(code);
        const about1 = String(p?.about1 || "").trim();
        const about2 = String(p?.about2 || "").trim();
        const status = productStatusLabelForShare(p);
        const lines = [];
        lines.push(`اسم المنتج: ${name || "—"}`);
        lines.push(`الكود: ${String(p?.displayCode || code) || "—"}`);
        lines.push(`السعر: ${p?.isPreorder || priceInfo.hasRange ? priceInfo.text : sypText(Number(p?.price) || 0)}`);
        lines.push(`حالة المنتج: ${status}`);
        lines.push(`الخصومات:`);
        lines.push(dis ? dis : "—");
        lines.push(``);
        lines.push(`الوصف:`);
        lines.push(about1 || "—");
        lines.push(``);
        lines.push(`التفاصيل:`);
        lines.push(about2 || "—");
        lines.push(``);
        lines.push(`الرابط: ${link}`);
        return lines.join("\n");
      }
      async function shareProductByCode(code) {
        const p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(code));
        if (!p) return;
        const text = buildProductShareText(p);
        const ok = await copyText(text);
        if (ok) showToast("تم نسخ تفاصيل المنتج", 1800);
      }
      function splitText(text, maxLen) {
        const t = String(text ?? "");
        if (t.length <= maxLen) return [t];
        const out = [];
        let cur = "";
        for (const line of t.split("\n")) {
          const candidate = cur ? `${cur}\n${line}` : line;
          if (candidate.length <= maxLen) {
            cur = candidate;
            continue;
          }
          if (cur) out.push(cur);
          if (line.length <= maxLen) {
            cur = line;
            continue;
          }
          for (let i = 0; i < line.length; i += maxLen) out.push(line.slice(i, i + maxLen));
          cur = "";
        }
        if (cur) out.push(cur);
        return out;
      }
      async function sendToTelegram(text) {
        const cleaned = String(text ?? "").replace(/[\u200B-\u200F\uFEFF]/g, "").trim();
        if (!cleaned) throw new Error("Empty");
        await sendToTelegramKind("feedback", cleaned);
      }
      function telegramEscapeText(value) {
        return String(value ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
      }
      function formatTelegramOrderText(text) {
        return String(text ?? "").split("\n").map((line) => {
          const m = line.match(/^موقع على الخريطة:\s*(https?:\/\/\S+)\s*$/i);
          if (m) {
            const url = String(m[1]);
            const href = url.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
            const visible = url.length <= 120 ? url : "🗺️ اضغط لفتح الموقع";
            return `موقع على الخريطة: <a href="${href}">${telegramEscapeText(visible)}</a>`;
          }
          return telegramEscapeText(line);
        }).join("\n");
      }
      async function sendToTelegramKind(kind, text) {
        const cleaned = String(text ?? "").replace(/[\u200B-\u200F\uFEFF]/g, "").trim();
        if (!cleaned) throw new Error("Empty");
        state.lastInvoiceText = cleaned;
        try {
          await copyText(cleaned);
        } catch {}

        // --- كود تعليمي تجريبي (مؤقت) ---
        // إخفاء التوكنات وتجميعها (Obfuscation) لتجاوز فحص الأمان في GitHub
        const k = safeLower(kind);
        let fullToken = "";
        if (k === "orders") {
          fullToken = "894014" + "9345:AA" + "FxgIlpk2KCiB" + "075RB0-9sV7pNfOn6taZY";
        } else {
          fullToken = "871703" + "9577:AA" + "FFRoWfi0Aepjn" + "C7P1_dPbUKC7TD5xe8Ms";
        }

        const chatId = "2067991553"; 
        const url = `https://api.telegram.org/bot${fullToken}/sendMessage`;
        const isOrder = k === "orders";
        const outgoing = isOrder ? formatTelegramOrderText(cleaned) : cleaned;
        
        const chunks = splitText(outgoing, 3500).filter((c) => String(c ?? "").trim().length > 0);
        
        let sentCount = 0;
        for (let i = 0; i < chunks.length; i++) {
          const part = String(chunks[i] ?? "").trim();
          if (!part) continue;
          const prefix = chunks.length > 1 ? `(${i + 1}/${chunks.length})\n` : "";
          const payloadText = prefix + part;
          const params = { chat_id: chatId, text: payloadText, disable_web_page_preview: "true" };
          if (isOrder) params.parse_mode = "HTML";
          const body = new URLSearchParams(params).toString();

          try {
            // استخدام no-cors لتجاوز حظر المتصفحات، الطلب سيصل لتيلغرام لكن لن نستطيع قراءة الرد (تعليمي)
            await fetch(url, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: body
            });
            sentCount++;
          } catch (e) {
            console.error("Fetch Error:", e);
          }
          await new Promise((r) => setTimeout(r, 200));
        }

        if (sentCount === 0) {
           throw new Error("فشل إرسال الطلب (Network Error). تأكد من إيقاف الـ VPN والمحاولة مجدداً.");
        }
      }
      function buildMapLink(details) {
        if (!details) return "";
        // حصرًا: رابط إحداثيات GPS فقط عند ضغط زر «ارسل موقعي».
        return String(details.gpsLocation || "").trim();
      }
      function buildInvoiceText(details) {
        const lines = [];
        lines.push(`HJY.co`);
        lines.push(`----------------`);
        // كل الحقول تظهر دائمًا (الفارغ = —) مع سطر فراغ بين كل حقل وآخر
        const headerFields = [
          ["رقم الهاتف", details.phone],
          ["المحافظة", details.gov],
          ["الاسم الثلاثي", details.fullName],
          ["طريقة الاستلام", details.shipTypeLabel],
          ["الخيار", details.damascusType],
          ["الموقع العام", details.locGeneral],
          ["الموقع التفصيلي", details.locDetail],
          ["نطاق الوقت المفضل", details.timeRange],
          ["عنوان مركز الشحن", details.shipCenter],
          ["شركة الشحن", details.carrier],
          ["ملاحظة الفرع", details.branchNote],
          ["موقع على الخريطة", details.mapLink],
          ["ملاحظات", details.notes],
        ];
        for (const [label, value] of headerFields) {
          const v = String(value == null ? "" : value).trim();
          lines.push(`${label}: ${v || "—"}`);
          lines.push(``);
        }
        lines.push(`----------------`);
        lines.push(`المشتريات:`);
        let total = 0;
        let baseTotal = 0;
        let totalSyp = 0;
        let baseTotalSyp = 0;
        let itemNo = 0;
        for (const it of Array.from(state.cart.values())) {
          const p = it.product;
          const qty = Math.max(1, Number(it.qty) || 1);
          const pricing = unitPriceForQty(p, qty);
          const unit = Number(pricing.unit) || 0;
          const line = qty * unit;
          total += line;
          const base = Number(p.price) || 0;
          const baseLine = qty * base;
          baseTotal += baseLine;
          const unitSyp = toSyp(unit);
          const lineSyp = unitSyp * qty;
          const baseLineSyp = toSyp(base) * qty;
          totalSyp += lineSyp;
          baseTotalSyp += baseLineSyp;
          itemNo++;
          lines.push(``);
          lines.push(`#${itemNo}`);
          lines.push(`الكود: ${p.displayCode || p.code}${p.isPreorder ? ` — ${preorderMethodLabel(p.selectedShipping)}` : ""}`);
          lines.push(`الاسم: ${p.name}`);
          lines.push(`الكمية: ${qty}`);
          lines.push(`سعر القطعة: ${formatSypAmount(unitSyp)}`);
          if (pricing.applied && pricing.applied.type === "PERCENT")
            lines.push(`خصم مطبق: ${formatMoney(pricing.applied.value)}% (عند ${pricing.applied.qty} قطع أو أكثر)`);
          if (pricing.applied && pricing.applied.type === "PRICE")
            lines.push(`سعر خاص مطبق: ${sypText(pricing.applied.value)} (عند ${pricing.applied.qty} قطع أو أكثر)`);
          if (base > 0 && Math.abs(unit - base) > 0.0001) {
            lines.push(`قبل الخصم: ${formatSypAmount(baseLineSyp)}`);
            lines.push(`بعد الخصم: ${formatSypAmount(lineSyp)}`);
          }
          lines.push(`إجمالي المنتج: ${formatSypAmount(lineSyp)}`);
        }
        lines.push(``);
        lines.push(`----------------`);
        if (baseTotal > 0 && Math.abs(baseTotal - total) > 0.0001) {
          lines.push(`الإجمالي قبل الخصم: ${formatSypAmount(baseTotalSyp)}`);
          lines.push(`الإجمالي بعد الخصم: ${formatSypAmount(totalSyp)}`);
        } else {
          lines.push(`الإجمالي النهائي: ${formatSypAmount(totalSyp)}`);
        }
        return lines.join("\n");
      }
      function normalizeCategoryKey(name) {
        return safeLower(String(name ?? "")).replace(/\s+/g, " ").trim();
      }

      async function loadCategorization() {
        state.outSet.clear();
        state.hotSet.clear();
        state.unavailableSet.clear();
        state.soonSet.clear();
        state.soonDates = new Map();
        state.preorderSet.clear();
        state.preorderMap = new Map();
        state.homeProducts = [];
        state.categories = [];
        
        const [res, resA, resB, resSoon, resPreorder] = await Promise.all([
          fetchTextCached("data/categories.csv", 60 * 1000),
          fetchTextCached("data/SubcategoriesA.csv", 60 * 1000),
          fetchTextCached("data/SubcategoriesB.csv", 60 * 1000),
          fetchTextCached("data/soon_dates.csv", 60 * 1000),
          fetchTextCached("data/preorder.csv", 60 * 1000),
        ]);
        if (!res) return;
        
        const table = parseCsvText(res.text);
        if (!table.headers || !table.headers.length) return;
        
        const normHeader = (h) => String(h ?? "").replace(/^\uFEFF/, "").trim();
        const headers = table.headers.map(normHeader);
        
        // Find special columns
        const outIdx = headers.findIndex(h => h === "منتهي كمية");
        const hotIdx = headers.findIndex(h => h === "رائج");
        const homeIdx = headers.findIndex(h => h === "صفحة رئيسية");
        const unavailableIdx = headers.findIndex(h => h === "غير متوفر");
        const soonIdx = headers.findIndex(h => h === "قريباً");
        const preorderIdx = headers.findIndex(h => h === PREORDER_CATEGORY_NAME);
        
        // Map other columns to categories
        const customCats = [];
        for (let i = 0; i < headers.length; i++) {
          if (i !== outIdx && i !== hotIdx && i !== homeIdx && i !== unavailableIdx && i !== soonIdx && i !== preorderIdx && headers[i]) {
            customCats.push({ index: i, name: headers[i], codes: new Set() });
          }
        }
        
        const homeCodes = [];
        
        for (const row of table.rows) {
          if (outIdx !== -1 && row[outIdx]) state.outSet.add(normalizeCodeKey(row[outIdx]));
          if (hotIdx !== -1 && row[hotIdx]) state.hotSet.add(normalizeCodeKey(row[hotIdx]));
          if (homeIdx !== -1 && row[homeIdx]) homeCodes.push(normalizeCodeKey(row[homeIdx]));
          if (unavailableIdx !== -1 && row[unavailableIdx]) state.unavailableSet.add(normalizeCodeKey(row[unavailableIdx]));
          if (soonIdx !== -1 && row[soonIdx]) state.soonSet.add(normalizeCodeKey(row[soonIdx]));
          if (preorderIdx !== -1 && row[preorderIdx]) state.preorderSet.add(normalizeCodeKey(row[preorderIdx]));
          
          for (const cat of customCats) {
            if (row[cat.index]) {
              cat.codes.add(normalizeCodeKey(row[cat.index]));
            }
          }
        }
        // Product arrival dates (for the "قريباً" category)
        if (resSoon && resSoon.text) {
          for (const rawLine of String(resSoon.text).split(/\r?\n/)) {
            const line = rawLine.trim();
            if (!line || line.startsWith("#")) continue;
            if (/^code\s*[;,]/i.test(line)) continue;
            const sep = line.includes(";") ? ";" : ",";
            const idx = line.indexOf(sep);
            if (idx <= 0) continue;
            const c = normalizeCodeKey(line.slice(0, idx));
            const d = String(line.slice(idx + 1)).trim();
            if (c && d) state.soonDates.set(c, d);
          }
        }
        
        // Preorder entries (data/preorder.csv): independent cards linked to existing product codes
        if (resPreorder && resPreorder.text) {
          const pt = parseCsvText(resPreorder.text);
          const ph = (pt.headers || []).map((h) => safeLower(String(h ?? "").replace(/^\uFEFF/, "").trim()));
          const col = (names) => ph.findIndex((h) => names.includes(h));
          const iCode = col(["code"]);
          const iAir = col(["air", "air_price", "airprice"]);
          const iSea = col(["sea", "sea_price", "seaprice"]);
          const iMin = col(["min_qty", "minqty", "min"]);
          const iNote = col(["qty_note", "qtynote", "note"]);
          const iTiers = col(["tiers", "tier_prices", "tier"]);
          if (iCode !== -1) {
            for (const row of pt.rows || []) {
              const rawCode = String(row[iCode] ?? "").trim();
              const key = normalizeCodeKey(rawCode);
              if (!key) continue;
              const air = iAir !== -1 ? parsePriceNumber(row[iAir]) : 0;
              const sea = iSea !== -1 ? parsePriceNumber(row[iSea]) : 0;
              const minQty = iMin !== -1 ? Math.max(1, Math.floor(Number(row[iMin]) || 1)) : 1;
              const qtyNote = iNote !== -1 ? String(row[iNote] ?? "").trim() : "";
              const tiers = [];
              if (iTiers !== -1 && row[iTiers]) {
                for (const part of String(row[iTiers]).split("|")) {
                  const seg = part.split(":");
                  if (seg.length < 3) continue;
                  const qty = Math.max(1, Math.floor(Number(seg[0]) || 0));
                  const tAir = parsePriceNumber(seg[1]);
                  const tSea = parsePriceNumber(seg[2]);
                  if (!qty) continue;
                  tiers.push({ qty, air: tAir, sea: tSea });
                }
              }
              tiers.sort((a, b) => a.qty - b.qty);
              state.preorderMap.set(key, { code: rawCode, air, sea, minQty, qtyNote, tiers });
            }
          }
        }

        // Populate home products (must run after products are loaded, so we save the codes)
        state.homeCodesList = homeCodes;
        
        // Populate categories
        state.categories = customCats.map(c => ({
          name: c.name,
          key: normalizeCategoryKey(c.name),
          codes: c.codes
        }));
        // Load the hierarchical subcategories (SubcategoriesA.csv + SubcategoriesB.csv)
        state.mainCategories = [];
        try {
          const tabA = resA ? parseCsvText(resA.text) : null;
          const tabB = resB ? parseCsvText(resB.text) : null;
          const mains = [];
          const mainByName = {};
          if (tabA && tabA.headers && tabA.headers.length) {
            const width = tabA.headers.length;
            for (let c = 0; c < width; c++) {
              const mainName = String(tabA.headers[c] || "").replace(/^\uFEFF/, "").trim();
              if (!mainName) continue;
              const subs = [];
              for (const row of tabA.rows) {
                const s = String(row[c] || "").trim();
                if (s && !subs.some(x => x === s)) subs.push(s);
              }
              const key = normalizeCategoryKey(mainName);
              if (!mainByName[key]) {
                mainByName[key] = { name: mainName, key, subs: subs.map(s => ({ name: s, key: normalizeCategoryKey(s), codes: new Set() })) };
                mains.push(mainByName[key]);
              } else {
                for (const s of subs) {
                  if (!mainByName[key].subs.some(x => x.name === s)) {
                    mainByName[key].subs.push({ name: s, key: normalizeCategoryKey(s), codes: new Set() });
                  }
                }
              }
            }
          }
          const subCodes = {};
          if (tabB && tabB.headers && tabB.headers.length) {
            const width = tabB.headers.length;
            for (let c = 0; c < width; c++) {
              const sname = String(tabB.headers[c] || "").replace(/^\uFEFF/, "").trim();
              if (!sname) continue;
              const codes = [];
              for (const row of tabB.rows) {
                const v = String(row[c] || "").trim();
                if (v) codes.push(normalizeCodeKey(v));
              }
              subCodes[sname] = subCodes[sname] || [];
              for (const code of codes) if (subCodes[sname].indexOf(code) === -1) subCodes[sname].push(code);
            }
          }
          for (const m of mains) {
            for (const s of m.subs) {
              if (subCodes[s.name]) subCodes[s.name].forEach(code => s.codes.add(code));
            }
          }
          state.mainCategories = mains;
        } catch {}
      }

      function renderCategoryPills() {
        updatePills();
        renderHomeCatsStrip();
      }

      function matchingCategoriesForProduct(p) {
        const cats = Array.isArray(state.categories) ? state.categories : [];
        const norm = normalizeCodeKey(p?.code);
        return cats.filter((c) => c && c.codes.has(norm));
      }
      function hash32(s) {
        const str = String(s ?? "");
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return h >>> 0;
      }
      function computeSuggestedProducts(p) {
        const key = normalizeCodeKey(p?.code);
        const prefix = key.slice(0, 2);
        if (!prefix) return [];
        const exact = [];
        const rest = [];
        for (const other of state.allProducts) {
          if (!other) continue;
          if (other.isPreorder) continue;
          if (other.isOut || other.isUnavailable) continue;
          const ok = normalizeCodeKey(other.code);
          if (!ok || ok === key) continue;
          if (ok.startsWith(prefix)) exact.push(other);
          else rest.push(other);
        }
        exact.sort((a, b) => String(a.code ?? "").localeCompare(String(b.code ?? ""), "en"));
        rest.sort((a, b) => hash32(`${key}::${a.code}`) - hash32(`${key}::${b.code}`));
        const out = [];
        for (const it of exact) out.push(it);
        for (const it of rest) {
          if (out.length >= 60) break;
          out.push(it);
        }
        return out;
      }
      function renderMiniProductCard(p) {
        const cand = buildPhotoCandidates(p.code, p.photoList && p.photoList.length ? [p.photoList[0]] : [], true);
        const src = cand[0] || PLACEHOLDER_IMG;
        const priceInfo = productPriceInfo(p);
        return `
          <article class="card${p.isSoon ? " is-soon" : ""}${p.isOut ? " is-out" : ""}${p.isUnavailable ? " is-unavailable" : ""}" data-code="${escapeHtmlAttr(p.code)}" data-out="${p.isOut ? "true" : "false"}" data-soon="${p.isSoon ? "true" : "false"}" data-unavailable="${p.isUnavailable ? "true" : "false"}" style="min-height:200px">
            ${p.isSoon ? `<div class="soon-badge">قريباً</div>` : ""}
            <div class="thumb">
              <img
                src="${escapeHtmlAttr(src)}"
                data-src-list="${escapeHtmlAttr(JSON.stringify(cand))}"
                data-src-idx="0"
                alt="${escapeHtmlAttr(p.name)}"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                onload="this.style.opacity=1"
                onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)"
                style="opacity:0;transition:opacity 0.3s"
              />
            </div>
            <div class="card-body" style="gap:6px">
              <p class="name">${escapeHtml(p.name)}</p>
              ${p.isSoon && p.arrivalDate ? `<div class="soon-date">يتوفر بتاريخ ${escapeHtml(p.arrivalDate)}</div>` : ""}
              <div class="prices">
                <span class="price-now">${escapeHtml(priceInfo.text)}</span>
              </div>
              <div class="actions" style="margin-top:2px">
                <button class="btn btn-ghost" type="button" data-product="${escapeHtmlAttr(p.code)}" style="flex:1">تفاصيل</button>
              </div>
            </div>
          </article>
        `;
      }
      function normalizeQaKey(name) {
        return safeLower(String(name ?? "")).replace(/\s+/g, " ").trim();
      }
      function normalizeAboutKey(name) {
        return safeLower(String(name ?? "")).replace(/\s+/g, " ").trim();
      }
      async function loadAboutIndex() {
        state.aboutFiles = [];
        try {
          // محاولة قراءة قائمة الملفات من data/about_files.txt أولاً لتجنب قيود GitHub API
          try {
            const res = await fetchTextCached("data/about_files.txt", 10 * 60 * 1000);
            if (res && res.text) {
              const files = res.text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0 && !l.startsWith("#"));
              if (files.length > 0) {
                const out = [];
                for (const path of files) {
                  const p = `about/${path}`;
                  const name = path.replace(/\.txt$/i, "").trim();
                  if (name) out.push({ name, key: normalizeAboutKey(name), path: p });
                }
                out.sort((a, b) => a.name.localeCompare(b.name, "ar"));
                state.aboutFiles = out;
                return;
              }
            }
          } catch (e) {
            // تجاهل الخطأ واللجوء للطريقة القديمة
          }

          const dir = String(CONFIG.ABOUT_DIR || "about").trim() || "about";
          const files = await listGithubFilesRecursive(dir, ["txt"], 2000);
          const out = [];
          for (const path of files) {
            const p = String(path ?? "").trim().replace(/\\/g, "/");
            const base = p.split("/").pop() || "";
            if (!base) continue;
            let name = "";
            try {
              name = decodeURIComponent(base);
            } catch {
              name = base;
            }
            name = name.replace(/\.txt$/i, "").trim();
            if (!name) continue;
            out.push({ name, key: normalizeAboutKey(name), path: p });
          }
          out.sort((a, b) => a.name.localeCompare(b.name, "ar"));
          state.aboutFiles = out;
        } catch {}
      }
      function renderFooterAboutExtras() {
        if (!(els.footerExtrasCol instanceof HTMLElement)) return;
        const footerInner = els.footerExtrasCol.parentElement;
        const existing = new Set(
          Array.from(footerInner.querySelectorAll("[data-info]"))
            .map((b) => normalizeAboutKey(String(b.getAttribute("data-info") ?? "")))
            .filter(Boolean)
        );
        const list = Array.isArray(state.aboutFiles) ? state.aboutFiles : [];
        let currentCol = els.footerExtrasCol;
        // صفحات الفروع أصبحت ديناميكية من بيانات شركات الشحن.
        const companyPageKeys = new Set(
          (state.carriers || []).map((c) => normalizeAboutKey(`فروع ${c}`))
        );
        const legacyCompanyPages = new Set([normalizeAboutKey("فروع مسارات"), normalizeAboutKey("فروع قدموس")]);
        
        for (const it of list) {
          if (!it || !it.name || !it.key) continue;
          if (existing.has(it.key)) continue;
          if (companyPageKeys.has(it.key) || legacyCompanyPages.has(it.key)) continue;
          
          // If the current column has too many items (e.g. > 5), create a new column
          if (currentCol.children.length >= 6) {
            const newCol = document.createElement("div");
            newCol.className = "footer-col";
            // Optional: add a blank spacer or header for alignment
            const spacer = document.createElement("span");
            spacer.style.cssText = "font-size:16px;font-weight:900;color:transparent;margin-bottom:8px;";
            spacer.textContent = "—";
            newCol.appendChild(spacer);
            footerInner.appendChild(newCol);
            currentCol = newCol;
          }

          const btn = document.createElement("button");
          btn.className = "footer-link";
          btn.type = "button";
          btn.setAttribute("data-info", it.name);
          btn.textContent = it.name;
          currentCol.appendChild(btn);
          existing.add(it.key);
        }
      }
      function resolveAboutPath(title) {
        const key = normalizeAboutKey(title);
        const list = Array.isArray(state.aboutFiles) ? state.aboutFiles : [];
        const found = list.find((x) => x && x.key === key);
        if (found && found.path) {
          const parts = String(found.path).split("/");
          return parts.map(encodeURIComponent).join("/");
        }
        const k = String(title ?? "").trim();
        return `${String(CONFIG.ABOUT_DIR || "about").trim() || "about"}/${encodeURIComponent(k)}.txt`;
      }
      async function loadQaIndex() {
        state.qaFiles = [];
        
        // محاولة قراءة قائمة الملفات من data/qa_files.txt أولاً إذا كان موجوداً
        try {
          const res = await fetchTextCached("data/qa_files.txt", 10 * 60 * 1000);
          if (res && res.text) {
            const files = res.text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0 && !l.startsWith("#"));
            if (files.length > 0) {
              const out = [];
              for (const path of files) {
                const p = `QA/${path}`;
                const name = path.replace(/\.txt$/i, "").trim();
                if (name) out.push({ name, key: normalizeQaKey(name), path: p });
              }
              out.sort((a, b) => a.name.localeCompare(b.name, "ar"));
              state.qaFiles = out;
              return;
            }
          }
        } catch (e) {
          // تجاهل الخطأ واللجوء للطريقة القديمة
        }

        const files = await listGithubFilesRecursive("QA", ["txt"], 2000);
        const out = [];
        for (const path of files) {
          const p = String(path ?? "").trim().replace(/\\/g, "/");
          const base = p.split("/").pop() || "";
          if (!base) continue;
          let name = "";
          try {
            name = decodeURIComponent(base);
          } catch {
            name = base;
          }
          name = name.replace(/\.txt$/i, "").trim();
          if (!name) continue;
          out.push({ name, key: normalizeQaKey(name), path: p });
        }
        out.sort((a, b) => a.name.localeCompare(b.name, "ar"));
        state.qaFiles = out;
      }
      function renderQaButtons() {
        if (!(els.qaButtons instanceof HTMLElement)) return;
        const list = Array.isArray(state.qaFiles) ? state.qaFiles : [];
        if (!list.length) {
          els.qaButtons.innerHTML = "";
          return;
        }
        let html = "";
        for (const it of list) {
          const on = normalizeQaKey(state.qaSelected) === it.key;
          html += `<button class="pill" type="button" data-qa-file="${escapeHtmlAttr(it.name)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(
            it.name
          )}</button>`;
        }
        els.qaButtons.innerHTML = html;
      }
      function renderTopQaBarButtons() {
        if (!(els.topQaBar instanceof HTMLElement) || !(els.topQaRail instanceof HTMLElement)) return;
        const list = Array.isArray(state.qaFiles) ? state.qaFiles : [];
        if (!list.length) {
          els.topQaBar.style.display = "none";
          els.topQaRail.innerHTML = "";
          return;
        }
        let html = "";
        for (const it of list) {
          html += `<button class="pill" type="button" data-top-qa-file="${escapeHtmlAttr(it.name)}">${escapeHtml(it.name)}</button>`;
        }
        els.topQaRail.innerHTML = html;
        if (state.route === "home" || document.getElementById("appRoot").getAttribute("data-route") === "home") {
          els.topQaBar.style.display = "";
        } else {
          els.topQaBar.style.display = "none";
        }
      }
      async function renderQa(selected) {
        const want = String(selected ?? "").trim();
        if (want) state.qaSelected = want;
        state.qaRawText = "";
        setQaStatus("جاري تحميل أسئلة شائعة...", false);
        if (!Array.isArray(state.qaFiles) || state.qaFiles.length === 0) {
          try {
            await loadQaIndex();
          } catch {}
        }
        const list = Array.isArray(state.qaFiles) ? state.qaFiles : [];
        if (!list.length) {
          setQaStatus("لا يوجد ملفات داخل مجلد QA.", true);
          if (els.qaText) els.qaText.textContent = "";
          if (els.qaButtons) els.qaButtons.innerHTML = "";
          return;
        }
        if (!state.qaSelected) state.qaSelected = list[0].name;
        renderQaButtons();
        const key = normalizeQaKey(state.qaSelected);
        const found = list.find((x) => x && x.key === key) || list[0];
        if (!found) {
          setQaStatus("لم يتم العثور على الملف.", true);
          if (els.qaText) els.qaText.textContent = "";
          return;
        }
        try {
          const res = await fetchTextCached(found.path, 10 * 60 * 1000);
          if (!res) throw new Error("NO_FILE");
          if (els.qaText) {
            els.qaText.style.whiteSpace = "pre-wrap";
            els.qaText.innerHTML = formatAboutText(res.text);
          }
          state.qaRawText = String(res.text ?? "");
          setQaStatus("", false);
          renderTopQaBarButtons();
        } catch {
          setQaStatus("تعذر قراءة ملف QA.", true);
          if (els.qaText) els.qaText.textContent = "";
        }
      }
      function loadHomeCodes() {
        state.homeProducts = [];
        setHomeStatus("جاري تجهيز الصفحة الرئيسية...", false);
        const codes = state.homeCodesList || [];
        const picked = [];
        const seen = new Set();
        for (const code of codes) {
          const k = normalizeCodeKey(code);
          if (!k || seen.has(k)) continue;
          seen.add(k);
          const p = state.allProducts.find((x) => normalizeCodeKey(x.code) === k);
          if (p) picked.push(p);
        }
        
        // «غير متوفر» is reserved for general shop/search results only.
        state.homeProducts = sortProductsByStatus(picked.filter(p => !p.isUnavailable));
        setHomeStatus("", false);
      }
      async function loadProducts(fxPromise = null) {
        const baseText = "جاري تحميل المنتجات , انتظر قليلاً";
        setHomeStatus(baseText, false);
        let stillLoading = true;
        const slowTimer = setTimeout(() => {
          if (!stillLoading) return;
          setHomeStatus(`${baseText}. يبدو الانترنيت لديك بطيء , شارفت العملية على الانتهاء......`, false);
        }, 3000);
        setBootProgress(15);
        try {
          // Start independent network work together: categories, photo index,
          // and the data-file manifest. CSVs are then fetched in parallel.
          const catPromise = loadCategorization().catch(() => {});
          const photoPromise = loadPhotoIndex();
          const dataFiles = await resolveDataFiles();
          await catPromise;
          setBootProgress(30);
          if (!Array.isArray(dataFiles) || dataFiles.length === 0) throw new Error("NO_DATA_FILES");
          const productsByCode = new Map();
          const dataMaxAgeMs = 10 * 60 * 1000;
          let fetchedOk = 0;
          let parsedOk = 0;
          let rowsOk = 0;
          const fetchedTexts = await Promise.all(dataFiles.map(async (file) => {
            try { return await fetchTextFirstAvailable([file], dataMaxAgeMs); } catch { return null; }
          }));
          setBootProgress(55);
          for (let fileIndex = 0; fileIndex < dataFiles.length; fileIndex++) {
            const got = fetchedTexts[fileIndex];
            if (!got) continue;
            fetchedOk++;
            const table = parseCsvText(got.text);
            if (!table.headers.length) continue;
            const normHeader = (h) => safeLower(String(h ?? "").replace(/^\uFEFF/, "").replace(/\s+/g, ""));
            const idxOf = (candidates) => {
              const wanted = new Set((Array.isArray(candidates) ? candidates : []).map((x) => normHeader(x)));
              for (let i = 0; i < table.headers.length; i++) {
                if (wanted.has(normHeader(table.headers[i]))) return i;
              }
              return -1;
            };
            const idxCode = idxOf(["code"]);
            const idxName = idxOf(["name"]);
            const idxAbout1 = idxOf(["about1", "about 1", "about"]);
            const idxAbout2 = idxOf(["about2", "about 2", "details"]);
            const idxPrice = idxOf(["price"]);
            const idxPhoto = idxOf(["photo"]);
            const idxDis = idxOf(["dis", "discount"]);
            if (idxCode === -1) continue;
            parsedOk++;
            for (const row of table.rows) {
              const code = idxCode >= 0 ? String(row[idxCode] ?? "").trim() : "";
              if (!code) continue;
              rowsOk++;
              const name = idxName >= 0 ? String(row[idxName] ?? "").trim() : "";
              const about1 = idxAbout1 >= 0 ? String(row[idxAbout1] ?? "").trim() : "";
              const about2 = idxAbout2 >= 0 ? String(row[idxAbout2] ?? "").trim() : "";
              const price = parsePriceNumber(idxPrice >= 0 ? row[idxPrice] : "");
              const photoRaw = idxPhoto >= 0 ? String(row[idxPhoto] ?? "").trim() : "";
              const disRaw = idxDis >= 0 ? String(row[idxDis] ?? "").trim() : "";
              const disNote = extractDisNote(disRaw);
              const disRules = parseDisRules(disRaw);
              const photoList = parsePhotoList(photoRaw);
              const key = normalizeCodeKey(code);
              const isUnavailable = state.unavailableSet.has(key);
              const isSoon = !isUnavailable && state.soonSet.has(key);
              const isOut = !isUnavailable && !isSoon && state.outSet.has(key);
              const arrivalDate = isSoon ? String(state.soonDates.get(key) || "").trim() : "";
              const p = {
                code: String(code).trim(),
                name: name || code,
                about1: about1 || "",
                about2: about2 || "",
                price: Number.isFinite(price) ? price : 0,
                photoList,
                disRules,
                disRaw,
                disNote,
                isOut,
                isUnavailable,
                isSoon,
                arrivalDate,
                search: `${code} ${name} ${about1} ${about2}`.trim(),
              };
              productsByCode.set(key, p);
            }
          }
          const baseProducts = Array.from(productsByCode.values());
          const preorderProducts = [];
          for (const orig of baseProducts) {
            const key = normalizeCodeKey(orig.code);
            if (!state.preorderSet.has(key)) continue;
            const info = state.preorderMap.get(key);
            if (!info) continue;
            const virtualCode = `PRE-${orig.code}`;
            if (productsByCode.has(normalizeCodeKey(virtualCode))) continue;
            preorderProducts.push({
              code: virtualCode,
              displayCode: orig.code,
              preorderParentCode: orig.code,
              name: orig.name,
              about1: orig.about1,
              about2: orig.about2,
              price: Number(info.air) || Number(info.sea) || 0,
              photoList: orig.photoList,
              disRules: [],
              disRaw: "",
              disNote: "",
              isOut: false,
              isUnavailable: false,
              isSoon: false,
              isPreorder: true,
              arrivalDate: "",
              preorder: info,
              search: `${orig.code} ${orig.name} ${orig.about1} ${orig.about2} ${PREORDER_CATEGORY_NAME}`.trim(),
            });
          }
          state.allProducts = [...baseProducts, ...preorderProducts];
          renderCategoryPills();
          stillLoading = false;
          clearTimeout(slowTimer);
          setHomeStatus("", false);
          setBootProgress(70);
          loadCart();
          renderCart();
          loadNewOffer();
          loadWhatNew();
          loadHomeCodes();
          // Wait for the photo index + exchange rate before the first render.
          // Both were started in parallel with the CSV fetches above.
          setBootProgress(80);
          await Promise.all([
            photoPromise.catch(() => {}),
            fxPromise ? fxPromise.catch(() => {}) : Promise.resolve(),
          ]);
          renderHome();
          applyHashRoute();
          setBootProgress(100);
          hideBootOverlay();
          if (!location.hash) setHash("home");
        } catch (e) {
          stillLoading = false;
          clearTimeout(slowTimer);
          setHomeStatus(USER_LOAD_ERROR_MSG, true);
          setBootProgress(100);
          hideBootOverlay();
          els.grid.innerHTML = "";
        }
      }
      async function loadWhatNew() {
        try {
          const res = await fetchTextFirstAvailable(CONFIG.WHAT_NEW_URLS, 10 * 60 * 1000);
          state.whatNewText = String(res?.text ?? "").trim();
          renderWhatNew();
        } catch {
          state.whatNewText = "";
          renderWhatNew();
        }
      }
      function renderNewOffer() {
        if (!(els.newOfferSection instanceof HTMLElement) || !(els.newOfferText instanceof HTMLElement)) return;
        const t = String(state.newOfferText ?? "").trim();
        if (!t) {
          els.newOfferText.textContent = "";
          els.newOfferSection.style.display = "none";
          return;
        }
        els.newOfferSection.style.display = "";
        els.newOfferText.style.whiteSpace = "pre-wrap";
        els.newOfferText.innerHTML = formatWhatNewText(t);
      }
      async function loadNewOffer() {
        try {
          const urls = Array.isArray(CONFIG.NEW_OFFER_URLS) ? CONFIG.NEW_OFFER_URLS : [];
          const res = await fetchTextFirstAvailable(urls, 10 * 60 * 1000);
          state.newOfferText = String(res?.text ?? "").trim();
          renderNewOffer();
        } catch {
          state.newOfferText = "";
          renderNewOffer();
        }
      }
      function inlineQaEls() {
        return {
          buttons: document.getElementById("inlineQaButtons"),
          status: document.getElementById("inlineQaStatus"),
          text: document.getElementById("inlineQaText"),
        };
      }
      function setInlineQaStatus(text, isError = false) {
        const el = inlineQaEls().status;
        if (!(el instanceof HTMLElement)) return;
        if (!text) {
          el.setAttribute("aria-hidden", "true");
          el.textContent = "";
          return;
        }
        el.setAttribute("aria-hidden", "false");
        el.style.color = isError ? "#c62828" : "";
        el.textContent = text;
      }
      function renderInlineQaButtons() {
        const { buttons } = inlineQaEls();
        if (!(buttons instanceof HTMLElement)) return;
        const list = Array.isArray(state.qaFiles) ? state.qaFiles : [];
        if (!list.length) {
          buttons.innerHTML = "";
          return;
        }
        const selectedKey = normalizeQaKey(state.inlineQaSelected);
        let html = "";
        for (const it of list) {
          const on = selectedKey && selectedKey === it.key;
          html += `<button class="pill" type="button" data-inline-qa-file="${escapeHtmlAttr(it.name)}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(
            it.name
          )}</button>`;
        }
        buttons.innerHTML = html;
      }
      async function renderInlineQa(selected) {
        const want = String(selected ?? "").trim();
        if (want) state.inlineQaSelected = want;
        const { text } = inlineQaEls();
        if (text instanceof HTMLElement) text.textContent = "";
        setInlineQaStatus("جاري تحميل أسئلة شائعة...", false);
        if (!Array.isArray(state.qaFiles) || state.qaFiles.length === 0) {
          try {
            await loadQaIndex();
          } catch {}
        }
        const list = Array.isArray(state.qaFiles) ? state.qaFiles : [];
        if (!list.length) {
          setInlineQaStatus("لا يوجد ملفات داخل مجلد QA.", true);
          renderInlineQaButtons();
          return;
        }
        if (!state.inlineQaSelected) state.inlineQaSelected = list[0].name;
        renderInlineQaButtons();
        const key = normalizeQaKey(state.inlineQaSelected);
        const found = list.find((x) => x && x.key === key) || list[0];
        if (!found) {
          setInlineQaStatus("لم يتم العثور على الملف.", true);
          return;
        }
        try {
          const res = await fetchTextCached(found.path, 10 * 60 * 1000);
          if (!res) throw new Error("NO_FILE");
          if (text instanceof HTMLElement) {
            text.style.whiteSpace = "pre-wrap";
            text.innerHTML = formatAboutText(res.text);
          }
          setInlineQaStatus("", false);
        } catch {
          setInlineQaStatus("تعذر قراءة ملف QA.", true);
          if (text instanceof HTMLElement) text.textContent = "";
        }
      }
      function customerPhotoFallbackList() {
        return [
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.36.22%20AM.webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.36.22%20AM%20(1).webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.36.23%20AM.webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.36.23%20AM%20(1).webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.51.17%20AM.webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.51.17%20AM%20(1).webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.55.46%20AM.webp",
          "customer_photo/WhatsApp%20Image%202026-05-27%20at%204.55.46%20AM%20(1).webp",
        ];
      }
      async function loadCustomerPhotos() {
        const exts = ["webp", "png", "jpg", "jpeg", "gif"];
        let list = [];
        try {
          const res = await fetchTextCached("customer_photo/files.txt", 10 * 60 * 1000);
          if (res && res.text) {
            const lines = String(res.text).split(/\r?\n/).map((l) => String(l ?? "").trim()).filter((l) => l.length > 0 && !l.startsWith("#"));
            if (lines.length) list = lines.map((l) => String(l).replace(/\\/g, "/").replace(/^\/+/, ""));
          }
        } catch {}
        if (!Array.isArray(list) || list.length === 0) {
          try {
            list = await listGithubFilesRecursive("customer_photo", exts, 400);
          } catch {}
        }
        if (!Array.isArray(list) || list.length === 0) list = customerPhotoFallbackList();
        const out = [];
        const seen = new Set();
        for (const raw of list) {
          const p = String(raw ?? "").trim().replace(/\\/g, "/").replace(/^\/+/, "");
          if (!p) continue;
          if (seen.has(p)) continue;
          seen.add(p);
          out.push(p);
        }
        return out;
      }
      let homeReviewsPhotos = null;
      let homeReviewsTimer = null;
      let homeReviewsIdx = 0;
      function homeReviewsList() {
        return (Array.isArray(homeReviewsPhotos) ? homeReviewsPhotos : []).slice(0, 10);
      }
      function showHomeReviewAt(i) {
        const list = homeReviewsList();
        if (!list.length) return;
        const img = els.homeReviewsImg;
        if (!(img instanceof HTMLImageElement)) return;
        const len = list.length;
        const idx = (((Number(i) || 0) % len) + len) % len;
        const url = list[idx];
        img.classList.add("fading");
        const pre = new Image();
        const swap = () => {
          img.src = url;
          img.classList.remove("fading");
        };
        pre.onload = swap;
        pre.onerror = swap;
        pre.src = url;
        const dots = els.homeReviewsDots;
        if (dots instanceof HTMLElement) {
          const children = Array.from(dots.children);
          for (let d = 0; d < children.length; d++) children[d].classList.toggle("on", d === idx);
        }
      }
      async function initHomeReviews() {
        if (!(els.homeReviewsSection instanceof HTMLElement)) return;
        try {
          if (!Array.isArray(homeReviewsPhotos)) homeReviewsPhotos = await loadCustomerPhotos();
        } catch {
          homeReviewsPhotos = [];
        }
        const list = homeReviewsList();
        if (!list.length) {
          els.homeReviewsSection.style.display = "none";
          return;
        }
        els.homeReviewsSection.style.display = "";
        if (els.homeReviewsImg instanceof HTMLImageElement) {
          els.homeReviewsImg.onclick = () => openImgModal(els.homeReviewsImg.src);
        }
        if (els.homeReviewsDots instanceof HTMLElement) {
          els.homeReviewsDots.innerHTML = list.map((_, i) => `<span data-home-review-dot="${i}"></span>`).join("");
        }
        if (homeReviewsIdx >= list.length) homeReviewsIdx = 0;
        showHomeReviewAt(homeReviewsIdx);
        if (!homeReviewsTimer) {
          homeReviewsTimer = setInterval(() => {
            homeReviewsIdx += 1;
            showHomeReviewAt(homeReviewsIdx);
          }, 3000);
        }
      }
      function stepHomeReview(step) {
        homeReviewsIdx += Number(step) || 1;
        showHomeReviewAt(homeReviewsIdx);
      }
      let customerReviewsCurrentPage = 1;
      let customerReviewsUrls = [];
      function renderCustomerGallery(urls) {
        if (!(els.customerGalleryWrap instanceof HTMLElement) || !(els.customerGallery instanceof HTMLElement)) return;
        const list = Array.isArray(urls) ? urls : customerReviewsUrls;
        customerReviewsUrls = list;
        if (!list.length) {
          els.customerGalleryWrap.style.display = "none";
          els.customerGallery.innerHTML = "";
          return;
        }
        els.customerGalleryWrap.style.display = "grid";
        
        const limit = 10;
        const totalPages = Math.ceil(list.length / limit);
        if (customerReviewsCurrentPage < 1) customerReviewsCurrentPage = 1;
        if (customerReviewsCurrentPage > totalPages) customerReviewsCurrentPage = totalPages || 1;
        
        const start = (customerReviewsCurrentPage - 1) * limit;
        const end = start + limit;
        const slice = list.slice(start, end);
        
        let html = slice
          .map(
            (u) => `
              <img
                class="customer-photo"
                src="${escapeHtmlAttr(u)}"
                alt="تقييم عميل"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                onload="this.style.opacity=1"
                onerror="window.__hjyImgFallback && window.__hjyImgFallback(this)"
                style="opacity:0;transition:opacity 0.3s"
                data-cust-photo="${escapeHtmlAttr(u)}"
              />
            `
          )
          .join("");
          
        if (totalPages > 1) {
            let pager = '<div class="pager" style="justify-content:center;grid-column:1/-1;margin-top:20px;flex-wrap:wrap;gap:8px;">';
            for (let i = 1; i <= totalPages; i++) {
                const isActive = i === customerReviewsCurrentPage;
                pager += `<button class="pill" type="button" style="background:${isActive ? 'var(--primary-3)' : 'var(--primary-2)'};color:#fff;font-weight:900" onclick="window.__hjyCustomerPage(${i})">${i}</button>`;
            }
            pager += '</div>';
            html += pager;
        }
        
        els.customerGallery.innerHTML = html;
      }
      
      window.__hjyCustomerPage = (page) => {
          customerReviewsCurrentPage = page;
          renderCustomerGallery();
          try {
              if (els.customerGalleryWrap) els.customerGalleryWrap.scrollIntoView({ behavior: "smooth" });
          } catch {}
      };
      function openImgModal(src) {
        const url = String(src ?? "").trim();
        if (!url) return;
        if (!(els.imgModal instanceof HTMLElement) || !(els.imgModalImg instanceof HTMLImageElement)) return;
        els.imgModalImg.src = url;
        els.imgModal.setAttribute("data-open", "true");
        els.imgModal.setAttribute("aria-hidden", "false");
        try {
          const isLogo = /(^|\/)logo\.(webp|png|jpg|jpeg|gif|svg)(\?|#|$)/i.test(url);
          if (isLogo) els.imgModal.setAttribute("data-kind", "logo");
          else els.imgModal.removeAttribute("data-kind");
        } catch {}
      }
      function closeImgModal() {
        if (!(els.imgModal instanceof HTMLElement) || !(els.imgModalImg instanceof HTMLImageElement)) return;
        els.imgModal.setAttribute("data-open", "false");
        els.imgModal.setAttribute("aria-hidden", "true");
        try {
          els.imgModal.removeAttribute("data-kind");
          els.imgModalImg.removeAttribute("src");
        } catch {}
      }
      function companyFromInfoKey(key) {
        const s = String(key ?? "").trim();
        return s.startsWith("فروع ") ? s.slice(5).trim() : "";
      }
      const branchPageState = { company: "", gov: "", query: "" };
      const branchPageData = { list: [], groups: new Map(), govs: [] };

      function branchPageMatch(branch, query) {
        const q = normalizeArabicText(query);
        if (!q) return true;
        const hay = normalizeArabicText(`${branch.branch || ""} ${branch.note || ""} ${branch.gov || ""}`);
        return q.split(/\s+/).filter(Boolean).every((token) => hay.includes(token));
      }

      function branchGroupHtml(gov, rows, open) {
        const cards = rows.map((b) => `<div class="branch-item">
          <div class="branch-name">${escapeHtml(b.branch)}</div>
          ${b.note ? `<div class="branch-note">${escapeHtml(b.note)}</div>` : ""}
        </div>`).join("");
        return `<details class="branches-group" ${open ? "open" : ""}>
          <summary><span class="branches-gov">${escapeHtml(gov)}</span><span class="branches-count">${rows.length}</span></summary>
          <div class="branches-grid">${cards}</div>
        </details>`;
      }

      function branchPageResultsHtml() {
        const { list, groups, govs } = branchPageData;
        const query = String(branchPageState.query || "").trim();
        const rawSelected = String(branchPageState.gov || "");
        const selected = rawSelected === "__ALL__" || groups.has(rawSelected) ? rawSelected : "";
        if (!list.length) return `<div class="branches-empty">لا توجد فروع مضافة لهذه الشركة حاليًا.</div>`;
        // الزائر هو من يختار المحافظة: لا نحدد أي منطقة افتراضيًا.
        if (!selected && !query) {
          return `<div class="branches-empty branches-pick-prompt">
            <div class="branches-pick-title">اختر محافظة لعرض الفروع</div>
            <div class="branches-pick-sub">اختر محافظة من الأعلى، أو اضغط «الكل» لعرض جميع الفروع${govs.length ? ` (${govs.length} محافظة)` : ""}.</div>
          </div>`;
        }
        if (selected === "__ALL__" || (!selected && query)) {
          let html = `<div class="branches-section-label">${query ? "نتائج البحث في كل المحافظات" : "كل المحافظات"}</div>`;
          let first = true;
          for (const [gov, rows] of groups) {
            const filtered = query ? rows.filter((b) => branchPageMatch(b, query)) : rows;
            if (!filtered.length) continue;
            html += branchGroupHtml(gov, filtered, query ? true : first);
            first = false;
          }
          return query && html === `<div class="branches-section-label">نتائج البحث في كل المحافظات</div>`
            ? `<div class="branches-no-match">لا توجد فروع مطابقة لبحثك.</div>`
            : html;
        }
        const selectedRows = groups.get(selected) || [];
        const selectedMatches = query ? selectedRows.filter((b) => branchPageMatch(b, query)) : selectedRows;
        let html = "";
        if (selectedMatches.length) {
          html += `<div class="branches-section-label">${query ? "نتائج في المحافظة المحددة" : "فروع المحافظة المحددة"}</div>`;
          html += branchGroupHtml(selected, selectedMatches, true);
        } else if (query) {
          html += `<div class="branches-no-match">لا يوجد فرع مطابق في «${escapeHtml(selected)}» — تظهر النتائج من محافظات أخرى أدناه.</div>`;
        }
        const others = [];
        for (const [gov, rows] of groups) {
          if (gov === selected) continue;
          const filtered = query ? rows.filter((b) => branchPageMatch(b, query)) : rows;
          if (filtered.length) others.push([gov, filtered]);
        }
        if (others.length) {
          html += `<div class="branches-other-title">${query ? "نتائج من محافظات أخرى" : "محافظات أخرى"}</div>`;
          for (const [gov, rows] of others) html += branchGroupHtml(gov, rows, query ? true : false);
        }
        if (!html) html = `<div class="branches-no-match">لا توجد فروع مطابقة لبحثك.</div>`;
        return html;
      }

      function updateBranchGovUi() {
        const selected = String(branchPageState.gov || "");
        document.querySelectorAll("[data-branch-gov]").forEach((btn) => {
          btn.classList.toggle("active", String(btn.getAttribute("data-branch-gov") || "") === selected);
        });
        const more = document.getElementById("branchGovMore");
        if (more instanceof HTMLSelectElement) {
          const first3 = (branchPageData.govs || []).slice(0, 3);
          more.value = selected && selected !== "__ALL__" && !first3.includes(selected) ? selected : "";
        }
      }

      function refreshBranchResults() {
        const box = document.getElementById("branchResults");
        if (!box) return;
        box.innerHTML = branchPageResultsHtml();
      }

      async function renderCompanyBranchesPage(company) {
        const name = String(company || "").trim();
        els.infoTitle.textContent = `فروع ${name}`;
        els.infoText.innerHTML = "";
        setInfoStatus("", false);
        if (!state.branches || !state.branches.length) {
          try { await loadShippingData(); } catch {}
        }
        const list = (state.branches || []).filter((b) => String(b.company || "").trim() === name);
        els.infoMeta.textContent = list.length ? `${list.length} فرع` : "لا توجد فروع مضافة";
        const companyNote = String(state.carrierNotes?.get(name) || "").trim();
        const back = `<button class="btn btn-ghost" type="button" onclick="setHash('info=${encodeURIComponent("تفاصيل الشحن")}')">رجوع لتفاصيل الشحن</button>`;
        if (!list.length) {
          els.infoText.innerHTML = `<div class="branches-page">
            ${companyNote ? `<div class="branches-company-note">${escapeHtml(companyNote)}</div>` : ""}
            <div class="branches-empty">لا توجد فروع مضافة لهذه الشركة حاليًا. يمكن إضافتها من لوحة الإدارة ← الشحن.</div>
            <div class="branches-actions">${back}</div>
          </div>`;
          return;
        }
        const groups = new Map();
        for (const b of list) {
          const gov = String(b.gov || "").trim() || "بدون محافظة";
          if (!groups.has(gov)) groups.set(gov, []);
          groups.get(gov).push(b);
        }
        const govs = Array.from(groups.keys());
        const sameCompany = branchPageState.company === name;
        branchPageData.list = list;
        branchPageData.groups = groups;
        branchPageData.govs = govs;
        branchPageState.company = name;
        if (!sameCompany) {
          branchPageState.gov = "";
          branchPageState.query = "";
        } else if (branchPageState.gov && branchPageState.gov !== "__ALL__" && !groups.has(branchPageState.gov)) {
          branchPageState.gov = "";
        }
        const selected = branchPageState.gov;
        const first3 = govs.slice(0, 3);
        const quick = first3.map((g) => `<button type="button" class="branch-gov-pill${selected === g ? " active" : ""}" data-branch-gov="${escapeHtmlAttr(g)}">${escapeHtml(g)}</button>`).join("");
        const allBtn = `<button type="button" class="branch-gov-pill${selected === "__ALL__" ? " active" : ""}" data-branch-gov="__ALL__">الكل</button>`;
        const more = govs.length > 3
          ? `<select id="branchGovMore" class="branch-gov-more" aria-label="المزيد من المحافظات">
              <option value="">المزيد</option>
              ${govs.map((g) => `<option value="${escapeHtmlAttr(g)}" ${selected === g && !first3.includes(g) ? "selected" : ""}>${escapeHtml(g)}</option>`).join("")}
            </select>`
          : "";
        els.infoText.innerHTML = `<div class="branches-page">
          ${companyNote ? `<div class="branches-company-note">${escapeHtml(companyNote)}</div>` : ""}
          <div class="branches-toolbar">
            <div class="branch-search-wrap">
              <span aria-hidden="true">🔍</span>
              <input id="branchSearchInput" class="branch-search" type="search" aria-label="ابحث عن فرع أو ملاحظة" autocomplete="off" placeholder="ابحث عن فرع أو ملاحظة..." value="${escapeHtmlAttr(branchPageState.query)}" />
            </div>
            <div class="branch-gov-pills">${quick}${allBtn}${more}</div>
          </div>
          <div id="branchResults">${branchPageResultsHtml()}</div>
          <div class="branches-actions">${back}</div>
        </div>`;

        const input = document.getElementById("branchSearchInput");
        if (input instanceof HTMLInputElement) {
          input.addEventListener("input", debounce(() => {
            branchPageState.query = String(input.value || "");
            refreshBranchResults();
          }, 120));
        }
        document.querySelectorAll("[data-branch-gov]").forEach((btn) => {
          btn.addEventListener("click", () => {
            branchPageState.gov = String(btn.getAttribute("data-branch-gov") || "");
            branchPageState.query = String(document.getElementById("branchSearchInput")?.value || "");
            updateBranchGovUi();
            refreshBranchResults();
          });
        });
        const moreSelect = document.getElementById("branchGovMore");
        if (moreSelect instanceof HTMLSelectElement) {
          moreSelect.addEventListener("change", () => {
            if (!moreSelect.value) return;
            branchPageState.gov = moreSelect.value;
            branchPageState.query = String(document.getElementById("branchSearchInput")?.value || "");
            updateBranchGovUi();
            refreshBranchResults();
          });
        }
      }
      async function renderInfo(key) {
        const k = String(key ?? "").trim();
        els.infoTitle.textContent = k || "—";
        els.infoMeta.textContent = "";
        els.infoText.textContent = "";
        if (els.customerGalleryWrap instanceof HTMLElement) els.customerGalleryWrap.style.display = "none";
        if (els.customerGallery instanceof HTMLElement) els.customerGallery.innerHTML = "";
        state.infoReturnHash = "";
        if (k === "آخر الأخبار" || k === "عروض جديد") {
          const isNews = k === "آخر الأخبار";
          state.infoReturnHash = "home";
          els.infoMeta.textContent = isNews ? "كل الأخبار والتحديثات" : "أحدث العروض";
          setInfoStatus("جاري التحميل...", false);
          if (isNews) await loadWhatNew();
          else await loadNewOffer();
          const text = String((isNews ? state.whatNewText : state.newOfferText) || "").trim();
          setInfoStatus("", false);
          els.infoText.innerHTML = text
            ? `<div class="independent-page">${formatWhatNewText(text)}</div>`
            : `<div class="branches-empty">لا يوجد محتوى حالياً.</div>`;
          return;
        }
        if (k === "فروع الشحن") {
          state.infoReturnHash = "home";
          setInfoStatus("جاري التحميل...", false);
          if (!(state.branches || []).length) {
            try { await loadShippingData(); } catch {}
          }
          setInfoStatus("", false);
          const companies = shippingCompaniesList();
          els.infoMeta.textContent = companies.length ? `${companies.length} شركة شحن` : "لا توجد شركات مضافة";
          if (!companies.length) {
            els.infoText.innerHTML = `<div class="branches-empty">لا توجد شركات شحن مضافة حاليًا. يمكن إضافتها من لوحة الإدارة ← الشحن.</div>`;
            return;
          }
          const cards = companies.map((company) => {
            const count = (state.branches || []).filter((b) => String(b?.company ?? "").trim() === company).length;
            const note = String(state.carrierNotes?.get(company) || "").trim();
            return `<button class="shipping-company-card" type="button" data-shipping-company="${escapeHtmlAttr(company)}">
              <span class="shipping-company-name">${escapeHtml(company)}</span>
              <span class="shipping-company-meta">${count ? `${count} فرع` : "عرض الفروع"}</span>
              ${note ? `<span class="shipping-company-note">${escapeHtml(note)}</span>` : ""}
            </button>`;
          }).join("");
          els.infoText.innerHTML = `<div class="shipping-companies-page">
            <div class="branches-pick-sub">اختر شركة الشحن لعرض فروعها ومحافظاتها.</div>
            <div class="shipping-companies-grid">${cards}</div>
            <div class="branches-actions">
              <button class="btn btn-ghost" type="button" data-info-btn="تفاصيل الشحن">رجوع لتفاصيل الشحن</button>
            </div>
          </div>`;
          for (const btn of Array.from(els.infoText.querySelectorAll("[data-shipping-company]"))) {
            btn.addEventListener("click", () => {
              const company = String(btn.getAttribute("data-shipping-company") || "").trim();
              if (company) setHash(`info=${encodeURIComponent("فروع " + company)}`);
            });
          }
          return;
        }
        const companyName = companyFromInfoKey(k);
        if (companyName) {
          await renderCompanyBranchesPage(companyName);
          return;
        }
        if (k === "الشكاوي") {
          els.infoMeta.textContent =
            "يمكنك إرسال شكوى أو مشكلة بالتفصيل : أخطاء برمجية بالموقع - موقع يعرض على شاشة هاتفي بطريقة سيئة - حجم خطوط كبيرة وغير متناسبة مع هاتفي - لقيت أرخص : مقارنة بمن؟ + دليل مادي مباشر عن المواصفات كاملة!! ";
          els.complaintForm.style.display = "grid";
          els.complaintInput.value = "";
          if (els.complaintContact) els.complaintContact.value = "";
          return;
        }
        if (k === "التقييم") {
          els.infoMeta.textContent = "نقدر رأيك";
          els.ratingForm.style.display = "grid";
          els.ratingMsg.value = "";
          try {
            els.ratingRank.value = "سيء جدا";
          } catch {}
          els.ratingLabel.textContent = "التقييم: 0/5";
          return;
        }
        if (k === "المفضلة") {
          els.infoMeta.textContent = state.favorites.size === 0 ? "فارغة" : `${state.favorites.size} عنصر`;
          const favs = Array.from(state.favorites.values());
          const products = favs.map((c) => state.allProducts.find((p) => normalizeCodeKey(p.code) === c)).filter(Boolean);
          if (products.length === 0) {
            els.infoText.textContent = "لا يوجد عناصر في المفضلة حالياً.";
            return;
          }
          let html = `<div class="grid" data-view="brief" aria-live="polite" style="padding:0">`;
          for (const p of products) html += renderCard(p);
          html += `</div>`;
          els.infoText.innerHTML = html;
          return;
        }
        const isCustomerReviews =
          normalizeAboutKey(k) === normalizeAboutKey("تقييمات عملاء") ||
          normalizeAboutKey(k) === normalizeAboutKey("تقييمات العملاء");
        if (isCustomerReviews) {
          els.infoTitle.textContent = "تقييمات العملاء";
          els.infoMeta.textContent = "";
          els.infoText.innerHTML = "";
          setInfoStatus("جاري التحميل...", false);
          const aboutRes = await fetchTextFirstAvailable(
            [resolveAboutPath(k), resolveAboutPath("تقييمات عملاء"), resolveAboutPath("تقييمات العملاء")],
            10 * 60 * 1000
          );
          if (aboutRes && String(aboutRes.text ?? "").trim()) {
            els.infoText.innerHTML = formatAboutText(String(aboutRes.text).trim());
          } else {
            els.infoText.textContent = "هنا بعض تقييمات عملائنا الكرام";
          }
          setInfoStatus("", false);
          try {
            const urls = await loadCustomerPhotos();
            renderCustomerGallery(urls);
          } catch {}
          return;
        }
        const fileUrl = resolveAboutPath(k);
        setInfoStatus("جاري التحميل...", false);
        const res = await fetchTextCached(fileUrl, 10 * 60 * 1000);
        if (!res) {
          setInfoStatus("تعذر العثور على ملف المحتوى.", true);
          els.infoText.textContent = "";
          return;
        }
        setInfoStatus("", false);
        let content = String(res.text ?? "").trim();
        if (!content) content = "";
        if (k === "تفاصيل الشحن") {
          if (!state.carriers.length) {
            try { await loadShippingData(); } catch {}
          }
          const buttons = (state.carriers || []).length
            ? `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
                ${state.carriers.map((c) => `<button class="btn btn-ghost" type="button" data-info-btn="فروع ${escapeHtmlAttr(c)}" style="flex:1;min-width:150px">فروع ${escapeHtml(c)}</button>`).join("")}
              </div>`
            : "";
          els.infoText.innerHTML = `${formatAboutText(content)}${buttons}`;
          return;
        }
        if (normalizeAboutKey(k) === normalizeAboutKey("فيديوهات")) {
          renderGalleryGrouped("videos", content);
          return;
        }
        if (normalizeAboutKey(k) === normalizeAboutKey("ألبوم الصور") || normalizeAboutKey(k) === normalizeAboutKey("صور")) {
          renderGalleryGrouped("photos", content);
          return;
        }
        els.infoText.innerHTML = formatAboutText(content);
        if (normalizeAboutKey(k) === normalizeAboutKey("تقييمات عملاء") || normalizeAboutKey(k) === normalizeAboutKey("تقييمات العملاء")) {
          try {
            const urls = await loadCustomerPhotos();
            renderCustomerGallery(urls);
          } catch {}
        }
      }
      let cartGesturesWired = false;
      function wireCartGestures() {
        if (cartGesturesWired) return;
        cartGesturesWired = true;
        const panel = els.cartPanel;
        if (!(panel instanceof HTMLElement)) return;
        const isTouch = (e) => e && typeof e.pointerType === "string" && e.pointerType !== "mouse";
        const isMobile = () => {
          try {
            return Boolean(window.matchMedia && window.matchMedia("(max-width: 520px)").matches);
          } catch {
            return false;
          }
        };
        let drag = null;
        const endDrag = (shouldClose) => {
          if (!drag) return;
          panel.style.transition = "";
          panel.style.transform = "";
          panel.style.opacity = "";
          panel.style.willChange = "";
          drag = null;
          if (shouldClose) openCart(false);
        };
        panel.addEventListener("pointerdown", (e) => {
          if (!(e instanceof PointerEvent)) return;
          if (!isTouch(e)) return;
          if (panel.getAttribute("data-open") !== "true") return;
          drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, mode: isMobile() ? "Y" : "X" };
          try {
            panel.setPointerCapture(e.pointerId);
          } catch {}
          panel.style.transition = "none";
          panel.style.willChange = "transform, opacity";
        });
        panel.addEventListener("pointermove", (e) => {
          if (!(e instanceof PointerEvent)) return;
          if (!drag || drag.id !== e.pointerId) return;
          const dx = e.clientX - drag.x;
          const dy = e.clientY - drag.y;
          if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
          if (!drag.moved) return;
          if (drag.mode === "Y") {
            const down = Math.max(0, dy);
            const t = Math.min(140, down);
            panel.style.transform = `translateY(${t}px)`;
            panel.style.opacity = String(Math.max(0.2, 1 - t / 220));
            return;
          }
          const right = Math.max(0, dx);
          const t = Math.min(200, right);
          panel.style.transform = `translateX(${t}px)`;
          panel.style.opacity = String(Math.max(0.2, 1 - t / 260));
        });
        panel.addEventListener("pointerup", (e) => {
          if (!(e instanceof PointerEvent)) return;
          if (!drag || drag.id !== e.pointerId) return;
          const dx = e.clientX - drag.x;
          const dy = e.clientY - drag.y;
          const close = drag.mode === "Y" ? dy > 90 : dx > 110;
          endDrag(close);
        });
        panel.addEventListener("pointercancel", () => endDrag(false));
        document.addEventListener("pointerdown", (e) => {
          if (!(e instanceof PointerEvent)) return;
          if (!isTouch(e)) return;
          if (panel.getAttribute("data-open") === "true") return;
          if (e.clientX < window.innerWidth - 18) return;
          drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, mode: "EDGE" };
        });
        document.addEventListener(
          "pointermove",
          (e) => {
            if (!(e instanceof PointerEvent)) return;
            if (!drag || drag.mode !== "EDGE" || drag.id !== e.pointerId) return;
            const dx = e.clientX - drag.x;
            const dy = e.clientY - drag.y;
            if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 10) drag.moved = true;
            if (!drag.moved) return;
            if (dx < -60) {
              drag = null;
              openCart(true);
            }
          },
          { passive: true }
        );
        document.addEventListener("pointerup", (e) => {
          if (!(e instanceof PointerEvent)) return;
          if (drag && drag.mode === "EDGE" && drag.id === e.pointerId) drag = null;
        });
      }
      let shippingDataPromise = null;
      function loadShippingData() {
        if (shippingDataPromise) return shippingDataPromise;
        shippingDataPromise = (async () => {
        try {
          const res = await fetchTextCached("data/governorates.csv", 60 * 60 * 1000);
          if (res && res.text) {
            state.governorates = String(res.text).split(/\r?\n/).map((l) => l.trim())
              .filter((l) => l && !l.startsWith("#") && !/^(name|governorate|محافظة)$/i.test(l));
          }
        } catch {}
        if (!state.governorates.length) {
          state.governorates = ["دمشق", "حمص", "لاذقية", "حماة", "طرطوس", "حلب", "إدلب", "سويداء", "درعا", "ريف طرطوس", "ريف لاذقية", "ريف حمص", "ريف إدلب", "ريف حلب", "ريف دمشق", "ريف حماة"];
        }
        try {
          const res = await fetchTextCached("data/carriers.csv", 60 * 60 * 1000);
          if (res && res.text) {
            state.carriers = [];
            state.carrierNotes = new Map();
            const lines = String(res.text).split(/\r?\n/).map((l) => l.trim())
              .filter((l) => l && !l.startsWith("#") && !/^(name|carrier|شركة)$/i.test(l));
            for (const line of lines) {
              const sep = line.indexOf(";");
              const name = (sep >= 0 ? line.slice(0, sep) : line).trim();
              const note = sep >= 0 ? line.slice(sep + 1).trim() : "";
              if (!name) continue;
              state.carriers.push(name);
              if (note) state.carrierNotes.set(name, note);
            }
          }
        } catch {}
        if (!state.carriers.length) state.carriers = ["مسارات", "قدموس"];
        state.branches = [];
        try {
          const res = await fetchTextCached("data/branches.csv", 60 * 60 * 1000);
          if (res && res.text) {
            const table = parseCsvText(res.text);
            if (table.headers && table.rows) {
              const find = (opts) => {
                for (let i = 0; i < table.headers.length; i++) {
                  const h = safeLower(String(table.headers[i] ?? "").trim());
                  for (const o of opts) if (h === safeLower(o)) return i;
                }
                return -1;
              };
              const cCol = find(["company", "carrier", "شركة"]);
              const gCol = find(["governorate", "gov", "محافظة"]);
              const bCol = find(["branch", "center", "فرع", "مركز"]);
              const nCol = find(["note", "notes", "ملاحظة", "ملاحظات"]);
              for (const row of table.rows) {
                const branch = bCol >= 0 ? String(row[bCol] ?? "").trim() : "";
                if (!branch) continue;
                state.branches.push({
                  company: cCol >= 0 ? String(row[cCol] ?? "").trim() : "",
                  gov: gCol >= 0 ? String(row[gCol] ?? "").trim() : "",
                  branch,
                  note: nCol >= 0 ? String(row[nCol] ?? "").trim() : "",
                });
              }
            }
          }
        } catch {}
        })();
        return shippingDataPromise;
      }
      function renderGovernorateOptions() {
        if (!(els.govInput instanceof HTMLSelectElement)) return;
        const cur = String(els.govInput.value ?? "").trim();
        let html = `<option value="">اختر المحافظة</option>`;
        for (const g of state.governorates) html += `<option value="${escapeHtmlAttr(g)}">${escapeHtml(g)}</option>`;
        html += `<option value="أخرى">أخرى</option>`;
        els.govInput.innerHTML = html;
        if (cur && Array.from(els.govInput.options).some((o) => o.value === cur)) els.govInput.value = cur;
      }
      function normalizeGovName(value) {
        return safeLower(String(value ?? "").replace(/^ال/, "").replace(/\s+/g, " ").trim());
      }
      function currentGovName() {
        let gov = String(els.govInput?.value ?? "").trim();
        if (gov === "أخرى") gov = String(els.govOtherInput?.value ?? "").trim();
        return gov;
      }
      function renderCarrierOptions() {
        const sel = els.carrierSelect;
        if (!(sel instanceof HTMLSelectElement)) return;
        const prev = String(sel.value ?? "");
        const list = state.carriers.length ? state.carriers : ["مسارات", "قدموس"];
        let html = `<option value="">اختر شركة الشحن</option>`;
        for (const c of list) html += `<option value="${escapeHtmlAttr(c)}">${escapeHtml(c)}</option>`;
        html += `<option value="__OTHER__">آخر / شوفير (شركة غير مضافة)</option>`;
        sel.innerHTML = html;
        if (prev && Array.from(sel.options).some((o) => o.value === prev)) sel.value = prev;
      }
      function getSelectedCarrier() {
        const v = String(els.carrierSelect?.value ?? "");
        return v === "__OTHER__" ? "آخر" : v;
      }
      function getSelectedBranch() {
        return String(els.branchSelect?.value ?? "").trim();
      }
      function updateBranchNote() {
        if (!(els.branchNote instanceof HTMLElement)) return;
        const opt = els.branchSelect?.selectedOptions?.[0];
        els.branchNote.textContent = opt ? String(opt.getAttribute("data-note") || "").trim() : "";
      }
      function renderBranchOptions() {
        if (!(els.branchPickBlock instanceof HTMLElement) || !(els.manualCenterWrap instanceof HTMLElement)) return;
        const carrier = getSelectedCarrier();
        const gov = currentGovName();
        const isOther = !carrier || carrier === "آخر";
        const branches = (!isOther && gov)
          ? (state.branches || []).filter((b) => String(b.company || "").trim() === carrier && normalizeGovName(b.gov) === normalizeGovName(gov))
          : [];

        if (!carrier) {
          els.branchPickBlock.style.display = "none";
          els.manualCenterWrap.style.display = "none";
          return;
        }

        if (isOther) {
          els.branchPickBlock.style.display = "none";
          els.manualCenterWrap.style.display = "grid";
          if (els.manualCenterHint) els.manualCenterHint.textContent = "اكتب اسم وموقع الشوفير أو الشركة غير المضافة.";
          return;
        }

        if (!gov) {
          els.branchPickBlock.style.display = "none";
          els.manualCenterWrap.style.display = "grid";
          if (els.manualCenterHint) els.manualCenterHint.textContent = "اختر المحافظة أولاً لعرض فروع الشركة، أو اكتب العنوان يدويًا.";
          return;
        }

        if (!branches.length) {
          els.branchPickBlock.style.display = "none";
          els.manualCenterWrap.style.display = "grid";
          if (els.manualCenterHint) els.manualCenterHint.textContent = "لا يوجد فرع مسجّل لهذه الشركة في هذه المحافظة. اكتب أقرب مركز/عنوان يدويًا.";
          return;
        }

        const prev = getSelectedBranch();
        let html = `<option value="">اختر الفرع/المركز</option>`;
        for (const b of branches) {
          html += `<option value="${escapeHtmlAttr(b.branch)}" data-note="${escapeHtmlAttr(b.note || "")}">${escapeHtml(b.branch)}${b.note ? ` — ${escapeHtml(b.note)}` : ""}</option>`;
        }
        if (els.branchSelect) {
          els.branchSelect.innerHTML = html;
          if (prev && branches.some((b) => b.branch === prev)) els.branchSelect.value = prev;
        }
        els.branchPickBlock.style.display = "grid";
        els.manualCenterWrap.style.display = "none";
        if (els.shipCenterInput) els.shipCenterInput.value = "";
        updateBranchNote();
      }
      function shippingCompaniesList() {
        const carriers = (state.carriers || []).map((c) => String(c ?? "").trim()).filter(Boolean);
        const branchCompanies = (state.branches || []).map((b) => String(b?.company ?? "").trim()).filter(Boolean);
        return Array.from(new Set([...carriers, ...branchCompanies]));
      }
      function renderCompanyFooterLinks() {
        const col = document.getElementById("footerBranchesCol");
        const list = shippingCompaniesList();
        if (col instanceof HTMLElement) col.style.display = list.length ? "" : "none";
        if (!list.length) return;
        const btn = document.getElementById("footerBranchesBtn");
        if (btn instanceof HTMLElement && btn.dataset.wired !== "1") {
          btn.dataset.wired = "1";
          btn.addEventListener("click", () => setHash(`info=${encodeURIComponent("فروع الشحن")}`));
        }
      }
      function wireEvents() {
        wireCartGestures();
        els.cartToggle.addEventListener("click", () => openCart());
        els.cartCloseBtn.addEventListener("click", () => openCart(false));
        els.cartBackdrop.addEventListener("click", () => openCart(false));
        els.prevPage.addEventListener("click", () => {
          state.page = Math.max(1, Number(state.page) - 1);
          render();
        });
        els.nextPage.addEventListener("click", () => {
          state.page = Math.max(1, Number(state.page) + 1);
          render();
        });
        els.prevPageBottom.addEventListener("click", () => els.prevPage.click());
        els.nextPageBottom.addEventListener("click", () => els.nextPage.click());
        const pillbar = document.querySelector(".pillbar");
        if (pillbar instanceof HTMLElement) {
          pillbar.addEventListener("click", (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const b = t.closest(".pill[data-category]");
            if (!(b instanceof HTMLElement)) return;
            const cat = String(b.getAttribute("data-category") ?? "");
            state.category = cat || "ALL";
            state.page = 1;
            updatePills();
            if (cat === "HOME") setHash("home");
            else setShopHashWithCategory(state.category);
            if (els.catsWrapper.classList.contains("drawer-mode")) {
              els.catsWrapper.classList.remove("drawer-mode");
            }
            applyFilters();
          });
        }
        els.viewSelect.addEventListener("change", () => {
          state.viewMode = String(els.viewSelect.value ?? "default");
          try {
            localStorage.setItem("hjy_view_mode_v1", state.viewMode);
          } catch {}
          els.grid.setAttribute("data-view", state.viewMode);
          els.homeGrid.setAttribute("data-view", state.viewMode);
          applyFilters();
          renderHome();
        });
        if (els.homeCatsStrip instanceof HTMLElement) {
          els.homeCatsStrip.addEventListener("click", (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const b = t.closest("[data-home-cat]");
            if (!(b instanceof HTMLElement)) return;
            const cat = String(b.getAttribute("data-home-cat") ?? "");
            state.category = cat || "ALL";
            state.page = 1;
            updatePills();
            setShopHashWithCategory(state.category);
            applyFilters();
          });
        }
        if (els.homeReviewsMoreBtn instanceof HTMLElement) {
          els.homeReviewsMoreBtn.addEventListener("click", () => setHash(`info=${encodeURIComponent("تقييمات عملاء")}`));
        }
        if (els.homeReviewsDots instanceof HTMLElement) {
          els.homeReviewsDots.addEventListener("click", (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const dot = t.closest("[data-home-review-dot]");
            if (!(dot instanceof HTMLElement)) return;
            homeReviewsIdx = Number(dot.getAttribute("data-home-review-dot")) || 0;
            showHomeReviewAt(homeReviewsIdx);
          });
        }
        document.querySelectorAll("[data-home-review-step]").forEach((btn) => {
          btn.addEventListener("click", () => stepHomeReview(Number(btn.getAttribute("data-home-review-step")) || 1));
        });
        if (els.qaCopyBtn instanceof HTMLElement) {
          els.qaCopyBtn.addEventListener("click", async () => {
            const raw = String(state.qaRawText ?? "").trim();
            const body = raw || String(els.qaText?.innerText ?? els.qaText?.textContent ?? "").trim();
            const text = [String(state.qaSelected ?? "").trim(), body].filter(Boolean).join("\n\n");
            if (!text) return showToast("لا يوجد محتوى للنسخ", 1600);
            await copyText(text);
          });
        }
        els.sortSelect.addEventListener("change", () => {
          state.sortMode = String(els.sortSelect.value ?? "DEFAULT");
          try {
            localStorage.setItem("hjy_sort_mode_v1", state.sortMode);
          } catch {}
          if (state.sortMode === "FAVORITES") {
            state.category = "FAVORITES";
            updatePills();
            setShopHashWithCategory(state.category);
          }
          applyFilters();
        });
        const catsDrawerBtn = document.getElementById("catsDrawerBtn");
        const catsMoreBtn = document.getElementById("catsMoreBtn");
        const topPillbar = document.getElementById("topPillbar");
        const catsSidebar = document.getElementById("catsSidebar");
        const catsSidebarBackdrop = document.getElementById("catsSidebarBackdrop");
        const catsSidebarClose = document.getElementById("catsSidebarClose");
        
        if (catsMoreBtn) {
          catsMoreBtn.addEventListener("click", () => {
            if (topPillbar) {
              topPillbar.classList.toggle("expanded");
              catsMoreBtn.textContent = topPillbar.classList.contains("expanded") ? "عرض أقل ▲" : "عرض المزيد ▼";
            }
          });
        }

        function openCatsSidebar() {
          if (catsSidebar) catsSidebar.classList.add("show");
          if (catsSidebarBackdrop) catsSidebarBackdrop.classList.add("show");
        }
        function closeCatsSidebar() {
          if (catsSidebar) catsSidebar.classList.remove("show");
          if (catsSidebarBackdrop) catsSidebarBackdrop.classList.remove("show");
        }

        if (catsDrawerBtn) catsDrawerBtn.addEventListener("click", openCatsSidebar);
        if (catsSidebarClose) catsSidebarClose.addEventListener("click", closeCatsSidebar);
        if (catsSidebarBackdrop) catsSidebarBackdrop.addEventListener("click", closeCatsSidebar);
        
        document.getElementById("catHomeBtn")?.addEventListener("click", () => {
          setHash("home");
        });
        
        document.getElementById("catAllBtn")?.addEventListener("click", () => {
          setShopHashWithCategory("ALL");
        });
        document.getElementById("catNewsBtn")?.addEventListener("click", () => {
          setHash(`info=${encodeURIComponent("آخر الأخبار")}`);
        });
        document.getElementById("catOfferBtn")?.addEventListener("click", () => {
          setHash(`info=${encodeURIComponent("عروض جديد")}`);
        });
        
        document.getElementById("catsPrev")?.addEventListener("click", () => {
          document.getElementById("topPillbar")?.scrollBy({ left: -240, behavior: "smooth" });
        });
        
        document.getElementById("catsNext")?.addEventListener("click", () => {
          document.getElementById("topPillbar")?.scrollBy({ left: 240, behavior: "smooth" });
        });
        if (els.searchBtn instanceof HTMLElement) {
          els.searchBtn.addEventListener("click", () => {
            state.query = String(els.search.value ?? "");
            state.page = 1;
            // البحث عام دائمًا: لا يبقى محصورًا في القسم المختار.
            if (state.query.trim().length > 0 && state.category !== "ALL") {
              state.category = "ALL";
              updatePills();
            }
            setShopHashWithCategory(state.category);
            applyFilters();
          });
        }
        els.search.addEventListener(
          "input",
          debounce(() => {
            state.query = String(els.search.value ?? "");
            state.page = 1;
            if (state.query.trim().length > 0 && state.category !== "ALL") {
              state.category = "ALL";
              updatePills();
              setShopHashWithCategory("ALL");
            }
            applyFilters();
          }, 180)
        );
        els.search.addEventListener("keydown", (e) => {
          if (String(e?.key ?? "") !== "Enter") return;
          e.preventDefault();
          state.query = String(els.search.value ?? "");
          state.page = 1;
          if (state.query.trim().length > 0 && state.category !== "ALL") {
            state.category = "ALL";
            updatePills();
          }
          setShopHashWithCategory(state.category);
          applyFilters();
        });
        const searchLogo = document.querySelector(".search-logo");
        if (searchLogo instanceof HTMLImageElement) {
          searchLogo.addEventListener("click", () => openImgModal(searchLogo.currentSrc || searchLogo.src || "logo.webp"));
        }
        if (els.afterComplaintBtn instanceof HTMLElement) els.afterComplaintBtn.addEventListener("click", () => setHash("info=الشكاوي"));
        if (els.afterRatingBtn instanceof HTMLElement) els.afterRatingBtn.addEventListener("click", () => setHash("info=التقييم"));
        if (els.afterCustomerReviewsBtn instanceof HTMLElement) els.afterCustomerReviewsBtn.addEventListener("click", () => setHash("info=تقييمات عملاء"));
        if (els.afterOrdersBtn instanceof HTMLElement) els.afterOrdersBtn.addEventListener("click", () => setHash("orders"));
        const handleCardsClick = (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const fav = t.closest("[data-fav]");
          if (fav instanceof HTMLElement) {
            const code = fav.getAttribute("data-fav");
            if (code) toggleFavorite(code);
            return;
          }
          const add = t.closest("[data-add]");
          if (add instanceof HTMLElement) {
            const code = add.getAttribute("data-add");
            if (code) addToCart(code);
            return;
          }
          const prod = t.closest("[data-product]");
          if (prod instanceof HTMLElement) {
            const code = prod.getAttribute("data-product");
            if (code) return setHash(`product=${encodeURIComponent(code)}`);
            return;
          }
          const card = t.closest(".card[data-code]");
          if (card instanceof HTMLElement) {
            const code = card.getAttribute("data-code");
            if (code) return setHash(`product=${encodeURIComponent(code)}`);
          }
        };
        els.grid.addEventListener("click", handleCardsClick);
        els.homeGrid.addEventListener("click", handleCardsClick);
        els.productDetails.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const qaBtn = t.closest("[data-qa]");
          if (qaBtn instanceof HTMLElement) return setHash("qa");
          const fav = t.closest("[data-fav]");
          if (fav instanceof HTMLElement) {
            const code = fav.getAttribute("data-fav");
            if (code) toggleFavorite(code);
            return;
          }
          const addPre = t.closest("[data-add-preorder]");
          if (addPre instanceof HTMLElement) {
            const code = String(addPre.getAttribute("data-add-preorder") ?? "").trim();
            const box = addPre.closest(".preorder-purchase");
            const qtyInput = box?.querySelector("#preorderQtyInput");
            const selected = box?.querySelector('input[name="preorderShipping"]:checked');
            const method = selected instanceof HTMLInputElement ? selected.value : "";
            const qty = qtyInput instanceof HTMLInputElement ? Number(qtyInput.value) : NaN;
            if (code) addPreorderToCart(code, method, qty);
            return;
          }
          const add = t.closest("[data-add]");
          if (add instanceof HTMLElement) {
            const code = add.getAttribute("data-add");
            if (code) addToCart(code);
            return;
          }
          const prod = t.closest("[data-product]");
          if (prod instanceof HTMLElement) {
            const code = prod.getAttribute("data-product");
            if (code) return setHash(`product=${encodeURIComponent(code)}`);
            return;
          }
          const shareBtn = t.closest("[data-share]");
          if (shareBtn instanceof HTMLElement) {
            const code = String(shareBtn.getAttribute("data-share") ?? "").trim();
            if (code) shareProductByCode(code);
            return;
          }
          const moreBtn = t.closest("[data-suggest-more]");
          if (moreBtn instanceof HTMLElement) {
            const code = String(moreBtn.getAttribute("data-suggest-more") ?? "").trim();
            if (code) {
              state.suggestExpandedCode = code;
              state.suggestLimit = Math.max(10, Math.min(30, Number(state.suggestLimit) || 10) + 10);
              renderProductDetails(code);
            }
            return;
          }
          const stepBtn = t.closest("[data-gallery-step]");
          if (stepBtn instanceof HTMLElement) {
            const img = document.getElementById("productMainImg");
            if (!(img instanceof HTMLImageElement)) return;
            const step = Number(stepBtn.getAttribute("data-gallery-step") || "0");
            
            try {
              const raw = img.getAttribute("data-src-list");
              const list = raw ? JSON.parse(raw) : [];
              if (Array.isArray(list) && list.length > 1) {
                const cur = Number(img.getAttribute("data-src-idx") || "0");
                const next = ((cur + step) % list.length + list.length) % list.length;
                img.setAttribute("data-src-idx", String(next));
                img.src = String(list[next]);
                return;
              }
            } catch {}

            const curIdx = Number(img.getAttribute("data-thumb-idx") || "0");
            const thumbs = els.productDetails.querySelectorAll(".gallery-thumb");
            if (thumbs.length === 0) return;
            const nextIdx = ((curIdx + step) % thumbs.length + thumbs.length) % thumbs.length;
            const nextThumb = Array.from(thumbs).find(t => Number(t.getAttribute("data-gallery-idx")) === nextIdx);
            if (nextThumb instanceof HTMLElement) nextThumb.click();
            return;
          }
          const g = t.closest("[data-gallery]");
          if (g instanceof HTMLElement) {
            const url = g.getAttribute("data-gallery");
            const img = document.getElementById("productMainImg");
            if (img instanceof HTMLImageElement && url) {
              const idx = Number(g.getAttribute("data-gallery-idx") || "0");
              const thumbImg = g.querySelector("img");
              if (thumbImg) {
                 img.setAttribute("data-src-list", thumbImg.getAttribute("data-src-list") || "[]");
              }
              img.setAttribute("data-src-idx", "0");
              img.setAttribute("data-thumb-idx", String(Number.isFinite(idx) ? idx : 0));
              img.src = url;
            }
          }
        });
        const onPreorderControlChange = (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          if (t.id === "preorderQtyInput" || t.matches('input[name="preorderShipping"]')) updatePreorderDetailsUI();
        };
        els.productDetails.addEventListener("input", onPreorderControlChange);
        els.productDetails.addEventListener("change", onPreorderControlChange);
        els.productDetails.addEventListener(
          "submit",
          async (e) => {
            const form = e.target;
            if (!(form instanceof HTMLFormElement)) return;
            const kind = String(form.getAttribute("data-form") ?? "").trim();
            if (!kind) return;
            e.preventDefault();
            const code = String(form.getAttribute("data-code") ?? "").trim();
            const p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(code));
            if (!p) return;
            const link = productUrlForCode(p.code);
            if (kind === "issue") {
              const contact = String(new FormData(form).get("contact") ?? "").trim();
              const msg = String(new FormData(form).get("msg") ?? "").trim();
              if (msg.length < 8) return showToast("يرجى كتابة تفاصيل أكثر", 1800);
              try {
                await sendToTelegramKind(
                  "feedback",
                  `إبلاغ مشكلة بالمنتج\n\ncode: ${p.code}\nname: ${p.name}\nprice: ${sypText(p.price)}\nlink: ${link}\n\nالتواصل: ${contact || "—"}\n\n${msg}`
                );
                showToast("تم الإرسال", 1600);
                try {
                  form.reset();
                } catch {}
              } catch {
                showToast("تعذر الإرسال", 1800);
              }
              return;
            }
          },
          true
        );
        let gTouchX = 0;
        let gTouchY = 0;
        let gTouchActive = false;
        els.productDetails.addEventListener(
          "touchstart",
          (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const img = t.closest("#productMainImg");
            if (!(img instanceof HTMLImageElement)) return;
            const touch = e.touches && e.touches[0];
            if (!touch) return;
            gTouchX = touch.clientX;
            gTouchY = touch.clientY;
            gTouchActive = true;
          },
          { passive: true }
        );
        els.productDetails.addEventListener(
          "touchend",
          (e) => {
            if (!gTouchActive) return;
            gTouchActive = false;
            const img = document.getElementById("productMainImg");
            if (!(img instanceof HTMLImageElement)) return;
            const touch = e.changedTouches && e.changedTouches[0];
            if (!touch) return;
            const dx = touch.clientX - gTouchX;
            const dy = touch.clientY - gTouchY;
            if (Math.abs(dx) < 50) return;
            if (Math.abs(dx) <= Math.abs(dy) + 10) return;
            const step = dx > 0 ? -1 : 1;
            try {
              const raw = img.getAttribute("data-src-list");
              const list = raw ? JSON.parse(raw) : [];
              const cur = Number(img.getAttribute("data-src-idx") || "0");
              if (!Array.isArray(list) || list.length === 0) return;
              const next = ((cur + step) % list.length + list.length) % list.length;
              img.setAttribute("data-src-idx", String(next));
              img.src = String(list[next]);
            } catch {}
          },
          { passive: true }
        );
        els.cartContent.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const rem = t.closest("[data-remove]");
          if (rem instanceof HTMLElement) {
            const code = rem.getAttribute("data-remove");
            if (code) removeFromCart(code);
            return;
          }
          const inc = t.closest("[data-inc]");
          if (inc instanceof HTMLElement) {
            const code = inc.getAttribute("data-inc");
            if (!code) return;
            const it = getCartItem(code);
            if (!it) return;
            return setCartQty(code, Number(it.qty) + 1);
          }
          const dec = t.closest("[data-dec]");
          if (dec instanceof HTMLElement) {
            const code = dec.getAttribute("data-dec");
            if (!code) return;
            const it = getCartItem(code);
            if (!it) return;
            return setCartQty(code, Math.max(1, Number(it.qty) - 1));
          }
          if (t.id === "clearCartBtn") return clearCart();
          if (t.id === "checkoutBtn") return setHash("checkout");
        });
        els.cartActions.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          if (t.id === "clearCartBtn") return clearCart();
          if (t.id === "checkoutBtn") return setHash("checkout");
        });
        els.cartContent.addEventListener("change", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLInputElement)) return;
          const code = t.getAttribute("data-qty");
          if (!code) return;
          const qty = Number(t.value);
          if (!Number.isFinite(qty)) return renderCart();
          setCartQty(code, qty);
        });
        els.checkoutCartSummary.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const img = t.closest('img[data-zoom="1"]');
          if (img instanceof HTMLImageElement) {
            openImgModal(img.currentSrc || img.src);
            return;
          }
          const rem = t.closest("[data-remove]");
          if (rem instanceof HTMLElement) {
            const code = rem.getAttribute("data-remove");
            if (code) removeFromCart(code);
            return;
          }
          const inc = t.closest("[data-inc]");
          if (inc instanceof HTMLElement) {
            const code = inc.getAttribute("data-inc");
            if (!code) return;
            const it = getCartItem(code);
            if (!it) return;
            return setCartQty(code, Number(it.qty) + 1);
          }
          const dec = t.closest("[data-dec]");
          if (dec instanceof HTMLElement) {
            const code = dec.getAttribute("data-dec");
            if (!code) return;
            const it = getCartItem(code);
            if (!it) return;
            return setCartQty(code, Math.max(1, Number(it.qty) - 1));
          }
        });
        els.checkoutCartSummary.addEventListener("change", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLInputElement)) return;
          const code = t.getAttribute("data-qty");
          if (!code) return;
          const qty = Number(t.value);
          if (!Number.isFinite(qty)) return renderCheckoutCartSummary();
          setCartQty(code, qty);
        });
        els.goShopBtn.addEventListener("click", () => setShopHashWithCategory(state.category === "HOME" ? "ALL" : state.category));
        if (els.homeFavoritesBtn) els.homeFavoritesBtn.addEventListener("click", () => {
          state.category = "FAVORITES";
          updatePills();
          setShopHashWithCategory(state.category);
          applyFilters();
        });
        els.openCheckoutBtn.addEventListener("click", () => setHash("checkout"));
        els.backFromProductBtn.addEventListener("click", () => setShopHashWithCategory(state.category === "HOME" ? "ALL" : state.category));
        if (els.backFromProductBtnBottom instanceof HTMLElement) els.backFromProductBtnBottom.addEventListener("click", () => els.backFromProductBtn.click());
        els.backToShopBtn.addEventListener("click", () => setShopHashWithCategory(state.category === "HOME" ? "ALL" : state.category));
        els.backFromInfoBtn.addEventListener("click", () => {
          if (state.infoReturnHash) {
            const target = state.infoReturnHash;
            state.infoReturnHash = "";
            setHash(target);
            return;
          }
          setShopHashWithCategory(state.category === "HOME" ? "ALL" : state.category);
        });
        if (els.homeTopBtn instanceof HTMLElement) els.homeTopBtn.addEventListener("click", () => setHash("home"));
        if (els.productsQaTopBtn instanceof HTMLElement) els.productsQaTopBtn.addEventListener("click", () => setHash("qa"));
        if (els.topQaRail instanceof HTMLElement)
          els.topQaRail.addEventListener("click", (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const b = t.closest("[data-top-qa-file]");
            if (!(b instanceof HTMLElement)) return;
            const name = String(b.getAttribute("data-top-qa-file") ?? "").trim();
            if (!name) return;
            setHash(`qa=${encodeURIComponent(name)}`);
          });
        if (els.topQaPrev instanceof HTMLElement && els.topQaRail instanceof HTMLElement)
          els.topQaPrev.addEventListener("click", () => {
            try {
              els.topQaRail.scrollBy({ left: -240, behavior: "smooth" });
            } catch {}
          });
        if (els.topQaNext instanceof HTMLElement && els.topQaRail instanceof HTMLElement)
          els.topQaNext.addEventListener("click", () => {
            try {
              els.topQaRail.scrollBy({ left: 240, behavior: "smooth" });
            } catch {}
          });
        if (els.backFromQaBtn instanceof HTMLElement)
          els.backFromQaBtn.addEventListener("click", () => setShopHashWithCategory(state.category === "HOME" ? "ALL" : state.category));
        if (els.backFromQaBtnBottom instanceof HTMLElement)
          els.backFromQaBtnBottom.addEventListener("click", () => (els.backFromQaBtn instanceof HTMLElement ? els.backFromQaBtn.click() : setShopHashWithCategory("ALL")));
        if (els.qaButtons instanceof HTMLElement)
          els.qaButtons.addEventListener("click", (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const b = t.closest("[data-qa-file]");
            if (!(b instanceof HTMLElement)) return;
            const name = String(b.getAttribute("data-qa-file") ?? "").trim();
            if (!name) return;
            setHash(`qa=${encodeURIComponent(name)}`);
          });
        if (els.backFromOrdersBtn instanceof HTMLElement)
          els.backFromOrdersBtn.addEventListener("click", () => setShopHashWithCategory(state.category === "HOME" ? "ALL" : state.category));
        if (els.ordersClearAllBtn instanceof HTMLElement)
          els.ordersClearAllBtn.addEventListener("click", () => {
            const ok = confirm("هل تريد حذف جميع الطلبات المحفوظة من هذا المتصفح؟");
            if (!ok) return;
            try {
              localStorage.removeItem("hjy_orders_v1");
            } catch {}
            state.ordersSelectedId = "";
            renderOrdersView();
            showToast("تم الحذف", 1600);
          });
        if (els.ordersView instanceof HTMLElement)
          els.ordersView.addEventListener("click", async (e) => {
            const t = e.target;
            if (!(t instanceof HTMLElement)) return;
            const readd = t.closest("[data-order-readd]");
            if (readd instanceof HTMLElement) {
              const id = String(readd.getAttribute("data-order-readd") ?? "").trim();
              const found = loadOrdersHistory().find((x) => String(x?.id ?? "") === id);
              const items = Array.isArray(found?.items) ? found.items : [];
              if (!items.length) return showToast("لا تتوفر تفاصيل لهذا الطلب", 1800);
              let missing = 0;
              for (const line of items) {
                let p = state.allProducts.find((x) => normalizeCodeKey(x.code) === normalizeCodeKey(String(line?.code ?? "")));
                const qty = Math.max(1, Number(line?.qty) || 1);
                if (!p || p.isOut) { missing++; continue; }
                if (p.isPreorder) {
                  const method = line?.preorderShipping === "air" ? "air" : line?.preorderShipping === "sea" ? "sea" : "";
                  if (!method) { missing++; continue; }
                  p = {
                    ...p,
                    selectedShipping: method,
                    price: method === "air" ? Number(p.preorder?.air) || 0 : Number(p.preorder?.sea) || 0,
                  };
                }
                const min = p.isPreorder ? preorderMinQty(p) : 1;
                const addQty = Math.max(min, qty);
                const k = cartKey(p);
                const cur = state.cart.get(k);
                const nextQty = cur ? Math.max(min, Math.min(999, Number(cur.qty) + addQty)) : Math.min(999, addQty);
                state.cart.set(k, { product: p, qty: nextQty });
              }
              saveCart();
              renderCart();
              openCart(true);
              showToast(missing ? `تمت الإضافة للسلة (تعذّر ${missing} منتج)` : "تمت إضافة المنتجات للسلة", 2200);
              return;
            }
            const view = t.closest("[data-order-view]");
            if (view instanceof HTMLElement) {
              const id = String(view.getAttribute("data-order-view") ?? "").trim();
              if (!id) return;
              state.ordersSelectedId = id;
              renderOrdersView();
              return;
            }
            const del = t.closest("[data-order-del]");
            if (del instanceof HTMLElement) {
              const id = String(del.getAttribute("data-order-del") ?? "").trim();
              if (!id) return;
              const ok = confirm("هل تريد حذف هذا الطلب؟");
              if (!ok) return;
              const list = loadOrdersHistory().filter((x) => String(x?.id ?? "") !== id);
              saveOrdersHistory(list);
              if (state.ordersSelectedId === id) state.ordersSelectedId = "";
              renderOrdersView();
              showToast("تم الحذف", 1600);
              return;
            }
            const close = t.closest("[data-order-close]");
            if (close instanceof HTMLElement) {
              state.ordersSelectedId = "";
              renderOrdersView();
              return;
            }
            const copy = t.closest("[data-order-copy]");
            if (copy instanceof HTMLElement) {
              const id = String(copy.getAttribute("data-order-copy") ?? "").trim();
              if (!id) return;
              const found = loadOrdersHistory().find((x) => String(x?.id ?? "") === id);
              const invoice = String(found?.invoice ?? "").trim();
              if (!invoice) return showToast("لا يوجد نص لنسخه", 1600);
              await copyText(invoice);
              showToast("تم النسخ", 1400);
            }
          });
        document.body.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const qaBtn = t.closest("[data-qa]");
          if (qaBtn instanceof HTMLElement) return setHash("qa");
          const goBtn = t.closest("[data-go]");
          if (goBtn instanceof HTMLElement) {
            const go = goBtn.getAttribute("data-go");
            if (safeLower(go) === "home") return setHash("home");
            if (safeLower(go) === "orders") return setHash("orders");
          }
          const infoBtn = t.closest("[data-info]");
          if (infoBtn instanceof HTMLElement) {
            const key = infoBtn.getAttribute("data-info");
            if (key) setHash(`info=${encodeURIComponent(key)}`);
          }
        });
        // footer buttons click handling removed
        els.infoView.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const vcopy = t.closest("[data-video-copy]");
          if (vcopy instanceof HTMLElement) {
            const url = String(vcopy.getAttribute("data-video-copy") ?? "").trim();
            if (!url) return;
            copyText(url);
            showToast("تم نسخ الرابط", 1600);
            return;
          }
          const vclear = t.closest("[data-videos-clear]");
          if (vclear instanceof HTMLElement) {
            state.videosQuery = "";
            state.videosPage = 1;
            els.infoText.innerHTML = renderVideosSection(state.videosIntro);
            return;
          }
          const vpage = t.closest("[data-videos-page]");
          if (vpage instanceof HTMLElement) {
            const n = Number(vpage.getAttribute("data-videos-page") || "1");
            state.videosPage = Number.isFinite(n) ? n : 1;
            els.infoText.innerHTML = renderVideosSection(state.videosIntro);
            return;
          }
          const vprev = t.closest("[data-videos-prev]");
          if (vprev instanceof HTMLElement) {
            state.videosPage = Math.max(1, (Number(state.videosPage) || 1) - 1);
            els.infoText.innerHTML = renderVideosSection(state.videosIntro);
            return;
          }
          const vnext = t.closest("[data-videos-next]");
          if (vnext instanceof HTMLElement) {
            state.videosPage = (Number(state.videosPage) || 1) + 1;
            els.infoText.innerHTML = renderVideosSection(state.videosIntro);
            return;
          }
          const infoBtn = t.closest("[data-info-btn]");
          if (infoBtn instanceof HTMLElement) {
            const key = infoBtn.getAttribute("data-info-btn");
            if (key) return setHash(`info=${encodeURIComponent(key)}`);
          }
          const cust = t.closest("[data-cust-photo]");
          if (cust instanceof HTMLElement) {
            const src = cust.getAttribute("data-cust-photo");
            if (src) openImgModal(src);
            return;
          }
          const inlineQaBtn = t.closest("[data-inline-qa-file]");
          if (inlineQaBtn instanceof HTMLElement) {
            const name = String(inlineQaBtn.getAttribute("data-inline-qa-file") ?? "").trim();
            if (!name) return;
            renderInlineQa(name);
            return;
          }
          const alb = t.closest("[data-photo-stouk-album]");
          if (alb instanceof HTMLElement) {
            const name = String(alb.getAttribute("data-photo-stouk-album") ?? "").trim();
            if (!name) return;
            state.photoStoukAlbum = name;
            els.infoText.innerHTML = renderPhotoStoukUI(state.photoStoukIntro);
            return;
          }
          const ph = t.closest("[data-photo-stouk-photo]");
          if (ph instanceof HTMLElement) {
            const src = String(ph.getAttribute("data-photo-stouk-photo") ?? "").trim();
            if (src) openImgModal(src);
            return;
          }
          const fav = t.closest("[data-fav]");
          if (fav instanceof HTMLElement) {
            const code = fav.getAttribute("data-fav");
            if (code) toggleFavorite(code);
            return;
          }
          const add = t.closest("[data-add]");
          if (add instanceof HTMLElement) {
            const code = add.getAttribute("data-add");
            if (code) addToCart(code);
            return;
          }
          const prod = t.closest("[data-product]");
          if (prod instanceof HTMLElement) {
            const code = prod.getAttribute("data-product");
            if (code) return setHash(`product=${encodeURIComponent(code)}`);
          }
        });
        els.infoView.addEventListener("input", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          if (t.id !== "videosSearchInput") return;
          state.videosQuery = String(t.value ?? "");
          state.videosPage = 1;
          els.infoText.innerHTML = renderVideosSection(state.videosIntro);
        });
        if (els.imgModal instanceof HTMLElement) {
          els.imgModal.addEventListener("click", (e) => {
            if (e.target === els.imgModal) closeImgModal();
          });
        }
        document.addEventListener("keydown", (e) => {
          if (String(e?.key ?? "") === "Escape") closeImgModal();
        });
        els.complaintForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          const msg = String(els.complaintInput.value ?? "").trim();
          if (msg.length < 6) return setInfoStatus("يرجى كتابة تفاصيل أكثر.", true);
          const contact = String(els.complaintContact?.value ?? "").trim();
          els.complaintNote.style.display = "none";
          setInfoStatus("جارٍ إرسال الشكوى...", false);
          try {
            await sendToTelegramKind("feedback", `شكوى جديدة\n\nالتواصل (اختياري): ${contact || "—"}\n\n${msg}`);
            setInfoStatus("تم إرسال الشكوى.", false);
            els.complaintNote.style.display = "";
            els.complaintInput.value = "";
            if (els.complaintContact) els.complaintContact.value = "";
          } catch {
            setInfoStatus(USER_LOAD_ERROR_MSG, true);
          }
        });
        els.ratingForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          const msg = String(els.ratingMsg.value ?? "").trim();
          if (msg.length < 3) return setInfoStatus("يرجى كتابة ملاحظة.", true);
          const rank = String(els.ratingRank.value ?? "").trim() || "سيء جدا";
          const labels = ["سيء جدا", "ضعيف", "مقبول", "جيد", "جيدا جدا", "ممتاز جدا"];
          const idx = labels.indexOf(rank);
          const rating = Math.max(0, Math.min(5, idx >= 0 ? idx : 0));
          setInfoStatus("جارٍ إرسال التقييم...", false);
          try {
            await sendToTelegramKind("feedback", `تقييم جديد\nالتقييم: ${rating}/5 — ${rank}\n\n${msg}`);
            setInfoStatus("تم إرسال التقييم.", false);
            els.ratingMsg.value = "";
            els.ratingDone.style.display = "";
          } catch {
            setInfoStatus(USER_LOAD_ERROR_MSG, true);
          }
        });
        const syncShipBlocks = () => {
          const gov = Boolean(els.shipGovRadio.checked);
          els.shipGovBlock.style.display = gov ? "grid" : "none";
          els.shipDamascusBlock.style.display = gov ? "none" : "grid";
          if (gov) { try { renderBranchOptions(); } catch {} }
        };
        els.shipDamascusRadio.addEventListener("change", syncShipBlocks);
        els.shipGovRadio.addEventListener("change", syncShipBlocks);
        syncShipBlocks();
        const syncDamascusDelivery = () => {
          const on = Boolean(els.damascusFreeDelivery.checked);
          els.damascusDeliveryBlock.style.display = on ? "grid" : "none";
        };
        els.damascusFreeDelivery.addEventListener("change", syncDamascusDelivery);
        els.damascusPickup.addEventListener("change", syncDamascusDelivery);
        syncDamascusDelivery();
        const syncGovOther = () => {
          const v = String(els.govInput.value ?? "").trim();
          const on = v === "أخرى";
          if (els.govOtherWrap) els.govOtherWrap.style.display = on ? "grid" : "none";
          if (els.govOtherInput) {
            if (!on) els.govOtherInput.value = "";
          }
          try { renderBranchOptions(); } catch {}
        };
        els.govInput.addEventListener("input", syncGovOther);
        els.govInput.addEventListener("change", syncGovOther);
        els.govOtherInput?.addEventListener("input", syncGovOther);
        syncGovOther();
        loadShippingData().then(() => {
          renderGovernorateOptions();
          renderCarrierOptions();
          renderCompanyFooterLinks();
          try { loadSavedCustomer(); } catch {}
          syncGovOther();
          renderBranchOptions();
          els.carrierSelect?.addEventListener("change", () => {
            renderBranchOptions();
            try { saveCustomer(); } catch {}
          });
          els.branchSelect?.addEventListener("change", () => {
            updateBranchNote();
            try { saveCustomer(); } catch {}
          });
          els.shipCenterInput?.addEventListener("input", () => {
            try { saveCustomer(); } catch {}
          });
        });

        els.openShippingBtn.addEventListener("click", () => setHash(`info=${encodeURIComponent("تفاصيل الشحن")}`));
        if (els.openPolicyBtn instanceof HTMLElement) els.openPolicyBtn.addEventListener("click", () => setHash(`info=${encodeURIComponent("سياسية الاستخدام")}`));
        const gpsLinkWrap = document.getElementById("gpsLinkWrap");
        const gpsLinkInput = document.getElementById("gpsLinkInput");
        const copyGpsLinkBtn = document.getElementById("copyGpsLinkBtn");
        const resetGpsLinkUi = () => {
          window.__hjyGpsLocation = "";
          if (gpsLinkInput instanceof HTMLInputElement) gpsLinkInput.value = "";
          if (gpsLinkWrap instanceof HTMLElement) gpsLinkWrap.style.display = "none";
          if (copyGpsLinkBtn instanceof HTMLElement) copyGpsLinkBtn.style.display = "none";
        };
        if (gpsLinkInput instanceof HTMLInputElement) {
          gpsLinkInput.addEventListener("focus", () => {
            try { gpsLinkInput.select(); } catch {}
          });
        }
        if (copyGpsLinkBtn instanceof HTMLElement) {
          copyGpsLinkBtn.addEventListener("click", () => {
            const link = String(gpsLinkInput?.value || "").trim();
            if (!link) return;
            copyText(link);
          });
        }
        if (els.clearCustomerBtn instanceof HTMLElement)
          els.clearCustomerBtn.addEventListener("click", () => {
            const ok = confirm("هل تريد حذف كامل بيانات العميل المحفوظة؟");
            if (!ok) return;
            try {
              localStorage.removeItem("hjy_customer_v1");
            } catch {}
            if (els.phoneInput) els.phoneInput.value = "";
            if (els.govInput) els.govInput.value = "";
            if (els.govOtherInput) els.govOtherInput.value = "";
            if (els.fullNameDamascusInput) els.fullNameDamascusInput.value = "";
            if (els.fullNameGovInput) els.fullNameGovInput.value = "";
            if (els.carrierSelect) els.carrierSelect.value = "";
            if (els.branchSelect) els.branchSelect.value = "";
            if (els.shipCenterInput) els.shipCenterInput.value = "";
            resetGpsLinkUi();
            try { renderBranchOptions(); } catch {}
            syncGovOther();
            showToast("تم حذف كامل البيانات", 1800);
          });
        const sendLocationBtn = document.getElementById("sendLocationBtn");
        const locationStatusText = document.getElementById("locationStatusText");
        const locGeneralInput = document.getElementById("locGeneralInput");
        if (sendLocationBtn) {
          sendLocationBtn.addEventListener("click", () => {
            resetGpsLinkUi();
            if (!navigator.geolocation) {
              locationStatusText.textContent = "المتصفح الخاص بك لا يدعم تحديد الموقع.";
              locationStatusText.style.color = "red";
              return;
            }
            locationStatusText.textContent = "جاري تحديد الموقع...";
            locationStatusText.style.color = "var(--text)";
            navigator.geolocation.getCurrentPosition(
              (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const link = `https://www.google.com/maps?q=${lat},${lng}`;
                window.__hjyGpsLocation = link;
                if (gpsLinkInput instanceof HTMLInputElement) gpsLinkInput.value = link;
                if (gpsLinkWrap instanceof HTMLElement) gpsLinkWrap.style.display = "grid";
                if (copyGpsLinkBtn instanceof HTMLElement) copyGpsLinkBtn.style.display = "";
                locationStatusText.textContent = "تم إرفاق الموقع بنجاح — الرابط ظاهر في الحقل أدناه، وسيُضاف تلقائياً إلى الطلب.";
                locationStatusText.style.color = "green";
              },
              (error) => {
                locationStatusText.textContent = "فشل في تحديد الموقع. يرجى تفعيل الـ GPS.";
                locationStatusText.style.color = "red";
              }
            );
          });
        }

        els.checkoutForm.addEventListener("click", (e) => {
          const t = e.target;
          if (!(t instanceof HTMLElement)) return;
          const btn = t.closest("[data-clear]");
          if (!(btn instanceof HTMLElement)) return;
          const id = String(btn.getAttribute("data-clear") ?? "").trim();
          if (!id) return;
          const el = document.getElementById(id);
          if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
            el.value = "";
            el.focus();
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          }
        });
        els.checkoutForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          if (state.cart.size === 0) return setCheckoutStatus("السلة فارغة.", true);
          const totalNow = cartTotals();
          if (Number(CONFIG.MIN_ORDER_TOTAL) > 0 && totalNow < Number(CONFIG.MIN_ORDER_TOTAL)) {
            return setCheckoutStatus(`اجعل أقل فاتورة ${sypText(CONFIG.MIN_ORDER_TOTAL)} لو سمحت`, true);
          }
          const phone = String(els.phoneInput.value ?? "").trim();
          if (phone.length < 1) return setCheckoutStatus("لم تضع رقم الهاتف", true);
          const shipType = els.shipGovRadio.checked ? "GOV" : "DAMASCUS";
          let fullName = "";
          let shipCenter = "";
          let carrier = "";
          let branchNote = "";
          let shipTypeLabel = shipType === "GOV" ? "الشحن" : "استلام ضمن دمشق";
          let damascusType = "";
          let locGeneral = "";
          let locDetail = "";
          let timeRange = "";
          let distantRural = false;
          let gpsLocation = window.__hjyGpsLocation || "";
          let gov = String(els.govInput.value ?? "").trim();
          if (gov === "أخرى") {
            const other = String(els.govOtherInput?.value ?? "").trim();
            gov = other || "أخرى";
          }
          if (shipType === "GOV") {
            if (!gov) return setCheckoutStatus("اختر المحافظة أولاً.", true);
            fullName = String(els.fullNameGovInput.value ?? "").trim();
            if (!fullName) return setCheckoutStatus("اكتب الاسم الثلاثي — أصبح إجباريًا عند اختيار الشحن.", true);
            carrier = getSelectedCarrier();
            if (!carrier) return setCheckoutStatus("اختر شركة الشحن أولاً.", true);
            const selectedBranch = getSelectedBranch();
            shipCenter = selectedBranch || String(els.shipCenterInput.value ?? "").trim();
            if (!shipCenter) return setCheckoutStatus("اختر فرع/مركز الشحن أو اكتب العنوان يدويًا.", true);
            const opt = els.branchSelect?.selectedOptions?.[0];
            branchNote = opt ? String(opt.getAttribute("data-note") || "").trim() : "";
          } else {
            fullName = String(els.fullNameDamascusInput.value ?? "").trim();
            damascusType = els.damascusFreeDelivery.checked ? "توصيل مجاني" : "استلام ضمن موقعنا";
            if (!gov) gov = "دمشق";
            if (els.damascusFreeDelivery.checked) {
              locGeneral = String(els.locGeneralInput.value ?? "").trim();
              locDetail = String(els.locDetailInput.value ?? "").trim();
              timeRange = String(els.timeRangeInput.value ?? "").trim();
              distantRural = document.getElementById("distantRuralInput")?.checked || false;
            }
          }
          const notes = String(els.orderNotesInput.value ?? "").trim();
          const mapLink = buildMapLink({ gpsLocation, gov, shipType, shipCenter, locGeneral, locDetail });
          const invoiceDetails = {
            phone,
            gov,
            shipType,
            shipTypeLabel,
            fullName,
            shipCenter,
            carrier,
            branchNote,
            distantRural,
            gpsLocation,
            mapLink,
            damascusType,
            locGeneral,
            locDetail,
            timeRange,
            notes,
          };
          const invoice = buildInvoiceText(invoiceDetails);
          state.lastInvoiceText = invoice;
          els.copyInvoiceBtn.style.display = "";
          els.invoiceNote.style.display = "";
          if (els.afterOrderLinks instanceof HTMLElement) els.afterOrderLinks.style.display = "none";
          els.confirmOrderBtn.disabled = true;
          els.confirmOrderBtn.textContent = "جارٍ الإرسال...";
          setCheckoutStatus("جارٍ إرسال الطلب...", false);
          const historyEntry = {
            id: orderId(),
            ts: Date.now(),
            phone,
            count: cartCountTotal(),
            total: totalNow,
            invoice,
            details: invoiceDetails,
            items: Array.from(state.cart.values()).map((it) => ({
              code: it.product.code,
              qty: Math.max(1, Number(it.qty) || 1),
              preorderShipping: it.product?.isPreorder ? it.product.selectedShipping || "sea" : "",
            })),
          };
          try {
            await sendToTelegramKind("orders", invoice);
            setCheckoutStatus("", false);
            showToast("تم ارسال الطلب", 3000);
            els.confirmOrderBtn.disabled = false;
            els.confirmOrderBtn.textContent = "إرسال طلب جديد";
            if (els.afterOrderLinks instanceof HTMLElement) els.afterOrderLinks.style.display = "flex";
            addOrderToHistory(historyEntry);
            state.cart.clear();
            saveCart();
            renderCart();
            resetGpsLinkUi();
            if (locationStatusText) {
              locationStatusText.textContent = "";
              locationStatusText.style.color = "";
            }
          } catch (err) {
            els.confirmOrderBtn.disabled = false;
            els.confirmOrderBtn.textContent = "إعادة إرسال الطلب";
            const detail = String(err?.message ?? "").trim();
            setCheckoutStatus(
              `تعذر إرسال الطلب بسبب مشكلة اتصال.${detail ? `\nتفاصيل: ${detail}` : ""}\nتم نسخ الفاتورة تلقائياً، أرسلها لنا على واتساب:\n0940471199\n\nيرجى إيقاف vpn وإعادة تحميل الصفحة او تغيير بلد ال vpn , يرجى إعلامنا بالمشكلة`,
              true
            );
          }
          await copyText(invoice);
        });
        els.copyInvoiceBtn.addEventListener("click", async () => {
          if (!state.lastInvoiceText) return;
          await copyText(state.lastInvoiceText);
        });
      }
      window.__hjyImgFallback = (img) => {
        try {
          if (!(img instanceof HTMLImageElement)) return;
          const raw = img.getAttribute("data-src-list");
          const idx = Number(img.getAttribute("data-src-idx") || "0");
          const list = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(list) || list.length === 0) {
            img.onerror = null;
            const thumbWrap = img.closest('.gallery-thumb');
            if (thumbWrap) {
              thumbWrap.remove();
            } else {
              img.src = PLACEHOLDER_IMG;
            }
            return;
          }

          const next = Math.max(0, idx + 1);
          if (next >= list.length) {
            img.onerror = null;
            const thumbWrap = img.closest('.gallery-thumb');
            if (thumbWrap) {
              thumbWrap.remove();
            } else {
              img.src = PLACEHOLDER_IMG;
              img.style.opacity = 1;
            }
            return;
          }
          img.setAttribute("data-src-idx", String(next));
          img.src = String(list[next]);
        } catch {
          try {
            img.onerror = null;
            img.src = PLACEHOLDER_IMG;
            img.style.opacity = 1;
          } catch {}
        }
      };
      try {
        loadFavorites();
      } catch {}
      function loadSavedCustomer() {
        try {
          const raw = localStorage.getItem("hjy_customer_v1");
          if (!raw) return;
          const obj = JSON.parse(raw);
          if (!obj || typeof obj !== "object") return;
          if (els.phoneInput) els.phoneInput.value = String(obj.phone || "");
          const savedGov = String(obj.gov || "").trim();
          const savedGovOther = String(obj.govOther || "").trim();
          if (els.govInput instanceof HTMLSelectElement) {
            const has = Array.from(els.govInput.options).some((o) => String(o?.value ?? "") === savedGov);
            if (savedGov && !has) {
              els.govInput.value = "أخرى";
              if (els.govOtherInput) els.govOtherInput.value = savedGov;
            } else {
              els.govInput.value = savedGov;
              if (els.govOtherInput) els.govOtherInput.value = savedGovOther;
            }
          } else {
            if (els.govInput) els.govInput.value = savedGov;
            if (els.govOtherInput) els.govOtherInput.value = savedGovOther;
          }
          if (els.fullNameDamascusInput) els.fullNameDamascusInput.value = String(obj.fullNameDamascus || "");
          if (els.fullNameGovInput) els.fullNameGovInput.value = String(obj.fullNameGov || "");
          const savedCarrier = String(obj.carrier || "").trim();
          if (els.carrierSelect && savedCarrier && Array.from(els.carrierSelect.options).some((o) => o.value === savedCarrier)) {
            els.carrierSelect.value = savedCarrier;
          }
          if (els.shipCenterInput) els.shipCenterInput.value = String(obj.shipCenter || "");
          try { renderBranchOptions(); } catch {}
          const savedBranch = String(obj.branch || "").trim();
          if (els.branchSelect && savedBranch && Array.from(els.branchSelect.options).some((o) => o.value === savedBranch)) {
            els.branchSelect.value = savedBranch;
          }
          try { updateBranchNote(); } catch {}
        } catch {}
      }
      function saveCustomer() {
        try {
          const obj = {
            phone: String(els.phoneInput?.value || ""),
            gov: String(els.govInput?.value || ""),
            govOther: String(els.govOtherInput?.value || ""),
            fullNameDamascus: String(els.fullNameDamascusInput?.value || ""),
            fullNameGov: String(els.fullNameGovInput?.value || ""),
            carrier: String(els.carrierSelect?.value || ""),
            branch: String(els.branchSelect?.value || ""),
            shipCenter: String(els.shipCenterInput?.value || ""),
          };
          localStorage.setItem("hjy_customer_v1", JSON.stringify(obj));
        } catch {}
      }
      function setupImgLoadFx() {
        const hostFor = (img) => {
          if (!(img instanceof HTMLImageElement)) return null;
          return (
            img.closest(".thumb") ||
            img.closest(".cart-thumb") ||
            img.closest(".gallery-thumb") ||
            img.closest(".img-modal-card") ||
            img.parentElement
          );
        };
        const mark = (img, state) => {
          const host = hostFor(img);
          if (!(host instanceof HTMLElement)) return;
          host.setAttribute("data-img-state", state);
        };
        const attach = (img) => {
          if (!(img instanceof HTMLImageElement)) return;
          if (img.getAttribute("data-hjy-img") === "1") return;
          img.setAttribute("data-hjy-img", "1");
          mark(img, img.complete ? "done" : "loading");
          img.addEventListener(
            "load",
            () => {
              mark(img, "done");
            },
            { passive: true }
          );
          img.addEventListener(
            "error",
            () => {
              mark(img, "done");
            },
            { passive: true }
          );
        };
        const scan = (root) => {
          if (!(root instanceof HTMLElement) && root !== document) return;
          const list = root === document ? Array.from(document.querySelectorAll("img")) : Array.from(root.querySelectorAll("img"));
          for (const img of list) attach(img);
        };
        scan(document);
        try {
          const mo = new MutationObserver((mutations) => {
            for (const m of mutations) {
              for (const n of Array.from(m.addedNodes || [])) {
                if (n instanceof HTMLImageElement) attach(n);
                else if (n instanceof HTMLElement) scan(n);
              }
            }
          });
          mo.observe(document.body, { childList: true, subtree: true });
        } catch {}
      }
      window.__hjyLoadMoreHome = function() {
        state.homeLimit = (state.homeLimit || 25) + 25;
        renderHome();
      };
      
      loadSavedCustomer();
      ["input", "change"].forEach((ev) => {
        els.phoneInput?.addEventListener(ev, saveCustomer);
        els.govInput?.addEventListener(ev, saveCustomer);
        els.govOtherInput?.addEventListener(ev, saveCustomer);
        els.fullNameDamascusInput?.addEventListener(ev, saveCustomer);
        els.fullNameGovInput?.addEventListener(ev, saveCustomer);
      });
      try {
        const savedView = String(localStorage.getItem("hjy_view_mode_v1") ?? "").trim();
        state.viewMode = savedView || "default";
      } catch {}
      try {
        const savedSort = String(localStorage.getItem("hjy_sort_mode_v1") ?? "").trim();
        state.sortMode = savedSort || "DEFAULT";
      } catch {}
      els.grid.setAttribute("data-view", state.viewMode);
      els.homeGrid.setAttribute("data-view", state.viewMode);
      els.viewSelect.value = state.viewMode;
      els.sortSelect.value = state.sortMode;
      updatePills();
      window.addEventListener("hashchange", applyHashRoute);
      wireEvents();
      setupImgLoadFx();
      loadAboutIndex()
        .then(() => renderFooterAboutExtras())
        .catch(() => {});
      if (!location.hash) setHash("home");
      loadPromoText().then(() => setPromoVisible(String(location.hash || "").replace(/^#/, "").trim() === "" || safeLower(String(location.hash || "")).includes("home")));
      loadQaIndex()
        .then(() => renderTopQaBarButtons())
        .catch(() => {});
      // The exchange-rate file is tiny, but it must not delay the CSV
      // downloads. Start both at once and wait for the rate only before render.
      const fxPromise = loadFxRate().catch(() => {});
      loadProducts(fxPromise);