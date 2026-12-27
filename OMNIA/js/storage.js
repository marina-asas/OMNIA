const PREFIX = "omnia.";
export function initStorage() {
  if (!localStorage.getItem(PREFIX+"settings")) localStorage.setItem(PREFIX+"settings",JSON.stringify({theme:"light"}));
  if (!localStorage.getItem(PREFIX+"favorites")) localStorage.setItem(PREFIX+"favorites","[]");
  if (!localStorage.getItem(PREFIX+"history")) localStorage.setItem(PREFIX+"history","[]");
}
export function getSetting(key,fallback=null) { try{return JSON.parse(localStorage.getItem(PREFIX+"settings")||"{}")[key]??fallback;}catch{return fallback;} }
export function setSetting(key,value) { const s=JSON.parse(localStorage.getItem(PREFIX+"settings")||"{}");s[key]=value;localStorage.setItem(PREFIX+"settings",JSON.stringify(s)); }
export function getFavorites(){try{return JSON.parse(localStorage.getItem(PREFIX+"favorites")||"[]");}catch{return [];}}
export function toggleFavorite(id){const a=getFavorites();const n=a.includes(id)?a.filter(x=>x!==id):[...a,id];localStorage.setItem(PREFIX+"favorites",JSON.stringify(n));return n;}
export function getHistory(){try{return JSON.parse(localStorage.getItem(PREFIX+"history")||"[]");}catch{return [];}}
export function addHistory(id){const a=[id,...getHistory().filter(x=>x!==id)].slice(0,30);localStorage.setItem(PREFIX+"history",JSON.stringify(a));}
