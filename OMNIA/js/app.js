import { initStorage, getSetting, setSetting, getFavorites, toggleFavorite, addHistory, getHistory } from "./storage.js";
import { t, setLanguage, getLanguage } from "./i18n.js";
import { tools, renderTool } from "./tools/index.js";

const view = document.querySelector("#view");
const breadcrumb = document.querySelector("#breadcrumb");
const searchInput = document.querySelector("#globalSearch");
const toastEl = document.querySelector("#toast");

initStorage();

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.setTimeout(() => toastEl.classList.remove("show"), 1900);
}
function iconRefresh() { window.lucide?.createIcons(); }
function toolCard(tool) {
  const fav = getFavorites().includes(tool.id);
  return `<article class="tool-card" data-open-tool="${tool.id}" tabindex="0" role="button">
    <span class="tool-icon"><i data-lucide="${tool.icon}"></i></span>
    <div><h3>${t(tool.nameKey)}</h3><p>${t(tool.descKey)}</p></div>
    <button class="star-button ${fav ? "is-favorite" : ""}" data-favorite="${tool.id}" aria-label="Favorite"><i data-lucide="star"></i></button>
  </article>`;
}
function pageHeading(eyebrow, title, desc="") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${desc ? `<p class="subtitle">${desc}</p>` : ""}</div></div>`;
}
function renderDashboard() {
  const favorites = tools.filter(x => getFavorites().includes(x.id)).slice(0,3);
  const recentIds = getHistory().slice(0,3);
  const recent = recentIds.map(id => tools.find(x => x.id === id)).filter(Boolean);
  view.innerHTML = `${pageHeading("PERSONAL WORKSPACE", t("welcome"), t("welcomeDesc"))}
    <div class="hero-card"><div class="eyebrow">${t("quickStart")}</div><h2>${t("heroTitle")}</h2><p>${t("heroDesc")}</p></div>
    <section class="section"><div class="section-head"><h2>${t("quickAccess")}</h2><a class="text-link" href="#tools">${t("viewAll")}</a></div>
      <div class="tool-grid">${tools.slice(0,6).map(toolCard).join("")}</div></section>
    <section class="section"><div class="section-head"><h2>${t("recentlyUsed")}</h2><a class="text-link" href="#history">${t("viewAll")}</a></div>
      ${recent.length ? `<div class="tool-grid">${recent.map(toolCard).join("")}</div>` : `<div class="empty-state">${t("noHistory")}</div>`}</section>
    <div class="stats-row"><div class="stat-card"><div class="stat-value">${tools.length}</div><div class="stat-label">${t("availableTools")}</div></div><div class="stat-card"><div class="stat-value">${getFavorites().length}</div><div class="stat-label">${t("savedFavorites")}</div></div><div class="stat-card"><div class="stat-value">${getHistory().length}</div><div class="stat-label">${t("recentTools")}</div></div></div>`;
}
function renderToolList(category=null, query="") {
  const list = tools.filter(x => (!category || x.category === category) &&
    `${t(x.nameKey)} ${t(x.descKey)}`.toLowerCase().includes(query.toLowerCase()));
  view.innerHTML = `${pageHeading("OMNIA LIBRARY", category ? t(category) : t("allTools"), t("toolsDesc"))}
    <input class="search-large" id="pageSearch" type="search" placeholder="${t("searchPlaceholder")}" value="${query.replaceAll('"',"&quot;")}">
    <div class="tool-grid">${list.map(toolCard).join("") || `<div class="empty-state">${t("noResults")}</div>`}</div>`;
  document.querySelector("#pageSearch")?.addEventListener("input", e => renderToolList(category, e.target.value));
  const field = document.querySelector("#pageSearch");
  if (field) { field.focus(); field.setSelectionRange(query.length, query.length); }
}
function renderFavorites() {
  const list = tools.filter(x => getFavorites().includes(x.id));
  view.innerHTML = `${pageHeading("PERSONAL", t("favorites"), t("favoritesDesc"))}
    <div class="tool-grid">${list.map(toolCard).join("") || `<div class="empty-state">${t("noFavorites")}</div>`}</div>`;
}
function renderHistory() {
  const list = getHistory().map(id => tools.find(x => x.id === id)).filter(Boolean);
  view.innerHTML = `${pageHeading("PERSONAL", t("history"), t("historyDesc"))}
    <div class="tool-grid">${list.map(toolCard).join("") || `<div class="empty-state">${t("noHistory")}</div>`}</div>
    ${list.length ? `<div class="button-row"><button class="button" id="clearHistory">${t("clearHistory")}</button></div>` : ""}`;
  document.querySelector("#clearHistory")?.addEventListener("click", () => { localStorage.removeItem("omnia.history"); render(); toast(t("cleared")); });
}
function renderSettings() {
  view.innerHTML = `${pageHeading("PREFERENCES", t("settings"), t("settingsDesc"))}
    <div class="tool-panel">
      <div class="settings-row"><div><strong>${t("appearance")}</strong><p>${t("appearanceDesc")}</p></div><button class="button" id="settingsTheme">${getSetting("theme","light") === "dark" ? t("dark") : t("light")}</button></div>
      <div class="settings-row"><div><strong>${t("language")}</strong><p>${t("languageDesc")}</p></div><button class="button" id="settingsLanguage">${getLanguage() === "ja" ? "日本語" : "English"}</button></div>
      <div class="settings-row"><div><strong>${t("localData")}</strong><p>${t("localDataDesc")}</p></div><button class="button" id="exportData">${t("exportData")}</button></div>
      <div class="settings-row"><div><strong>${t("resetData")}</strong><p>${t("resetDataDesc")}</p></div><button class="button" id="resetData">${t("reset")}</button></div>
    </div>`;
  document.querySelector("#settingsTheme").onclick = toggleTheme;
  document.querySelector("#settingsLanguage").onclick = toggleLanguage;
  document.querySelector("#exportData").onclick = () => {
    const data = Object.fromEntries(["omnia.settings","omnia.favorites","omnia.history"].map(k => [k, localStorage.getItem(k)]));
    const blob = new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const a = Object.assign(document.createElement("a"),{href:URL.createObjectURL(blob),download:"omnia-backup.json"}); a.click(); URL.revokeObjectURL(a.href);
  };
  document.querySelector("#resetData").onclick = () => { if(confirm(t("confirmReset"))) { ["omnia.settings","omnia.favorites","omnia.history"].forEach(k=>localStorage.removeItem(k)); location.reload(); } };
}
function openTool(id) {
  const tool = tools.find(x => x.id === id);
  if (!tool) return;
  addHistory(id);
  breadcrumb.textContent = `Workspace / ${t(tool.nameKey)}`;
  view.innerHTML = `${pageHeading(t(tool.category),t(tool.nameKey),t(tool.descKey))}
    <div class="tool-panel">${renderTool(id,t)}</div>
    <div class="button-row"><a class="button" href="#tools">← ${t("backToTools")}</a></div>`;
  iconRefresh();
}
function render() {
  const page = location.hash.replace("#","") || "dashboard";
  document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active",a.dataset.page === page));
  document.body.classList.remove("menu-open");
  const labels = {dashboard:"Dashboard",tools:"All Tools",utilities:"Utilities",developer:"Developer",favorites:"Favorites",history:"History",settings:"Settings"};
  breadcrumb.textContent = `Workspace / ${labels[page] || "Dashboard"}`;
  if (page === "dashboard") renderDashboard();
  else if (page === "tools") renderToolList();
  else if (page === "utilities") renderToolList("utilities");
  else if (page === "developer") renderToolList("developer");
  else if (page === "favorites") renderFavorites();
  else if (page === "history") renderHistory();
  else if (page === "settings") renderSettings();
  else if (page.startsWith("tool-")) openTool(page.slice(5));
  else renderDashboard();
  iconRefresh();
}
function toggleTheme() {
  const next = getSetting("theme","light") === "light" ? "dark" : "light";
  setSetting("theme",next); document.documentElement.dataset.theme = next; iconRefresh(); render();
}
function toggleLanguage() {
  setLanguage(getLanguage() === "ja" ? "en" : "ja");
  document.documentElement.lang = getLanguage(); document.querySelector("#languageButton").textContent = getLanguage().toUpperCase(); render();
}
document.querySelector("#themeButton").addEventListener("click",toggleTheme);
document.querySelector("#languageButton").addEventListener("click",toggleLanguage);
document.querySelector("#menuButton").addEventListener("click",()=>document.body.classList.toggle("menu-open"));
document.querySelector("#sidebarOverlay").addEventListener("click",()=>document.body.classList.remove("menu-open"));
searchInput.addEventListener("input",e=>{ if(e.target.value.trim()){ location.hash="#tools"; renderToolList(null,e.target.value); }});
document.addEventListener("click",e=>{
  const fav = e.target.closest("[data-favorite]");
  if(fav){ e.preventDefault(); e.stopPropagation(); toggleFavorite(fav.dataset.favorite); toast(t("favoriteUpdated")); render(); return; }
  const card = e.target.closest("[data-open-tool]");
  if(card){ location.hash=`#tool-${card.dataset.openTool}`; }
});
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchInput.focus();}
  if(e.key==="Escape")document.body.classList.remove("menu-open");
  if(e.target.closest("[data-open-tool]")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.target.closest("[data-open-tool]").click();}
});
window.addEventListener("hashchange",render);
const theme = getSetting("theme","light");
document.documentElement.dataset.theme = theme;
document.querySelector("#languageButton").textContent = getLanguage().toUpperCase();
document.documentElement.lang = getLanguage();
render();
