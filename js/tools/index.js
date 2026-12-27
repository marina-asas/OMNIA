import { calculatorView } from "./calculator.js";
import { timerView } from "./timer.js";
import { textCounterView } from "./text-counter.js";
import { jsonView } from "./json-formatter.js";
import { base64View } from "./base64.js";
import { colorView } from "./color-picker.js";
export const tools = [
{id:"calculator",category:"utilities",icon:"calculator",nameKey:"calculator",descKey:"calculatorDesc"},
{id:"timer",category:"utilities",icon:"timer",nameKey:"timer",descKey:"timerDesc"},
{id:"stopwatch",category:"utilities",icon:"watch",nameKey:"stopwatch",descKey:"stopwatchDesc"},
{id:"text-counter",category:"utilities",icon:"text-cursor-input",nameKey:"textCounter",descKey:"textCounterDesc"},
{id:"json",category:"developer",icon:"braces",nameKey:"json",descKey:"jsonDesc"},
{id:"base64",category:"developer",icon:"binary",nameKey:"base64",descKey:"base64Desc"},
{id:"color",category:"utilities",icon:"palette",nameKey:"color",descKey:"colorDesc"},
{id:"qr",category:"utilities",icon:"qr-code",nameKey:"qr",descKey:"qrDesc"}
];
export function renderTool(id,t){
const views={calculator:calculatorView,timer:timerView,"text-counter":textCounterView,json:jsonView,base64:base64View,color:colorView,stopwatch:stopwatchView,qr:qrView};
return (views[id]||(()=>"<p>Coming soon.</p>"))(t);
}
function stopwatchView(t){return `<div class="eyebrow">UTILITY</div><h2>00:00.0</h2><p class="subtitle">Stopwatch interface — coming soon.</p>`;}
function qrView(t){return `<label class="field-label">${t("input")}</label><input class="field" id="qrInput" placeholder="${t("qrPlaceholder")}"><div class="button-row"><button class="button primary" id="qrGenerate">${t("generate")}</button></div><div id="qrResult" class="result-box"></div><p class="subtitle">QR generation library will be added in a later update.</p>`;}
