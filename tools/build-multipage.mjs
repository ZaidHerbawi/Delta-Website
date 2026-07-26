/**
 * Split monolithic index.html into multi-page static site.
 * Run: node tools/build-multipage.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const MONOLITH = path.join(ROOT, "index.monolith.bak.html");
const CURRENT = path.join(ROOT, "index.html");

if (!fs.existsSync(MONOLITH) && fs.existsSync(CURRENT)) {
  fs.copyFileSync(CURRENT, MONOLITH);
}

const html = fs.readFileSync(MONOLITH, "utf8");

function slice(start, end) {
  const a = html.indexOf(start);
  const b = end ? html.indexOf(end, a) : html.length;
  if (a < 0) throw new Error("Marker not found: " + start);
  return html.slice(a, b < 0 ? html.length : b).trim();
}

const section = {
  hero: slice("<!-- Hero -->", "<!-- Stats -->"),
  stats: slice("<!-- Stats -->", "<!-- Company Profile -->"),
  profile: slice("<!-- Company Profile -->", "<!-- Manufacturing Process -->"),
  process: slice("<!-- Manufacturing Process -->", "<!-- Products -->"),
  products: slice("<!-- Products -->", "<!-- Technical specifications -->"),
  technical: slice("<!-- Technical specifications -->", "<!-- Laboratory test results -->"),
  laboratory: slice("<!-- Laboratory test results -->", "<!-- Projects & clients -->"),
  projects: slice("<!-- Projects & clients -->", "<!-- Certifications -->"),
  certifications: slice("<!-- Certifications -->", "<!-- Why us -->"),
  whyUs: slice("<!-- Why us -->", "<!-- About (mission & vision) -->"),
  about: slice("<!-- About (mission & vision) -->", "<!-- Contact -->"),
  contact: slice("<!-- Contact -->", "  </main>"),
  footer: slice("<!-- Footer -->", '<div id="product-modal"'),
  modal: slice('<div id="product-modal"', "  <script>"),
};

// Fix in-section anchor links â†’ page links
function fixLinks(s) {
  return s
    .replace(/href="#home"/g, 'href="index.html"')
    .replace(/href="#profile"/g, 'href="about.html"')
    .replace(/href="#process"/g, 'href="manufacturing.html"')
    .replace(/href="#products"/g, 'href="products.html"')
    .replace(/href="#technical"/g, 'href="products.html"')
    .replace(/href="#laboratory"/g, 'href="laboratory.html"')
    .replace(/href="#projects"/g, 'href="projects.html"')
    .replace(/href="#certifications"/g, 'href="certifications.html"')
    .replace(/href="#contact"/g, 'href="contact.html"')
    .replace(/href="#why-us"/g, 'href="index.html#why-us"');
}
Object.keys(section).forEach((k) => {
  section[k] = fixLinks(section[k]);
});

// Extract head, style, script
const headMatch = html.match(/^[\s\S]*?<body[^>]*>/);
const headBeforeStyle = html.match(/^[\s\S]*?<style>/)[0].replace(/<style>\s*/, "");
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
const scriptBlocks = [...html.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)];
const scriptMatch = scriptBlocks.find((m) => m[1].includes("SITE_CONFIG"));
if (!scriptMatch) throw new Error("Main site script block not found");

const extraCss = `
    .nav-link-active { color: #fff !important; }
    .nav-link-active::after { width: 100% !important; }
    .page-hero { scroll-margin-top: 5rem; }
    .home-cert-preview .card-glass-dark { min-height: 100%; }
`;

fs.mkdirSync(path.join(ROOT, "assets", "css"), { recursive: true });
fs.mkdirSync(path.join(ROOT, "assets", "js"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "assets", "css", "site.css"), styleMatch[1] + extraCss);

let js = scriptMatch[1];

