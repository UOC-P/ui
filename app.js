{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
let L = store.get("lang") === "ar" ? 1 : 0;

const T = {
  products: ["Products", "المنتجات"], markets: ["Markets", "الأسواق"], contact: ["Contact", "اتصل بنا"], menu: ["Menu", "القائمة"],
  h1: ["Rice, sugar, flour, oils and urea in commercial quantities", "أرز وسكر ودقيق وزيوت ويوريا بكميات تجارية"],
  sub: ["Emrill Services buys, exports and supplies food and agricultural products directly.", "تعمل إمريل في استيراد وتصدير وتوريد السلع الغذائية والزراعية بصورة مباشرة، من اختيار المنتج حتى الشحن."],
  ask: ["Ask for a price", "اطلب عرض سعر"],
  prodText: ["Open a product to see its specification and packing.", "افتح أي منتج للاطلاع على المواصفات والتعبئة."],
  fats: ["Fats for kitchens, bakeries and food factories", "دهون للمطابخ والمخابز ومصانع الأغذية"],
  how: ["How an order works", "كيف يتم الطلب"],
  mk: ["Nine markets, from Germany to Kenya", "تسعة أسواق من ألمانيا إلى كينيا"],
  mkText: ["Products, packing and shipping are arranged to suit each market.", "نوائم المنتجات والتعبئة وترتيبات الشحن وفق احتياجات كل سوق."],
  mkNote: ["The map shows markets we trade with, not offices.", "توضح الخريطة الأسواق التي نتعامل معها ولا تعني وجود مكاتب."],
  ct: ["Tell us what you need", "أخبرنا بما تحتاجه"],
  ctText: ["Send the product, quantity and destination on WhatsApp, or call one of these numbers.", "أرسل المنتج والكمية والوجهة عبر واتساب، أو اتصل بأحد الأرقام التالية."],
  fProduct: ["Product", "المنتج"], fPick: ["Choose a product", "اختر المنتج"], fOther: ["Something else", "منتج آخر"],
  fQty: ["Quantity", "الكمية"], fQtyPh: ["e.g. 50 tonnes", "مثال: 50 طنًا"],
  fDest: ["Destination", "الوجهة"], fDestPh: ["Country or port", "الدولة أو الميناء"],
  fName: ["Your name or company", "اسمك أو اسم الشركة"],
  fNote: ["Packing, grade or anything else", "التعبئة أو الدرجة أو أي تفاصيل أخرى"],
  send: ["Open in WhatsApp", "افتح في واتساب"], sendNote: ["WhatsApp opens with your message filled in. You send it from there.", "يفتح واتساب والرسالة جاهزة، ثم ترسلها بنفسك."],
  hello: ["Hello Emrill, I would like a price.", "مرحبًا إمريل، أرغب في عرض سعر."], email: ["Email", "البريد الإلكتروني"],
  back: ["All products", "كل المنتجات"],
  footText: ["Import, export and direct supply of food and agricultural products.", "استيراد وتصدير وتوريد مباشر للسلع الغذائية والزراعية."]
};
const STEPS = [
  [["Inquiry", "الاستفسار"], ["You send the product, quantity and destination.", "ترسل المنتج والكمية والوجهة."]],
  [["Specification", "المواصفات"], ["We confirm grade, packing and documents.", "نؤكد الدرجة والتعبئة والمستندات."]],
  [["Trade agreement", "الاتفاق التجاري"], ["We agree the price, loading port and schedule.", "نتفق على السعر وميناء الشحن والجدول الزمني."]],
  [["Delivery", "التوريد"], ["The goods ship on the agreed terms.", "تُشحن البضاعة وفق الشروط المتفق عليها."]]
];
const v = x => Array.isArray(x) ? x[L] : x, t = k => T[k][L];
const arr = '<svg class="arr" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';
const digits = s => s.replace(/[^\d+]/g, "");
const phone = n => `<a href="tel:${digits(n)}"><bdi dir="ltr">${n}</bdi></a>`;

/* ---------- pages ---------- */
const home = () => `
<div class="hero"><img src="img/ship.webp" alt="" width="1803" height="704" fetchpriority="high">
  <div class="say wrap"><h1>${t("h1")}</h1><p>${t("sub")}</p><a class="btn" href="#contact">${t("ask")}</a></div></div>
<div class="stripe"><i></i><i></i><i></i></div>
<section class="wrap" id="products">
  <div class="head"><h2>${t("products")}</h2><p>${t("prodText")}</p></div>
  <ul class="shots">${PRODUCTS.filter(p => p.img).map(p => `<li><a href="#${p.id}"><div class="ph"><img src="img/${p.img}.webp" alt="" loading="lazy" width="500" height="500"></div><h3>${v(p.name)}</h3><p>${v(p.short)}</p></a></li>`).join("")}</ul>
  <div class="fats"><h3>${t("fats")}</h3><ul>${PRODUCTS.filter(p => !p.img).map(p => `<li><a href="#${p.id}"><b>${v(p.name)}</b><span>${v(p.short)}</span>${arr}</a></li>`).join("")}</ul></div>
</section>
<section class="wrap how"><div class="head"><h2>${t("how")}</h2></div>
  <ol class="steps">${STEPS.map(s => `<li><h3>${v(s[0])}</h3><p>${v(s[1])}</p></li>`).join("")}</ol></section>
<section class="wrap markets" id="markets">
  <div><h2>${t("mk")}</h2><p>${t("mkText")}</p>
    <ul class="places">${MARKETS.map(m => `<li><button type="button" data-m="${m.id}">${v(m.name)}</button></li>`).join("")}</ul>
    <p class="small">${t("mkNote")}</p></div>
  <svg class="map" viewBox="20 0 279 339" aria-hidden="true"><path class="land" d="${LAND}"/>
    ${MARKETS.slice(1).map(m => `<path class="rt" data-m="${m.id}" d="M${MARKETS[0].x} ${MARKETS[0].y}L${m.x} ${m.y}"/>`).join("")}
    ${MARKETS.map(m => `<g class="mk" data-m="${m.id}"><circle cx="${m.x}" cy="${m.y}" r="3"/><text x="${m.x + m.dx}" y="${m.y + m.dy}" text-anchor="${m.end ? "end" : "start"}">${v(m.name)}</text><circle class="hit" cx="${m.x}" cy="${m.y}" r="9"/></g>`).join("")}</svg>
</section>
<section class="wrap contact" id="contact">
  <div><h2>${t("ct")}</h2><p class="lead">${t("ctText")}</p>
    <dl class="tel">${SITE.phones.map(p => `<div><dt>${v(p.country)}</dt>${p.numbers.map(n => `<dd>${phone(n)}</dd>`).join("")}</div>`).join("")}${SITE.email ? `<div><dt>${t("email")}</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>` : ""}</dl></div>
  <form id="ask" autocomplete="on">
    <label class="full">${t("fProduct")}<select id="f-product"><option value="">${t("fPick")}</option>${PRODUCTS.map(p => `<option value="${p.id}">${v(p.name)}</option>`).join("")}<option value="other">${t("fOther")}</option></select></label>
    <label>${t("fQty")}<input id="f-qty" placeholder="${t("fQtyPh")}"></label>
    <label>${t("fDest")}<input id="f-dest" placeholder="${t("fDestPh")}"></label>
    <label class="full">${t("fName")}<input id="f-name" autocomplete="organization"></label>
    <label class="full">${t("fNote")}<textarea id="f-note"></textarea></label>
    <a class="btn full" id="send" target="_blank" rel="noopener">${t("send")}</a>
    <p class="small full">${t("sendNote")}</p>
  </form>
</section>`;

const table = s => `<div class="spec"><h2>${v(s.title)}</h2><table class="${s.head ? "" : "kv"}">${s.head ? `<thead><tr>${s.head.map(h => `<th scope="col">${v(h)}</th>`).join("")}</tr></thead>` : ""}<tbody>${s.rows.map(r => `<tr><th scope="row">${v(r[0])}</th>${r.slice(1).map(c => `<td>${Array.isArray(c) ? v(c) : `<bdi dir="ltr">${c}</bdi>`}</td>`).join("")}</tr>`).join("")}</tbody></table>${s.note ? `<p>${v(s.note)}</p>` : ""}</div>`;

const item = p => {
  const i = PRODUCTS.indexOf(p), n = PRODUCTS[(i + 1) % PRODUCTS.length];
  const intro = `<h1>${v(p.name)}</h1><p class="intro">${v(p.text)}</p><a class="btn" href="#contact" data-ask="${p.id}">${t("ask")}</a>`;
  const specs = p.tables.map(table).join("");
  return `<article class="wrap item ${p.img ? "" : "nopic"}"><a class="back" href="#products">${arr}${t("back")}</a>
  <div class="cols">${p.img ? `<div class="pic"><img src="img/${p.img}.webp" alt="${v(p.name)}" width="860" height="860"></div><div>${intro}${specs}</div>` : `<div>${intro}</div><div>${specs}</div>`}</div>
  <div class="next"><a class="more" href="#products">${t("back")}</a><a class="more" href="#${n.id}">${v(n.name)}</a></div></article>`;
};

/* ---------- enquiry form ---------- */
let draft = {};
try { draft = JSON.parse(sessionStorage.getItem("ask") || "{}") } catch {}
const fields = ["product", "qty", "dest", "name", "note"];
const link = () => {
  const p = PRODUCTS.find(x => x.id === draft.product);
  const val = { ...draft, product: p ? v(p.name) : draft.product ? t("fOther") : "" };
  const label = { product: "fProduct", qty: "fQty", dest: "fDest", name: "fName", note: "fNote" };
  const msg = [t("hello"), ...fields.filter(f => (val[f] || "").trim()).map(f => `${t(label[f])}: ${val[f].trim()}`)].join("\n");
  $("#send").href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
};
const form = () => {
  fields.forEach(f => { $("#f-" + f).value = draft[f] || "" });
  link();
  $("#ask").addEventListener("input", () => {
    fields.forEach(f => { draft[f] = $("#f-" + f).value });
    try { sessionStorage.setItem("ask", JSON.stringify(draft)) } catch {}
    link();
  });
  $("#ask").addEventListener("submit", e => { e.preventDefault(); $("#send").click() });
};

/* ---------- map ---------- */
const lit = id => $$("[data-m]").forEach(e => e.classList.toggle("on", e.dataset.m === id));
const map = () => $$("button[data-m],.mk").forEach(e => ["pointerenter", "focus", "click"].forEach(ev => e.addEventListener(ev, () => lit(e.dataset.m))));

/* ---------- navigation ---------- */
const main = $("#main"), top_ = $("#top");
let shown = null, homeY = 0, clicked = "";
const key = () => decodeURIComponent(location.hash.slice(1));
const menu = on => { top_.classList.toggle("open", on); $("#burger").setAttribute("aria-expanded", on) };

const chrome = () => {
  const h = document.documentElement; h.lang = L ? "ar" : "en"; h.dir = L ? "rtl" : "ltr";
  $$("[data-t]").forEach(e => { e.textContent = t(e.dataset.t) });
  $("#lang").textContent = L ? "English" : "العربية"; $("#lang").lang = L ? "en" : "ar";
  $("#burger").setAttribute("aria-label", t("menu"));
  $("#foot").innerHTML = `<div class="stripe"><i></i><i></i><i></i></div><div class="wrap foot"><div><a class="logo" href="#home"><img src="img/logo-white.svg" alt="Emrill Services" width="240" height="54"></a><p>${t("footText")}</p></div>
  <div>${["products", "markets", "contact"].map(k => `<a href="#${k}">${t(k)}</a>`).join("")}</div>${SITE.phones.map(p => `<div>${p.numbers.map(phone).join("")}</div>`).join("")}</div>`;
};
const draw = p => {
  main.innerHTML = p ? item(p) : home();
  if (!p) { form(); map(); lit("ae") }
  document.title = p ? `${v(p.name)} | Emrill Services` : "Emrill Services";
  $$("nav a").forEach(a => a.classList.toggle("on", !!p && a.hash === "#products"));
  shown = p ? p.id : "home";
};
const jump = y => scrollTo({ top: y, behavior: "instant" });
const place = k => {
  const el = k !== "home" && document.getElementById(k);
  return el ? el.getBoundingClientRect().top + scrollY - top_.offsetHeight + (k === "contact" ? 20 : 0) : 0;
};

// Swap the page. The product photo grows from its tile into the product page and back.
const go = () => {
  const k = key() || "home", p = PRODUCTS.find(x => x.id === k), next = p ? p.id : "home", from = shown;
  const back = clicked !== k || k === "products"; clicked = "";   // browser Back returns to where the visitor was
  menu(false);
  if (next === from) { if (!p) scrollTo({ top: place(k) }); return }
  const tile = id => $(`.shots a[href="#${id}"] img`);
  const old = PRODUCTS.find(x => x.id === from);
  if (from === "home") homeY = scrollY;
  const swap = () => {
    draw(p);
    jump(p ? 0 : old && back && homeY ? homeY : place(k));
    if (!p && old && back && tile(old.id)) { const i = tile(old.id); i.loading = "eager"; i.style.viewTransitionName = "photo" }
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion:reduce)").matches) { swap(); main.focus({ preventScroll: true }); return }
  if (from === "home" && p && tile(p.id)) tile(p.id).style.viewTransitionName = "photo";
  const tr = document.startViewTransition(swap);
  tr.ready.catch(() => {});
  tr.finished.finally(() => { $$(".shots img").forEach(i => { i.style.viewTransitionName = "" }); main.focus({ preventScroll: true }) });
};
addEventListener("hashchange", go);
document.addEventListener("click", e => {
  const a = e.target.closest("a[href^='#']");
  if (a) {
    if (a.dataset.ask) draft.product = a.dataset.ask;
    clicked = a.hash.slice(1);
    if (a.hash === location.hash) { e.preventDefault(); go() }
  } else if (!e.target.closest("#top")) menu(false);
});
addEventListener("keydown", e => { if (e.key === "Escape") menu(false) });
$("#burger").addEventListener("click", () => menu(!top_.classList.contains("open")));
$("#lang").addEventListener("click", () => {
  const max = () => document.documentElement.scrollHeight - innerHeight, r = scrollY / (max() || 1);
  const flip = () => { L = 1 - L; store.set("lang", L ? "ar" : "en"); chrome(); draw(PRODUCTS.find(p => p.id === shown)); jump(r * max()) };
  menu(false);
  document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches ? document.startViewTransition(flip).ready.catch(() => {}) : flip();
});

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
chrome();
draw(PRODUCTS.find(p => p.id === key()));
if (shown === "home" && key()) requestAnimationFrame(() => jump(place(key())));
}
