export function colorView(t){return `<label class="field-label">${t("colorValue")}</label><input class="field" id="colorInput" type="color" value="#5b61d6"><div class="result-box" id="colorResult">#5B61D6</div>`;}
document.addEventListener("input",e=>{if(e.target.id==="colorInput")document.querySelector("#colorResult").textContent=e.target.value.toUpperCase();});