js = js.replace(
  /document\.title = lang === "ar" \? SITE_CONFIG\.titleSuffixAr : SITE_CONFIG\.titleSuffixEn;/,
  `var pageId = document.body.getAttribute("data-page") || "home";
      if (typeof PAGE_META !== "undefined" && PAGE_META[pageId]) {
        document.title = lang === "ar" ? PAGE_META[pageId].titleAr : PAGE_META[pageId].titleEn;
      } else {
        document.title = lang === "ar" ? SITE_CONFIG.titleSuffixAr : SITE_CONFIG.titleSuffixEn;
      }`
);

js = js.replace(
  /if \(metaDesc\) metaDesc\.setAttribute\("content", lang === "ar" \? SITE_CONFIG\.metaDescAr : SITE_CONFIG\.metaDescEn\);/,
  `if (metaDesc) {
        var pageIdMeta = document.body.getAttribute("data-page") || "home";
        if (typeof PAGE_META !== "undefined" && PAGE_META[pageIdMeta]) {
          metaDesc.setAttribute("content", lang === "ar" ? PAGE_META[pageIdMeta].descAr : PAGE_META[pageIdMeta].descEn);
        } else {
          metaDesc.setAttribute("content", lang === "ar" ? SITE_CONFIG.metaDescAr : SITE_CONFIG.metaDescEn);
        }
      }`
);

js = js.replace(
  '"nav.about": "About",',
  '"nav.about": "About Us",'
);

js = js.replace('"nav.about": "ط­ظˆظ„",', '"nav.about": "ظ…ظ† ظ†ط­ظ†",');

