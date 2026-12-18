// Centralized translations. English is read from the page itself at startup (translations.en),
// so the HTML is never duplicated per language. Technology names are intentionally not translated.
const translations = {
  en: {},
  km: {
    skip: "រំលងទៅមាតិកា", n_home: "ទំព័រដើម", n_about: "អំពីខ្ញុំ", n_skills: "ជំនាញ", n_projects: "គម្រោង", n_edu: "ការអប់រំ", n_contact: "ទំនាក់ទំនង", menu: "ម៉ឺនុយ",
    t1: "និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ", t2: "ប្រាថ្នាធ្វើជាអ្នកអភិវឌ្ឍន៍ Full-Stack កម្រិតចាប់ផ្តើម",
    intro: "ខ្ញុំបង្កើតកម្មវិធីជាក់ស្តែង ដោយផ្តោតលើការអភិវឌ្ឍ Backend, REST API, មូលដ្ឋានទិន្នន័យ និងការរចនាកម្មវិធីដែលមានសុវត្ថិភាព។",
    b1: "ស្វែងរកគម្រោងរបស់ខ្ញុំ", b2: "ទាក់ទងខ្ញុំ",
    h_about: "អំពីខ្ញុំ",
    a1: "ខ្ញុំជានិស្សិតឆ្នាំទី៣ផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រនៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ។",
    a2: "ខ្ញុំចាប់អារម្មណ៍លើការអភិវឌ្ឍកម្មវិធី Backend និង Full-Stack ការរចនាមូលដ្ឋានទិន្នន័យ REST API និងសុវត្ថិភាពកម្មវិធី។",
    a3: "តាមរយៈគម្រោងផ្ទាល់ខ្លួន ខ្ញុំបានហាត់សាងសង់កម្មវិធីដោយប្រើ Java, Spring Boot, C#, ASP.NET Core Web API, Angular, PostgreSQL និង MySQL។",
    a4: "ខ្ញុំកំពុងស្វែងរកឱកាសដើម្បីរីកចម្រើនជាអ្នកអភិវឌ្ឍន៍កម្មសិក្សា ឬអ្នកអភិវឌ្ឍន៍កម្រិតចាប់ផ្តើម និងចូលរួមក្នុងគម្រោងកម្មវិធីជាក់ស្តែង។",
    h_skills: "ជំនាញ", s1: "ភាសាសរសេរកម្មវិធី", s2: "ការអភិវឌ្ឍ Backend", s3: "ការអភិវឌ្ឍ Frontend", s4: "មូលដ្ឋានទិន្នន័យ", s5: "ឧបករណ៍អភិវឌ្ឍន៍",
    h_proj: "គម្រោង", c1: "កម្មវិធី Backend", c2: "កម្មវិធី Full-Stack",
    d1: "កម្មវិធីធនាគារ Backend ដែលផ្តោតលើការផ្ទៀងផ្ទាត់ ការអនុញ្ញាត ម្ចាស់អតិថិជន ការគ្រប់គ្រងគណនី និងប្រតិបត្តិការហិរញ្ញវត្ថុដែលមានសុវត្ថិភាព។",
    d2: "កម្មវិធីគ្រប់គ្រងសារពើភ័ណ្ឌ សម្រាប់គ្រប់គ្រងផលិតផល ឃ្លាំង សមតុល្យសារពើភ័ណ្ឌ ចលនាស្តុក ការកក់ស្តុក និងការផ្ទៀងផ្ទាត់ស្តុក។",
    more: "មើលព័ត៌មានលម្អិត", gh: "មើលលើ GitHub", close: "បិទ", dh: "ផ្នែកដែលបានអនុវត្ត",
    l1: "<li>ការផ្ទៀងផ្ទាត់អ្នកប្រើប្រាស់</li><li>ការផ្ទៀងផ្ទាត់ដោយ JWT</li><li>ការគ្រប់គ្រងសិទ្ធិតាមតួនាទី</li><li>ការអនុញ្ញាតតាមម្ចាស់អតិថិជន</li><li>ការគ្រប់គ្រងគណនី</li><li>ប្រតិបត្តិការដាក់ប្រាក់ និងដកប្រាក់</li><li>ប្រតិបត្តិការផ្ទេរប្រាក់</li><li>ការអនុញ្ញាត និងសុវត្ថិភាពប្រតិបត្តិការ</li><li>តេស្តស្វ័យប្រវត្តិសម្រាប់ឥរិយាបថសុវត្ថិភាព</li>",
    l2: "<li>ការគ្រប់គ្រងផលិតផល</li><li>ការគ្រប់គ្រងឃ្លាំង</li><li>ការគ្រប់គ្រងចលនាស្តុក</li><li>ការកក់ស្តុក</li><li>ការផ្ទៀងផ្ទាត់សារពើភ័ណ្ឌ</li><li>ការអភិវឌ្ឍ Backend API</li><li>ការតភ្ជាប់មូលដ្ឋានទិន្នន័យ</li>",
    h_edu: "ការអប់រំ និងបទពិសោធន៍", e1: "ការអប់រំ", rupp: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)", e1b: "និស្សិតឆ្នាំទី៣ផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ",
    e2: "ការបណ្តុះបណ្តាលបន្ថែម", e2b: "Foundation Web Development កម្មវិធី ៦ ខែ",
    e3: "បទពិសោធន៍", x1: "បទពិសោធន៍សេវាអតិថិជន", x2: "ប្រហែលមួយឆ្នាំ ជួយក្នុងអាជីវកម្មគ្រួសារតូចមួយ ដោយបម្រើអតិថិជន និងជួយការងារអាជីវកម្មប្រចាំថ្ងៃ។",
    h_contact: "តភ្ជាប់ជាមួយខ្ញុំ", c_text: "ខ្ញុំចាប់អារម្មណ៍លើឱកាសកម្មសិក្សាអ្នកអភិវឌ្ឍន៍កម្មវិធី និងអ្នកអភិវឌ្ឍន៍កម្រិតចាប់ផ្តើម។", c_btn: "ផ្ញើអ៊ីមែលមកខ្ញុំ",
    f1: "និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ ដែលកសាងកម្មវិធីជាក់ស្តែង និងមានសុវត្ថិភាព។"
  }
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };

const nodes = $$("[data-i18n]");
nodes.forEach(n => { translations.en[n.dataset.i18n] = n.innerHTML; });

function setLang(lang) {
  document.documentElement.lang = lang;
  nodes.forEach(n => { const v = translations[lang][n.dataset.i18n]; if (v !== undefined) n.innerHTML = v; });
  const btn = $("#lang");
  btn.textContent = lang === "km" ? "EN" : "KH";
  btn.setAttribute("aria-label", lang === "km" ? "Switch language to English" : "Switch language to Khmer");
  store.set("lang", lang);
}
if (store.get("lang") === "km") setLang("km");
$("#lang").addEventListener("click", () => setLang(document.documentElement.lang === "km" ? "en" : "km"));

const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", String(menu.classList.toggle("open"))));
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.focus(); } });

const nav = $("#top");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section").forEach(s => io.observe(s));
}

$$("[data-open]").forEach(b => b.addEventListener("click", () => {
  const d = document.getElementById(b.dataset.open);
  typeof d.showModal === "function" ? d.showModal() : d.setAttribute("open", "");
}));
$$("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => d.close()));
});

$("#year").textContent = new Date().getFullYear();