// Add PAGE_META after SITE_CONFIG
const pageMeta = `
    const PAGE_META = {
      home: {
        titleEn: SITE_CONFIG.companyNameEn + " | Home",
        titleAr: SITE_CONFIG.companyNameAr + " | ط§ظ„ط±ط¦ظٹط³ظٹط©",
        descEn: SITE_CONFIG.metaDescEn,
        descAr: SITE_CONFIG.metaDescAr
      },
      about: {
        titleEn: "About Us | " + SITE_CONFIG.companyNameEn,
        titleAr: "ظ…ظ† ظ†ط­ظ† | " + SITE_CONFIG.companyNameAr,
        descEn: "Company profile, history since 1982, vision, mission, and manufacturing capabilities.",
        descAr: "ط§ظ„ظ…ظ„ظپ ط§ظ„ط´ط±ظƒط§طھظٹ ظˆط§ظ„طھط§ط±ظٹط® ظ…ظ†ط° 1982 ظˆط§ظ„ط±ط¤ظٹط© ظˆط§ظ„ط±ط³ط§ظ„ط© ظˆظ‚ط¯ط±ط§طھ ط§ظ„طھطµظ†ظٹط¹."
      },
      products: {
        titleEn: "Products & Technical Data | " + SITE_CONFIG.companyNameEn,
        titleAr: "ط§ظ„ظ…ظ†طھط¬ط§طھ ظˆط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ظپظ†ظٹط© | " + SITE_CONFIG.companyNameAr,
        descEn: "Full catalogue of concrete pipes, manholes, culverts, barriers, and precast infrastructure.",
        descAr: "ظƒطھط§ظ„ظˆط¬ ط§ظ„ط£ظ†ط§ط¨ظٹط¨ ظˆط§ظ„ظ…ظ†ط§ظ‡ظ„ ظˆط§ظ„ظƒظˆظ„ظپط±طھ ظˆط§ظ„ط­ظˆط§ط¬ط² ظˆط§ظ„ظ…ط³ط¨ظ‚."
      },
      manufacturing: {
        titleEn: "Manufacturing Process | " + SITE_CONFIG.companyNameEn,
        titleAr: "ط¹ظ…ظ„ظٹط© ط§ظ„طھطµظ†ظٹط¹ | " + SITE_CONFIG.companyNameAr,
        descEn: "Industrial production workflow from raw materials to delivery.",
        descAr: "ط³ظٹط± ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ظ†طھط§ط¬ظٹ ظ…ظ† ط§ظ„ظ…ظˆط§ط¯ ط§ظ„ط£ظˆظ„ظٹط© ط¥ظ„ظ‰ ط§ظ„طھط³ظ„ظٹظ…."
      },
      laboratory: {
        titleEn: "Laboratory Tests | " + SITE_CONFIG.companyNameEn,
        titleAr: "ط§ظ„ظپط­ظˆطµ ط§ظ„ظ…ط®ط¨ط±ظٹط© | " + SITE_CONFIG.companyNameAr,
        descEn: "Quality assurance, test results, and compliance documentation.",
        descAr: "ط¶ظ…ط§ظ† ط§ظ„ط¬ظˆط¯ط© ظˆظ†طھط§ط¦ط¬ ط§ظ„ظپط­طµ ظˆظˆط«ط§ط¦ظ‚ ط§ظ„ط§ظ…طھط«ط§ظ„."
      },
      projects: {
        titleEn: "Projects | " + SITE_CONFIG.companyNameEn,
        titleAr: "ط§ظ„ظ…ط´ط§ط±ظٹط¹ | " + SITE_CONFIG.companyNameAr,
        descEn: "Government, utility, and municipal infrastructure programmes.",
        descAr: "ط¨ط±ط§ظ…ط¬ ط§ظ„ط¨ظ†ظٹط© ط§ظ„طھط­طھظٹط© ط§ظ„ط­ظƒظˆظ…ظٹط© ظˆط§ظ„ظ…ط±ط§ظپظ‚ ظˆط§ظ„ط¨ظ„ط¯ظٹط§طھ."
      },
      certifications: {
        titleEn: "Certifications & Standards | " + SITE_CONFIG.companyNameEn,
        titleAr: "ط§ظ„ط´ظ‡ط§ط¯ط§طھ ظˆط§ظ„ظ…ط¹ط§ظٹظٹط± | " + SITE_CONFIG.companyNameAr,
        descEn: "Jordanian, British, American standards and quality systems.",
        descAr: "ط§ظ„ظ…ط¹ط§ظٹظٹط± ط§ظ„ط£ط±ط¯ظ†ظٹط© ظˆط§ظ„ط¨ط±ظٹط·ط§ظ†ظٹط© ظˆط§ظ„ط£ظ…ط±ظٹظƒظٹط© ظˆط£ظ†ط¸ظ…ط© ط§ظ„ط¬ظˆط¯ط©."
      },
      contact: {
        titleEn: "Contact | " + SITE_CONFIG.companyNameEn,
        titleAr: "ط§طھطµظ„ ط¨ظ†ط§ | " + SITE_CONFIG.companyNameAr,
        descEn: "Request quotations, technical support, and visit our Amman facility.",
        descAr: "ط·ظ„ط¨ ط¹ط±ظˆط¶ ط£ط³ط¹ط§ط± ظˆط¯ط¹ظ… ظپظ†ظٹ ظˆط²ظٹط§ط±ط© ظ…ظ†ط´ط£طھظ†ط§ ظپظٹ ط¹ظ…ط§ظ†."
      }
    };
`;

js = js.replace(/const PRODUCTS = \[/, pageMeta + "\n    const PRODUCTS = [");

js = js.replace(
  /if \(typeof renderProjects === "function"\) renderProjects\(\);\s*if \(typeof bindRevealAnimations === "function"\) bindRevealAnimations\(\);/,
  `if (typeof renderProjects === "function") renderProjects();
      if (typeof renderHomeFeaturedProducts === "function") renderHomeFeaturedProducts();
      if (typeof bindRevealAnimations === "function") bindRevealAnimations();`
);

const featuredFn = `
    function renderHomeFeaturedProducts() {
      var el = document.getElementById("home-products-grid");
      if (!el) return;
      var featured = PRODUCTS.slice(0, 4);
      var viewDetails = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang]["products.viewDetails"]) || "View Details";
      el.innerHTML = featured.map(function (p) { return renderProductCard(p, viewDetails); }).join("");
    }
`;

js = js.replace(/function renderProductCard/, featuredFn + "\n    function renderProductCard");

js = js.replaceAll('href="#contact"', 'href="contact.html"');

js = js.replace(
  /var footerYear[\s\S]*applyLanguage\(currentLang\);\s*$/,
  `function initSite() {
      var footerYear = document.getElementById("footer-year");
      if (footerYear) footerYear.textContent = String(new Date().getFullYear());
      wireContactLinks();
      initHeroParallax();
      bindStatsCounters();
      renderProcessTimeline();
      renderTechnicalTables();
      renderLabResults();
      renderClientsGrid();
      renderProjects();
      renderProductSections();
      renderHomeFeaturedProducts();
      applyLanguage(currentLang);
      bindRevealAnimations();
      document.querySelectorAll(".nav-link, .nav-mobile-link").forEach(function (link) {
        var href = link.getAttribute("href");
        if (!href) return;
        var page = document.body.getAttribute("data-page");
        var match =
          (page === "home" && (href === "index.html" || href === "./index.html" || href === "/")) ||
          (page !== "home" && href.indexOf(page + ".html") !== -1);
        if (match) link.classList.add("nav-link-active");
      });
    }
    initSite();
`
);

// Home-only sections
const homeIntro = `
    <!-- Company introduction -->
    <section class="section-engineering py-20 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="reveal mx-auto max-w-3xl text-center">
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-primary-600" data-i18n="home.intro.overline">Corporate overview</p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl" data-i18n="aboutSummary.title">About Delta Cement Products</h2>
          <p class="mt-5 text-lg leading-relaxed text-slate-600" data-i18n="aboutSummary.body">Since 1982 â€” industrial concrete infrastructure for Jordan.</p>
          <a href="about.html" class="hero-cta-3d mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-royal px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-primary-800">
            <span data-i18n="aboutSummary.link">Learn our story</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>`;

const homeProducts = `
    <!-- Featured products -->
    <section class="bg-white py-20 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="reveal mx-auto max-w-3xl text-center">
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-primary-600" data-i18n="home.products.overline">Product range</p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl" data-i18n="products.title">Engineered precast & pipes</h2>
          <p class="mt-4 text-lg text-slate-600" data-i18n="home.products.subtitle">A selection from our catalogue â€” full specifications on the products page.</p>
        </div>
        <div id="home-products-grid" class="perspective-wrap mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"></div>
        <div class="reveal mt-12 text-center">
          <a href="products.html" class="hero-cta-3d inline-flex items-center gap-2 rounded-xl border-2 border-primary-royal bg-white px-7 py-3 text-sm font-bold text-primary-royal hover:bg-primary-50">
            <span data-i18n="home.products.viewAll">View full catalogue</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>`;

const homeCertPreview = `
    <!-- Certifications preview -->
    <section class="relative overflow-hidden bg-slate-900 py-20 text-white sm:py-24">
      <div class="industrial-mesh opacity-40 mix-blend-screen" aria-hidden="true"></div>
      <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="reveal mx-auto max-w-3xl text-center">
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-sky-400" data-i18n="cert.overline">Quality & compliance</p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl" data-i18n="cert.title">Certifications & standards</h2>
          <p class="mt-4 text-lg text-slate-300" data-i18n="home.cert.subtitle">Aligned with Jordanian specifications and international references where cited in contracts.</p>
        </div>
        <div class="home-cert-preview mt-12 grid gap-6 sm:grid-cols-2">
          <article class="reveal card-3d card-glass-dark rounded-2xl border border-white/10 p-6">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/20 text-2xl" aria-hidden="true">â—ژ</div>
            <h3 class="mt-4 text-lg font-bold" data-i18n="cert.card1Title">Jordanian standards</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-400" data-i18n="cert.card1Body">Production and documentation aligned to Jordanian codes and tender requirements for public infrastructure and utilities.</p>
          </article>
          <article class="reveal card-3d card-glass-dark rounded-2xl border border-white/10 p-6" style="transition-delay:80ms">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/20 text-2xl" aria-hidden="true">ًں“‹</div>
            <h3 class="mt-4 text-lg font-bold" data-i18n="cert.card4Title">Quality-controlled manufacturing</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-400" data-i18n="cert.card4Body">Systematic batching, curing, dimensional verification, and traceability across automated and semi-automated production lines.</p>
          </article>
        </div>
        <div class="reveal mt-10 text-center">
          <a href="certifications.html" class="hero-cta-3d inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/25 hover:bg-white/15">
            <span data-i18n="home.cert.viewAll">View all standards</span>
          </a>
        </div>
      </div>
    </section>`;

const homeCta = `
    <!-- Contact CTA -->
    <section class="border-t border-slate-200 bg-gradient-to-br from-primary-royal via-primary-900 to-slate-900 py-16 text-white sm:py-20">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl" data-i18n="home.cta.title">Ready for your next infrastructure package?</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-slate-200" data-i18n="home.cta.subtitle">Request BOQs, technical submittals, or schedule a visit to our production facility.</p>
        <div class="mt-8 flex flex-wrap justify-center gap-4">
          <a href="contact.html" class="hero-cta-3d inline-flex items-center rounded-xl bg-white px-7 py-3.5 text-base font-bold text-primary-royal hover:bg-sky-50" data-i18n="hero.ctaQuote">Request Quotation</a>
          <a href="products.html" class="hero-cta-3d inline-flex items-center rounded-xl border-2 border-white/40 px-7 py-3.5 text-base font-bold text-white hover:border-white/70" data-i18n="hero.ctaProducts">View Products</a>
        </div>
      </div>
    </section>`;

// Add home i18n keys to js
js = js.replace(
  '"hero.ctaQuote": "Request Quotation",',
  `"hero.ctaQuote": "Request Quotation",
        "home.intro.overline": "Corporate overview",
        "home.products.overline": "Product range",
        "home.products.subtitle": "A selection from our catalogue â€” full specifications on the products page.",
        "home.products.viewAll": "View full catalogue",
        "home.cert.subtitle": "Aligned with Jordanian specifications and international references where cited in contracts.",
        "home.cert.viewAll": "View all standards",
        "home.cta.title": "Ready for your next infrastructure package?",
        "home.cta.subtitle": "Request BOQs, technical submittals, or schedule a visit to our production facility.",`
);

js = js.replace(
  '"hero.ctaQuote": "ط·ظ„ط¨ ط¹ط±ط¶ ط³ط¹ط±",',
  `"hero.ctaQuote": "ط·ظ„ط¨ ط¹ط±ط¶ ط³ط¹ط±",
        "home.intro.overline": "ظ†ط¸ط±ط© ط´ط±ظƒط§طھظٹط©",
        "home.products.overline": "ظ…ط¬ط§ظ„ ط§ظ„ظ…ظ†طھط¬ط§طھ",
        "home.products.subtitle": "ط¹ظٹظ†ط© ظ…ظ† ط§ظ„ظƒطھط§ظ„ظˆط¬ â€” ط§ظ„ظ…ظˆط§طµظپط§طھ ط§ظ„ظƒط§ظ…ظ„ط© ظپظٹ طµظپط­ط© ط§ظ„ظ…ظ†طھط¬ط§طھ.",
        "home.products.viewAll": "ط¹ط±ط¶ ط§ظ„ظƒطھط§ظ„ظˆط¬ ط§ظ„ظƒط§ظ…ظ„",
        "home.cert.subtitle": "ظ…ظˆط§ط،ظ…ط© ظ…ط¹ ط§ظ„ظ…ظˆط§طµظپط§طھ ط§ظ„ط£ط±ط¯ظ†ظٹط© ظˆط§ظ„ظ…ط±ط§ط¬ط¹ ط§ظ„ط¯ظˆظ„ظٹط© ط¹ظ†ط¯ ط°ظƒط±ظ‡ط§ ظپظٹ ط§ظ„ط¹ظ‚ظˆط¯.",
        "home.cert.viewAll": "ط¹ط±ط¶ ط¬ظ…ظٹط¹ ط§ظ„ظ…ط¹ط§ظٹظٹط±",
        "home.cta.title": "ط¬ط§ظ‡ط²ظˆظ† ظ„ط­ط²ظ…ط© ط§ظ„ط¨ظ†ظٹط© ط§ظ„طھط­طھظٹط© ط§ظ„ظ‚ط§ط¯ظ…ط©طں",
        "home.cta.subtitle": "ط§ط·ظ„ط¨ ط¬ط¯ط§ظˆظ„ ظƒظ…ظٹط§طھ ط£ظˆ طھظ‚ط¯ظٹظ…ط§طھ ظپظ†ظٹط© ط£ظˆ ط­ط¯ط¯ ظ…ظˆط¹ط¯ط§ظ‹ ظ„ط²ظٹط§ط±ط© ظ…ظ†ط´ط£ط© ط§ظ„ط¥ظ†طھط§ط¬.",`
);

fs.writeFileSync(path.join(ROOT, "assets", "js", "site.js"), js);

const NAV_ITEMS = [
  { page: "home", href: "index.html", key: "nav.home" },
  { page: "about", href: "about.html", key: "nav.about" },
  { page: "products", href: "products.html", key: "nav.products" },
  { page: "manufacturing", href: "manufacturing.html", key: "nav.process" },
  { page: "laboratory", href: "laboratory.html", key: "nav.laboratory" },
  { page: "projects", href: "projects.html", key: "nav.projects" },
  { page: "certifications", href: "certifications.html", key: "nav.certifications" },
  { page: "contact", href: "contact.html", key: "nav.contact" },
];

function renderNav(active) {
  const desktop = NAV_ITEMS.map(
    (item) =>
      `<li class="shrink-0"><a href="${item.href}" class="nav-link relative whitespace-nowrap px-1 text-[10px] font-bold uppercase tracking-wider text-slate-200 hover:text-white xl:text-[11px]${active === item.page ? " nav-link-active" : ""}" data-i18n="${item.key}">Link</a></li>`
  ).join("\n        ");
  const mobile = NAV_ITEMS.map(
    (item) =>
      `<li><a href="${item.href}" class="nav-mobile-link block rounded-lg px-4 py-3 text-sm font-medium text-slate-100 hover:bg-white/5${active === item.page ? " nav-link-active" : ""}" data-i18n="${item.key}">Link</a></li>`
  ).join("\n        ");
  return { desktop, mobile };
}

function renderShell(active, mainContent, opts = {}) {
  const { desktop, mobile } = renderNav(active);
  const modal = opts.modal ? "\n  " + section.modal : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Delta Cement Products</title>
  <meta name="description" content="Since 1982 â€” Delta Cement Products: reinforced and non-reinforced concrete pipes, manholes, culverts, barriers, kerbstones, tiles, home connections, and precast infrastructure for Jordan." />
  <meta name="keywords" content="concrete pipes Jordan, cement pipes Jordan, precast concrete Jordan, manholes Jordan, infrastructure Jordan, RCP Jordan, Jersey barriers Jordan, box culverts Jordan, sewer pipes Jordan" />
  <meta name="author" content="Delta Cement Products" />
  <meta property="og:title" content="Delta Cement Products | Infrastructure & Precast" />
  <meta property="og:description" content="Concrete pipes, manholes, culverts, barriers, kerbstones, tiles, and precast infrastructure â€” manufacturing since 1982 for Jordanian utilities and public works." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://deltacementproducts.com/" />
  <meta property="og:image" content="https://deltacementproducts.com/og-image.png?v=20260708" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://deltacementproducts.com/og-image.png?v=20260708" />
  <meta name="theme-color" content="#1e3a8a" />
  <link rel="icon" type="image/png" sizes="32x32" href="./favicon-32.png?v=20260708" />
  <link rel="icon" type="image/png" sizes="192x192" href="./favicon-192.png?v=20260708" />
  <link rel="icon" type="image/png" href="./logo.png?v=20260623" />
  <link rel="shortcut icon" href="./favicon-32.png?v=20260708" />
  <link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png?v=20260708" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: {
              50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
              400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
              800: '#1e40af', 900: '#1e3a8a', 950: '#172554',
              royal: '#1e3a8a', 'royal-light': '#2563eb',
            }
          },
          animation: { 'fade-up': 'fadeUp 0.7s ease-out forwards' },
          keyframes: {
            fadeUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }
          }
        }
      }
    }
  </script>
  <link rel="stylesheet" href="./assets/css/site.css" />
  <!-- Meta Pixel Code -->
  <script>
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1534991648078762');
    fbq('track', 'PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1534991648078762&ev=PageView&noscript=1" alt="" /></noscript>
  <!-- End Meta Pixel Code -->
</head>
<body class="bg-slate-100 text-slate-900 antialiased text-start" data-page="${active}">
  <a href="index.html" class="absolute start-4 top-4 z-[100] -translate-y-20 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-primary-royal shadow-lg ring-2 ring-primary-200 transition-transform focus:translate-y-0" data-i18n="nav.skip">Skip to content</a>
  <div id="menu-overlay" class="fixed inset-0 z-40 hidden bg-slate-900/60 backdrop-blur-sm md:hidden" aria-hidden="true"></div>

  <header class="glass-header sticky top-0 z-50 border-b border-white/10 shadow-xl backdrop-blur-xl">
    <nav class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary">
      <a href="index.html" class="brand-lockup flex min-w-0 shrink-0 items-center gap-2.5 text-base font-bold text-white sm:gap-3 sm:text-lg">
        <img src="./logo.png" alt="Delta Logo" class="brand-logo" width="50" height="50" decoding="async" />
        <span class="brand-name max-w-[10rem] truncate sm:max-w-xs lg:max-w-none" data-i18n="nav.brand">Delta Cement Products</span>
      </a>
      <ul class="nav-scroll hidden max-w-[58vw] items-center gap-x-2 overflow-x-auto lg:flex xl:max-w-none xl:gap-x-3">
        ${desktop}
      </ul>
      <div class="flex shrink-0 items-center gap-2">
        <button type="button" data-lang="en" class="lang-btn rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-bold text-white hover:bg-white/20" aria-pressed="true">EN</button>
        <button type="button" data-lang="ar" class="lang-btn rounded-md border border-white/25 px-2.5 py-1 text-xs font-bold text-slate-300 hover:bg-white/10" aria-pressed="false">ط¹</button>
        <button type="button" id="mobile-menu-btn" class="inline-flex rounded-lg p-2 text-white hover:bg-white/10 lg:hidden" aria-expanded="false" aria-controls="mobile-menu" data-i18n-attr="aria-label" data-i18n-attr-key="a11y.menu" aria-label="Menu">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </nav>
    <div id="mobile-menu" class="hidden border-t border-white/10 bg-slate-900 px-4 py-4 lg:hidden">
      <a href="index.html" class="brand-lockup brand-lockup--mobile nav-mobile-link mb-3 flex items-center gap-3 text-base font-bold text-white">
        <img src="./logo.png" alt="Delta Logo" class="brand-logo" width="44" height="44" decoding="async" />
        <span class="brand-name" data-i18n="nav.brand">Delta Cement Products</span>
      </a>
      <ul class="flex flex-col gap-1">
        ${mobile}
      </ul>
    </div>
  </header>

  <main class="relative isolate">
${mainContent}
  </main>

  <a id="whatsapp-float" href="#" target="_blank" rel="noopener noreferrer" class="fixed bottom-6 start-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl text-white shadow-2xl shadow-emerald-900/40 transition hover:scale-110 hover:bg-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-300/50" data-i18n-attr="aria-label" data-i18n-attr-key="a11y.whatsappFloat" aria-label="WhatsApp">ًں’¬</a>
  <button type="button" id="scroll-top-btn" class="fixed bottom-6 end-6 z-50 hidden h-12 w-12 inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xl transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-500/40" data-i18n-attr="aria-label" data-i18n-attr-key="a11y.scrollTop" aria-label="Back to top">
    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
  </button>

  ${fixLinks(section.footer)}
${modal}
  <script src="./assets/js/site.js"></script>
</body>
</html>`;
}

function updateFooterLinks(footerHtml) {
  const explore = `<ul class="mt-4 space-y-2">
            <li><a href="index.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.home">Home</a></li>
            <li><a href="about.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.about">About Us</a></li>
            <li><a href="products.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.products">Products</a></li>
            <li><a href="manufacturing.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.process">Manufacturing</a></li>
            <li><a href="laboratory.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.laboratory">Laboratory</a></li>
            <li><a href="projects.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.projects">Projects</a></li>
            <li><a href="certifications.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.certifications">Standards</a></li>
            <li><a href="contact.html" class="text-sm text-slate-300 hover:text-white" data-i18n="nav.contact">Contact</a></li>
          </ul>`;
  return footerHtml
    .replace(/<a href="#home"/g, '<a href="index.html"')
    .replace(
      /<h3 class="text-xs font-bold uppercase tracking-wider text-slate-500" data-i18n="footer\.quickLinks">Explore<\/h3>\s*<ul class="mt-4 space-y-2">[\s\S]*?<\/ul>/,
      `<h3 class="text-xs font-bold uppercase tracking-wider text-slate-500" data-i18n="footer.quickLinks">Explore</h3>\n          ${explore}`
    );
}

section.footer = updateFooterLinks(section.footer);

const homeMain = [
  section.hero.replace('href="products.html"', 'href="products.html"').replace(
    'href="contact.html"',
    "href=\"contact.html\""
  ),
  section.stats,
  homeIntro,
  homeProducts,
  section.whyUs.replace('id="why-us"', 'id="why-us"'),
  homeCertPreview,
  homeCta,
]
  .map((s) => "    " + s.replace(/\n/g, "\n    "))
  .join("\n\n");

const pages = {
  "index.html": renderShell("home", homeMain, { modal: true }),
  "about.html": renderShell("about", [section.profile, section.about].map((s) => "    " + s.replace(/\n/g, "\n    ")).join("\n\n")),
  "products.html": renderShell("products", [section.products, section.technical].map((s) => "    " + s.replace(/\n/g, "\n    ")).join("\n\n"), { modal: true }),
  "manufacturing.html": renderShell("manufacturing", "    " + section.process.replace(/\n/g, "\n    ")),
  "laboratory.html": renderShell("laboratory", "    " + section.laboratory.replace(/\n/g, "\n    ")),
  "projects.html": renderShell("projects", "    " + section.projects.replace(/\n/g, "\n    ")),
  "certifications.html": renderShell("certifications", "    " + section.certifications.replace(/\n/g, "\n    ")),
  "contact.html": renderShell("contact", "    " + section.contact.replace(/\n/g, "\n    ")),
};

for (const [name, content] of Object.entries(pages)) {
  fs.writeFileSync(path.join(ROOT, name), content);
}

console.log("Built", Object.keys(pages).length, "pages + assets/css/site.css + assets/js/site.js");
