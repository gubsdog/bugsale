/* Bugsale · cabeçalho, menu e páginas de artigos (dados em js/data.js) */
(function(){
const R = window.MQ_ROOT || "";   /* prefixo até a raiz do site ("" na raiz, "../../" nos artigos) */
/* modo claro/escuro: o padrão é o automático (segue o navegador; se não der para saber, claro).
   Quem clica no sol/lua fixa o modo; escolher o mesmo modo do navegador volta para o automático.
   A escolha fica em três lugares, porque nem todo navegador (ou o iframe da prévia) mantém o localStorage */
const temaSistema = () => { try{ return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }catch(e){ return "light"; } };
const temaManual = () => document.documentElement.dataset.temaManual === "1";
function salvaTema(t){
  const auto = !t;
  document.documentElement.dataset.temaManual = auto ? "" : "1";
  try{ auto ? localStorage.removeItem("bs-theme") : localStorage.setItem("bs-theme", t); }catch(e){}
  try{ window.name = (String(window.name).replace(/;?bs-theme=\w+/g,"") + (auto ? "" : ";bs-theme=" + t)).replace(/^;/,""); }catch(e){}
  try{ const u = new URL(location.href); u.searchParams.set("tema", auto ? "auto" : t); history.replaceState(history.state, "", u.pathname + u.search + u.hash); }catch(e){}
}
/* no automático, acompanha a troca de modo do sistema na hora */
try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ()=>{ if(!temaManual()) document.documentElement.dataset.theme = temaSistema(); }); }catch(e){}
function comTema(href){
  try{ const u = new URL(href, location.href); if(u.origin !== location.origin || /^(mailto|tel|javascript):/i.test(href)) return null;
    u.searchParams.set("tema", temaManual() ? (document.documentElement.dataset.theme || "light") : "auto");
    return href.split("?")[0].split("#")[0] + "?" + u.searchParams.toString() + (u.hash||""); }catch(e){ return null; }
}
const LOGO = `<svg class="bug" viewBox="0 0 10.889 8.889" aria-hidden="true"><g fill="#D4AF5A"><rect x="1" y="0" width="0.889" height="0.889"/><rect x="9" y="0" width="0.889" height="0.889"/><rect x="2" y="1" width="0.889" height="0.889"/><rect x="4" y="1" width="0.889" height="0.889"/><rect x="5" y="1" width="0.889" height="0.889"/><rect x="6" y="1" width="0.889" height="0.889"/><rect x="8" y="1" width="0.889" height="0.889"/><rect x="4" y="2" width="0.889" height="0.889"/><rect x="5" y="2" width="0.889" height="0.889"/><rect x="6" y="2" width="0.889" height="0.889"/><rect x="0" y="3" width="0.889" height="0.889"/><rect x="2" y="3" width="0.889" height="0.889"/><rect x="3" y="3" width="0.889" height="0.889"/><rect x="4" y="3" width="0.889" height="0.889"/><rect x="5" y="3" width="0.889" height="0.889"/><rect x="6" y="3" width="0.889" height="0.889"/><rect x="7" y="3" width="0.889" height="0.889"/><rect x="8" y="3" width="0.889" height="0.889"/><rect x="10" y="3" width="0.889" height="0.889"/><rect x="1" y="4" width="0.889" height="0.889"/><rect x="2" y="4" width="0.889" height="0.889"/><rect x="3" y="4" width="0.889" height="0.889"/><rect x="4" y="4" width="0.889" height="0.889"/><rect x="6" y="4" width="0.889" height="0.889"/><rect x="7" y="4" width="0.889" height="0.889"/><rect x="8" y="4" width="0.889" height="0.889"/><rect x="9" y="4" width="0.889" height="0.889"/><rect x="0" y="5" width="0.889" height="0.889"/><rect x="2" y="5" width="0.889" height="0.889"/><rect x="3" y="5" width="0.889" height="0.889"/><rect x="4" y="5" width="0.889" height="0.889"/><rect x="6" y="5" width="0.889" height="0.889"/><rect x="7" y="5" width="0.889" height="0.889"/><rect x="8" y="5" width="0.889" height="0.889"/><rect x="10" y="5" width="0.889" height="0.889"/><rect x="1" y="6" width="0.889" height="0.889"/><rect x="2" y="6" width="0.889" height="0.889"/><rect x="3" y="6" width="0.889" height="0.889"/><rect x="4" y="6" width="0.889" height="0.889"/><rect x="6" y="6" width="0.889" height="0.889"/><rect x="7" y="6" width="0.889" height="0.889"/><rect x="8" y="6" width="0.889" height="0.889"/><rect x="9" y="6" width="0.889" height="0.889"/><rect x="0" y="7" width="0.889" height="0.889"/><rect x="2" y="7" width="0.889" height="0.889"/><rect x="3" y="7" width="0.889" height="0.889"/><rect x="4" y="7" width="0.889" height="0.889"/><rect x="6" y="7" width="0.889" height="0.889"/><rect x="7" y="7" width="0.889" height="0.889"/><rect x="8" y="7" width="0.889" height="0.889"/><rect x="10" y="7" width="0.889" height="0.889"/><rect x="3" y="8" width="0.889" height="0.889"/><rect x="4" y="8" width="0.889" height="0.889"/><rect x="6" y="8" width="0.889" height="0.889"/><rect x="7" y="8" width="0.889" height="0.889"/></g></svg>`;
const LOGO_SQ = `<svg viewBox="-0.5 -1.5 12 12" aria-hidden="true" shape-rendering="crispEdges"><g fill="#D4AF5A"><rect x="1" y="0" width="1" height="1"/><rect x="9" y="0" width="1" height="1"/><rect x="2" y="1" width="1" height="1"/><rect x="4" y="1" width="1" height="1"/><rect x="5" y="1" width="1" height="1"/><rect x="6" y="1" width="1" height="1"/><rect x="8" y="1" width="1" height="1"/><rect x="4" y="2" width="1" height="1"/><rect x="5" y="2" width="1" height="1"/><rect x="6" y="2" width="1" height="1"/><rect x="0" y="3" width="1" height="1"/><rect x="2" y="3" width="1" height="1"/><rect x="3" y="3" width="1" height="1"/><rect x="4" y="3" width="1" height="1"/><rect x="5" y="3" width="1" height="1"/><rect x="6" y="3" width="1" height="1"/><rect x="7" y="3" width="1" height="1"/><rect x="8" y="3" width="1" height="1"/><rect x="10" y="3" width="1" height="1"/><rect x="1" y="4" width="1" height="1"/><rect x="2" y="4" width="1" height="1"/><rect x="3" y="4" width="1" height="1"/><rect x="4" y="4" width="1" height="1"/><rect x="6" y="4" width="1" height="1"/><rect x="7" y="4" width="1" height="1"/><rect x="8" y="4" width="1" height="1"/><rect x="9" y="4" width="1" height="1"/><rect x="0" y="5" width="1" height="1"/><rect x="2" y="5" width="1" height="1"/><rect x="3" y="5" width="1" height="1"/><rect x="4" y="5" width="1" height="1"/><rect x="6" y="5" width="1" height="1"/><rect x="7" y="5" width="1" height="1"/><rect x="8" y="5" width="1" height="1"/><rect x="10" y="5" width="1" height="1"/><rect x="1" y="6" width="1" height="1"/><rect x="2" y="6" width="1" height="1"/><rect x="3" y="6" width="1" height="1"/><rect x="4" y="6" width="1" height="1"/><rect x="6" y="6" width="1" height="1"/><rect x="7" y="6" width="1" height="1"/><rect x="8" y="6" width="1" height="1"/><rect x="9" y="6" width="1" height="1"/><rect x="0" y="7" width="1" height="1"/><rect x="2" y="7" width="1" height="1"/><rect x="3" y="7" width="1" height="1"/><rect x="4" y="7" width="1" height="1"/><rect x="6" y="7" width="1" height="1"/><rect x="7" y="7" width="1" height="1"/><rect x="8" y="7" width="1" height="1"/><rect x="10" y="7" width="1" height="1"/><rect x="3" y="8" width="1" height="1"/><rect x="4" y="8" width="1" height="1"/><rect x="6" y="8" width="1" height="1"/><rect x="7" y="8" width="1" height="1"/></g></svg>`;
window.MQ_LOGO = LOGO;
/* logo final: bug de pixel + "bugsale" em Space Grotesk 700 convertido em desenho (não depende da fonte carregar) */
const LOCKUP = `<svg class="lockup" viewBox="0 0 768 160" role="img" aria-label="Bugsale"><g class="bs-bug" fill="#D4AF5A"><rect x="18" y="0" width="16" height="16"/><rect x="162" y="0" width="16" height="16"/><rect x="36" y="18" width="16" height="16"/><rect x="72" y="18" width="16" height="16"/><rect x="90" y="18" width="16" height="16"/><rect x="108" y="18" width="16" height="16"/><rect x="144" y="18" width="16" height="16"/><rect x="72" y="36" width="16" height="16"/><rect x="90" y="36" width="16" height="16"/><rect x="108" y="36" width="16" height="16"/><rect x="0" y="54" width="16" height="16"/><rect x="36" y="54" width="16" height="16"/><rect x="54" y="54" width="16" height="16"/><rect x="72" y="54" width="16" height="16"/><rect x="90" y="54" width="16" height="16"/><rect x="108" y="54" width="16" height="16"/><rect x="126" y="54" width="16" height="16"/><rect x="144" y="54" width="16" height="16"/><rect x="180" y="54" width="16" height="16"/><rect x="18" y="72" width="16" height="16"/><rect x="36" y="72" width="16" height="16"/><rect x="54" y="72" width="16" height="16"/><rect x="72" y="72" width="16" height="16"/><rect x="108" y="72" width="16" height="16"/><rect x="126" y="72" width="16" height="16"/><rect x="144" y="72" width="16" height="16"/><rect x="162" y="72" width="16" height="16"/><rect x="0" y="90" width="16" height="16"/><rect x="36" y="90" width="16" height="16"/><rect x="54" y="90" width="16" height="16"/><rect x="72" y="90" width="16" height="16"/><rect x="108" y="90" width="16" height="16"/><rect x="126" y="90" width="16" height="16"/><rect x="144" y="90" width="16" height="16"/><rect x="180" y="90" width="16" height="16"/><rect x="18" y="108" width="16" height="16"/><rect x="36" y="108" width="16" height="16"/><rect x="54" y="108" width="16" height="16"/><rect x="72" y="108" width="16" height="16"/><rect x="108" y="108" width="16" height="16"/><rect x="126" y="108" width="16" height="16"/><rect x="144" y="108" width="16" height="16"/><rect x="162" y="108" width="16" height="16"/><rect x="0" y="126" width="16" height="16"/><rect x="36" y="126" width="16" height="16"/><rect x="54" y="126" width="16" height="16"/><rect x="72" y="126" width="16" height="16"/><rect x="108" y="126" width="16" height="16"/><rect x="126" y="126" width="16" height="16"/><rect x="144" y="126" width="16" height="16"/><rect x="180" y="126" width="16" height="16"/><rect x="54" y="144" width="16" height="16"/><rect x="72" y="144" width="16" height="16"/><rect x="108" y="144" width="16" height="16"/><rect x="126" y="144" width="16" height="16"/></g><g class="bs-word" fill="#F4F4F1" transform="translate(228 0)"><path d="M55.199999999999996 129.0Q45.15 129.0 39.75 125.55Q34.35 122.1 31.799999999999997 117.89999999999999H29.099999999999998V126.89999999999999H10.5V21.89999999999999H29.4V61.05H32.1Q33.75 58.349999999999994 36.525 55.949999999999996Q39.3 53.55 43.875 51.974999999999994Q48.449999999999996 50.39999999999999 55.199999999999996 50.39999999999999Q64.2 50.39999999999999 71.85 54.824999999999996Q79.5 59.25 84.15 67.8Q88.8 76.35 88.8 88.5V90.89999999999999Q88.8 103.05 84.15 111.6Q79.5 120.14999999999999 71.85 124.57499999999999Q64.2 129.0 55.199999999999996 129.0ZM49.5 112.5Q58.199999999999996 112.5 64.05 106.875Q69.89999999999999 101.25 69.89999999999999 90.44999999999999V88.94999999999999Q69.89999999999999 78.14999999999999 64.125 72.52499999999999Q58.349999999999994 66.89999999999999 49.5 66.89999999999999Q40.8 66.89999999999999 34.949999999999996 72.52499999999999Q29.099999999999998 78.14999999999999 29.099999999999998 88.94999999999999V90.44999999999999Q29.099999999999998 101.25 34.949999999999996 106.875Q40.8 112.5 49.5 112.5Z M128.55 128.1Q119.85 128.1 113.32499999999999 124.125Q106.8 120.14999999999999 103.2 113.1Q99.60000000000001 106.05 99.60000000000001 96.89999999999999V52.5H118.5V95.39999999999999Q118.5 103.8 122.625 108.0Q126.75 112.19999999999999 134.4 112.19999999999999Q143.1 112.19999999999999 147.89999999999998 106.42499999999998Q152.7 100.64999999999999 152.7 90.29999999999998V52.5H171.6V126.89999999999999H153.0V117.14999999999999H150.3Q148.5 120.89999999999999 143.55 124.5Q138.6 128.1 128.55 128.1Z M183.0 90.0V87.6Q183.0 75.89999999999999 187.64999999999998 67.57499999999999Q192.29999999999998 59.25 200.02499999999998 54.824999999999996Q207.75 50.39999999999999 216.89999999999998 50.39999999999999Q227.1 50.39999999999999 232.35 53.99999999999999Q237.6 57.599999999999994 240.0 61.5H242.7V52.5H261.3V140.1Q261.3 147.75 256.8 152.325Q252.3 156.89999999999998 244.8 156.89999999999998H195.0V140.39999999999998H238.2Q242.39999999999998 140.39999999999998 242.39999999999998 135.89999999999998V116.55H239.7Q238.2 118.94999999999999 235.5 121.42499999999998Q232.79999999999998 123.89999999999999 228.29999999999998 125.54999999999998Q223.79999999999998 127.19999999999999 216.89999999999998 127.19999999999999Q207.75 127.19999999999999 200.02499999999998 122.77499999999999Q192.29999999999998 118.35 187.64999999999998 110.02499999999999Q183.0 101.69999999999999 183.0 90.0ZM222.29999999999998 110.69999999999999Q231.0 110.69999999999999 236.85 105.14999999999999Q242.7 99.6 242.7 89.54999999999998V88.04999999999998Q242.7 77.85 236.92499999999998 72.375Q231.14999999999998 66.89999999999999 222.29999999999998 66.89999999999999Q213.6 66.89999999999999 207.75 72.375Q201.9 77.85 201.9 88.04999999999998V89.54999999999998Q201.9 99.6 207.75 105.14999999999999Q213.6 110.69999999999999 222.29999999999998 110.69999999999999Z M307.2 129.0Q292.65000000000003 129.0 283.35 122.69999999999999Q274.05 116.39999999999999 272.1 104.69999999999999L289.5 100.19999999999999Q290.55 105.44999999999999 293.025 108.44999999999999Q295.5 111.44999999999999 299.175 112.725Q302.85 113.99999999999999 307.2 113.99999999999999Q313.8 113.99999999999999 316.95000000000005 111.67499999999998Q320.1 109.35 320.1 105.89999999999999Q320.1 102.44999999999999 317.1 100.57499999999999Q314.1 98.69999999999999 307.5 97.5L303.3 96.75Q295.5 95.25 289.05 92.625Q282.6 90.0 278.70000000000005 85.35Q274.8 80.69999999999999 274.8 73.35Q274.8 62.25 282.9 56.324999999999996Q291.0 50.39999999999999 304.2 50.39999999999999Q316.65000000000003 50.39999999999999 324.9 55.949999999999996Q333.15 61.5 335.7 70.5L318.15000000000003 75.89999999999999Q316.95 70.19999999999999 313.275 67.79999999999998Q309.6 65.39999999999999 304.2 65.39999999999999Q298.8 65.39999999999999 295.95000000000005 67.27499999999999Q293.1 69.14999999999999 293.1 72.44999999999999Q293.1 76.04999999999998 296.1 77.77499999999999Q299.1 79.5 304.2 80.39999999999999L308.40000000000003 81.14999999999999Q316.8 82.64999999999999 323.625 85.125Q330.45 87.6 334.42499999999995 92.175Q338.4 96.75 338.4 104.55Q338.4 116.24999999999999 329.92499999999995 122.625Q321.45 129.0 307.2 129.0Z M372.0 129.0Q364.04999999999995 129.0 357.75 126.225Q351.45 123.44999999999999 347.775 118.125Q344.09999999999997 112.8 344.09999999999997 105.14999999999999Q344.09999999999997 97.5 347.775 92.32499999999999Q351.45 87.14999999999999 357.975 84.52499999999999Q364.5 81.89999999999999 372.9 81.89999999999999H393.29999999999995V77.69999999999999Q393.29999999999995 72.44999999999999 390.0 69.07499999999999Q386.7 65.69999999999999 379.5 65.69999999999999Q372.45 65.69999999999999 369.0 68.92499999999998Q365.54999999999995 72.14999999999999 364.5 77.25L347.09999999999997 71.39999999999999Q348.9 65.69999999999999 352.875 60.974999999999994Q356.84999999999997 56.25 363.525 53.324999999999996Q370.2 50.39999999999999 379.79999999999995 50.39999999999999Q394.5 50.39999999999999 403.04999999999995 57.74999999999999Q411.59999999999997 65.1 411.59999999999997 79.04999999999998V106.8Q411.59999999999997 111.3 415.79999999999995 111.3H421.79999999999995V126.89999999999999H409.2Q403.65 126.89999999999999 400.04999999999995 124.19999999999999Q396.45 121.49999999999999 396.45 116.99999999999999V116.85H393.59999999999997Q393.0 118.64999999999999 390.9 121.57499999999999Q388.79999999999995 124.49999999999999 384.29999999999995 126.75Q379.79999999999995 129.0 372.0 129.0ZM375.29999999999995 113.69999999999999Q383.25 113.69999999999999 388.275 109.27499999999999Q393.29999999999995 104.85 393.29999999999995 97.5V96.0H374.25Q369.0 96.0 366.0 98.25Q363.0 100.5 363.0 104.55Q363.0 108.6 366.15 111.14999999999999Q369.29999999999995 113.69999999999999 375.29999999999995 113.69999999999999Z M429.59999999999997 126.89999999999999V21.89999999999999H448.49999999999994V126.89999999999999Z M497.3999999999999 129.0Q486.29999999999995 129.0 477.82499999999993 124.275Q469.34999999999997 119.55 464.62499999999994 110.925Q459.8999999999999 102.3 459.8999999999999 90.6V88.79999999999998Q459.8999999999999 77.1 464.54999999999995 68.475Q469.19999999999993 59.849999999999994 477.5999999999999 55.12499999999999Q485.99999999999994 50.39999999999999 497.09999999999997 50.39999999999999Q508.04999999999995 50.39999999999999 516.15 55.27499999999999Q524.25 60.14999999999999 528.75 68.77499999999999Q533.25 77.39999999999999 533.25 88.79999999999998V95.25H479.09999999999997Q479.3999999999999 102.89999999999999 484.79999999999995 107.69999999999999Q490.19999999999993 112.5 497.99999999999994 112.5Q505.94999999999993 112.5 509.69999999999993 109.05Q513.4499999999999 105.6 515.4 101.39999999999999L530.8499999999999 109.5Q528.75 113.39999999999999 524.775 117.975Q520.8 122.55 514.1999999999999 125.775Q507.59999999999997 129.0 497.3999999999999 129.0ZM479.24999999999994 81.14999999999999H514.05Q513.4499999999999 74.69999999999999 508.87499999999994 70.79999999999998Q504.29999999999995 66.89999999999999 496.94999999999993 66.89999999999999Q489.29999999999995 66.89999999999999 484.79999999999995 70.79999999999998Q480.29999999999995 74.69999999999999 479.24999999999994 81.14999999999999Z"/></g></svg>`;

const MENU = [
  [R+"index.html","Início","home"],
  [R+"ofertas.html","Ofertas","ofertas"],
  [R+"ranking.html","Ranking","ranking"],
  [R+"comparador.html","Comparador","comparador"],
  [R+"index.html#celular-ideal","Celular ideal","game"]
];
/* marcas: ficam juntas no botão "Marcas" do menu (POCO é da Xiaomi e abre a página da Xiaomi) */
const BRANDS = [[R+"samsung.html","Samsung","Samsung"],[R+"iphone.html","iPhone","Apple"],[R+"motorola.html","Motorola","Motorola"],[R+"xiaomi.html","Xiaomi","Xiaomi"],[R+"huawei.html","Huawei","Huawei"]];
const MENU_NOVO = ["ofertas","game"];
/* só na prévia do Claude (artifact): página com os artigos agendados. Nunca vai para o GitHub. */
if(window.MQ_DATA && MQ_DATA.preview) MENU.push([R+"agendados.html","Agendados","agendados"]);
/* game "Celular ideal": lançado em 27/11/2026 */
const GAME_ON = true;
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const brl = n => "R$ " + Math.round(n).toLocaleString("pt-BR");
const MESES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const dataBR = iso => { const [y,m,d] = iso.slice(0,10).split("-"); return `${+d} ${MESES[+m-1]} ${y}`; };
/* "2026-11-17T21:05" -> "17/11 às 21h05"; só a data -> "17/11" */
const dataHora = iso => { if(!iso) return ""; const [d,t] = iso.split("T"); const [y,m,dd] = d.split("-"); const dm = `${dd}/${m}`;
  if(!t) return dm; const [h,mi] = t.split(":"); return `${dm} às ${+h}h${mi!=="00"?mi:""}`; };
/* quando um artigo bloqueado será lançado: "amanhã", "hoje" ou "em 20/11" */
function quandoLanca(pub){
  const agora = new Date(), alvo = new Date(pub + ":00-03:00");
  const dia = x => x.toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"});
  if(alvo < agora && dia(alvo)!==dia(agora)) return "em breve";
  if(dia(alvo)===dia(agora)) return "hoje";
  if(dia(alvo)===dia(new Date(agora.getTime()+864e5))) return "amanhã";
  const [y,m,d] = pub.slice(0,10).split("-"); return `em ${d}/${m}`;
}

/* ---------- ícones e "salvos" ---------- */
const ICO = {
  brands:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18h3"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  rank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21V11M12 21V4M16 21v-7M4 21h16"/></svg>',
  cmp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/></svg>',
  save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>'
};
const SAVED_KEY = "bs-saved";
const getSaved = () => { try{ return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"); }catch(e){ return []; } };
const isSaved = id => getSaved().includes(id);
function toggleSaved(id){
  let s = getSaved();
  s = s.includes(id) ? s.filter(x=>x!==id) : [id, ...s];
  try{ localStorage.setItem(SAVED_KEY, JSON.stringify(s)); }catch(e){}
  document.querySelectorAll(`[data-save="${id}"]`).forEach(b=>{ b.setAttribute("aria-pressed", s.includes(id)); b.setAttribute("aria-label", s.includes(id) ? "Remover dos salvos" : "Salvar para ler depois"); });
  const badge = document.querySelector(".dock .count"); if(badge){ badge.textContent = s.length || ""; badge.hidden = !s.length; }
  toast(s.includes(id) ? "Salvo para ler depois" : "Removido dos salvos");
  return s.includes(id);
}
const saveBtn = id => `<button type="button" class="ibtn save" data-save="${id}" aria-pressed="${isSaved(id)}" aria-label="${isSaved(id)?"Remover dos salvos":"Salvar para ler depois"}">${ICO.save}</button>`;
const shareBtn = (url, title) => `<button type="button" class="ibtn share" data-share="${esc(url)}" data-title="${esc(title)}" aria-label="Compartilhar">${ICO.share}</button>`;
function toast(msg){
  let t = document.querySelector(".toast");
  if(!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("on"), 1800);
}
document.addEventListener("click", async e=>{
  const sv = e.target.closest("[data-save]");
  if(sv){ e.preventDefault(); e.stopPropagation(); toggleSaved(sv.dataset.save); return; }
  const sh = e.target.closest("[data-share]");
  if(sh){
    e.preventDefault(); e.stopPropagation();
    const url = new URL(sh.dataset.share, location.href).href;
    if(navigator.share){ try{ await navigator.share({title: sh.dataset.title, url}); }catch(err){} }
    else { try{ await navigator.clipboard.writeText(url); toast("Link copiado"); }catch(err){ toast("Não deu para copiar o link"); } }
  }
}, true);

/* entrada suave dos cards quando aparecem na tela */
function reveal(root){
  if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const els = (root||document).querySelectorAll(".card, .row, .pod, .rank-row, .box, .hero, .cover");
  const io = new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }), {rootMargin:"0px 0px -40px 0px"});
  els.forEach(el=>{ el.classList.add("rv"); io.observe(el); });
}

/* ---------- cabeçalho ---------- */
const ICO_LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const ICO_SOL = '<svg class="i-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const ICO_LUA = '<svg class="i-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
/* "Modelos mais buscados": 2 topos de linha, 2 intermediários, 2 de entrada. Revisar de tempos em tempos. */
const MAIS_BUSCADOS = ["iphone-17","galaxy-s26-ultra","moto-g-max","galaxy-a57","galaxy-a17-5g","galaxy-a07"];
const modeloURL = p => `${R}${BRAND_PAGE[p.marca] || "index.html"}?modelo=${p.id}`;
const semAcento = t => String(t).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();

function header(current){
  const el = document.getElementById("site-header");
  if(!el) return;
  el.className = "hdr";
  const home = current === "home";
  document.documentElement.classList.toggle("home", home);
  const v2 = ["home","artigo","Samsung","Apple","Motorola","Xiaomi","Huawei","ofertas","ranking","comparador"].includes(current) || /[?&]v2\b/.test(location.search);   /* visual novo: início, artigos e marcas; ranking e comparador ainda no visual antigo */
  document.documentElement.classList.toggle("v2", v2);
  const links = MENU.filter(([,,k])=>k!=="home");
  el.innerHTML = `<div class="hdr-bar">
      <a class="hdr-brand" href="${R}index.html" aria-label="Bugsale, página inicial">${LOCKUP}</a>
      <nav class="hdr-nav" aria-label="Seções">${links.map(([href,label,key])=>`<a href="${href}" class="${key===current?"on":""}">${label}${MENU_NOVO.includes(key)?'<span class="m-novo">novo</span>':""}</a>${key==="ofertas"?`<button type="button" class="hdr-mk${BRANDS.some(b=>b[2]===current)?" on":""}" aria-expanded="false" aria-controls="marcasP">Marcas<i aria-hidden="true">▾</i></button>`:""}`).join("")}</nav>
      <div class="hdr-tools">
        <button type="button" class="hdr-ico hdr-lupa" aria-label="Buscar modelo" aria-expanded="false" aria-controls="busca">${ICO_LUPA}</button>
        <button type="button" class="hdr-ico hdr-tema" aria-label="Alternar modo claro e escuro">${ICO_SOL}${ICO_LUA}</button>
        <button type="button" class="hdr-ico hdr-menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="menuM"><span></span><span></span><span></span></button>
      </div>
    </div>
    <nav class="menu-m" id="menuM" aria-label="Menu" hidden>${links.map(([href,label,key])=>`<a href="${href}" class="${key===current?"on":""}">${label}${MENU_NOVO.includes(key)?'<span class="m-novo">novo</span>':""}<span aria-hidden="true">→</span></a>${key==="ofertas"?`<details class="m-marcas"${BRANDS.some(b=>b[2]===current)?" open":""}><summary>Marcas<span aria-hidden="true">▾</span></summary>${BRANDS.map(([h,l,k])=>`<a href="${h}" class="${k===current?"on":""}">${l}<span aria-hidden="true">→</span></a>`).join("")}</details>`:""}`).join("")}</nav>
    <div class="busca marcas-p" id="marcasP" hidden><div class="busca-in"><p class="busca-t">Escolha a marca</p><div class="mk-grid">${marcasCards()}</div></div></div>
    <div class="busca" id="busca" hidden>
      <div class="busca-in">
        <label class="busca-campo">${ICO_LUPA}<input type="search" placeholder="Buscar modelo de celular" aria-label="Buscar modelo de celular" autocomplete="off"><button type="button" class="busca-limpa" aria-label="Limpar" hidden>×</button></label>
        <div class="busca-res"></div>
      </div>
    </div>
    <div class="busca-fundo" hidden></div>`;
  /* modo claro / escuro */
  el.querySelector(".hdr-tema").addEventListener("click", ()=>{
    const t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    salvaTema(t === temaSistema() ? null : t);   /* igual ao navegador = volta para o automático */
  });
  /* o modo escolhido segue a pessoa de página em página (também onde o navegador não guarda a escolha) */

  document.addEventListener("click", e=>{ const a = e.target.closest && e.target.closest("a[href]"); if(a){ const h = comTema(a.getAttribute("href")); if(h) a.setAttribute("href", h); } }, true);
  /* menu sanduíche (celular) */
  const bMenu = el.querySelector(".hdr-menu"), menuM = el.querySelector(".menu-m");
  const abreMenu = on => { menuM.hidden = !on; bMenu.setAttribute("aria-expanded", on); bMenu.setAttribute("aria-label", on ? "Fechar menu" : "Abrir menu"); document.documentElement.classList.toggle("menu-on", on); };
  bMenu.addEventListener("click", e=>{ e.stopPropagation(); if(!painel.hidden) abre(false); abreMenu(menuM.hidden); });
  document.addEventListener("click", e=>{ if(!menuM.hidden && !menuM.contains(e.target)) abreMenu(false); });
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !menuM.hidden){ abreMenu(false); bMenu.focus(); } });
  /* busca */
  const lupa = el.querySelector(".hdr-lupa"), painel = el.querySelector("#busca"), fundo = el.querySelector(".busca-fundo");
  const input = painel.querySelector("input"), res = painel.querySelector(".busca-res"), limpa = painel.querySelector(".busca-limpa");
  const item = p => `<a href="${modeloURL(p)}"><span aria-hidden="true">→</span>${esc(p.full)}</a>`;
  const desenha = () => {
    const q = semAcento(input.value.trim());
    limpa.hidden = !q;
    if(!q){ res.innerHTML = `<p class="busca-t">Modelos mais buscados</p>${MAIS_BUSCADOS.map(P).filter(Boolean).map(item).join("")}`; return; }
    const achou = Object.values(MQ_DATA.phones).filter(p=>semAcento(p.full).includes(q)).slice(0,8);
    res.innerHTML = achou.length ? `<p class="busca-t">Modelos</p>${achou.map(item).join("")}` : `<p class="busca-t">Nenhum modelo encontrado para “${esc(input.value)}”.</p>`;
  };
  const abre = on => { painel.hidden = !on; fundo.hidden = !on; lupa.setAttribute("aria-expanded", on); document.documentElement.classList.toggle("busca-on", on); if(on){ desenha(); setTimeout(()=>input.focus(), 30); } };
  lupa.addEventListener("click", ()=>{ abreMenu(false); abre(painel.hidden); });
  fundo.addEventListener("click", ()=>abre(false));
  input.addEventListener("input", desenha);
  limpa.addEventListener("click", ()=>{ input.value=""; desenha(); input.focus(); });
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !painel.hidden){ abre(false); lupa.focus(); } });
  /* painel "Marcas": mesmo esquema da busca (painel abaixo do menu e o resto desfocado) */
  const bMk = el.querySelector(".hdr-mk"), pMk = el.querySelector(".marcas-p");
  const abreMk = on => { pMk.hidden = !on; fundo.hidden = !on && painel.hidden; if(bMk) bMk.setAttribute("aria-expanded", on); document.documentElement.classList.toggle("busca-on", on || !painel.hidden); };
  if(bMk){
    bMk.addEventListener("click", e=>{ e.stopPropagation(); if(!painel.hidden) abre(false); abreMk(pMk.hidden); });
    lupa.addEventListener("click", ()=>{ if(!pMk.hidden) abreMk(false); }, true);
    fundo.addEventListener("click", ()=>abreMk(false));
    document.addEventListener("click", e=>{ if(!pMk.hidden && !pMk.contains(e.target)) abreMk(false); });
    document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !pMk.hidden){ abreMk(false); bMk.focus(); } });
  }
  /* barra inferior do celular (sem mudanças) */
  if(!v2 && !document.querySelector(".dock")){
    const isBrand = BRANDS.some(b=>b[2]===current);
    const brands = BRANDS;
    const dock = document.createElement("nav");
    dock.className = "dock"; dock.setAttribute("aria-label","Menu");
    dock.innerHTML = `
      <a href="${R}index.html" class="${current==="home"?"on":""}">${ICO.home}<span>Início</span></a>
      <button type="button" class="dock-brands${isBrand?" on":""}" aria-expanded="false" aria-controls="dock-sheet">${ICO.brands}<span>Marcas</span></button>
      <a href="${R}ranking.html" class="${current==="ranking"?"on":""}">${ICO.rank}<span>Ranking</span></a>
      <a href="${R}comparador.html" class="${current==="comparador"?"on":""}">${ICO.cmp}<span>Comparar</span></a>
      <div class="dock-sheet" id="dock-sheet" hidden>${brands.map(([h,l,k])=>`<a href="${h}" class="${k===current?"on":""}">${l}<span aria-hidden="true">→</span></a>`).join("")}</div>`;
    document.body.appendChild(dock);
    const bb = dock.querySelector(".dock-brands"), sheet = dock.querySelector(".dock-sheet");
    const setSheet = open => { sheet.hidden = !open; bb.setAttribute("aria-expanded", open); dock.classList.toggle("sheet-open", open); };
    bb.addEventListener("click", e=>{ e.stopPropagation(); setSheet(sheet.hidden); });
    document.addEventListener("click", e=>{ if(!sheet.hidden && !dock.contains(e.target)) setSheet(false); });
    document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !sheet.hidden){ setSheet(false); bb.focus(); } });
  }
  gameInicia();
}

function footer(){
  const el = document.getElementById("site-footer");
  if(!el) return;
  el.className = "ftr";
  el.innerHTML = `<div class="ftr-in">
      <div class="ftr-cols">
        <div><a class="hdr-brand" href="${R}index.html" aria-label="Bugsale, página inicial">${LOCKUP}</a>
          <p>Reviews, comparativos e o preço justo de celulares e produtos para casa. O preço que parece bug, checado com histórico.</p></div>
        <div><h5>Seções</h5>${MENU.filter(([,,k])=>k!=="home").concat(BRANDS).map(([h,l])=>`<a href="${h}">${l}</a>`).join("")}</div>
        <div><h5>Bugsale</h5><a href="${R}sobre.html">Sobre e como avaliamos</a><a href="${R}privacidade.html">Política de privacidade</a></div>
        <div><h5>Redes sociais</h5><a href="https://www.instagram.com/bugsale.br/" target="_blank" rel="noopener">Instagram</a></div>
      </div>
    </div>
    <div class="ftr-fine">Preços médios e fichas técnicas atualizados semanalmente a partir de Oficina da Net, Tecnoblog, Buscapé e GSMArena. Preços mudam todo dia. Fotos: divulgação das marcas.</div>`;
}
const GRUPO = "https://chat.whatsapp.com/Bvj5qZL97Ui5iRBZTvxvzY";

/* ---------- artigos ---------- */
const P = id => MQ_DATA.phones[id];
function offBadge(p){
  if(!p.precoN) return "";
  const pct = Math.round((1 - p.atualN/p.precoN)*100);
  return pct > 0 ? `<span class="off${pct>=40?" hot":""}">-${pct}%</span>` : "";
}
const artURL = a => `${R}artigos/${a.id || a.phone}/${window.MQ_DIRINDEX || ""}`;
function readLink(a){ return `<a class="btn primary" href="${artURL(a)}">Leia o artigo →</a>`; }
const byline = a => `<span class="avatar">${LOGO_SQ}</span> Equipe Bugsale · <time datetime="${a.data}">${dataBR(a.data)}</time>`;
/* o celular do artigo, com a capa própria do artigo no lugar da foto quando houver */
const PA = (a, inteira) => !a.capa ? P(a.phone) : Object.assign({}, P(a.phone), {capa:true, foto: inteira || !a.capa.card ? a.capa : Object.assign({}, a.capa, {src:a.capa.card, sm:a.capa.cardSm})});
const kicker = a => `<span class="kicker">${esc(a.cat)} · <span class="brandtag">${esc(a.tag || P(a.phone).marcaMenu)}</span></span>`;

function heroHTML(a){
  const p = PA(a);
  const bg = p.foto ? `<img src="${R}${p.foto.sm}" alt="" aria-hidden="true" style="object-position:${p.foto.pos}">` : "";
  return `<article class="hero feature v3 ${vcls(p)}">
    <div class="hero-bg" aria-hidden="true">${bg}</div>
    <a class="feature-link" href="${artURL(a)}" aria-label="${esc(a.titulo)}"></a>
    <div class="art ${vcls(p)}">${visual(p)}${p.foto ? "" : `<span class="watermark">${brl(p.atualN).replace("R$ ","")}</span>`}</div>
    <div class="hero-blur" aria-hidden="true"></div>
    <div class="hero-top" aria-hidden="true"></div>
    <div class="feature-body">
      ${kicker(a)}
      <h1><a href="${artURL(a)}">${esc(a.titulo)}</a></h1>
      <p class="dek">${esc(a.dek)}</p>
      <div class="actions"><a class="btn primary" href="${artURL(a)}">Ler artigo →</a><a class="btn scroll-btn" href="#mais">Role para ver mais <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></a></div>
    </div>
  </article>`;
}
/* 3 melhores ofertas da última pesquisa, cada uma com seu link de afiliado (dados em data/celulares.json > ofertas) */
function ofertaHTML(p){
  const o = p.ofertas || {lista:[]};
  const lista = (o.lista || []).slice().sort((x,y)=>x.preco-y.preco);   /* sempre do menor para o maior preço */
  const slots = [0,1,2].map(i=>{
    const x = lista[i];
    if(!x) return `<div class="of-slot vazio"><span class="of-loja">Oferta ${i+1}</span><b class="of-preco">—</b><span class="btn of-btn" aria-disabled="true">Em breve</span></div>`;
    return `<a class="of-slot${i===0?" melhor":""}" href="${esc(x.url)}" target="_blank" rel="sponsored nofollow noopener">
      ${i===0?`<span class="of-tag">Menor preço</span>`:""}
      <span class="of-loja">${esc(x.loja)}</span><b class="of-preco">${brl(x.preco)}</b>
      <span class="btn of-btn${i===0?" primary":""}">Ver oferta ↗</span></a>`;
  }).join("");
  const meta = lista.length ? `Pesquisa em ${o.pesquisa ? dataHora(o.pesquisa) : "—"}` : `Preço médio de referência ≈ ${brl(p.atualN)} · a pesquisa de ofertas sai em breve`;
  return `<section class="ofertas" aria-label="Melhores ofertas">
    <div class="of-head"><span class="of-label">Melhores ofertas encontradas</span><span class="of-meta">${meta}</span></div>
    <div class="of-grid">${slots}</div>
    <small class="of-nota">${lista.length ? "Preços sujeitos a mudança nas lojas." : ""}</small>
  </section>`;
}
/* visual do artigo: foto oficial de uso quando existe; senão, o aparelho num "estúdio" com a cara da Bugsale */
function visual(p, sm){
  if(p.foto) return `<img class="ph" src="${R}${sm ? p.foto.sm : p.foto.src}" alt="${esc(p.capa ? "Montagem de comparativo com o " + p.full : p.full + " em uso")}" style="object-position:${p.foto.pos}" loading="lazy">`;
  return `<span class="ghost">${esc(p.nome)}</span><span class="floor"></span><img class="cut" src="${R}${p.cut}" alt="${esc(p.full)}" width="160" height="212" loading="lazy">`;
}
const vcls = p => p.foto ? "is-photo" : "is-studio";
/* camada de fundo desfocada: a própria imagem do artigo, que emenda a imagem com o texto */
const blurBG = p => `<span class="bs-bg" aria-hidden="true">${p.foto ? `<img src="${R}${p.foto.sm}" alt="" loading="lazy" style="object-position:${p.foto.pos}">` : `<img class="c" src="${R}${p.cut}" alt="" loading="lazy">`}</span>`;
function cardHTML(a){
  const p = PA(a);
  return `<a class="card blurred ${vcls(p)}" href="${artURL(a)}">${blurBG(p)}
    <div class="thumb ${vcls(p)}">${visual(p, true)}${p.foto ? "" : `<span class="watermark">${brl(p.atualN).replace("R$ ","")}</span>`}<span class="chip glass">≈ ${brl(p.atualN)} ${offBadge(p)}</span></div>
    <span class="card-blur" aria-hidden="true"></span>
    <div class="card-body">
      ${kicker(a)}
      <h3>${esc(a.titulo)}</h3>
      <span class="read-chip">Ler artigo ${ICO.arrow}</span>
    </div>
  </a>`;
}
/* card de artigo agendado (lançamento): preto e branco, sem link; o toque faz o chip da data brilhar */
function lockedCardHTML(a){
  const p = PA(a), q = quandoLanca(a.pub);
  const prev = (MQ_DATA.preview && !a.chamada) ? `<a class="prev-link" href="${artURL(a)}">Abrir prévia (só no preview)</a>` : "";
  return `<div class="card blurred locked ${vcls(p)}" role="group" aria-label="${esc(a.titulo)}: será lançado ${q}" tabindex="0">${blurBG(p)}
    <div class="thumb ${vcls(p)}">${visual(p, true)}${prev}</div>
    <span class="card-blur" aria-hidden="true"></span>
    <div class="card-body">
      ${kicker(a)}
      <h3>${esc(a.titulo)}</h3>
      <span class="read-chip lock-chip">Será lançado ${q}</span>
    </div>
  </div>`;
}
function rowHTML(a){
  const p = PA(a);
  return `<a class="row blurred tl ${vcls(p)}" href="${artURL(a)}">${blurBG(p)}
    <div class="thumb ${vcls(p)}">${visual(p, true)}</div>
    <div class="row-txt"><h3>${esc(a.titulo)}</h3><p class="meta">${esc(a.dek)}</p></div>
    <span class="more">Leia mais →</span>
  </a>`;
}

const BRAND_PAGE = {Samsung:"samsung.html", Apple:"iphone.html", Motorola:"motorola.html", Xiaomi:"xiaomi.html", Huawei:"huawei.html"};
/* cards do painel "Marcas" */
function marcasCards(){
  const ph = Object.values((window.MQ_DATA||{}).phones||{});
  const grupos = [["Samsung","Samsung","samsung.html",p=>p.marca==="Samsung"],["iPhone","Apple","iphone.html",p=>p.marca==="Apple"],["Motorola","Motorola","motorola.html",p=>p.marca==="Motorola"],
    ["Xiaomi","Xiaomi","xiaomi.html",p=>p.marca==="Xiaomi" && !/^poco/.test(p.id)],["POCO","Xiaomi","xiaomi.html",p=>/^poco/.test(p.id)],["Huawei","Huawei","huawei.html",p=>p.marca==="Huawei"]];
  return grupos.map(([nome,,pg,f])=>{ const l = ph.filter(f).sort((a,b)=>(b.precoN||b.atualN||0)-(a.precoN||a.atualN||0)); if(!l.length) return "";
    return `<div class="mk-card"><a class="mk-nome" href="${R}${pg}">${nome}</a><small>${l.length} ${l.length===1?"modelo":"modelos"}</small>${l.slice(0,3).map(p=>`<a href="${R}${pg}?modelo=${p.id}"><span aria-hidden="true">→</span>${esc(p.nome)}</a>`).join("")}<a class="mk-todos" href="${R}${pg}">Ver todos</a></div>`; }).join("");
}
function dropsHTML(list, n=5){
  const top = list.map(id=>[id,P(id)]).filter(([,p])=>p.precoN)
    .map(([id,p])=>({id, p, pct:Math.round((1-p.atualN/p.precoN)*100)}))
    .sort((a,b)=>b.pct-a.pct).slice(0,n);
  const item = ({id,p,pct}) => {
    const pg = BRAND_PAGE[p.marca];
    const inner = `<span class="dr-img"><img src="${R}${p.cut}" alt="" loading="lazy"></span><div><b>${esc(p.full)}</b><span>≈ ${brl(p.atualN)} · lançou a ${brl(p.precoN)}</span></div><span class="off${pct>=40?" hot":""}">-${pct}%</span>`;
    return `<li>${pg ? `<a href="${R}${pg}${window.MQ_DIRINDEX?"":""}?modelo=${id}">${inner}</a>` : `<div class="dr-nolink">${inner}</div>`}</li>`;
  };
  return `<div class="box drops-box"><h4>Maiores quedas de preço</h4><ol class="drops${n>5?" two":""}">${top.map(item).join("")}</ol></div>`;
}
const communityHTML = `<div class="box community"><h4>Promoções todo dia</h4><p>Entre na comunidade da Bugsale no WhatsApp e receba só as ofertas que passaram no nosso filtro de preço.</p><a class="btn" href="https://chat.whatsapp.com/Bvj5qZL97Ui5iRBZTvxvzY" target="_blank" rel="noopener">Entre no grupo de ofertas de celulares</a></div>`;

/* página: lista de artigos (home = todas as marcas; página de marca = só aquela) */
const porData = (a,b) => (b.pub||b.data).localeCompare(a.pub||a.data);
const publicados = () => MQ_DATA.articles.filter(a=>!a.locked);

/* ================= tela inicial (visual novo, minimalista, claro e escuro) ================= */
const PERFIL_CURTO = {
  "razr-70-ultra":"Para quem quer um dobrável de bolso com tela externa útil.",
  "galaxy-s26-ultra":"Para quem fotografa muito e quer zoom de verdade.",
  "iphone-16":"Para quem vem de um iPhone antigo e quer gastar menos.",
  "moto-g86":"Para quem quer resistência e bateria para o dia todo.",
  "galaxy-a57":"Para quem quer um Samsung bonito com anos de atualização.",
  "iphone-17":"Para quem quer tela de 120 Hz e um iPhone para muitos anos.",
  "galaxy-s26":"Para quem quer um topo de linha compacto e duradouro.",
  "moto-g-max":"Para quem quer câmera de 200 MP gastando pouco.",
  "poco-x8-pro":"Para quem joga e quer bateria enorme sem pagar preço de topo."
};
const tag2 = a => `<span class="tg"><span>${esc(a.cat)}</span><b>${esc(a.tag || P(a.phone).marcaMenu)}</b></span>`;
function img2(p, grande){
  if(p.foto && grande && p.foto.card) return `<picture><source media="(max-width:760px)" srcset="${R}${p.foto.card}"><img src="${R}${p.foto.src}" alt="${esc(p.capa ? "Montagem de comparativo com o " + p.full : p.full + " em uso")}" style="object-position:${p.foto.pos}" loading="lazy"></picture>`;
  if(p.foto) return `<img src="${R}${grande ? p.foto.src : p.foto.sm}" alt="${esc(p.capa ? "Montagem de comparativo com o " + p.full : p.full + " em uso")}" style="object-position:${p.foto.pos}" loading="lazy">`;
  return `<span class="studio"><img src="${R}${p.cut}" alt="${esc(p.full)}" loading="lazy"></span>`;
}
const prevOK = a => !!(MQ_DATA.preview && a.locked && !a.chamada);
function bloqueado2(a){ if(prevOK(a)) return " prevok"; return a.locked ? ` locked" role="group" tabindex="0" aria-label="${esc(a.titulo)}: será lançado ${quandoLanca(a.pub)}` : ""; }
function chip2(a){ if(prevOK(a)) return `<span class="chip2 chip-prev">Prévia · sai ${quandoLanca(a.pub)}</span>`; return a.locked ? `<span class="chip2">Será lançado ${quandoLanca(a.pub)}</span>` : ""; }
function heroHTML2(a){
  const p = PA(a, true);
  return `<a class="h-hero" href="${artURL(a)}"><span class="h-img">${img2(p, true)}</span>
    <span class="h-txt">${tag2(a)}<span class="h-tit">${esc(a.titulo)}</span><span class="h-dek">${esc(a.dek)}</span></span></a>`;
}
function ladoHTML2(a){
  const p = PA(a), abre = !a.locked || prevOK(a), tagN = abre ? "a" : "div", href = abre ? ` href="${artURL(a)}"` : "";
  const prev = "";
  return `<${tagN} class="h-lado${bloqueado2(a)}"${href}><span class="h-img">${img2(p)}${prev}</span>
    <span class="h-txt">${tag2(a)}<span class="h-tit">${esc(a.titulo)}</span>${chip2(a)}</span></${tagN}>`;
}
function recenteHTML2(a){
  const p = PA(a), abre = !a.locked || prevOK(a), tagN = abre ? "a" : "div", href = abre ? ` href="${artURL(a)}"` : "";
  const prev = "";
  return `<${tagN} class="h-card${bloqueado2(a)}"${href}><span class="h-img">${img2(p)}${prev}</span>
    ${tag2(a)}<span class="h-tit">${esc(a.titulo)}</span><span class="h-dek">${esc(a.dek)}</span>${chip2(a)}</${tagN}>`;
}
/* ofertas escolhidas a dedo para a home (celular, loja); se faltar alguma, completa com as melhores automáticas */
const OFERTAS_HOME = [["razr-70-ultra","Magalu"],["iphone-17","Amazon"],["moto-g-max","Amazon"]];
function melhoresOfertas(n){
  const C = Object.values(MQ_DATA.phones).filter(p=>p.ofertas && p.ofertas.lista && p.ofertas.lista.length);
  const fixas = OFERTAS_HOME.map(([id,loja])=>{ const p = MQ_DATA.phones[id] || C.find(x=>x.id===id); const o = p && p.ofertas && (p.ofertas.lista||[]).find(x=>x.loja===loja); return o ? {p, o} : null; }).filter(Boolean).slice(0,n);
  if(fixas.length >= n) return fixas;
  const bomDe = p => { const a = MQ_DATA.articles.find(x=>x.phone===p.id && x.alvo); return (a && a.alvo.bom) || alvoAuto(p).bom; };
  return C.map(p=>{ const o = p.ofertas.lista.slice().sort((x,y)=>x.preco-y.preco)[0]; return {p, o, r:o.preco/bomDe(p)}; })
          .filter(x=>!fixas.some(f=>f.p.id===x.p.id)).sort((x,y)=>x.r-y.r).slice(0,n-fixas.length).reduce((a,x)=>a.concat(x), fixas);
}
/* contador de visitas: marca cliques em ofertas (loja e modelo) para o relatório semanal */
const trk = (o, p, onde) => o ? ` data-umami-event="clique-oferta" data-umami-event-loja="${esc(o.loja)}" data-umami-event-modelo="${esc(p.nome||p.full||p.id)}" data-umami-event-onde="${onde}"` : "";
const trkGame = (r, res) => { try{ if(window.umami) umami.track("game-resultado", {match:res.match.c.nome, orcamento:+r.orcamento>=99999 ? "sem limite" : String(r.orcamento)}); }catch(e){} };
/* versão exata de uma oferta: "8 GB RAM · 128 GB" */
const versaoTxt = o => [o && o.ram ? o.ram + " GB RAM" : null, o && o.gb ? (o.gb>=1000 ? o.gb/1000 + " TB" : o.gb + " GB") : null].filter(Boolean).join(" · ");
/* card vertical de oferta (estilo loja): foto, loja, selo de queda desde o lançamento, preço e botão */
function ofertaCard2({p}){
  /* sempre a loja com o menor preço do dia */
  const o = (p.ofertas.lista||[]).slice().sort((x,y)=>x.preco-y.preco)[0];
  const cid = (p.catImg||"").replace(/^.*\/|\.webp$/g,""), c = CAT().find(x=>x.id===cid);
  const lanc = (c && lancPreco(c)) || p.precoN || null, queda = lanc && lanc > o.preco ? Math.round((1 - o.preco/lanc)*100) : 0;
  return `<a class="o3"${trk(o,p,"home")} href="${esc(o.url)}" target="_blank" rel="sponsored nofollow noopener">
    <span class="o3-img">${p.catImg ? `<img src="${R}${p.catImg}" alt="" loading="lazy">` : img2(p)}<span class="o3-loja">${esc(o.loja)}</span>${queda>=10 ? `<span class="o3-off" title="Em relação ao preço de lançamento">−${queda}%</span>` : ""}</span>
    <span class="o3-txt"><b>${esc(p.full)}</b>${versaoTxt(o) ? `<small class="o3-v">${esc(versaoTxt(o))}</small>` : ""}<small class="o3-pq">${esc(PERFIL_CURTO[p.id] || "")}</small>
      <span class="o3-preco">${brl(o.preco)}</span>
      <small class="o3-ref">${lanc ? `Lançado a ${brl(lanc)}` : "&nbsp;"}</small></span>
    <span class="o3-btn">Ver ${lojaPrep(o.loja)} ${esc(o.loja)} ↗</span></a>`;
}
function ofertaLinha2({p,o}){
  return `<div class="o2"><span class="o2-img">${img2(p)}</span>
    <div class="o2-txt"><b>${esc(p.full)}</b><span>${esc(PERFIL_CURTO[p.id] || "")}</span><small>${brl(o.preco)} ${lojaPrep(o.loja)} ${esc(o.loja)}${versaoTxt(o) ? ` · ${esc(versaoTxt(o))}` : ""}</small></div>
    <a class="o2-btn"${trk(o,p,"lista")} href="${esc(o.url)}" target="_blank" rel="sponsored nofollow noopener">Ver oferta</a></div>`;
}
/* página inicial: seu match, atalhos, bug do dia e quedas de preço */
function homeTopo(){
  const L = Object.values(MQ_DATA.phones).filter(p=>p.ofertas && p.ofertas.lista && p.ofertas.lista.length).map(p=>{
    const o = p.ofertas.lista.slice().sort((a,b)=>a.preco-b.preco)[0];
    const pct = p.precoN ? Math.round((1 - o.preco/p.precoN)*100) : 0;
    /* "caiu de preço": compara com a melhor oferta de ~7 dias atrás, só se for a MESMA versão (armazenamento e RAM) */
    const w = p.semana, mesma = w && w.gb === o.gb && (!w.ram || !o.ram || w.ram === o.ram);
    return {p, o, pct, queda: mesma && o.preco < w.preco ? Math.round((1 - o.preco/w.preco)*100) : 0, ant: w ? w.preco : null};
  });
  const fotoP = p => p.catImg ? `<img src="${R}${p.catImg}" alt="" loading="lazy">` : p.cut ? `<img src="${R}${p.cut}" alt="" loading="lazy">` : "";
  const vers = o => [o.ram ? o.ram + " GB RAM" : null, o.gb ? (o.gb>=1000 ? o.gb/1000 + " TB" : o.gb + " GB") : null].filter(Boolean).join(" · ");
  const pesq = L.map(x=>x.p.ofertas.pesquisa).filter(Boolean).sort().pop();
  const bug = L.slice().sort((a,b)=>b.pct-a.pct)[0];
  /* ao lado do bug: primeiro quem caiu de preço (mesma versão), depois os maiores descontos do dia */
  const quedas = L.filter(x=>x !== bug && x.queda >= 3).sort((a,b)=>b.queda-a.queda);
  const lado = [...quedas, ...L.filter(x=>x !== bug && !quedas.includes(x)).sort((a,b)=>b.pct-a.pct)].slice(0,3);
  const R_ = R + "ofertas.html";
  const atalhos = [["Até R$ 1.000","?max=1000&ord=menor"],["Até R$ 2.000","?max=2000"],["Melhor câmera","?uso=foto"],["Bateria que dura","?uso=bateria"],["Para jogos","?uso=jogos"],["iPhone","?marca=Apple"]];
  let meu = ""; try{ const g = gLer(); if(g && g.r){ const m = gameCalcula(g.r).match.c, q = catP(m), of = q && q.ofertas && q.ofertas.lista && q.ofertas.lista.length ? Math.min(...q.ofertas.lista.map(o=>o.preco)) : null;
    meu = `<a class="hm-meu" href="${R_}?match"><span class="hm-meu-img">${catImg(m)}</span><span><small>Seu match no game</small><b>${esc(m.nome)}</b></span><span class="hm-meu-p">${of ? "hoje " + brl(of) : "ver parecidos"} →</span></a>`; } }catch(e){}
  return `${meu}<nav class="hm-at" aria-label="Atalhos de ofertas">${atalhos.map(([t,q])=>`<a href="${R_}${q}">${esc(t)}</a>`).join("")}</nav>
  ${bug ? `<section class="hm-dia" aria-label="Preços do dia"><a class="hm-bug"${trk(bug.o, bug.p, "bug-do-dia")} href="${esc(bug.o.url)}" target="_blank" rel="sponsored nofollow noopener">
    <span class="hm-bug-img">${fotoP(bug.p)}</span>
    <span class="hm-bug-txt"><span class="hm-bug-k">🐞 Bug do dia</span><b>${esc(bug.p.full || bug.p.nome)}</b><small>${esc(vers(bug.o))}</small>
      <span class="hm-bug-p"><strong>${brl(bug.o.preco)}</strong>${bug.p.precoN ? `<s>${brl(bug.p.precoN)}</s><em>-${bug.pct}%</em>` : ""}</span><span class="hm-bug-l">${lojaPrep(bug.o.loja)} ${esc(bug.o.loja)}${pesq ? ` · conferido ${dataHora(pesq)}` : ""}</span></span>
    <span class="hm-bug-btn">Ver oferta ↗</span></a>
    <div class="hm-lado"><div class="hm-lado-top"><h2 class="hm-lado-h">Preços do dia</h2><a class="hm-lado-mais" href="${R_}">Ver todas →</a></div>${lado.map(x=>`<a class="hm-cq" href="${R_}#of-${esc(x.p.id)}"><span class="hm-cq-img">${fotoP(x.p)}</span><span class="hm-cq-t"><b>${esc(x.p.nome)}</b><small>${esc(vers(x.o))}</small></span><span class="hm-cq-v"><b>${brl(x.o.preco)}</b>${x.queda ? `<em class="cai">▼ ${x.queda}% <small>desde ${x.p.semana.data.slice(8,10)}/${x.p.semana.data.slice(5,7)}</small></em>` : x.pct >= 10 ? `<em>-${x.pct}% do lançamento</em>` : ""}</span></a>`).join("")}</div></section>` : ""}`;
}
/* ================= tela inicial nova: ofertas primeiro, análises como complemento ================= */
/* cor do corpo de cada aparelho (a foto usada nos cards): o fundo da imagem segue essa cor, em tom claro */
const TONS = {azul:"#E2ECFA", verde:"#E4EFDC", menta:"#DFF1F0", roxo:"#ECE6FA", rosa:"#FAE4EC", bege:"#F4ECDF", gelo:"#E9ECF0", vermelho:"#F8E1E1", grafite:"#E4E5E8"};
const TONS_FORTES = {azul:"#24448A", verde:"#24533A", menta:"#1E5F5C", roxo:"#4B3E8A", rosa:"#8A3558", bege:"#6E5734", gelo:"#3A4458", vermelho:"#7E1F2B", grafite:"#2B2D33"};
const COR_AP = {"galaxy-a07":"verde","galaxy-a17-5g":"azul","galaxy-a57":"gelo","galaxy-s26":"gelo","galaxy-s26-ultra":"roxo","iphone-15":"rosa","iphone-16":"azul","iphone-17":"roxo",
  "moto-g86":"vermelho","moto-g-max":"rosa","edge-70":"verde","edge-70-pro":"azul","razr-70-ultra":"roxo","poco-x8-pro":"menta","poco-x8-pro-max":"grafite","razr-flex":"verde",
  "redmi-note-17-pro":"roxo","nova-15-max":"bege","pura-80-pro":"vermelho","mate-80-pro":"menta","mate-xt":"vermelho"};
const tomAp = id => TONS[COR_AP[id]] || TONS.gelo;
const brlC = n => "R$ " + (+n).toLocaleString("pt-BR", {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
const fotoAp = p => `${R}${p.catImg || p.cut || p.img}`;
const ICO_SETA = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
/* card de oferta (tela inicial e página de ofertas) */
function oxCard(x, extra){
  extra = extra || {};
  const lojas = x.lista.map(o=>`<a${trk(o,x.p,"ofertas")} href="${esc(o.url)}" target="_blank" rel="sponsored noopener"><span>${esc(o.loja)}${(o.gb && o.gb!==x.melhor.gb) || (o.ram && x.melhor.ram && o.ram!==x.melhor.ram) ? ` <small class="of-outra">${esc([o.ram ? o.ram + " GB RAM" : null, gbTxt(o.gb)].filter(Boolean).join(" · "))}</small>` : ""}</span><b>${brlC(o.preco)}</b><em>Ver ↗</em></a>`).join("");
  return `<article class="of-card ox" id="of-${x.id}">
    <div class="ox-img" style="background:${tomAp(x.id)}"><img src="${fotoAp(x.p)}" alt="${esc(x.p.full)}" loading="lazy">${x.pct>=10 ? `<span class="ox-pct" title="Em relação ao preço de lançamento">-${x.pct}%</span>` : ""}${extra.selo || (x.minimo ? `<span class="ox-selo">Menor preço já visto</span>` : "")}</div>
    <div class="ox-bd"><h3>${esc(x.p.full)}</h3>
      <div class="of-chips ox-sp">${x.melhor.ram ? `<span>${x.melhor.ram} GB RAM</span>` : ""}${x.melhor.gb ? `<span>${esc(gbTxt(x.melhor.gb))}</span>` : ""}</div>
      ${extra.nota || ""}
      <div class="ox-pr">${brlC(x.melhor.preco)}</div>
      <div class="ox-de">${esc(x.melhor.loja)}${x.p.precoN ? ` · <s>${brl(x.p.precoN)}</s> no lançamento` : ""}</div>${x.lista.length>1 ? `<button type="button" class="of-ver ox-lj" aria-haspopup="dialog">Ver todas as lojas (${x.lista.length})</button>` : ""}
      <div class="of-lojas" hidden>${lojas}</div>
      <div class="ox-bts${PA_ON ? "" : " um"}"><a class="ox-b1"${trk(x.melhor,x.p,extra.onde||"ofertas")} href="${esc(x.melhor.url)}" target="_blank" rel="sponsored noopener">Ver oferta</a>${PA_ON ? `<button type="button" class="ox-b2 of-sino${paTem(x.id) ? " on" : ""}" data-alerta="${x.id}"><span>${paTem(x.id) ? "Alerta ativo" : "Ativar alerta"}</span></button>` : ""}</div>
      <button type="button" class="ox-cmp" data-compare="${x.id}">Comparar</button>
    </div></article>`;
}
/* cliques comuns dos cards novos (tela inicial e ofertas) */
document.addEventListener("click", e=>{
  const v = e.target.closest(".ox .of-ver"); if(v){ e.preventDefault(); ljAbre(v); return; }
  const sino = e.target.closest(".ox .of-sino");
  if(sino){ const x = ofertasLista().find(t=>t.id===sino.dataset.alerta); if(x) paAbre(x, ()=>{ const on = paTem(x.id); sino.classList.toggle("on", on); sino.querySelector("span").textContent = on ? "Alerta ativo" : "Ativar alerta"; }); return; }
  if(e.target.closest("[data-game-res]")){ e.preventDefault(); gameAbre(false); return; }
  if(e.target.closest("[data-lista]")){ e.preventDefault(); listaAbre(); }
});
/* faixa "Seu match no game" (só para quem já jogou) */
function matchFaixa(href){
  try{ const g = gLer(); if(!g || !g.r) return "";
    const m = gameCalcula(g.r).match.c, q = catP(m), of = q && q.ofertas && q.ofertas.lista && q.ofertas.lista.length ? Math.min(...q.ofertas.lista.map(o=>o.preco)) : null;
    return `<a class="mx" href="${href}"><span class="mx-img">${catImg(m)}</span><span class="mx-t"><small>Seu match no game</small><b>${esc(m.nome)}</b></span><span class="mx-p">${of ? `hoje <strong>${brlC(of)}</strong>` : "ver parecidos"} ${ICO_SETA}</span></a>`;
  }catch(e){ return ""; }
}
const conferido = iso => { if(!iso) return ""; const [d,t] = iso.split("T"), [,m,dd] = d.split("-"); return `Conferido em ${dd}/${m}` + (t ? ` às ${+t.slice(0,2)}h${t.slice(3,5)}` : ""); };
/* "Minha lista": aparelhos salvos com alerta, preço de hoje e preço-alvo (fica só neste navegador) */
function listaAbre(){
  document.querySelectorAll(".ml-fundo").forEach(n=>n.remove());
  const todos = ofertasLista(), a = paLer(), ids = Object.keys(a);
  const linhas = ids.map(id=>{ const x = todos.find(t=>t.id===id), p = x ? x.p : P(id); if(!p) return "";
    const hoje = x ? x.melhor.preco : null, alvo = a[id].valor, chegou = hoje && hoje <= alvo;
    return `<div class="ml-i"><span class="ml-img"><img src="${fotoAp(p)}" alt=""></span><span class="ml-t"><b>${esc(p.full || p.nome)}</b><small>Alvo: <strong>${brl(alvo)}</strong> · Hoje: ${hoje ? brlC(hoje) : "sem oferta"}</small>${chegou ? `<em>Chegou no seu preço!</em>` : ""}</span>
      <span class="ml-a">${x ? `<a class="ox-b1" href="${esc(x.melhor.url)}" target="_blank" rel="sponsored noopener">Ver</a>` : ""}<button type="button" class="ml-rm" data-rm="${id}" aria-label="Tirar da lista">×</button></span></div>`; }).join("");
  const f = document.createElement("div"); f.className = "ml-fundo";
  f.innerHTML = `<div class="ml" role="dialog" aria-modal="true" aria-labelledby="mlT"><button type="button" class="pa-x" aria-label="Fechar">×</button><b class="ml-h" id="mlT">Minha lista</b>
    <p class="ml-s">Os celulares que você salvou e o preço que quer pagar. A lista fica guardada neste navegador.</p>
    ${linhas || `<div class="ml-vazio">Você ainda não salvou nenhum celular. Nas ofertas, toque em <b>Ativar alerta</b> e escolha o preço que quer pagar. A gente avisa quando chegar lá.</div>`}
    <a class="ml-go" href="${R}ofertas.html">Ver ofertas ${ICO_SETA}</a></div>`;
  document.body.appendChild(f); document.documentElement.classList.add("ml-on");
  const fecha = () => { f.remove(); document.documentElement.classList.remove("ml-on"); document.removeEventListener("keydown", tecla); };
  const tecla = e => { if(e.key==="Escape") fecha(); };
  document.addEventListener("keydown", tecla);
  f.addEventListener("click", async e=>{
    if(e.target===f || e.target.closest(".pa-x")) return fecha();
    const rm = e.target.closest("[data-rm]");
    if(rm){ const v = paLer(); delete v[rm.dataset.rm]; paGrava(v); const os = await paOS(); if(os) paTag(os, rm.dataset.rm, null); fecha(); listaAbre(); }
  });
  f.querySelector(".pa-x").focus();
}
function renderHome(){
  const main = document.getElementById("content");
  const R_ = R + "ofertas.html";
  const todos = ofertasLista();
  const pesq = todos.map(x=>(x.p.ofertas||{}).pesquisa).filter(Boolean).sort().pop();
  /* bug do dia: o maior desconto do dia; ao lado, primeiro quem caiu de preço (mesma versão), depois os maiores descontos */
  const L = todos.map(x=>{ const w = x.p.semana, o = x.melhor, mesma = w && w.gb === o.gb && (!w.ram || !o.ram || w.ram === o.ram);
    return Object.assign({}, x, {queda: mesma && o.preco < w.preco ? Math.round((1 - o.preco/w.preco)*100) : 0}); });
  const bug = L.slice().sort((a,b)=>b.pct-a.pct)[0];
  const quedas = L.filter(x=>x !== bug && x.queda >= 3).sort((a,b)=>b.queda-a.queda);
  const lado = [...quedas, ...L.filter(x=>x !== bug && !quedas.includes(x)).sort((a,b)=>b.pct-a.pct)].slice(0,3);
  const mais = L.filter(x=>x !== bug && !lado.includes(x)).sort((a,b)=>b.pct-a.pct).slice(0,6);
  const arts = publicados().sort(porData), ult = arts[0];
  const forte = TONS_FORTES[COR_AP[bug && bug.id]] || TONS_FORTES.grafite;
  const slides = [];
  if(bug) slides.push(["Bug do dia", `<a class="hx-bug hb-i" href="${R_}#of-${bug.id}" style="--c:${forte}">
      <span class="hx-bug-tx"><span class="hx-k">Bug do dia</span><b class="hx-bug-n">${esc(bug.p.full)}</b><span class="hx-bug-v">${esc(bug.versao)}</span>
      ${bug.p.precoN ? `<s class="hx-bug-de">${brl(bug.p.precoN)} no lançamento</s>` : ""}<strong class="hx-bug-p">${brlC(bug.melhor.preco)}</strong>
      <span class="hx-bug-l">${esc(bug.melhor.loja)} · ${conferido(bug.p.ofertas.pesquisa || pesq)}</span>
      <span class="hx-bug-btn">Ver detalhes da oferta ${ICO_SETA}</span></span>
      ${bug.pct >= 10 ? `<span class="hx-bug-off">-${bug.pct}%</span>` : ""}<span class="hx-bug-img"><img src="${fotoAp(bug.p)}" alt="${esc(bug.p.full)}"></span></a>`]);
  slides.push(["Comparador", `<a class="hx-cmp hb-i" href="${R}comparador.html"><span class="hx-tx"><span class="hx-k">Comparador</span><b class="hx-t">Em dúvida entre dois celulares?</b><span class="hx-d">Coloque lado a lado ficha, preço de hoje e quanto tempo cada um recebe atualização.</span><span class="hx-btn">Comparar agora ${ICO_SETA}</span></span>
      <span class="hx-cmp-art" aria-hidden="true"><img class="f1" src="${R}img/cat/samsung-galaxy-s26-ultra.webp" alt=""><img class="f2" src="${R}img/cat/apple-iphone-17.webp" alt=""><span class="hx-vs">VS</span></span></a>`]);
  if(ult){ slides.push(["Último artigo", `<a class="hx-art hb-i" href="${artURL(ult)}">${ult.capa ? `<img class="hx-art-bg" src="${R}${ult.capa.card||ult.capa.src}" alt="" style="object-position:${ult.capa.pos||"50% 50%"}">` : `<span class="hx-art-bg">${img2(PA(ult,true), true)}</span>`}
      <span class="hx-tx"><span class="hx-k">Último artigo · ${esc(ult.cat)}</span><b class="hx-t">${esc(ult.titulo)}</b><span class="hx-btn">Ler artigo ${ICO_SETA}</span></span></a>`]); }
  slides.push(["Game", `<a class="hx-game hb-i" href="#celular-ideal" data-game-abre><span class="hx-tx"><span class="hx-k">Game · 1 minuto</span><b class="hx-t">Qual celular combina com você?</b><span class="hx-d">Responda perguntas rápidas sobre o seu dia a dia e descubra o seu match, com as ofertas dele.</span><span class="hx-btn">Descobrir meu celular ${ICO_SETA}</span></span>
      <span class="of-chars" aria-hidden="true"><img src="${R}img/game/menina.webp" alt=""><img src="${R}img/game/menino.webp" alt=""><img src="${R}img/game/besouro.webp" alt=""></span></a>`]);
  const jogou = (()=>{ try{ const g = gLer(); return !!(g && g.r); }catch(e){ return false; } })();
  const ICO_A = {
    cmp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/></svg>',
    game:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><rect x="2" y="6" width="20" height="12" rx="6"/></svg>',
    lista:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'};
  const at = (tag, attr, ic, t, s) => `<${tag} class="hx-act" ${attr}><span class="hx-act-ic">${ICO_A[ic]}</span><span class="hx-act-t"><b>${t}</b><small>${s}</small></span><span class="hx-act-ar">${ICO_SETA}</span></${tag}>`;
  const chips = [["Até R$ 1.000","?max=1000&ord=menor"],["Até R$ 2.000","?max=2000"],["iPhones","?marca=Apple"],["Samsung","?marca=Samsung"],["Melhores câmeras","?uso=foto"],["Maiores baterias","?uso=bateria"],["Para jogar","?uso=jogos"]];
  main.classList.add("h2","hx");
  main.innerHTML = `${matchFaixa(R_ + "?match")}
    <section class="hx-row">
      <div class="hb hx-hb" aria-roledescription="carrossel" aria-label="Destaques da Bugsale"><div class="hb-trilho">${slides.map(s=>s[1]).join("")}</div>
        <div class="hb-dots">${slides.map((s,i)=>`<button type="button" aria-label="${s[0]}"${i?"":' aria-current="true"'}></button>`).join("")}</div></div>
      <div class="hx-side"><div class="hx-sec-h"><h2>Preços conferidos</h2><a class="hx-lnk" href="${R_}">Ver todas</a></div>
        ${lado.map(x=>`<a class="hx-pi" href="${R_}#of-${x.id}"><span class="hx-pi-img"><img src="${fotoAp(x.p)}" alt="" loading="lazy"></span><span class="hx-pi-t"><b>${esc(x.p.nome)}</b><small>${esc(x.versao)}</small></span><span class="hx-pi-v"><b>${brlC(x.melhor.preco)}</b><small>${x.queda ? `<em>▼ ${x.queda}% na semana</em>` : esc(x.melhor.loja)}</small></span></a>`).join("")}
        ${pesq ? `<span class="hx-upd"><i></i>Atualizado ${dataHora(pesq).replace(/^(\d\d\/\d\d)/, (m)=>m===dataHora(new Date(Date.now()-3*3600e3).toISOString().slice(0,16)).slice(0,5) ? "hoje" : "em " + m)}</span>` : ""}</div>
    </section>
    <nav class="hx-acts" aria-label="Atalhos">${at("a", `href="${R}comparador.html"`, "cmp", "Comparar celulares", "Veja as diferenças lado a lado")}${at("a", `href="#celular-ideal" ${jogou ? "data-game-res" : "data-game-abre"}`, "game", "Descobrir meu celular", jogou ? "Veja de novo o seu resultado" : "Quiz rápido com recomendações")}${at("button", 'type="button" data-lista', "lista", "Minha lista", "Seus salvos e preços-alvo")}</nav>
    <nav class="hx-chips" aria-label="Atalhos de ofertas">${chips.map(([t,q])=>`<a href="${R_}${q}">${esc(t)}</a>`).join("")}</nav>
    <section class="hx-sec"><div class="hx-sec-h"><h2>Mais ofertas de celulares</h2><a class="hx-lnk" href="${R_}">Explorar ofertas ${ICO_SETA}</a></div>
      <div class="ox-grid">${mais.map(x=>oxCard(x, {onde:"home"})).join("")}</div></section>
    ${arts.length ? `<section class="hx-sec"><div class="hx-sec-h"><h2>Guias e análises</h2><a class="hx-lnk" href="${R}artigos.html">Ver tudo ${ICO_SETA}</a></div>
      <div class="hx-arts">${arts.slice(0,4).map(artCardV).join("")}</div></section>` : ""}`;
  hbIniciar(main.querySelector(".hb"));
}
/* card de artigo em pé (capa 3:4) */
function artCardV(a){
  const p = PA(a), cv = a.capa ? `<img src="${R}${a.capa.card||a.capa.src}" alt="" loading="lazy" style="object-position:${a.capa.pos||"50% 50%"}">` : img2(p, true);
  return `<a class="hx-ar" href="${artURL(a)}"><span class="hx-ar-cv">${cv}</span><small>${esc(a.cat)} · ${(a.pub||a.data).slice(8,10)}/${(a.pub||a.data).slice(5,7)}</small><b>${esc(a.titulo)}</b></a>`;
}
/* página com todos os artigos */
function renderTodos(){
  const main = document.getElementById("content");
  main.classList.add("h2","hx");
  const arts = publicados().sort(porData);
  let modo = "lista"; try{ modo = localStorage.getItem("bs-artigos-modo") || "lista"; }catch(e){}
  const ICO_L = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>';
  const ICO_G = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';
  const dt = a => { const d = a.pub || a.data; return `${d.slice(8,10)}/${d.slice(5,7)}/${d.slice(0,4)}`; };
  const linha = a => { const p = PA(a), cv = a.capa ? `<img src="${R}${a.capa.card||a.capa.src}" alt="" loading="lazy" style="object-position:${a.capa.pos||"50% 50%"}">` : img2(p, true);
    return `<a class="al-i" href="${artURL(a)}"><span class="al-t"><small>${esc(a.cat)} · ${dt(a)}</small><b>${esc(a.titulo)}</b>${a.dek ? `<span class="al-d">${esc(a.dek)}</span>` : ""}</span><span class="al-cv">${cv}</span></a>`; };
  main.innerHTML = `<div class="al-top"><div><h1 class="b-tit">Guias e análises</h1><p class="hx-lead">Reviews, comparativos, notícias e curiosidades sobre celulares, do mais novo para o mais antigo.</p></div>
    <div class="al-modo" role="group" aria-label="Modo de exibição"><button type="button" data-m="lista" aria-label="Ver em lista">${ICO_L}<span>Lista</span></button><button type="button" data-m="grid" aria-label="Ver em grade">${ICO_G}<span>Grade</span></button></div></div>
    <div class="al-box"></div>`;
  const box = main.querySelector(".al-box");
  const desenha = () => {
    box.className = "al-box al-" + modo;
    box.innerHTML = modo === "grid" ? `<div class="hx-arts hx-arts-todos">${arts.map(artCardV).join("")}</div>` : `<div class="al-lista">${arts.map(linha).join("")}</div>`;
    main.querySelectorAll(".al-modo button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.m === modo));
  };
  main.querySelectorAll(".al-modo button").forEach(b=>b.onclick = ()=>{ modo = b.dataset.m; try{ localStorage.setItem("bs-artigos-modo", modo); }catch(e){} desenha(); });
  desenha();
}

function grupoHTML2(largo){
  return `<a class="grupo2${largo?" largo":""}" href="${GRUPO}" target="_blank" rel="noopener"><span class="grupo2-img"><img src="${R}img/grupo-ofertas.webp" alt="Celulares de várias marcas lado a lado" loading="lazy"></span>
    <span class="grupo2-txt"><span class="grupo2-logo">${LOCKUP}</span><b>Entre no nosso grupo de ofertas de celulares</b><span>Ofertas diárias, conferidas com o histórico de preço. Só promoção que vale o seu Pix.</span><span class="grupo2-btn">Entrar no grupo</span></span></a>`;
}
function renderBrand2(brand){
  const main = document.getElementById("content");
  const modelo = new URLSearchParams(location.search).get("modelo");
  const label = brand==="Apple" ? "iPhone" : brand, pg = BRAND_PAGE[brand];
  const ids = Object.keys(MQ_DATA.phones).filter(id=>P(id).marca===brand);
  let arts = publicados().filter(a => !a.tag && P(a.phone).marca === brand || (a.vs && P(a.vs).marca === brand)).sort(porData);
  if(modelo){
    arts = arts.filter(a => a.phone===modelo || a.vs===modelo);
    if(MQ_DATA.preview) arts = arts.concat(MQ_DATA.articles.filter(a => prevOK(a) && (a.phone===modelo || a.vs===modelo)));
  }
  const keep = /[?&]v2\b/.test(location.search) ? "&v2" : "";
  const modelos = `<div class="b-modelos">${ids.map(id=>{ const p=P(id); return `<a class="b-mod${id===modelo?" on":""}" href="${R}${pg}?modelo=${id}${keep}"><span class="b-mod-img"><img src="${R}${p.catImg||p.cut}" alt="" loading="lazy"></span><span>${esc(p.nome)}</span></a>`; }).join("")}</div>`;
  const [first, ...rest] = arts;
  let corpo = "";
  if(!arts.length && !modelo){
    corpo = `<div class="b-vazio"><span>Ainda não temos reviews de ${esc(label)}. Veja as ofertas e compare os modelos.</span><a class="o2-btn" href="${R}ofertas.html">Ver ofertas</a></div>`;
  } else if(!arts.length){
    corpo = `<div class="b-vazio"><span>Ainda não temos conteúdo sobre o ${esc(P(modelo).nome)}. Veja a ficha e o preço no comparador.</span><button class="o2-btn" type="button" data-compare="${modelo}">Comparar o ${esc(P(modelo).nome)}</button></div>`;
  } else {
    corpo = `<section class="h-top" aria-label="Destaques">${heroHTML2(first)}<div class="h-lados">${rest.slice(0,3).map(ladoHTML2).join("")}</div></section>
      ${rest.length > 3 ? `<h2 class="h-sec">Mais recentes</h2><div class="h-grid">${rest.slice(3,7).map(recenteHTML2).join("")}</div>` : ""}`;
  }
  main.classList.add("h2");
  main.innerHTML = `<h1 class="b-tit">${esc(label)}${modelo ? ` <a class="b-limpa" href="${R}${pg}${keep?"?v2":""}">ver todos</a>` : ""}</h1>${modelos}${corpo}`;
}

function renderArticles(brand){
  if(!brand) return renderHome();
  if(document.documentElement.classList.contains("v2")) return renderBrand2(brand);
  const main = document.getElementById("content");
  const modelo = new URLSearchParams(location.search).get("modelo");
  let arts = publicados().filter(a => !brand || !a.tag && P(a.phone).marca === brand || (a.vs && P(a.vs).marca === brand)).sort(porData);
  if(brand && modelo) arts = arts.filter(a => a.phone===modelo || a.vs===modelo);
  const teasers = brand ? [] : MQ_DATA.articles.filter(a=>a.locked && a.teaser).sort((a,b)=>a.pub.localeCompare(b.pub));
  const fila = (!brand && MQ_DATA.preview) ? MQ_DATA.articles.filter(a=>a.locked && !a.teaser).sort((a,b)=>a.pub.localeCompare(b.pub)) : [];
  const [first, ...rest] = arts;
  const recent = rest.slice(0,4), older = rest.slice(4, 9); /* linha do tempo: no máximo os 5 últimos */
  let html = "";
  if(brand){
    const label = brand==="Apple" ? "iPhone" : brand;
    const ids = Object.keys(MQ_DATA.phones).filter(id=>P(id).marca===brand);
    const pg = R + BRAND_PAGE[brand] + (window.MQ_DIRINDEX ? "" : "");
    html += `<header class="brand-head"><div><span class="kicker">Celulares</span><h1>${label}</h1></div></header>
      <div class="models" style="margin-top:16px"><a href="${pg}" class="${modelo?"":"on"}">Todos</a>${ids.map(id=>`<a href="${pg}?modelo=${id}" class="${id===modelo?"on":""}">${esc(P(id).nome)}</a>`).join("")}</div>`;
    if(modelo && P(modelo)){
      if(!arts.length) html += `<div class="model-bar"><span>Ainda não temos conteúdo sobre o ${esc(P(modelo).nome)}. Veja a ficha e o preço no comparador.</span><button class="btn" type="button" data-compare="${modelo}">${ICO.cmp} Comparar o ${esc(P(modelo).nome)}</button></div>`;
    }
  }
  const cardArts = recent.concat(teasers);
  const cards = cardArts.map(a => a.locked ? lockedCardHTML(a) : cardHTML(a));
  /* computador: destaque + os 3 próximos em mosaico; no celular o mosaico some e tudo vai para "Mais recentes" */
  const lateral = !brand ? cards.slice(0,3) : [];
  if(first) html += lateral.length ? `<section class="mosaic">${heroHTML(first)}<div class="mosaic-side">${lateral.join("")}</div></section>` : heroHTML(first);
  if(cards.length) html += `<div class="section-title" id="mais"><h2>Mais recentes</h2></div><div class="grid4 swipe${lateral.length?" has-side":""}">${cards.map((c,i)=> i<lateral.length ? c.replace('class="card ','class="card in-side ') : c).join("")}</div>`;
  const allIds = Object.keys(MQ_DATA.phones);
  if(older.length){
    html += `<div class="section-title"><h2>Linha do tempo</h2></div>
      <div class="split"><div class="timeline">${older.map(rowHTML).join("")}</div>
      <aside class="side">${dropsHTML(allIds)}</aside></div>`;
  } else if(!brand || !modelo){
    html += dropsHTML(allIds, 10);
  }
  if(!brand) html += communityHTML.replace('class="box community"','class="box community wide"');
  if(fila.length) html += `<div class="section-title"><h2>Fila agendada <small>(só aparece no preview)</small></h2></div><div class="fila-prev">${fila.map(a=>`<a href="${artURL(a)}"><b>${dataHora(a.pub)}</b> ${esc(a.titulo)}</a>`).join("")}</div>`;
  main.innerHTML = html;
  reveal(main);
  /* toque no card bloqueado: o chip da data brilha */
  main.querySelectorAll(".card.locked").forEach(c=>{
    const fire = e => { if(e.target.closest(".prev-link")) return; const ch = c.querySelector(".lock-chip"); ch.classList.remove("shine"); void ch.offsetWidth; ch.classList.add("shine"); };
    c.addEventListener("click", fire);
    c.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); fire(e); } });
  });
}


/* ---------- página de artigo (article.html#id-do-celular) ---------- */
function para(s){ return `<p>${s}</p>`; }

/* ---------- artigo: ofertas, gráfico de preço, personas ---------- */
const ICO_WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.6 8.4c.3-.6 1-.7 1.3-.2l.6 1.1c.2.4.1.8-.2 1.1l-.4.4c.4.9 1.1 1.6 2 2l.4-.4c.3-.3.7-.4 1.1-.2l1.1.6c.5.3.4 1-.2 1.3-.9.5-2 .5-3.2-.2-1.4-.8-2.5-1.9-3.3-3.3-.6-1.1-.7-2.3-.2-3.2z" fill="currentColor" stroke="none"/></svg>';
const ICO_LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';

/* versão curta das ofertas, para o fim do artigo: só os botões com o nome da loja */
function ofertaMiniHTML(p, titulo, cls){
  const lista = ((p.ofertas && p.ofertas.lista) || []).slice().sort((x,y)=>x.preco-y.preco);   /* do menor para o maior preço */
  const btns = [0,1,2].map(i=>{
    const x = lista[i];
    const comPreco = cls==="om-topo";   /* no topo: loja | preço + seta. No fim do artigo: só a loja | seta */
    return x ? `<a class="om-btn${i===0?" melhor":""}"${trk(x,p,"artigo")} href="${esc(x.url)}" target="_blank" rel="sponsored nofollow noopener"><span class="om-loja">${esc(x.loja)}${comPreco && versaoTxt(x) ? `<small class="om-v">${esc(versaoTxt(x))}</small>` : ""}</span><span class="om-dir">${comPreco?`<b>${brl(x.preco)}</b>`:""}<i aria-hidden="true">↗</i></span></a>`
             : `<span class="om-btn vazio" aria-disabled="true"><span class="om-loja">Oferta ${i+1}</span><span class="om-dir"><b>em breve</b></span></span>`;
  }).join("");
  return `<section class="ofertas-mini${cls?" "+cls:""}" aria-label="Onde comprar"><div class="om-head"><b>${titulo||`Onde comprar o ${esc(p.nome)}`}</b><span>${lista.length?`Pesquisa em ${p.ofertas.pesquisa?dataHora(p.ofertas.pesquisa):"—"}`:"Links das lojas em breve"}</span></div><div class="om-row">${btns}</div></section>`;
}

/* histórico de preço: cada ponto é uma pesquisa datada (p.historico = [{data:"2026-04-29", preco:12999}, ...]).
   Sem histórico, mostra só lançamento → hoje, sem inventar pontos no meio. */
function precoChartHTML(p){
  const s = p.specs;
  const rotData = iso => { const [y,m] = iso.split("-"); return `${MESES[+m-1]}/${y.slice(2)}`; };
  let pts = (p.historico||[]).slice().sort((x,y)=>x.data.localeCompare(y.data)).map(h=>({rot:rotData(h.data), v:h.preco, d:h.data}));
  const lanc = (s.lancamento||"").replace(/\s*\(.*\)/,"").toLowerCase().replace("/20","/");
  const parcial = pts.length < 2;
  if(!pts.length){
    if(!p.precoN) return "";
    pts = [{rot:lanc || "lançamento", v:p.precoN},{rot:"hoje", v:p.atualN}];
  } else if(p.precoN){
    pts.unshift({rot:lanc || "lançamento", v:p.precoN});   /* o lançamento abre a linha; as pesquisas semanais completam */
  }
  const W=640,H=230,pl=16,pr=16,pt=34,pb=36, n=pts.length;
  const vals = pts.map(x=>x.v), vmax=Math.max(...vals), vmin=Math.min(...vals);
  const max = vmax*1.08, min = vmin - (vmax-vmin)*0.25 - vmax*0.04;
  const X = i => pl + (n===1?0:i*(W-pl-pr)/(n-1));
  const Y = v => pt + (max-v)/(max-min)*(H-pt-pb);
  const line = pts.map((x,i)=>`${i?"L":"M"}${X(i).toFixed(1)} ${Y(x.v).toFixed(1)}`).join(" ");
  const area = `${line} L${X(n-1).toFixed(1)} ${H-pb} L${X(0).toFixed(1)} ${H-pb} Z`;
  const iMin = vals.indexOf(vmin), iMax = vals.indexOf(vmax);
  const show = new Set([0, n-1, iMin, iMax]);
  const step = Math.max(1, Math.ceil(n/7));            /* rótulos do eixo sem amontoar */
  const dots = pts.map((x,i)=>{
    const last=i===n-1, anchor = i===0?"start":last?"end":"middle";
    const lab = show.has(i) ? `<text x="${X(i)}" y="${Y(x.v)-(i===iMin&&!last&&i!==0?-22:14)}" text-anchor="${anchor}" class="pv${i===iMin&&n>2?" low":""}${i===iMax&&n>2&&i!==0?" high":""}">${brl(x.v)}</text>` : "";
    const ax = (i%step===0 || last) ? `<text x="${X(i)}" y="${H-12}" text-anchor="${anchor}" class="pl">${esc(last && !x.d ? "hoje" : x.rot)}</text>` : "";
    return `<circle cx="${X(i)}" cy="${Y(x.v)}" r="${last?6:n>12?2.5:4}" class="${last?"pt-now":"pt"}"/>${lab}${ax}`;
  }).join("");
  const queda = p.precoN ? Math.round((1-p.atualN/p.precoN)*100) : null;
  return `<figure class="preco-chart">
    <figcaption><b>Do lançamento até hoje</b>${queda>0?`<span class="off">-${queda}%</span>`:""}</figcaption>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Preço do ${esc(p.full)}: ${pts.map(x=>`${x.rot} ${brl(x.v)}`).join(", ")}">
      <defs><linearGradient id="pc-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4AF5A" stop-opacity=".35"/><stop offset="1" stop-color="#D4AF5A" stop-opacity="0"/></linearGradient></defs>
      <line x1="${pl}" x2="${W-pr}" y1="${H-pb}" y2="${H-pb}" class="axis"/>
      <path d="${area}" fill="url(#pc-g)"/><path d="${line}" class="ln"/>${dots}
    </svg>
    <small>${parcial?"O histórico completo, com cada subida e queda desde o lançamento, ainda está sendo levantado. Por enquanto o gráfico liga o preço de lançamento ao preço médio de hoje.":(p.historicoFonte?`Valores aproximados: os pontos mensais são o menor preço do dia registrado no ${esc(p.historicoFonte)} (sem Amazon), e o último é a média das três ofertas que pesquisamos. Em destaque, o maior e o menor preço do período.`:"Cada ponto é o preço médio das ofertas numa pesquisa. Em destaque, o maior e o menor preço do período.")}</small>
  </figure>`;
}

/* régua de preço (artigos com campo "alvo"): ótimo / bom / caro */
/* régua automática quando o artigo não define uma: parte do menor preço já visto */
const r50 = v => Math.round(v/50)*50;
function alvoAuto(p){
  const m = p.specs.minimoN || p.atualN;
  const ar = String(p.specs.armaz||""), n = (ar.match(/\d+/)||[""])[0], un = (ar.match(/GB|TB/i)||["GB"])[0].toUpperCase();
  const v = n ? `${n} ${un}` : "";
  return {versao: v || "de entrada", otimo: r50(m*1.05), bom: r50(m*1.15), caro: r50(m*1.30), auto:true};
}
/* título: "na Black Friday" até 27/11/2026 (horário de Brasília); depois, "hoje" */
const FIM_BF = new Date("2026-11-28T00:00:00-03:00");
function alvoHTML(a, p){
  const t = a.alvo || alvoAuto(p);
  /* só compara com a régua ofertas da mesma versão de armazenamento da régua */
  const vGB = Math.max(0, ...[...String(t.versao||"").matchAll(/(\d+)\s*(GB|TB)/gi)].map(m=>+m[1]*(/TB/i.test(m[2])?1000:1)));
  const menor = p.ofertas && p.ofertas.lista && p.ofertas.lista.filter(x=>!vGB || !x.gb || x.gb===vGB).sort((x,y)=>x.preco-y.preco)[0];
  const hoje = menor ? menor.preco : p.atualN;
  const faixa = hoje <= t.otimo ? "otimo" : hoje <= t.bom ? "bom" : hoje >= t.caro ? "caro" : "ok";
  const nomeFaixa = {otimo:"oferta de verdade", bom:"bom preço", ok:"preço normal", caro:"caro"}[faixa];
  const titulo = new Date() < FIM_BF ? "Quanto vale pagar na Black Friday" : "Quanto vale pagar hoje";
  return `<div class="alvo">
    <div class="al-head"><b>${titulo}</b><span>Versão de ${esc(t.versao)}, à vista</span></div>
    <div class="al-faixas">
      <div class="al otimo"><span>Oferta de verdade</span><b>até ${brl(t.otimo)}</b></div>
      <div class="al bom"><span>Bom preço</span><b>até ${brl(t.bom)}</b></div>
      <div class="al caro"><span>Espere</span><b>acima de ${brl(t.caro)}</b></div>
    </div>
    <p class="al-hoje">${menor?`Menor preço hoje: <b>${brl(hoje)}</b> (${esc(menor.loja)})`:`Preço médio hoje: <b>≈ ${brl(hoje)}</b>`} · <span class="al-tag ${faixa}">${nomeFaixa}</span></p>
    ${t.auto?`<small class="al-nota">Faixas calculadas a partir do menor preço já registrado (${brl(p.specs.minimoN||p.atualN)}).</small>`:""}
  </div>`;
}
/* personas: para quem cada tipo de aparelho faz sentido */
const PERSONAS = {
  entrada:     {nome:"O prático", ico:"M12 2v4M5 7l2.5 2.5M19 7l-2.5 2.5M4 14h3M17 14h3M8 20h8M9 16a3 3 0 0 1 6 0", txt:"Usa o celular para o essencial: WhatsApp, banco, redes e as fotos do dia a dia. Quer algo que funcione sem dar trabalho e sem pesar no bolso.", tags:["Conversas e redes","Apps de banco","Gastar pouco"], nao:"quem joga jogos pesados ou quer foto boa à noite."},
  intermediario:{nome:"O equilibrado", ico:"M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z", txt:"Quer um pouco de tudo sem pagar preço de topo de linha: tela boa, bateria para o dia inteiro e suporte longo. Costuma trocar de celular a cada 3 ou 4 anos.", tags:["Custo-benefício","Bateria de um dia","Suporte longo"], nao:"quem quer o processador mais rápido ou zoom de verdade."},
  topo:        {nome:"O sem limites", ico:"M13 2 4 14h7l-1 8 9-12h-7z", txt:"Usa o celular para trabalhar e se divertir ao mesmo tempo. Quer o melhor processador, a câmera mais completa e não quer pensar em trocar tão cedo.", tags:["Desempenho máximo","Câmera completa","Produtividade"], nao:"quem usa só o básico: o preço não se paga."},
  camera:      {nome:"O criador de conteúdo", ico:"M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", txt:"Fotografa tudo, grava stories e vídeos e edita no próprio celular. Câmera, zoom e estabilização pesam mais do que qualquer outra coisa na hora da compra.", tags:["Fotos e vídeos","Redes sociais","Zoom e detalhes"], nao:"quem quase não usa a câmera."},
  tela:        {nome:"O maratonista de tela", ico:"M3 5h18v12H3zM8 21h8M12 17v4", txt:"Passa horas vendo séries e vídeos ou jogando. Quer tela grande e brilhante e bateria que aguente a maratona.", tags:["Séries e vídeos","Jogos","Tela grande"], nao:"quem prefere celular pequeno e leve."},
  bateria:     {nome:"O que vive longe da tomada", ico:"M6 7h11v10H6zM17 10h2v4h-2M9 10l-1 2h3l-1 2", txt:"Passa o dia na rua, trabalha pelo celular e não quer ficar procurando carregador. Bateria grande e carga rápida são prioridade.", tags:["Bateria de sobra","Carga rápida","Uso intenso"], nao:"quem só usa em casa, perto da tomada."},
  dobravel:    {nome:"O explorador", ico:"M7 3h10v8H7zM7 13h10v8H7zM5 12h14", txt:"Gosta de testar o que é novo e de chamar atenção. Quer um celular que dobre e caiba em qualquer bolso, e que sempre vire assunto.", tags:["Design diferente","Cabe no bolso","Novidade"], nao:"quem é desastrado ou quer o melhor custo-benefício."},
  ecossistema: {nome:"O fã do ecossistema Apple", ico:"M12 7c1.5-2.5 4-2.5 4-2.5s.5 2.5-2 4M8 8c2 0 3 1 4 1s2-1 4-1c1.5 0 3 1 3.5 2.5-1.5 1-2.5 2.3-2.5 4 0 2 1.2 3.4 2.5 4-1 2-2.5 3.5-4 3.5-1 0-1.8-.6-3-.6s-2 .6-3 .6C6 21.5 4 17 4 13.5 4 10.2 6 8 8 8z", txt:"Já tem Mac, iPad, AirPods ou Apple Watch e quer que tudo converse. Valoriza revenda alta e anos de atualização.", tags:["Integração Apple","Revenda alta","Suporte longo"], nao:"quem quer muito hardware pelo menor preço."},
  gamer:       {nome:"O gamer", ico:"M6 9h12a4 4 0 0 1 3.9 4.8l-.6 3a2.5 2.5 0 0 1-4.3 1.2L15 16H9l-2 2a2.5 2.5 0 0 1-4.3-1.2l-.6-3A4 4 0 0 1 6 9zM8 12v3M6.5 13.5h3M16 12.5h.01M18 14.5h.01", txt:"Joga todo dia e não aceita travada. Quer processador forte, tela de alta taxa de atualização e bateria para longas partidas.", tags:["Jogos pesados","Tela rápida","Desempenho por real"], nao:"quem prioriza câmera ou atualizações longas."},
  compacto:    {nome:"O minimalista exigente", ico:"M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2", txt:"Quer um topo de linha que caiba numa mão e não pese no bolso, sem abrir mão de desempenho e câmera boa.", tags:["Usa com uma mão","Desempenho alto","Câmera boa"], nao:"quem passa o dia vendo vídeo e quer tela grande."},
  estilo:      {nome:"O estiloso", ico:"M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z", txt:"Escolhe o celular também pelo visual: quer um aparelho fino, leve e bonito na mão, com tela e câmera boas para o dia a dia.", tags:["Fino e leve","Acabamento","Boa câmera"], nao:"quem quer a maior bateria possível."}
};
const PERFIL = {"galaxy-a07":["entrada"],"galaxy-a17-5g":["entrada","intermediario"],"galaxy-a57":["intermediario"],"galaxy-s26":["compacto","topo"],"galaxy-s26-ultra":["topo","camera"],"iphone-15":["ecossistema"],"iphone-16":["ecossistema","intermediario"],"iphone-17":["ecossistema","camera"],"moto-g86":["intermediario","bateria"],"moto-g-max":["camera","tela"],"edge-70":["estilo"],"edge-70-pro":["bateria","camera"],"razr-70-ultra":["dobravel","topo"],"poco-x8-pro":["gamer","bateria"],"poco-x8-pro-max":["gamer","tela"],"redmi-note-17-pro":["bateria","tela"]};
function personaCard(k, i, o){
  const x = PERSONAS[k];
  return `<div class="persona${i===0?" principal":""}"${o!=null?` style="--o:${o}"`:""}>
    <span class="pe-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${x.ico}"/></svg></span>
    <span class="pe-label">${i===0?"Perfil principal":"Também combina com"}</span>
    <b class="pe-nome">${x.nome}</b><p>${x.txt}</p>
    <ul class="pe-tags">${x.tags.map(t=>`<li>${t}</li>`).join("")}</ul>
    <p class="pe-nao"><span>Não é para</span> ${x.nao}</p></div>`;
}
function personasHTML(id){
  const ks = PERFIL[id] || ["intermediario"];
  return `<div class="personas">${ks.map((k,i)=>personaCard(k,i)).join("")}</div>`;
}
function galeriaHTML(p){
  const g = (p.galeria||[])[0];
  return g ? `<figure class="post-img"><img src="${R}${g.src}" alt="${esc(g.legenda||p.full)}" loading="lazy"><figcaption>${esc(g.legenda||"")}${g.credito?` ${esc(g.credito)}.`:""}</figcaption></figure>` : "";
}


/* ---------- texto do artigo: técnico + dia a dia ---------- */
const PERF = {"galaxy-s26":"top","galaxy-s26-ultra":"top","iphone-16":"top","iphone-17":"top","razr-70-ultra":"top","poco-x8-pro-max":"top",
  "iphone-15":"alto","edge-70-pro":"alto","poco-x8-pro":"alto","edge-70":"alto","galaxy-a57":"alto",
  "moto-g86":"medio","galaxy-a17-5g":"medio","galaxy-a07":"entrada","moto-g-max":"entrada"};
const CAM = {"galaxy-s26-ultra":"top","galaxy-s26":"top","iphone-17":"top","iphone-16":"top",
  "edge-70-pro":"boa","galaxy-a57":"boa","iphone-15":"boa","edge-70":"boa","razr-70-ultra":"boa","moto-g-max":"200mp",
  "galaxy-a07":"basica","galaxy-a17-5g":"basica","moto-g86":"basica","poco-x8-pro":"basica","poco-x8-pro-max":"basica"};
function textoOferece(id, p){
  const s = p.specs, apple = p.marca==="Apple";
  const pol = parseFloat(String(s.tela).replace(",", ".")) || 0;
  const mp = (String(s.camTras).match(/\d+\s*MP/)||[""])[0];
  const out = [];
  /* tela */
  let t = /LCD/i.test(s.tela) && /720/.test(s.tela)
    ? `A tela é LCD com resolução HD. Para WhatsApp, banco e vídeos no YouTube ela funciona bem, mas o texto fica menos nítido e as cores, menos vivas que numa tela AMOLED.`
    : s.taxaN >= 120 ? `A tela de ${esc(s.taxa)} deixa a rolagem do Instagram e do TikTok bem lisinha, e as cores saltam aos olhos.`
    : s.taxaN >= 90 ? `A tela de 90 Hz já é mais fluida que a de celulares antigos, mas não tão lisinha quanto as de 120 Hz.`
    : `As cores e o brilho da tela são ótimos, mas ela é de 60 Hz: quem vem de um Android com 120 Hz vai notar a rolagem menos suave.`;
  t += pol >= 6.7 ? ` Com ${String(pol).replace(".", ",")} polegadas, é ótima para ver série no ônibus ou deitado no sofá.` : pol && pol <= 6.3 ? ` Com ${String(pol).replace(".", ",")} polegadas, cabe em qualquer bolso e dá para usar com uma mão só.` : "";
  if(s.telaExt) t += ` Fechado, a tela externa de ${esc(s.telaExt)} já resolve responder mensagem, olhar o mapa ou trocar a música sem abrir o celular.`;
  if(s.pesoN >= 200) t += ` É pesadinho (${esc(s.peso)}): no bolso da calça, dá para sentir.`; else if(s.pesoN && s.pesoN <= 172) t += ` E é leve (${esc(s.peso)}): quase não se sente no bolso.`;
  out.push(["Tela", t]);
  /* desempenho */
  const chip = esc(s.chip.replace(/\s*\(.*\)/,""));
  out.push(["Desempenho", {
    top: `O ${chip} está entre os processadores mais rápidos do ano. Jogos pesados rodam com os gráficos no máximo, editar vídeo no celular é tranquilo e ele deve continuar rápido por muitos anos.`,
    alto: `O ${chip} dá conta de tudo do dia a dia sem engasgar: redes sociais, banco, vários apps abertos ao mesmo tempo. Jogos pesados também rodam, só que com os gráficos em qualidade média.`,
    medio: `O ${chip} segura bem redes sociais, banco, vídeos e jogos leves, como Free Fire. Jogos mais pesados até abrem, mas com a qualidade gráfica reduzida.`,
    entrada: `O ${chip} é um processador de entrada. WhatsApp, banco, YouTube e redes sociais rodam bem, mas ter muitos apps abertos ou jogar títulos pesados deixa tudo mais lento.`
  }[PERF[id]||"medio"]]);
  /* câmeras */
  const zoom = s.zoom ? ` O zoom óptico de ${esc(s.zoom.replace(/\s*ópticos?/,""))} aproxima o palco do show ou o filho jogando bola do outro lado da quadra sem perder nitidez.` : "";
  out.push(["Câmeras", {
    top: `As câmeras estão entre as melhores do ano: fotos bonitas à noite, com gente se mexendo e com cara de profissional.${zoom} Para quem cria conteúdo, ${esc(s.video ? "ele filma " + s.video.replace(/^Até /, "em até ") : "os vídeos saem ótimos")}.`,
    boa: `Para fotografar a família, o pet e o prato do restaurante, a câmera principal${mp?` de ${mp}`:""} dá conta do recado com sobra.${/ultrawide/i.test(s.camTras)?" A ultrawide ajuda a caber todo mundo na foto do grupo.":""}${zoom} Em lugares escuros ou com movimento rápido, ela perde para os topos de linha.`,
    "200mp": `Os ${mp} da câmera principal rendem fotos cheias de detalhe durante o dia, boas para cortar e postar. À noite, o processador mais simples pesa e as fotos perdem qualidade.`,
    basica: `A câmera principal${mp?` de ${mp}`:""} faz boas fotos com luz boa: família, pet, paisagem e selfie no passeio. À noite ou com gente se mexendo, as fotos perdem detalhe, então não é o celular para quem quer fotografia mais profissional.`
  }[CAM[id]||"basica"]]);
  /* bateria */
  let b = apple ? `Em números, a bateria parece pequena (${esc(s.bateria)}), mas o iPhone gasta pouca energia: em uso normal, ele chega ao fim do dia.`
    : s.bateriaN >= 6000 ? `Com ${esc(s.bateria)}, dá para passar o dia todo na rua com GPS e música ligados, e quem usa pouco consegue chegar ao segundo dia sem carregar.`
    : s.bateriaN >= 4800 ? `A bateria de ${esc(s.bateria)} aguenta um dia inteiro de uso normal: WhatsApp, redes, fotos e um pouco de vídeo.`
    : `A bateria de ${esc(s.bateria)} é menor que a média. Em uso leve ela dura o dia, mas quem passa horas no TikTok ou no GPS pode precisar de uma recarga no fim da tarde.`;
  if(s.cargaN >= 65) b += ` E a carga de ${s.cargaN} W é das rápidas: o tempo de um banho na tomada já devolve boa parte da bateria.`;
  else if(s.cargaN >= 30) b += ` A carga de ${s.cargaN} W é razoável: dá para deixar carregando enquanto se arruma para sair.`;
  else if(s.cargaN) b += ` A carga de ${s.cargaN} W é lenta, então o melhor é carregar durante a noite.`;
  out.push(["Bateria", b]);
  /* resistência */
  const r = String(s.resist);
  let re = /IP69/.test(r) ? `Tem proteção ${esc(r.replace(/\s*\+\s*MIL.*/,""))}: aguenta chuva, mergulho na piscina e até jato de água quente. É ideal para quem usa o celular na beira da piscina, na praia ou trabalhando na rua (depois do mar, vale passar uma água doce).`
    : /IP68/.test(r) ? `Com proteção IP68, aguenta chuva forte e um mergulho na piscina sem drama.`
    : /IP48/.test(r) ? `A proteção IP48 aguenta chuva e até um mergulho rápido em água doce, mas não protege contra areia e poeira: cuidado na praia.`
    : /IP5/.test(r) ? `A proteção ${esc(r)} segura respingos e uma chuva leve, mas ele não é à prova d'água: nada de levar para a piscina.` : "";
  if(/MIL-STD/.test(r)) re += ` Ele também passou pelos testes do padrão militar MIL-STD-810H, que simulam quedas e tombos do dia a dia.`;
  if(re) out.push(["Resistência", re]);
  return out.map(([k,v])=>`<p><b>${k}.</b> ${v}</p>`).join("");
}
function textoUpd(p){
  const s = p.specs;
  if(p.marca==="Apple") return " Na prática, quem gosta de ficar muitos anos com o mesmo celular costuma ser bem atendido pelo iPhone.";
  const anos = s.updOSN || s.updSegN || 0, seg = s.updSegN || 0;
  if(!anos) return "";
  return anos >= 6 ? ` Na prática, se você é do tipo que fica 5 ou 6 anos com o mesmo celular, ele acompanha o tempo todo.`
    : anos >= 4 ? ` Na prática, dá para usar com tranquilidade por uns 4 anos.`
    : seg >= 4 ? ` Na prática, as novidades do Android param de chegar em ${anos} ou ${anos+1} anos, mas ele segue protegido contra golpes e vírus por ${seg} anos.`
    : ` Na prática, é um celular para usar 2 ou 3 anos: depois disso, ele fica sem os recursos e as proteções mais recentes.`;
}

function notaFontes(p){
  const h = (p.historico||[]).slice().sort((x,y)=>y.data.localeCompare(x.data))[0];
  const of = p.ofertas && p.ofertas.pesquisa;
  return [h ? `Preço médio de ${dataHora(h.data)}.` : "", of ? `Ofertas pesquisadas em ${dataHora(of)}.` : "",
    "Fichas e preços a partir de Oficina da Net, Tecnoblog, Buscapé, Zoom e GSMArena. Preços mudam todo dia."].filter(Boolean).join(" ");
}

/* ---------- comparativo: dois aparelhos lado a lado ---------- */
const MES_IDX = {jan:0,fev:1,mar:2,abr:3,mai:4,jun:5,jul:6,ago:7,set:8,out:9,nov:10,dez:11};
function lancISO(s){ const m = String(s.lancamento||"").toLowerCase().match(/([a-zç]{3})\w*\/(\d{4})/); return m && MES_IDX[m[1]]!=null ? `${m[2]}-${String(MES_IDX[m[1]]+1).padStart(2,"0")}-15` : null; }
function seriePreco(p){
  const pts = (p.historico||[]).map(h=>({d:h.data, v:h.preco}));
  const l = lancISO(p.specs); if(l && p.precoN) pts.push({d:l, v:p.precoN});
  if(!pts.length || pts.every(x=>x.d < new Date().toISOString().slice(0,10).slice(0,8))) pts.push({d:new Date().toISOString().slice(0,10), v:p.atualN});
  return pts.sort((x,y)=>x.d.localeCompare(y.d));
}
function fichaCmpHTML(p, q){
  const L = [["Preço médio hoje",x=>`≈ ${brl(x.atualN)}`],["Preço de lançamento",x=>x.precoN?brl(x.precoN):"—"],["Lançamento",x=>x.specs.lancamento],["Tela",x=>x.specs.tela],["Taxa de atualização",x=>x.specs.taxa],["Processador",x=>x.specs.chip],["Memória RAM",x=>x.specs.ram],["Armazenamento",x=>x.specs.armaz],["Câmeras traseiras",x=>x.specs.camTras],["Câmera frontal",x=>x.specs.camFrontal],["Vídeo",x=>x.specs.video],["Bateria",x=>x.specs.bateria],["Carregamento",x=>x.specs.carga],["Resistência",x=>x.specs.resist],["Peso",x=>x.specs.peso],["Sistema",x=>x.specs.sistema],["Atualizações",x=>x.specs.updResumo]];
  const rows = L.map(([k,fn])=>{ const a=fn(p)||"—", b=fn(q)||"—"; return `<tr><th><span>${k}</span></th><td>${esc(a)}</td><td>${esc(b)}</td></tr>`; }).join("");
  return `<div class="ficha ficha-cmp"><h3>Ficha técnica lado a lado</h3><div class="fc-wrap"><table style="--n:2"><colgroup><col class="fc-c0"><col><col></colgroup><thead><tr><th></th><th>${esc(p.nome)}</th><th>${esc(q.nome)}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function precoChart2HTML(p, q){
  const MESES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
  const hoje = new Date().toISOString().slice(0,10), ano = hoje.slice(0,4), ini = ano+"-01-01";
  const t = d => new Date(d+"T12:00:00").getTime();
  /* série do ano: o último preço antes de janeiro vira o ponto de 1º de janeiro */
  const doAno = S => { const antes = S.filter(x=>x.d < ini).pop(), dentro = S.filter(x=>x.d >= ini && x.d <= hoje);
    return (antes ? [{d:ini, v:antes.v}] : []).concat(dentro); };
  const A = doAno(seriePreco(p)), Bq = doAno(seriePreco(q));
  if(!A.length || !Bq.length) return "";
  const all = A.concat(Bq), t0 = t(ini), t1 = t(hoje);
  const vmax = Math.max(...all.map(x=>x.v)), vmin = Math.min(...all.map(x=>x.v));
  const W=720,H=300,pl=56,pr=112,pt=32,pb=40, folga=(vmax-vmin)*.18||200, max=vmax+folga, min=Math.max(0,vmin-folga);
  const X = d => pl + (t(d)-t0)/(t1-t0)*(W-pl-pr), Y = v => pt + (max-v)/(max-min)*(H-pt-pb);
  const line = S => S.map((x,i)=>`${i?"L":"M"}${X(x.d).toFixed(1)} ${Y(x.v).toFixed(1)}`).join(" ");
  const mesAtual = +hoje.slice(5,7);
  const meses = MESES.slice(0, mesAtual).map((m,i)=>{ const d = `${ano}-${String(i+1).padStart(2,"0")}-01`, x = X(d);
    return `<line x1="${x}" x2="${x}" y1="${pt}" y2="${H-pb}" class="cg"/><text x="${x}" y="${H-pb+20}" text-anchor="${i===0?"start":"middle"}" class="pl">${m}</text>`; }).join("");
  const ticks = [vmin, (vmin+vmax)/2, vmax].map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" class="cg h"/><text x="${pl-8}" y="${Y(v)+4}" text-anchor="end" class="pl">${brl(Math.round(v/10)*10).replace("R$ ","")}</text>`).join("");
  const marca = (S, c) => {
    const ult = S[S.length-1], mx = S.reduce((a,b)=>b.v>a.v?b:a), mn = S.reduce((a,b)=>b.v<a.v?b:a);
    const lab = (x, txt, dy, cls) => { const px = X(x.d), anc = px > W-pr-80 ? "end" : px < pl+60 ? "start" : "middle";
      return `<text x="${px}" y="${Y(x.v)+dy}" text-anchor="${anc}" class="pv ${c} ${cls}">${txt}</text>`; };
    let o = S.map((x,i)=>`<circle cx="${X(x.d)}" cy="${Y(x.v)}" r="${i===S.length-1?5:3}" class="${c}"/>`).join("");
    if(mx !== ult) o += `<circle cx="${X(mx.d)}" cy="${Y(mx.v)}" r="6" class="${c} anel"/>` + lab(mx, `▲ ${brl(mx.v)}`, -12, "mx");
    if(mn !== ult && mn !== mx) o += `<circle cx="${X(mn.d)}" cy="${Y(mn.v)}" r="6" class="${c} anel"/>` + lab(mn, `▼ ${brl(mn.v)}`, 22, "mn");
    /* "hoje" fica à direita do último ponto, fora da área das linhas; se os dois finais estiverem perto, afasta um do outro */
    const outro = c==="c1" ? Bq[Bq.length-1] : A[A.length-1], perto = outro && Math.abs(Y(outro.v)-Y(ult.v)) < 32;
    const dy = perto ? (ult.v >= outro.v ? -10 : 18) : 5;
    o += `<text x="${X(ult.d)+12}" y="${Y(ult.v)+dy}" text-anchor="start" class="pv ${c} at"><tspan class="hj">hoje</tspan> ${brl(ult.v)}</text>`;
    return o; };
  return `<figure class="preco-chart cmp2 ano">
    <figcaption><b>Preço em ${ano}</b><span class="lg"><i class="l1"></i>${esc(p.nome)}<i class="l2"></i>${esc(q.nome)}</span></figcaption>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Preço do ${esc(p.nome)} e do ${esc(q.nome)} de janeiro de ${ano} até hoje">
      ${ticks}${meses}<line x1="${pl}" x2="${W-pr}" y1="${H-pb}" y2="${H-pb}" class="axis"/>
      <path d="${line(A)}" class="ln l1"/><path d="${line(Bq)}" class="ln l2"/>${marca(A,"c1")}${marca(Bq,"c2")}
    </svg>
    <small>▲ maior preço no ano · ▼ menor preço no ano · hoje = preço médio da última pesquisa. Valores aproximados das nossas pesquisas de preço.</small>
  </figure>`;
}
function personasCmpHTML(p, q){
  /* grade em linhas: os cards de mesma linha ficam com a mesma altura; no celular, --o reagrupa por aparelho */
  const A = PERFIL[p.id] || ["intermediario"], B = PERFIL[q.id] || ["intermediario"], n = Math.max(A.length, B.length);
  let h = `<h3 class="pe-h" style="--o:0">${esc(p.nome)}</h3><h3 class="pe-h" style="--o:10">${esc(q.nome)}</h3>`;
  for(let i=0;i<n;i++) h += (A[i] ? personaCard(A[i], i, 1+i) : `<div class="pe-vazio" aria-hidden="true"></div>`) + (B[i] ? personaCard(B[i], i, 11+i) : `<div class="pe-vazio" aria-hidden="true"></div>`);
  return `<div class="pe-cmp2">${h}</div>`;
}

function renderArticle(){
  const main = document.getElementById("content");
  const id = window.MQ_ARTICLE || location.hash.replace("#","");
  const a = MQ_DATA.articles.find(x=>x.id===id) || publicados().find(x=>x.phone===id) || publicados().sort(porData)[0];
  const p = P(a.phone), pc = PA(a, true), s = p.specs, B = MQ_DATA.bodies[a.id] || {}, S = B.secoes || {};
  const b = [S.abertura || B.abertura, S.para_quem || B.para_quem, S.veredito || B.veredito];
  const TIPO = {review:"Review", comparativo:"Comparativo", vale:"Vale a pena?", ocasiao:a.cat, novidade:"Novidade", lista:a.cat, noticia:(a.cat==="Curiosidade" ? "Curiosidade" : "Notícia")};
  document.title = `${a.titulo} · Bugsale`;
  const pct = p.precoN ? Math.round((1 - p.atualN/p.precoN)*100) : null;
  const brandPage0 = ({Samsung:"samsung.html",Apple:"iphone.html",Motorola:"motorola.html"}[p.marca]);
  const brandPage = brandPage0 ? R+brandPage0 : null;
  const oferece = `O ${esc(p.full)} tem tela ${esc(s.tela)} de ${esc(s.taxa)}${s.telaExt?`, além de uma tela externa ${esc(s.telaExt)}`:""}. O processador é o ${esc(s.chip)}${s.ram?`, com ${esc(s.ram)} de RAM`:""} e ${esc(s.armaz)} de armazenamento. Atrás, são ${esc(s.camTras)}${s.zoom?`, com zoom ${esc(s.zoom)}`:""}. Na frente, a câmera é de ${esc(s.camFrontal)}. A bateria tem ${esc(s.bateria)}, com carregamento de ${esc(s.carga)}, e a resistência é ${esc(s.resist)}.`;
  const preco = `${p.precoN?`Ele chegou ao Brasil por ${brl(p.precoN)}.`:"Ele não tem preço oficial de lançamento no Brasil."} Hoje, a média das ofertas está em cerca de <b>${brl(p.atualN)}</b>${pct>0?`, ${pct}% abaixo do lançamento`:""}. O menor preço que já vimos foi ${brl(s.minimoN)}.`;
  let upd = `Ele sai de fábrica com ${esc(s.sistema)}. `;
  if(p.marca==="Apple") upd += "A Apple não divulga um prazo oficial, mas historicamente os iPhones recebem de 5 a 7 anos de atualizações do iOS.";
  else {
    const os = s.updOSN ? (p.marca==="Xiaomi" ? `${s.updOSN} anos de atualizações do sistema` : `${s.updOSN} atualizações do Android`) : null;
    const seg = s.updSegN ? `${s.updSegN} anos de atualizações de segurança` : null;
    upd += os && seg ? `A ${p.marca} promete ${os} e ${seg}.` : os ? `A ${p.marca} promete ${os} e não informa por quanto tempo envia atualizações de segurança.` : seg ? `A ${p.marca} promete ${seg}, mas não diz quantas versões do sistema ele vai receber.` : `A ${p.marca} não divulgou a política de atualizações.`;
  }
  const ficha = [["Preço médio hoje",`≈ ${brl(p.atualN)}`,offBadge(p)],["Preço de lançamento",p.precoN?brl(p.precoN):null],["Lançamento",s.lancamento],["Tela",s.tela],["Taxa de atualização",s.taxa],["Tela externa",s.telaExt],["Processador",s.chip],["Memória RAM",s.ram],["Armazenamento",s.armaz],["Câmeras traseiras",s.camTras],["Zoom óptico",s.zoom],["Câmera frontal",s.camFrontal],["Vídeo",s.video],["Bateria",s.bateria],["Carregamento",s.carga],["Resistência",s.resist],["Peso",s.peso],["Espessura",s.espessura],["Sistema",s.sistema],["Atualizações",s.updResumo || "Não divulgado"]]
    .filter(r=>r[1]).map(r=>`<tr${r[2]!==undefined?' class="destaque"':""}><th>${r[0]}</th><td>${esc(r[1])}${r[2]?" "+r[2]:""}</td></tr>`).join("");
  const cmp = (a.tipo==="comparativo" && a.vs && P(a.vs)) ? P(a.vs) : null;
  const ind = cmp ? P(a.indicado || a.phone) : p, outro = cmp ? (ind===p ? cmp : p) : null;
  const ondeComprar = cmp ? `${ofertaMiniHTML(ind, `Onde comprar o ${esc(ind.nome)}, nossa indicação`)}${outro.ofertas && outro.ofertas.lista && outro.ofertas.lista.length ? `<details class="om-outro"><summary>Ver as ofertas do ${esc(outro.nome)}</summary>${ofertaMiniHTML(outro)}</details>` : ""}` : ofertaMiniHTML(p);
  const related = publicados().filter(x=>x.id!==a.id).sort((x,y)=>(P(y.phone).marca===p.marca)-(P(x.phone).marca===p.marca) || porData(x,y)).slice(0,4);
  const shareText = encodeURIComponent(`${a.titulo} · Bugsale`);
  if(a.tipo==="lista" || a.tipo==="noticia"){
    /* matéria livre: guia com vários celulares (lista) ou notícia da semana; texto em S.blocos */
    const inl = t => esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
    const pars = x => (Array.isArray(x)?x:[x]).filter(Boolean).map(t=>`<p>${inl(t)}</p>`).join("");
    const itemHTML = (it, i) => {
      let q = P(it.id);
      if(!q){ /* celular só do catálogo (sem página própria): foto, nome e preço médio do catálogo */
        const c = CAT().find(x=>x.id===it.id);
        if(!c && !it.nome) return "";
        q = c ? {id:c.id, full:`${c.marca==="Apple"?"":c.marca+" "}${c.nome}`, catImg:c.img, atualN:c.preco, precoN:null, ofertas:null, soCat:true}
              : {id:it.id, full:it.nome, catImg:it.img||null, atualN:null, precoN:null, ofertas:null, soCat:true, fora:true};   /* ainda não vendido no Brasil */
      }
      const ofs = (q.ofertas && q.ofertas.lista || []).filter(o=>o.preco).slice().sort((x,y)=>x.preco-y.preco), o = it.oferta || ofs[0];
      const hoje = o ? o.preco : q.atualN, art = publicados().find(x=>x.phone===q.id && x.id!==a.id);
      return `<section class="mt-item${it.alerta?" mt-alerta":""}${q.fora && !q.catImg?" mt-sem-img":""}">
        ${q.catImg ? `<div class="mt-item-img"><img src="${R}${q.catImg}" alt="${esc(q.full)}" loading="lazy"></div>` : q.fora ? "" : `<div class="mt-item-img">${img2(q)}</div>`}
        <div class="mt-item-txt">
          <span class="mt-faixa">${it.faixa ? esc(it.faixa) : String(i+1).padStart(2,"0")}</span>
          <h3>${esc(it.titulo || q.full)}</h3>
          ${pars(it.texto)}
          ${it.alt ? `<p class="mt-alt"><b>${it.altRot ? esc(it.altRot) : "Alternativa"}:</b> ${inl(it.alt)}</p>` : ""}
          <div class="mt-preco">${it.preco ? `<span><small>${esc(it.preco[0])}</small><b>${typeof it.preco[1]==="number" ? brlC(it.preco[1]) : esc(it.preco[1])}</b></span>` : `<span><small>${o ? `menor preço hoje · ${esc(o.loja)}${versaoTxt(o) ? ` · ${esc(versaoTxt(o))}` : ""}` : q.soCat ? "preço médio nas lojas" : "preço médio hoje"}</small><b>${brlC(hoje)}</b></span>`}${it.alvo ? `<span><small>bom preço</small><b class="mt-ok">até ${brl(it.alvo)}</b></span>` : ""}${q.precoN ? `<span><small>lançamento</small><s>${brl(q.precoN)}</s></span>` : ""}</div>
          <div class="mt-acoes">${o ? `<a class="btn primary"${trk(o,q,"artigo")} href="${esc(o.url)}" target="_blank" rel="sponsored nofollow noopener">Ver oferta ${o.loja==="Mercado Livre"?"no":"na"} ${esc(o.loja)} →</a>` : ""}${art ? `<a class="btn" href="${artURL(art)}">Ler a análise</a>` : q.fora ? "" : q.soCat ? `<a class="btn" href="${R}comparador.html">Ver no comparador</a>` : `<button class="btn" type="button" data-compare="${q.id}">Abrir no comparador</button>`}</div>
        </div></section>`;
    };
    const blocoHTML = (k, i) => k.h ? `<h2>${esc(k.h)}</h2>` : k.p ? pars(k.p) : k.item ? itemHTML(k.item, i) : k.lista ? `<ul>${k.lista.map(t=>`<li>${inl(t)}</li>`).join("")}</ul>`
      : k.grafico ? (g => { const mx = Math.max(...g.itens.map(t=>t[2])); return `<figure class="mt-graf"><figcaption><b>${esc(g.titulo)}</b>${g.sub ? `<span>${esc(g.sub)}</span>` : ""}</figcaption><div class="mg-cols">${g.itens.map((t,n)=>`<div class="mg-c${t[2]===mx ? " top" : ""}"><span class="mg-bar"><span class="mg-col" style="height:${(t[2]/mx*100).toFixed(1)}%"><span class="mg-v">${esc(t[3])}${t[4] ? `<small class="mg-nota">${esc(t[4])}</small>` : ""}</span><i></i></span></span><span class="mg-n"><b>${esc(t[0])}</b><small>${esc(t[1])}</small></span></div>`).join("")}</div></figure>`; })(k.grafico)
      : k.game ? `<section class="of-game mt-game" aria-label="Celular ideal"><div class="of-g-txt"><span class="of-k">${esc(k.game[0])}</span><h2>${esc(k.game[1])}</h2><p>${inl(k.game[2])}</p><div class="of-g-acts"><button type="button" class="of-g-btn" data-game-abre>${esc(k.game[3]||"Descobrir meu celular →")}</button></div></div><span class="of-chars" aria-hidden="true"><img src="${R}img/game/menina.webp" alt=""><img src="${R}img/game/menino.webp" alt=""><img src="${R}img/game/besouro.webp" alt=""></span></section>`
      : k.destaque ? `<aside class="mt-dest"><span class="kicker">${esc(k.destaque[0])}</span><p>${inl(k.destaque[1])}</p></aside>`
      : k.tabela ? `<div class="ficha mt-tab"><h3>${esc(k.tabela.titulo||"")}</h3><div class="fc-wrap"><table><thead><tr>${k.tabela.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${k.tabela.linhas.map(r=>`<tr>${r.map((x,j)=>j?`<td>${inl(x)}</td>`:`<th>${inl(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div></div>` : "";
    let n = 0; const corpo = (S.blocos||[]).map(k=>blocoHTML(k, k.item ? n++ : 0)).join("");
    /* guia com vários aparelhos: um botão por modelo, com a melhor oferta de cada um */
    const ofTopo = S.ofertas ? (() => {
      const bts = S.ofertas.map(e=>{
        const q = P(e.id), l = q && !e.url ? ((q.ofertas && q.ofertas.lista) || []).filter(o=>o.preco).slice().sort((x,y)=>x.preco-y.preco) : [];
        const o = e.url ? e : l[0], nome = e.nome || (q && q.nome) || "";
        const vv = o && o.gb ? " · " + (o.gb>=1000 ? o.gb/1000 + " TB" : o.gb + " GB") : "";
        return o ? `<a class="om-btn omm"${trk(o, q || {id:e.id, full:nome, nome}, "artigo-topo")} href="${esc(o.url)}" target="_blank" rel="sponsored nofollow noopener"><span class="omm-n">${esc(nome)}</span><span class="omm-l"><small>${esc(o.loja)}${vv}</small><b>${brlC(o.preco)} <i aria-hidden="true">↗</i></b></span></a>`
                 : `<span class="om-btn omm vazio" aria-disabled="true"><span class="omm-n">${esc(nome)}</span><span class="omm-l"><small>${esc(e.txt || "sem oferta hoje")}</small></span></span>`;
      }).join("");
      return `<section class="ofertas-mini om-topo om-multi om-varios" aria-label="Melhores ofertas de cada modelo"><div class="om-head"><b>Melhores ofertas de cada um</b><span>Pesquisa em ${dataBR(S.ofertasData || a.data)}</span></div><div class="om-row">${bts}</div></section>`;
    })() : "";
    const kick = a.tipo==="noticia" ? (a.cat==="Curiosidade" ? "Curiosidade" : "Notícia") : (a.cat || "Guia");
    main.innerHTML = `
  <article class="post post-mt post-${a.tipo}">
    <nav class="crumb" aria-label="Você está em"><a href="${R}index.html">Início</a> / ${esc(kick)}</nav>
    <div class="post-head">
      <span class="kicker">${esc(kick)}</span>
      <h1>${esc(a.titulo)}</h1>
      <p class="dek">${esc(a.dek)}</p>
      <div class="author">
        <div class="meta"><span class="avatar">${LOGO_SQ}</span><span class="who"><b>Equipe Bugsale</b><span class="sep" aria-hidden="true">·</span><time datetime="${a.data}">${dataBR(a.data)}</time></span></div>
        <div class="share"><a class="ico-btn wa" href="https://wa.me/?text=${shareText}%20${encodeURIComponent(location.href)}" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp" title="Compartilhar no WhatsApp">${ICO_WA}</a><button type="button" class="ico-btn" id="copyLink" aria-label="Copiar link" title="Copiar link">${ICO_LINK}</button></div>
      </div>
    </div>
    ${ofTopo}
    ${a.capa ? `<figure class="cover"><div class="art ${vcls(pc)}">${visual(pc)}</div><figcaption>${esc(a.capa.credito)}.</figcaption></figure>` : ""}
    <div class="post-body">
      ${b[0] ? `<p class="lede">${inl(b[0])}</p>` : ""}
      ${corpo}
      ${b[2] ? `<blockquote class="verdict"><span class="kicker">${a.tipo==="noticia" ? "O que muda para você" : "Resumo Bugsale"}</span><p>${inl(b[2])}</p></blockquote>` : ""}
      <div class="cta-compare"><div><b>Ainda em dúvida?</b><span>Coloque dois ou três modelos lado a lado no comparador.</span></div><a class="btn primary" href="${R}comparador.html">Abrir o comparador →</a></div>
      <p class="note">${S.fontes ? "Fontes: " + S.fontes.map(f=>`<a href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join(", ") + ". " : ""}${a.tipo==="noticia" ? `Informações reunidas em ${dataBR(a.data)}.` : `Preços conferidos em ${dataBR(a.data)}; mudam ao longo do dia, então confira na loja antes de fechar a compra.`}</p>
    </div>
  </article>
  <div class="section-title"><h2>Leia também</h2><a href="${R}index.html">Ver todos →</a></div>
  <div class="h-grid">${related.slice(0,4).map(recenteHTML2).join("")}</div>`;
  } else
  if(a.tipo==="novidade"){
    const T = S.tabela || {cols:[], linhas:[]};
    const tab = `<div class="ficha ficha-cmp ficha-nov"><h3>${esc(T.titulo || "Ficha técnica")}</h3><div class="fc-wrap"><table style="--n:${T.cols.length}"><colgroup><col class="fc-c0">${T.cols.map(()=>"<col>").join("")}</colgroup><thead><tr><th></th>${T.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${T.linhas.map(l=>`<tr><th><span>${esc(l[0])}</span></th>${l.slice(1).map(v=>`<td>${esc(v||"—")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${T.nota?`<small class="fc-nota">${esc(T.nota)}</small>`:""}</div>`;
    const par = x => (Array.isArray(x)?x:[x]).filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join("");
    main.innerHTML = `
  <article class="post post-nov">
    <nav class="crumb" aria-label="Você está em"><a href="${R}index.html">Início</a> / ${brandPage?`<a href="${brandPage}">${esc(p.marcaMenu)}</a>`:esc(p.marcaMenu)}</nav>
    <div class="post-head">
      <span class="kicker">Novidade · <span class="brandtag">${esc(p.marcaMenu)}</span></span>
      <h1>${esc(a.titulo)}</h1>
      <p class="dek">${esc(a.dek)}</p>
      <div class="author">
        <div class="meta"><span class="avatar">${LOGO_SQ}</span><span class="who"><b>Equipe Bugsale</b><span class="sep" aria-hidden="true">·</span><time datetime="${a.data}">${dataBR(a.data)}</time></span></div>
        <div class="share"><a class="ico-btn wa" href="https://wa.me/?text=${shareText}%20${encodeURIComponent(location.href)}" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp" title="Compartilhar no WhatsApp">${ICO_WA}</a><button type="button" class="ico-btn" id="copyLink" aria-label="Copiar link" title="Copiar link">${ICO_LINK}</button></div>
      </div>
    </div>
    ${p.ofertas && p.ofertas.lista && p.ofertas.lista.length ? ofertaMiniHTML(p, "Melhores ofertas encontradas", "om-topo") : `<section class="ofertas-mini om-topo om-nada" aria-label="Onde comprar"><div class="om-head"><b>Melhores ofertas encontradas</b></div><p class="om-nada-t">Nenhum link de oferta deste produto foi encontrado.</p></section>`}
    <figure class="cover"><div class="art ${vcls(pc)}">${visual(pc)}</div><figcaption>${esc(pc.foto ? pc.foto.credito : "")}.</figcaption></figure>
    <div class="post-body">
      <p class="lede">${esc(b[0])}</p>
      <h2>O que já se sabe</h2>${par(S.oferece)}
      ${tab}
      <h2>Quanto deve custar</h2>${par(S.preco)}
      <h2>Contra quem ele briga</h2>${par(S.concorrentes)}
      <h2>Para quem ele faz sentido</h2>${par(b[1])}
      <blockquote class="verdict"><span class="kicker">O que esperar</span><p>${esc(b[2])}</p></blockquote>
      <div class="tags"><a href="${brandPage||R+"index.html"}">${esc(p.marcaMenu)}</a><span>${esc(a.cat)}</span><span>Dobráveis</span></div>
      <p class="note">${S.fontes ? "Fontes: " + S.fontes.map(f=>`<a href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join(", ") + ". " : ""}Informações reunidas em ${dataBR(a.data)}. Especificações e preço ainda não confirmados pela fabricante.</p>
    </div>
  </article>
  <div class="section-title"><h2>Leia também</h2><a href="${R}index.html">Ver todos →</a></div>
  <div class="h-grid">${related.slice(0,4).map(recenteHTML2).join("")}</div>`;
  } else
  main.innerHTML = `
  <article class="post">
    <nav class="crumb" aria-label="Você está em"><a href="${R}index.html">Início</a> / ${brandPage?`<a href="${brandPage}">${esc(p.marcaMenu)}</a>`:esc(p.marcaMenu)}</nav>
    <div class="post-head">
      <span class="kicker">${esc(TIPO[a.tipo]||a.cat)} · <span class="brandtag">${esc(p.marcaMenu)}</span></span>
      <h1>${esc(a.titulo)}</h1>
      <p class="dek">${esc(a.dek)}</p>
      <div class="head-ofertas">${ofertaHTML(p)}</div>
      <div class="author">
        <div class="meta"><span class="avatar">${LOGO_SQ}</span><span class="who"><b>Equipe Bugsale</b><span class="sep" aria-hidden="true">·</span><time datetime="${a.data}">${dataBR(a.data)}</time></span></div>
        <div class="share"><a class="ico-btn wa" href="https://wa.me/?text=${shareText}%20${encodeURIComponent(location.href)}" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp" title="Compartilhar no WhatsApp">${ICO_WA}</a><button type="button" class="ico-btn" id="copyLink" aria-label="Copiar link" title="Copiar link">${ICO_LINK}</button></div>
      </div>
      <figure class="cover cover-side" aria-hidden="true"><div class="art ${vcls(pc)}">${visual(pc)}${pc.foto ? "" : `<span class="watermark">${brl(p.atualN).replace("R$ ","")}</span>`}</div></figure>
    </div>
    ${ofertaMiniHTML(ind, cmp ? `Melhores ofertas do ${esc(ind.nome)}` : "Melhores ofertas encontradas", "om-topo")}
    <figure class="cover">
      <div class="art ${vcls(pc)}">${visual(pc)}${pc.foto ? "" : `<span class="watermark">${brl(p.atualN).replace("R$ ","")}</span>`}</div>
        <figcaption>${pc.capa ? `${esc(pc.foto.credito)}.` : p.foto ? `${esc(p.full)} no dia a dia. ${esc(p.foto.credito)}.` : `${esc(p.full)}. Imagem do aparelho: divulgação (via GSMArena).`}</figcaption>
    </figure>
    <div class="post-body">
      <p class="lede">${esc(b[0])}</p>
      <h2>O que ele oferece</h2>${S.oferece ? S.oferece.map(x=>Array.isArray(x) ? `<p><b>${esc(x[0])}.</b> ${esc(x[1])}</p>` : `<p>${esc(x)}</p>`).join("") : textoOferece(a.phone, p)}
      ${cmp ? fichaCmpHTML(p, cmp) : `<div class="ficha"><h3>Ficha técnica</h3><table>${ficha}</table></div>`}
      <h2>Quanto custa hoje</h2>${para(S.preco ? esc(S.preco) : preco)}
      ${cmp ? precoChart2HTML(p, cmp) : precoChartHTML(p)}
      ${cmp ? `<div class="alvo-cmp">${alvoHTML(a, p).replace("<b>", `<b>${esc(p.nome)} · `)}${alvoHTML({alvo:a.alvoVs}, cmp).replace("<b>", `<b>${esc(cmp.nome)} · `)}</div>` : alvoHTML(a, p)}
      <h2>Atualizações</h2>${para(S.atualizacoes ? esc(S.atualizacoes) : upd + textoUpd(p))}
      ${galeriaHTML(p)}
      <h2>Para quem vale</h2>${para(esc(b[1]))}
      ${cmp ? personasCmpHTML(p, cmp) : personasHTML(a.phone)}
      <blockquote class="verdict"><span class="kicker">Veredito Bugsale</span><p>${esc(b[2])}</p></blockquote>
      ${ondeComprar}
      <div class="cta-compare"><div><b>Compare com outros celulares</b><span>Coloque o ${esc(p.nome)} lado a lado com outro modelo.</span></div><button class="btn primary" type="button" data-compare="${a.phone}">Abrir no comparador →</button></div>
      <div class="tags"><a href="${brandPage||R+"index.html"}">${esc(p.marcaMenu)}</a><span>${esc(a.cat)}</span><span>Celulares</span></div>
      <p class="note">${notaFontes(p)}</p>
    </div>
  </article>
  <div class="section-title"><h2>Leia também</h2><a href="${R}index.html">Ver todos →</a></div>
  ${document.documentElement.classList.contains("v2") ? `<div class="h-grid">${related.slice(0,4).map(recenteHTML2).join("")}</div>` : `<div class="grid4 swipe">${related.map(cardHTML).join("")}</div>`}`;
  reveal(main);
  /* ficha lado a lado: coluna dos itens estreita; as dos aparelhos dividem o resto igualmente */
  const ajustaFicha = () => main.querySelectorAll(".ficha-cmp table").forEach(t=>{
    /* rótulos agora são pequenos e em caixa alta: coluna fixa e estreita, o resto fica para os aparelhos */
    const c0 = t.querySelector(".fc-c0"); if(c0) c0.style.width = "136px";
  });
  ajustaFicha(); addEventListener("resize", ajustaFicha);
  const cp = document.getElementById("copyLink");
  const canShare = !!navigator.share && window.matchMedia("(pointer:coarse)").matches;
  if(canShare){ cp.setAttribute("aria-label","Compartilhar"); cp.title = "Compartilhar"; }
  cp.addEventListener("click", async ()=>{
    if(canShare){ try{ await navigator.share({title:a.titulo, text:a.dek, url:location.href}); }catch(e){} return; }
    try{ await navigator.clipboard.writeText(location.href); toast("Link copiado"); cp.classList.add("ok"); setTimeout(()=>cp.classList.remove("ok"),1600); }catch(e){ toast("Não deu para copiar o link"); }
  });
}



/* ---------- ranking de custo-benefício ---------- */
/* Metade 1: nota da crítica = média agregada de reviews (Notebookcheck "Average Score"). */
const NBC = "https://www.notebookcheck.net/";
const CRITICA = {
  "galaxy-a07":      [69.67, 3,   "Samsung-Galaxy-A07.1169741.0.html"],
  "galaxy-a17-5g":   [73.28, 37,  "Samsung-Galaxy-A17-5G.1136906.0.html"],
  "galaxy-a57":      [78.1,  75,  "Samsung-Galaxy-A57.1262288.0.html"],
  "galaxy-s26":      [82.17, 68,  "Samsung-Galaxy-S26.1243976.0.html"],
  "galaxy-s26-ultra":[88.96, 114, "Samsung-Galaxy-S26-Ultra.1244015.0.html"],
  "iphone-15":       [83.79, 74,  "Apple-iPhone-15.755495.0.html"],
  "iphone-16":       [86,    72,  "Apple-iPhone-16.891591.0.html"],
  "iphone-17":       [89.88, 77,  "Apple-iPhone-17.1134180.0.html"],
  "moto-g86":        [79.76, 25,  "Motorola-Moto-G86.1074931.0.html"],
  "moto-g-max":      [74.6,  1,   "Motorola-Moto-G87-Reviews-and-Specs.1318625.0.html", "Nota do Moto G87, versão global do Moto G Max"],
  "edge-70":         [81.97, 67,  "Motorola-Edge-70.1179499.0.html"],
  "edge-70-pro":     [82.56, 20,  "Motorola-Edge-70-Pro.1307318.0.html"],
  "razr-70-ultra":   [77.93, 37,  "Motorola-Razr-70-Ultra.1309415.0.html"],
  "poco-x8-pro":     [85.1,  29,  "Xiaomi-Poco-X8-Pro.1256160.0.html"],
  "poco-x8-pro-max": [85.04, 41,  "Xiaomi-Poco-X8-Pro-Max.1245768.0.html"]
};
/* Metade 2: laboratório + ficha. Desempenho = Geekbench 6 multi-core (resultados típicos publicados). */
const GEEKBENCH = {
  "galaxy-a07":1970, "galaxy-a17-5g":2090, "galaxy-a57":4500, "galaxy-s26":10700, "galaxy-s26-ultra":10900,
  "iphone-15":6500, "iphone-16":8360, "iphone-17":9400, "moto-g86":3000, "moto-g-max":2100,
  "edge-70":4180, "edge-70-pro":6560, "razr-70-ultra":8500, "poco-x8-pro":6480, "poco-x8-pro-max":8470
};
const GB_MAX = Math.max(...Object.values(GEEKBENCH));
const PESOS = [["desempenho","Desempenho",25],["camera","Câmera",20],["tela","Tela",15],["bateria","Bateria",20],["atualizacoes","Atualizações",20]];
const clamp = (v,a=0,b=10) => Math.max(a,Math.min(b,v));
function notas(id, p){
  const s = p.specs, cam = s.camTras || "", est = [];
  const gb = GEEKBENCH[id];
  const desempenho = gb ? clamp(gb / GB_MAX * 10) : 5;
  if(!gb) est.push("desempenho");
  let camera = 3;
  if(/OIS/.test(cam)) camera += 2;
  const uw = cam.match(/(\d+) MP ultrawide/); if(uw) camera += +uw[1] >= 48 ? 1.5 : +uw[1] >= 8 ? .75 : .25;
  const teles = (cam.match(/tele|periscópio/g) || []).length; camera += teles >= 2 ? 3 : teles ? 2 : 0;
  if(/^200 MP/.test(cam)) camera += .5;
  if(/8K/.test(s.video)) camera += .5; else if(/4K a (60|120)/.test(s.video)) camera += .25;
  const hz = {60:4,90:6,120:8,144:9,165:10}[s.taxaN] ?? 6;
  let tela = hz + (/LTPO/.test(s.tela) ? .5 : 0) - (/LCD/.test(s.tela) ? 1.5 : 0) - (/720×/.test(s.tela) ? 1 : 0);
  let carga = s.cargaN; if(!carga){ carga = 20; est.push("bateria"); }
  const bateria = clamp((s.bateriaN-3000)/5500*7, 0, 7) + clamp(carga/100*3, 0, 3);
  let os = s.updOSN, seg = s.updSegN;
  if(p.marca === "Apple"){ os = os ?? 6; seg = seg ?? 6; est.push("atualizacoes"); }
  else { os = os ?? 1; seg = seg ?? os; }
  const atualizacoes = clamp(os*.9 + seg*.6);
  const n = {desempenho, camera:clamp(camera), tela:clamp(tela), bateria:clamp(bateria), atualizacoes};
  n.tecnica = PESOS.reduce((t,[k,,w])=>t + n[k]*w/100, 0);
  const c = CRITICA[id];
  n.critica = c ? c[0] / 10 : n.tecnica;
  n.reviews = c ? c[1] : 0;
  n.final = (n.critica + n.tecnica) / 2;
  n.est = est;
  return n;
}
function renderRanking(){
  const main = document.getElementById("content");
  const lista = Object.entries(MQ_DATA.phones).map(([id,p])=>({id, p, n:notas(id,p)}));
  lista.forEach(x => x.raw = x.n.final / Math.sqrt(x.p.atualN));
  const max = Math.max(...lista.map(x=>x.raw));
  lista.forEach(x => x.cb = x.raw / max * 10);
  let ordem = "cb";
  const fmt = v => v.toFixed(1).replace(".", ",");
  const draw = () => {
    const ord = lista.slice().sort((a,b)=> ordem==="cb" ? b.cb-a.cb : ordem==="nota" ? b.n.final-a.n.final : ordem==="critica" ? b.n.critica-a.n.critica : a.p.atualN-b.p.atualN);
    const top = ord.slice(0,10);
    const revs = x => x.n.reviews < 5 ? `poucos reviews (${x.n.reviews})` : `${x.n.reviews} reviews`;
    const bars = x => `<div class="bars"><p class="bars-title">Laboratório e ficha · ${fmt(x.n.tecnica)}</p>${PESOS.map(([k,l])=>`<div class="crit"><span>${l}</span><i style="--v:${x.n[k]*10}%"></i><em>${fmt(x.n[k])}${x.n.est.includes(k)?"*":""}</em></div>`).join("")}</div>`;
    const scores = (x,hl) => `<div class="scores">
        <div class="crt"><small>Crítica</small>${fmt(x.n.critica)}<span class="rv">${revs(x)}</span></div>
        <div class="tec"><small>Nota final</small>${fmt(x.n.final)}</div>
        <div class="cb${hl?" top":""}"><small>Custo-benefício</small>${fmt(x.cb)}</div></div>`;
    document.getElementById("rankPodium").innerHTML = top.slice(0,3).map((x,i)=>`
      <a class="pod pod-${i+1}" href="${R}artigos/${x.id}/${window.MQ_DIRINDEX || ""}">
        <span class="medal">${i+1}º</span>
        <div class="pod-photo"><img src="${R}${x.p.img}" alt="${esc(x.p.full)}" width="160" height="212"></div>
        <div class="who"><span class="kicker"><span class="brandtag">${esc(x.p.marcaMenu)}</span></span><b>${esc(x.p.nome)}</b><span class="price">≈ ${brl(x.p.atualN)} ${offBadge(x.p)}</span></div>
        ${scores(x, i===0)}
        ${bars(x)}
      </a>`).join("");
    document.getElementById("rankList").innerHTML = top.slice(3).map((x,i)=>`
      <a class="rank-row" href="${R}artigos/${x.id}/${window.MQ_DIRINDEX || ""}">
        <span class="pos">${i+4}</span>
        <img src="${R}${x.p.img}" alt="" width="160" height="212">
        <div class="who"><span class="kicker"><span class="brandtag">${esc(x.p.marcaMenu)}</span></span><b>${esc(x.p.nome)}</b><span class="price">≈ ${brl(x.p.atualN)} ${offBadge(x.p)}</span></div>
        ${bars(x)}
        ${scores(x, false)}
      </a>`).join("");
    document.querySelectorAll(".sort button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.o===ordem));
  };
  const fontes = Object.entries(CRITICA).filter(([id])=>MQ_DATA.phones[id]).map(([id,[v,n,u,obs]])=>
    `<li><a href="${NBC}${u}" target="_blank" rel="noopener">${esc(MQ_DATA.phones[id].nome)}</a> ${String(v).replace(".", ",")}% · ${n} ${n===1?"review":"reviews"}${obs?` <em>(${esc(obs)})</em>`:""}</li>`).join("");
  main.innerHTML = `
    <header class="brand-head rank-head"><div><span class="kicker">Ranking · Top 10</span><h1>Custo-benefício</h1></div>
      <p>Metade da nota vem da crítica especializada, a média das avaliações publicadas por sites de tecnologia do mundo todo. A outra metade vem de testes de laboratório e da ficha técnica. Depois comparamos com o preço médio de hoje.</p></header>
    <div class="sort" role="group" aria-label="Ordenar ranking">
      <span>Ordenar por</span>
      <button type="button" data-o="cb">Custo-benefício</button>
      <button type="button" data-o="nota">Nota final</button>
      <button type="button" data-o="critica">Crítica</button>
      <button type="button" data-o="preco">Menor preço</button>
    </div>
    <details class="box method">
      <summary><b>Como calculamos</b><span class="weights"><span>Crítica <em>50%</em></span><span>Laboratório e ficha <em>50%</em></span></span></summary>
      <div class="method-body">
        <p><b>Crítica (50%):</b> média das notas de reviews de sites reconhecidos, agregada pelo Notebookcheck. Quanto mais reviews, mais confiável. Abaixo de 5 avisamos "poucos reviews".</p>
        <p><b>Laboratório e ficha (50%):</b> desempenho ${PESOS[0][2]}%, câmera ${PESOS[1][2]}%, tela ${PESOS[2][2]}%, bateria ${PESOS[3][2]}% e atualizações ${PESOS[4][2]}%.</p>
        <p><b>Desempenho:</b> Geekbench 6 multi-core. O mais rápido da lista vale 10 e os outros são proporcionais.</p>
        <p><b>Câmera:</b> estabilização (OIS), ultrawide, teleobjetiva e gravação em 4K ou 8K.</p>
        <p><b>Tela:</b> taxa de atualização, com ajuste para LTPO, LCD e resolução baixa.</p>
        <p><b>Bateria:</b> capacidade em mAh e velocidade de carga.</p>
        <p><b>Atualizações:</b> versões do sistema e anos de segurança prometidos.</p>
        <p><b>Custo-benefício:</b> nota final dividida pela raiz do preço médio atual. O melhor da lista fica com 10.</p>
        <p class="fine">* Estimativa: a Apple não divulga prazo de atualizações nem a potência de carga com fio de alguns iPhones.</p>
        <div class="fontes"><p><b>Fontes da nota da crítica</b></p><ul>${fontes}</ul></div>
      </div>
    </details>
    <div id="rankPodium" class="podium"></div>
    <div id="rankList" class="rank-list"></div>
    </div>`;
  main.querySelectorAll(".sort button").forEach(b=>b.addEventListener("click",()=>{ ordem = b.dataset.o; draw(); }));
  draw();
  reveal(main);
}

/* "Role para ver mais": rolagem suave até "Mais recentes" */
document.addEventListener("click", e=>{
  const b = e.target.closest(".scroll-btn");
  if(!b) return;
  const alvo = document.getElementById("mais");
  if(!alvo) return;
  e.preventDefault();
  const off = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const ini = window.scrollY, fim = alvo.getBoundingClientRect().top + ini - off - 8;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){ window.scrollTo(0, fim); return; }
  const dur = Math.min(1200, Math.max(700, Math.abs(fim-ini)*0.9)), t0 = performance.now();
  const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;   /* acelera e desacelera devagar */
  const passo = now => { const t = Math.min(1,(now-t0)/dur); window.scrollTo(0, ini+(fim-ini)*ease(t)); if(t<1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
});

/* abre o comparador já com o celular escolhido */
document.addEventListener("click", e=>{
  const t = e.target.closest("[data-compare]");
  if(!t) return;
  e.preventDefault();
  try{ localStorage.setItem("cmp-sel2", JSON.stringify([t.dataset.compare, null])); }catch(err){}
  location.href = comTema(R+"comparador.html") || R+"comparador.html";
});

try{ if("scrollRestoration" in history) history.scrollRestoration = "manual"; }catch(e){}
window.addEventListener("pageshow", e=>{ if(!e.persisted && !location.hash) window.scrollTo(0,0); });
document.addEventListener("DOMContentLoaded", ()=>{ if(!location.hash) window.scrollTo(0,0); });

/* ================= catálogo (68 modelos): notas, ranking e comparador ================= */
const CHIP_GB = [  /* Geekbench 6 multi-core aproximado por processador (estimativa quando não há medição própria) */
  [/8 Elite Extreme Gen 6/i,11500],[/A20 Pro/i,11000],[/8 Elite Gen 5|8 Gen 5|Dimensity 9500/i,10500],[/A19 Pro/i,10000],[/Exynos 2600/i,10000],
  [/8 Elite/i,9600],[/A19/i,9400],[/Dimensity 9400/i,9300],[/A18/i,8360],[/Exynos 2500/i,8000],[/A17 Pro/i,7200],[/Exynos 2400/i,7000],
  [/A16/i,6500],[/Dimensity 8500/i,6500],[/Dimensity 8400/i,6000],[/Exynos 1680/i,4500],[/7 Gen 4/i,4200],[/Exynos 1580/i,4000],
  [/6 Gen 5/i,3800],[/7s Gen 4/i,3500],[/Dimensity 7450/i,3500],[/Exynos 1480/i,3400],[/7s Gen 3/i,3200],[/Dimensity 7300/i,3000],
  [/6s Gen 4/i,3000],[/6 Gen 3/i,2900],[/T760/i,2300],[/4 Gen 4/i,2200],[/Exynos 1330/i,2090],[/Dimensity 6[34]00/i,2000],
  [/G100|G99/i,1950],[/Exynos 1280/i,1900],[/685/i,1700],[/G8[15]/i,1350]];
const CAT = () => MQ_DATA.cat || [];
const catP = c => c.antigo ? P(c.antigo) : null;
function notasCat(c){
  const est = [];
  let gb = c.antigo && GEEKBENCH[c.antigo];
  if(!gb){ const m = CHIP_GB.find(([r])=>r.test(c.chip||"")); gb = m ? m[1] : 2500; est.push("desempenho"); }
  const desempenho = clamp(gb / 11500 * 10);
  const cams = (c.cams||[]).join(" | ");
  let camera = 3;
  if(/OIS/i.test(cams)) camera += 2;
  const uw = (c.cams||[]).find(x=>/ultrawide/i.test(x)); if(uw){ const mp = +(uw.match(/(\d+)\s*MP/i)||[0,0])[1]; camera += mp>=48 ? 1.5 : mp>=8 ? .75 : .25; }
  const teles = (c.cams||[]).filter(x=>/tele|periscope/i.test(x)).length; camera += teles>=2 ? 3 : teles ? 2 : 0;
  if(/^200\s*MP/i.test((c.cams||[])[0]||"")) camera += .5;
  if(/8K/i.test(c.video||"")) camera += .5; else if(/4K/i.test(c.video||"")) camera += .25;
  const hz = c.tela.hz || (c.marca==="Apple" ? 60 : 90);
  let tela = ({60:4,90:6,120:8,144:9,165:10,185:10}[hz] ?? 7) + (/LTPO/i.test(c.tela.tec||"") ? .5 : 0) - (/LCD/i.test(c.tela.tec||"") ? 1.5 : 0) - (/^720|x 720|720 x/.test(c.tela.res||"") ? 1 : 0);
  let carga = c.carga; if(!carga){ carga = c.marca==="Apple" ? 25 : 18; est.push("bateria"); }
  const bateria = clamp(((c.bat||4000)-3000)/5500*7, 0, 7) + clamp(carga/100*3, 0, 3);
  const anos = t => +((String(c.upd||"").match(new RegExp("(\\d+) anos \\("+t)))||[0,0])[1];
  let os = anos("sistema"), seg = anos("segurança") || os;
  if(c.marca==="Apple"){ os = os || 6; seg = seg || 6; est.push("atualizacoes"); }
  else if(!os){ os = 1; seg = seg || 2; est.push("atualizacoes"); }
  const atualizacoes = clamp(os*.9 + seg*.6);
  const n = {desempenho, camera:clamp(camera), tela:clamp(tela), bateria:clamp(bateria), atualizacoes};
  n.tecnica = PESOS.reduce((t,[k,,w])=>t + n[k]*w/100, 0);
  const cr = c.antigo && CRITICA[c.antigo];
  if(c.critica && c.critica.nota != null){ n.critica = c.critica.nota; n.reviews = c.critica.n; }   // catálogo: média de análises editoriais (nota em 10)
  else { n.critica = cr ? cr[0]/10 : null; n.reviews = cr ? cr[1] : 0; }
  n.final = n.critica != null ? (n.critica + n.tecnica)/2 : n.tecnica;
  const p = catP(c); n.preco = c.preco || (p ? p.atualN : null);
  n.est = est;
  return n;
}
const MARCA_COR = {Samsung:"#1428A0",Apple:"#1C1C1C",Motorola:"#5C88DA",Redmi:"#FF6900",POCO:"#FFD000",Xiaomi:"#FF6900"};
function catImg(c, cls){
  const p = catP(c);
  if(c.img || p) return `<img class="${cls||""}" src="${R}${c.img || p.cut}" alt="${esc(c.marca+" "+c.nome)}" loading="lazy">`;
  return `<span class="cat-ico ${cls||""}" aria-hidden="true"><svg viewBox="0 0 40 64"><rect x="2" y="2" width="36" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="2"/><rect x="15" y="6" width="10" height="2" rx="1" fill="currentColor"/></svg><b style="color:${MARCA_COR[c.marca]||"currentColor"}">${esc(c.marca[0])}</b></span>`;
}
const ICO_NBR = `<span class="ico-nbr" role="img" aria-label="Venda no Brasil não confirmada" title="Venda no Brasil não confirmada"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M1.5 8h13M8 1.5c-2.2 2-2.2 11 0 13M8 1.5c2.2 2 2.2 11 0 13" fill="none" stroke="currentColor" stroke-width="1.1"/></svg></span>`;
const PESQ_DATA = () => { const d = CAT().map(c=>c.precoInfo&&c.precoInfo.data).filter(Boolean).sort().pop(); return d ? d.split("-").reverse().join("/") : "—"; };
const SEG_NOME = {topo:"Topo de linha", intermediario:"Intermediário", entrada:"Entrada"};
const nota1 = v => v == null ? "—" : v.toFixed(1).replace(".", ",");

const ORD_NOME = {cb:"custo-benefício", nota:"nota final", critica:"nota da crítica"};
function resumoCat(c){
  const t = c.tela || {}, p = [];
  if(t.tec) p.push(`tela ${t.tec.replace(/\s*\d+X$/i,"")}${t.hz?` de ${t.hz} Hz`:""}`);
  if((c.cams||[]).some(x=>/OIS/i.test(x))) p.push("câmera com estabilização");
  if(c.bat) p.push(`bateria de ${c.bat.toLocaleString("pt-BR")} mAh`);
  const os = +(String(c.upd||"").match(/(\d+) anos \(sistema/)||[0,0])[1]; if(os) p.push(`${os} anos de sistema`);
  const s = p.join(", "); return s ? s[0].toUpperCase()+s.slice(1) : "";
}
function painelRk(x, pos, ordem){
  const c = x.c, n = x.n, src = c.img || (catP(c) ? catP(c).cut : null);
  const fmt = v => v==null ? "—" : nota1(v);
  const cor = v => v < 4 ? "#D9534F" : v >= 7 ? "#2FA86B" : "var(--v-gold)";
  const anel = (v, cr) => `<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" fill="none" stroke="var(--v-line)" stroke-width="6"/>${v!=null?`<circle cx="36" cy="36" r="30" fill="none" stroke="${cr}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(v/10*188.5).toFixed(1)} 188.5" transform="rotate(-90 36 36)"/>`:""}<text x="36" y="42" text-anchor="middle">${v!=null?fmt(v):"—"}</text></svg>`;
  const POS = [["Câmera","camera",16,24],["Desempenho","desempenho",16,176],["Bateria","bateria",16,328],["Tela","tela",272,88],["Atualizações","atualizacoes",272,248]];
  const etq = POS.map(([t,k,l,tp])=>`<div class="xp-tag" style="left:${l}px;top:${tp}px"><span>${t}${n.est.includes(k)?" <em title=\"Estimado pela ficha\">*</em>":""}</span><b>${fmt(n[k])}</b><i style="--p:${n[k]*10}%;--c:${cor(n[k])}"></i></div>`).join("");
  const camadas = src ? Array.from({length:14},(_,i)=>`<img class="ly" src="${R}${src}" alt="" style="transform:translateZ(-${((i+1)*1.4).toFixed(1)}px)">`).join("") : "";
  const tel = src ? `<div class="xp-tel" style="--m:url('${R}${src}')"><div class="cam">${camadas}</div><img class="fr" src="${R}${src}" alt="${esc(c.marca+" "+c.nome)}"><span class="brilho"></span><img class="ref" src="${R}${src}" alt=""></div>` : `<div class="xp-tel xp-semfoto">${catImg(c)}</div>`;
  const pr = n.preco, pi = c.precoInfo || {};
  const baixo = pr ? Math.round(pr*.9/10)*10 : null, alto = pr ? Math.round(pr*1.1/10)*10 : null;
  const regua = pr ? `<div class="xp-preco"><h4>Quanto pagar</h4><p>Preço aproximado de hoje${pi.canais?`, pesquisado em ${pi.canais} ${pi.canais>1?"lojas":"loja"}`:""}${pi.data?` em ${pi.data.slice(8,10)}/${pi.data.slice(5,7)}`:""}${pi.gb?`, versão de ${pi.gb>=1000?pi.gb/1000+" TB":pi.gb+" GB"}`:""}.</p>
      <div class="xp-regua"><div class="xp-hoje" style="left:50%">Hoje ≈ ${brl(pr)}</div></div>
      <div class="xp-faixas"><div><b>até ${brl(baixo)}</b>Super promoção</div><div><b>${brl(baixo)} a ${brl(alto)}</b>Preço justo</div><div><b>acima de ${brl(alto)}</b>Caro</div></div></div>`
    : `<div class="xp-preco"><h4>Quanto pagar</h4><p>Ainda não temos preço pesquisado para este aparelho.</p></div>`;
  const art = c.antigo && publicados().filter(a=>a.phone===c.antigo).sort(porData)[0];
  const sobreCb = x.cb==null ? "Sem preço pesquisado" : x.cb>=9 ? "Entre os melhores da lista" : x.cb>=7 ? "Acima da média" : x.cb>=5 ? "Na média da lista" : "Abaixo da média";
  return `<li class="xp"><div class="xp-palco"><div class="xp-luz"></div><div class="xp-anel"></div><div class="xp-chao"></div>
      <svg class="xp-lin" viewBox="0 0 400 440" aria-hidden="true"><g stroke="var(--v-gold)" stroke-width="1.2" fill="var(--v-gold)">
      <line x1="128" y1="58" x2="172" y2="90"/><circle cx="172" cy="90" r="3"/><line x1="128" y1="210" x2="176" y2="200"/><circle cx="176" cy="200" r="3"/>
      <line x1="128" y1="362" x2="180" y2="316"/><circle cx="180" cy="316" r="3"/><line x1="272" y1="122" x2="232" y2="140"/><circle cx="232" cy="140" r="3"/>
      <line x1="272" y1="282" x2="228" y2="268"/><circle cx="228" cy="268" r="3"/></g></svg>
      ${tel}${etq}</div>
    <button type="button" class="xp-btn xp-cmp" data-compare="${c.id}">Comparar com outro</button>
    <div class="xp-dir">
      <div class="xp-tit"><span class="xp-selo">${pos}º em ${ORD_NOME[ordem]||ordem}</span><h3>${esc(c.nome)}</h3><p>${esc(c.marca)} · ${SEG_NOME[c.seg]}${c.br?"":` · ${ICO_NBR}`}${resumoCat(c)?" · "+esc(resumoCat(c)):""}</p></div>
      <div class="xp-aneis">
        <div class="xp-nota">${anel(n.critica,"var(--v-purple)")}<div><small>Crítica</small><span${c.critica && c.critica.fontes.length ? ` title="${esc(c.critica.fontes.map(f=>f.v+": "+String(f.n).replace(".",",")).join(" · "))}"` : ""}>${n.critica!=null?`Média de ${n.reviews} ${n.reviews>1?"análises":"análise"}`:"Sem análises publicadas"}</span></div></div>
        <div class="xp-nota">${anel(x.cb,"#2FA86B")}<div><small>Custo-benefício</small><span>${sobreCb}</span></div></div>
        <div class="xp-nota">${anel(n.final,"var(--v-gold)")}<div><small>Nota final</small><span>${n.critica!=null?"Crítica + laboratório":"Só laboratório e ficha"}</span></div></div>
      </div>
      ${c.critica && c.critica.sintese ? `<div class="xp-crit"><b>O que diz a crítica</b><p>${esc(c.critica.sintese)}</p>${c.critica.fontes.length?`<small>${c.critica.fontes.map(f=>`<a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.v)}</a> ${String(f.n).replace(".",",")}`).join(" · ")}</small>`:""}</div>` : ""}
      ${regua}
      ${art?`<div class="xp-pe"><a class="xp-btn p" href="${R}artigos/${art.id}/">Ler a análise</a></div>`:""}
      ${n.est.length?`<small class="xp-obs">* Estimado pela ficha técnica, sem medição publicada.</small>`:""}
    </div></li>`;
}
function inclinaRk(el){
  const palco = el && el.querySelector(".xp-palco"), tel = palco && palco.querySelector(".xp-tel");
  if(!tel || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  palco.addEventListener("pointermove", e=>{ const r = palco.getBoundingClientRect(); const dx = (e.clientX-r.left)/r.width-.5, dy = (e.clientY-r.top)/r.height-.5;
    tel.style.setProperty("--ry", (-30 + dx*24).toFixed(1)+"deg"); tel.style.setProperty("--rx", (12 - dy*14).toFixed(1)+"deg"); tel.style.setProperty("--bx", (dx*60+50).toFixed(0)+"%"); });
  palco.addEventListener("pointerleave", ()=>{ tel.style.removeProperty("--ry"); tel.style.removeProperty("--rx"); tel.style.removeProperty("--bx"); });
}

function renderRanking2(){
  const main = document.getElementById("content");
  const L = CAT().map(c=>({c, n:notasCat(c)}));
  const comPreco = L.filter(x=>x.n.preco);
  const maxRaw = Math.max(...comPreco.map(x=>x.n.final/Math.sqrt(x.n.preco)));
  L.forEach(x=>{ x.cb = x.n.preco ? (x.n.final/Math.sqrt(x.n.preco))/maxRaw*10 : null; });
  /* temas: geral (custo-benefício ou crítica) e rankings por categoria (câmera, tela, jogos, bateria) */
  const TEMAS = {geral:{l:"Geral", k:null, ico:"M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8z"},
    camera:{l:"Câmera", k:"camera", t:"câmera", ico:"M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"},
    tela:{l:"Tela", k:"tela", t:"tela", ico:"M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM10 18h4"},
    jogos:{l:"Jogos", k:"desempenho", t:"desempenho", ico:"M7 9h10a4 4 0 0 1 3.9 4.9l-.6 2.6a2 2 0 0 1-3.4.9L15 15H9l-1.9 2.4a2 2 0 0 1-3.4-.9l-.6-2.6A4 4 0 0 1 7 9zM8 11.5v3M6.5 13h3M15.5 12h.01M17.5 14h.01"},
    bateria:{l:"Bateria", k:"bateria", t:"bateria", ico:"M3 8h15a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM22 11v2M5 11v2M8 11v2"}};
  const MARCAS = [...new Set(L.map(x=>x.c.marca))].sort();
  let ordem = "cb", seg = "", tema = "geral", marca = "", qtd = 10;
  main.classList.add("h2");
  main.innerHTML = `<header class="pg-head"><h1>Ranking</h1><p>Metade da nota vem da crítica especializada, a média das avaliações publicadas por sites de tecnologia do mundo todo. A outra metade vem de testes de laboratório e da ficha técnica. Depois comparamos com o preço médio de hoje.</p></header>
    <div class="rk-temas" role="tablist" aria-label="Tipo de ranking">${Object.entries(TEMAS).map(([k,t])=>`<button type="button" role="tab" class="rk-tema" data-tema="${k}" aria-selected="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${t.ico}"/></svg>${k==="geral"?"Geral":"Melhor "+(k==="jogos"?"para jogos":t.l.toLowerCase())}</button>`).join("")}<label class="rk-marca"><span class="sr">Marca</span><select id="rkMarca"><option value="">Todas as marcas</option>${MARCAS.map(m=>`<option>${esc(m)}</option>`).join("")}</select></label></div>
    <div class="rk-filtros" role="toolbar" aria-label="Ordenar e filtrar">
      <b>Ordenar por:</b>
      <button type="button" class="rk-f" data-ord="cb">Custo-benefício</button><button type="button" class="rk-f" data-ord="nota" id="rkOrdNota">Nota da crítica</button>
      <div class="rk-ordm"><button type="button" class="rk-ordm-b" aria-haspopup="true" aria-expanded="false" aria-label="Ordenar por"><span class="rk-ordm-p">Ordenar por: </span><b id="rkOrdNome">Custo-benefício</b><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="rk-ordm-l" role="menu" hidden><button type="button" role="menuitemradio" data-ord="cb"><b>Custo-benefício</b><small>Nota em relação ao preço de hoje</small></button><button type="button" role="menuitemradio" data-ord="nota"><b id="rkOrdNotaM">Nota da crítica</b><small id="rkOrdNotaD">Média das análises publicadas</small></button></div></div>
      <button type="button" class="rk-filt-b" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>Filtros<span class="rk-filt-n" hidden></span></button>
      <span class="rk-sep" aria-hidden="true"></span>
      ${[["topo","Topo de linha"],["intermediario","Intermediário"],["entrada","Entrada"]].map(([k,l])=>`<button type="button" class="rk-f" data-seg="${k}">${l}</button>`).join("")}
    </div>
    <section class="rk-box"><div class="rk-cab"><span>#</span><span>Celular</span><span id="rkCab1">Crítica</span><span>Custo-benefício</span><span>Nota final</span><span>Preço aprox. hoje</span><span></span></div><p class="rk-dica">Clique em um celular para ver a análise completa.</p><ol class="rk-lista" id="rkLista"></ol>
      <button type="button" class="rk-mais" id="rkMais" hidden></button>
      <p class="rk-nota" id="rkNota"></p>
      <p class="rk-legenda">${ICO_NBR} Venda no Brasil não confirmada: a ficha é da versão global e ainda não há versão oficial confirmada aqui.</p></section>
    <details class="rk-calc"><summary>Como calculamos</summary><div class="rk-calc-in">
      <p><b>Nota final</b> = metade crítica + metade laboratório e ficha. Todas as notas vão de 0 a 10.</p>
      <p><b>Crítica (50%)</b>: média simples das notas gerais de análises publicadas por sites de tecnologia do Brasil e de fora (como GSMArena, Oficina da Net, Tecnoblog, Canaltech e PhoneArena), convertidas para a escala de 0 a 10. Cada site conta uma vez. Abra um celular no ranking para ver quantas análises entraram na média. Quando um aparelho ainda não tem análises publicadas, a nota final usa só o laboratório e a ficha, e ele aparece como “sem nota” na coluna da crítica.</p>
      <p><b>Laboratório e ficha (50%)</b>, com estes pesos:</p>
      <ul>
        <li><b>Desempenho (25%)</b>: resultado do Geekbench 6 multi-core. Sem medição própria, estimamos pelo processador.</li>
        <li><b>Câmera (20%)</b>: estabilização óptica, ultrawide, teleobjetivas com zoom óptico e gravação em 4K ou 8K.</li>
        <li><b>Tela (15%)</b>: taxa de atualização, tecnologia (OLED ou LCD), LTPO e resolução.</li>
        <li><b>Bateria (20%)</b>: capacidade em mAh e velocidade de carregamento.</li>
        <li><b>Atualizações (20%)</b>: anos prometidos de versões do sistema e de segurança. A Apple não divulga prazo; usamos o histórico de 5 a 7 anos.</li>
      </ul>
      <p><b>Custo-benefício</b>: a nota final dividida pela raiz quadrada do preço médio de hoje, convertida para uma escala de 0 a 10, em que 10 é o melhor resultado da lista. Só entram aparelhos com preço pesquisado.</p>
      <p><b>Preço aproximado hoje</b>: média das menores ofertas de aparelhos novos encontradas em cada loja, na versão de armazenamento com mais lojas vendendo. Não inclui frete nem cupons. Pesquisa de ${PESQ_DATA()}, atualizada toda segunda-feira.</p>
    </div></details>`;
  const nTema = x => { const T = TEMAS[tema]; return T.k ? x.n[T.k] : x.n.critica; };
  const cbTema = (() => { const memo = {}; return k => { if(memo[k]) return memo[k];
    const m = Math.max(...L.filter(x=>x.n.preco && x.n[k]!=null).map(x=>x.n[k]/Math.sqrt(x.n.preco)));
    return memo[k] = x => x.n.preco && x.n[k]!=null ? (x.n[k]/Math.sqrt(x.n.preco))/m*10 : null; }; })();
  const cbDe = x => TEMAS[tema].k ? cbTema(TEMAS[tema].k)(x) : x.cb;
  const draw = () => {
    let arr = L.filter(x=>(!seg || x.c.seg===seg) && (!marca || x.c.marca===marca));
    if(ordem==="cb") arr = arr.filter(x=>cbDe(x)!=null).sort((a,b)=>cbDe(b)-cbDe(a));
    else arr = arr.filter(x=>nTema(x)!=null).sort((a,b)=>nTema(b)-nTema(a) || (b.n.final-a.n.final));
    /* ranking geral por custo-benefício, sem filtros: abre com 10 e mostra mais de 10 em 10; nos outros recortes, só o top 10 */
    const completo = tema==="geral" && ordem==="cb" && !seg && !marca;
    if(!completo) qtd = 10;
    const top = arr.slice(0, qtd), mais = document.getElementById("rkMais"), resto = arr.length - top.length;
    mais.hidden = !completo || resto <= 0;
    mais.textContent = resto > 0 ? `Ver mais ${Math.min(10, resto)} do ranking (${top.length} de ${arr.length})` : "";
    document.getElementById("rkLista").innerHTML = top.map((x,i)=>{ const c=x.c;
      return `<li class="rk-item${i<3?" top top"+(i+1):""}" data-id="${c.id}" data-pos="${i+1}" tabindex="0" role="button" aria-expanded="false">
        <span class="rk-pos">${i+1}</span>
        <span class="rk-cel"><span class="rk-img">${catImg(c)}</span><span class="rk-nome"><b>${esc(c.nome)}</b><small>${esc(c.marca)} · ${SEG_NOME[c.seg]}${c.br?"":` · ${ICO_NBR}`}</small></span></span>
        <span class="rk-v rk-n1" data-l="${TEMAS[tema].k ? TEMAS[tema].l : "Crítica"}">${nTema(x)!=null ? nota1(nTema(x)) : `<em class="rk-sem">sem nota</em>`}</span>
        <span class="rk-v" data-l="Custo-benefício">${cbDe(x)!=null ? nota1(cbDe(x)) : `<em class="rk-sem">sem preço</em>`}</span>
        <span class="rk-v rk-final" data-l="Nota final">${nota1(x.n.final)}</span>
        <span class="rk-v rk-preco" data-l="Preço aproximado hoje">${x.n.preco ? "≈ "+brl(x.n.preco) : `<em class="rk-sem">em pesquisa</em>`}</span>
        <span class="rk-seta" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </li>`; }).join("") || `<li class="rk-vazio">Ainda não temos aparelhos suficientes com esses dados nesta categoria.</li>`;
    const total = L.filter(x=>(!seg || x.c.seg===seg) && (!marca || x.c.marca===marca)).length, T = TEMAS[tema];
    const onde = `${seg?" da categoria "+SEG_NOME[seg]:""}${marca?" da "+marca:""}`;
    document.getElementById("rkNota").textContent = ordem==="cb" ? `Custo-benefício considera só os aparelhos que já têm preço pesquisado (${arr.length} de ${total}${onde}).`
      : T.k ? `Top 10 em ${T.t} entre ${total} aparelhos${onde}. A nota de ${T.t} vem da ficha técnica e de testes de laboratório (veja "Como calculamos").`
      : `Mostrando só aparelhos com análises publicadas (${arr.length} de ${total}${onde}).`;
    main.querySelectorAll("[data-ord]").forEach(b=>{ b.classList.toggle("on", b.dataset.ord===ordem); if(b.getAttribute("role")==="menuitemradio") b.setAttribute("aria-checked", b.dataset.ord===ordem); });
    main.querySelectorAll("[data-tema]").forEach(b=>{ const on = b.dataset.tema===tema; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    const nomeNota = T.k ? `Nota de ${T.t}` : "Nota da crítica";
    document.getElementById("rkOrdNota").textContent = nomeNota; document.getElementById("rkOrdNotaM").textContent = nomeNota;
    document.getElementById("rkOrdNotaD").textContent = T.k ? "Pontuação da ficha e de testes nesta categoria" : "Média das análises publicadas";
    document.getElementById("rkCab1").textContent = T.k ? T.l : "Crítica";
    document.getElementById("rkLista").dataset.ord = ordem==="cb" ? "cb" : "critica";
    document.getElementById("rkOrdNome").textContent = ordem==="cb" ? "Custo-benefício" : nomeNota;
    const nf = (tema!=="geral") + !!seg + !!marca, nb = main.querySelector(".rk-filt-n"); nb.hidden = !nf; nb.textContent = nf;
    const p1 = document.querySelector("#rkLista .rk-item"); if(p1 && !draw.dica){ p1.classList.add("dica"); draw.dica = 1; }
    main.querySelectorAll("[data-seg]").forEach(b=>b.classList.toggle("on", b.dataset.seg===seg));
  };
  const lista = document.getElementById("rkLista");
  lista.addEventListener("click", e=>{
    if(e.target.closest("a,button")) return;
    const li = e.target.closest(".rk-item"); if(!li) return;
    const aberto = li.classList.contains("aberto");
    lista.querySelectorAll(".rk-item.aberto").forEach(x=>{ x.classList.remove("aberto"); x.setAttribute("aria-expanded","false"); });
    lista.querySelectorAll(".xp").forEach(x=>x.remove());
    if(aberto) return;
    const x = L.find(y=>y.c.id===li.dataset.id); if(!x) return;
    li.classList.add("aberto"); li.setAttribute("aria-expanded","true");
    li.insertAdjacentHTML("afterend", painelRk(x, +li.dataset.pos, !TEMAS[tema].k ? (ordem==="cb" ? "cb" : "critica") : ordem==="cb" ? "custo-benefício em "+TEMAS[tema].t : TEMAS[tema].t));
    inclinaRk(li.nextElementSibling);
  });
  lista.addEventListener("keydown", e=>{ if((e.key==="Enter"||e.key===" ") && e.target.classList.contains("rk-item")){ e.preventDefault(); e.target.click(); } });
  const ordB = main.querySelector(".rk-ordm-b"), ordL = main.querySelector(".rk-ordm-l");
  const abreOrd = on => { ordL.hidden = !on; ordB.setAttribute("aria-expanded", on); };
  ordB.addEventListener("click", e=>{ e.stopPropagation(); abreOrd(ordL.hidden); });
  document.addEventListener("click", e=>{ if(!ordL.hidden && !ordL.contains(e.target)) abreOrd(false); });
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !ordL.hidden){ abreOrd(false); ordB.focus(); } });
  main.querySelectorAll("[data-ord]").forEach(b=>b.addEventListener("click", ()=>{ ordem=b.dataset.ord; abreOrd(false); draw(); }));
  main.querySelectorAll("[data-seg]").forEach(b=>b.addEventListener("click", ()=>{ seg = seg===b.dataset.seg ? "" : b.dataset.seg; draw(); }));
  document.getElementById("rkMais").addEventListener("click", ()=>{ const antes = qtd; qtd += 10; draw();
    const novo = document.querySelector(`#rkLista .rk-item[data-pos="${antes+1}"]`); if(novo) novo.focus({preventScroll:true}); });
  /* geral abre em custo-benefício; as categorias abrem pela melhor nota da categoria */
  main.querySelectorAll("[data-tema]").forEach(b=>b.addEventListener("click", ()=>{ tema = b.dataset.tema; ordem = tema==="geral" ? "cb" : "nota"; draw(); }));
  document.getElementById("rkMarca").addEventListener("change", e=>{ marca = e.target.value; draw(); });
  /* celular: botão Filtros abre uma gaveta com tipo de ranking, categoria e marca; vale ao tocar em "Ver ranking" */
  const fb = main.querySelector(".rk-filt-b");
  const fsheet = document.createElement("div"); fsheet.className = "rk-fs-fundo"; fsheet.hidden = true;
  const grupo = (tit, nome, ops) => `<fieldset class="rk-fs-g"><legend>${tit}</legend><div>${ops.map(([v,l])=>`<button type="button" class="rk-fs-op" data-g="${nome}" data-v="${v}">${l}</button>`).join("")}</div></fieldset>`;
  fsheet.innerHTML = `<div class="rk-fs" role="dialog" aria-modal="true" aria-labelledby="rkFsT"><div class="rk-fs-top"><b id="rkFsT">Filtros</b><button type="button" class="rk-fs-x" aria-label="Fechar">×</button></div>
    ${grupo("Ranking de", "tema", Object.entries(TEMAS).map(([k,t])=>[k, k==="geral" ? "Geral" : k==="jogos" ? "Jogos" : t.l]))}
    ${grupo("Categoria", "seg", [["","Todas"],["topo","Topo de linha"],["intermediario","Intermediário"],["entrada","Entrada"]])}
    ${grupo("Marca", "marca", [["","Todas"]].concat(MARCAS.map(m=>[m,m])))}
    <div class="rk-fs-pe"><button type="button" class="rk-fs-limpa">Limpar</button><button type="button" class="rk-fs-ok">Ver ranking</button></div></div>`;
  document.body.appendChild(fsheet);
  let rasc = {};
  const pinta = () => fsheet.querySelectorAll(".rk-fs-op").forEach(b=>{ const on = String(rasc[b.dataset.g]) === b.dataset.v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  const fecha = () => { fsheet.hidden = true; document.documentElement.classList.remove("gm-on"); fb.focus(); };
  fb.addEventListener("click", ()=>{ rasc = {tema, seg, marca}; pinta(); fsheet.hidden = false; document.documentElement.classList.add("gm-on"); fsheet.querySelector(".rk-fs-x").focus(); });
  fsheet.addEventListener("click", e=>{ if(e.target===fsheet) fecha(); });
  fsheet.querySelector(".rk-fs-x").onclick = fecha;
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !fsheet.hidden) fecha(); });
  fsheet.querySelectorAll(".rk-fs-op").forEach(b=>b.addEventListener("click", ()=>{ rasc[b.dataset.g] = b.dataset.v; pinta(); }));
  fsheet.querySelector(".rk-fs-limpa").onclick = ()=>{ rasc = {tema:"geral", seg:"", marca:""}; pinta(); };
  fsheet.querySelector(".rk-fs-ok").onclick = ()=>{ if(rasc.tema !== tema) ordem = rasc.tema==="geral" ? "cb" : "nota";
    tema = rasc.tema; seg = rasc.seg; marca = rasc.marca; document.getElementById("rkMarca").value = marca; fecha(); draw(); };
  draw();
}

function vencedores(cmp, cs, ns){
  if(!cmp) return [];
  const v = cs.map((c,i)=>{ try{ const x = cmp(c, ns[i]); return typeof x==="number" && isFinite(x) ? x : null; }catch(e){ return null; } });
  const val = v.filter(x=>x!=null); if(val.length < 2) return [];
  const m = Math.max(...val); if(val.every(x=>x===m)) return [];
  return v.map((x,i)=>x===m ? i : -1).filter(i=>i>=0);
}
const MES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
function updMarca(marca){
  if(marca==="Apple") return "a Apple não divulga prazo, mas costuma atualizar por 5 a 7 anos";
  const cont = {}; CAT().filter(c=>c.marca===marca && c.upd).forEach(c=>cont[c.upd]=(cont[c.upd]||0)+1);
  const top = Object.entries(cont).sort((a,b)=>b[1]-a[1])[0];
  return top ? `a ${marca} costuma oferecer ${top[0].replace(/\(([^)]+)\)/g,"de $1")}` : "";
}
const lancPreco = c => (c.lanc && c.lanc.preco_brl) || (catP(c) && catP(c).precoN) || null;
const lancData = c => { if(c.lanc && c.lanc.data){ const [y,m] = c.lanc.data.split("-"); return `${MES[+m-1]}/${y}`; } const p = catP(c), s = p && p.specs; return s && s.lancamento ? s.lancamento.replace(/\s*\(.*\)/,"").toLowerCase() : null; };
function infoLanc(c){
  const pr = notasCat(c).preco, pi = c.precoInfo || {};
  const quando = pi.data ? ` (pesquisa de ${pi.data.slice(8,10)}/${pi.data.slice(5,7)})` : "";
  const linha1 = !c.br
    ? `${ICO_NBR} Sem venda oficial no Brasil${pr ? ` · ≈ ${brl(pr)} em importadoras${quando}` : ""}`
    : pr ? `Preço médio hoje: <b>≈ ${brl(pr)}</b>${quando}` : "Preço médio hoje: em pesquisa";
  const upd = c.upd ? `Atualizações: ${c.upd.replace(/\(([^)]+)\)/g,"de $1")}` : (updMarca(c.marca) ? `Sem prazo informado; ${updMarca(c.marca)}` : "Atualizações: não informado");
  const of = cpOferta(c);
  const btn = of ? `<a class="cp-of"${trk(of, c, "comparador")} href="${esc(of.url)}" target="_blank" rel="sponsored nofollow noopener">Ver oferta · ${brl(of.preco)} ↗</a>` : `<span class="cp-of cp-of-sem">Sem ofertas no momento</span>`;
  return `<span class="cp-info"><span>${linha1}</span><span>${esc(upd)}</span></span>${btn}`;
}
/* melhor oferta de hoje de um modelo do catálogo (das ofertas conferidas), ou null */
const cpOferta = c => { const q = catP(c), l = q && q.ofertas && q.ofertas.lista ? q.ofertas.lista.filter(o=>o.preco) : []; return l.length ? l.slice().sort((a,b)=>a.preco-b.preco)[0] : null; };
/* comparador: quem faz sentido comparar com quem (categoria do catálogo + preço de hoje) */
const SEG_RANK = {entrada:0, intermediario_entrada:1, intermediario:2, intermediario_premium:3, topo_de_linha:4};
const SEG_LONGO = {entrada:"entrada", intermediario_entrada:"intermediário de entrada", intermediario:"intermediário", intermediario_premium:"intermediário premium", topo_de_linha:"topo de linha"};
const precoRef = c => notasCat(c).preco || lancPreco(c) || null;
function distCmp(a, b){
  const ra = SEG_RANK[a.segOrig] ?? 2, rb = SEG_RANK[b.segOrig] ?? 2;
  const pa = precoRef(a), pb = precoRef(b);
  return Math.abs(ra - rb) + (pa && pb ? 1.5*Math.abs(Math.log(pa/pb)) : .6) + (a.formato !== b.formato ? .5 : 0);
}
const parecido = (a, b) => distCmp(a, b) <= 1.1;
function renderComparador(){
  const main = document.getElementById("content");
  const C = CAT(), byId = id => C.find(c=>c.id===id);
  const marcas = [...new Set(C.map(c=>c.marca))];
  const N = 3;
  let sel = [null,null,null];
  try{ const s = JSON.parse(localStorage.getItem("cmp-sel2")); localStorage.removeItem("cmp-sel2");
    if(Array.isArray(s)) s.slice(0,N).forEach((id,i)=>{ if(!id) return; const c = byId(id) || C.find(x=>x.antigo===id); if(c) sel[i]=c.id; }); }catch(e){}
  main.classList.add("h2");
  main.innerHTML = `<header class="pg-head"><h1>Comparador</h1><p>Escolha a marca e o modelo de até 3 celulares e veja a ficha técnica, o preço de lançamento e quanto custa hoje.</p></header>
    <div class="cp-slots">${[0,1,2].map(i=>`<div class="cp-slot" data-i="${i}"><div class="cp-topo"><b class="cp-t">Celular ${i+1}</b><button type="button" class="cp-del" aria-label="Tirar o celular ${i+1} do comparativo" title="Tirar do comparativo" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M7 7v4M9 7v4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
      <select class="cp-sel cp-marca" aria-label="Marca do celular ${i+1}"><option value="">Marca</option>${marcas.map(m=>`<option>${esc(m)}</option>`).join("")}</select>
      <select class="cp-sel cp-modelo" aria-label="Modelo do celular ${i+1}" disabled><option value="">Modelo</option></select>
      <div class="cp-foto"></div></div>`).join("")}</div>
    <section class="cp-sug" id="cpSug" aria-live="polite"></section>
    <section class="cp-ficha" id="cpFicha"></section>
    <div class="cp-fix" id="cpFix" aria-hidden="true"><div class="cp-fix-in"></div></div>`;
  const slots = [...main.querySelectorAll(".cp-slot")];
  const visiveis = () => matchMedia("(max-width:760px)").matches ? 2 : N;
  const refDe = i => { const j = sel.findIndex((id,k)=>id && k!==i); return j >= 0 ? byId(sel[j]) : null; };
  const fillModelos = (i, marca, semRec) => { const m = slots[i].querySelector(".cp-modelo");
    const lista = C.filter(c=>c.marca===marca).sort((a,b)=>a.nome.localeCompare(b.nome));
    const ref = semRec ? null : refDe(i);
    const opt = (c, rec) => `<option value="${c.id}">${esc(c.nome)}${rec ? "  ★ recomendado" : ""}</option>`;
    if(ref && marca){
      const bons = lista.filter(c=>c.id!==ref.id && parecido(c, ref)).sort((a,b)=>distCmp(a,ref)-distCmp(b,ref));
      const outros = lista.filter(c=>!bons.includes(c));
      m.innerHTML = `<option value="">Modelo</option>` + (bons.length ? `<optgroup label="Mais parecidos com o ${esc(ref.nome)}">${bons.map((c,k)=>opt(c, k===0)).join("")}</optgroup>` : "")
        + (outros.length ? `<optgroup label="${bons.length ? "Outras categorias" : `Nenhum ${esc(marca)} na mesma faixa do ${esc(ref.nome)}`}">${outros.map(c=>opt(c)).join("")}</optgroup>` : "");
    } else m.innerHTML = `<option value="">Modelo</option>` + lista.map(c=>opt(c)).join("");
    m.disabled = !marca; };
  const sugestoes = () => {
    const box = document.getElementById("cpSug");
    const vazio = sel.slice(0, visiveis()).findIndex(x=>!x);
    const ref = sel[0] ? byId(sel[0]) : sel.map(id=>id && byId(id)).find(Boolean);
    if(!ref || vazio < 0){ box.innerHTML = ""; return; }
    const ja = new Set(sel.filter(Boolean));
    const cand = C.filter(c=>!ja.has(c.id)).map(c=>({c, d:distCmp(c, ref)})).sort((a,b)=>(a.c.marca===ref.marca)-(b.c.marca===ref.marca) || a.d-b.d).slice(0,4);
    box.innerHTML = `<div class="cp-sug-in"><div class="cp-sug-t"><b>Boas comparações para o ${esc(ref.nome)}</b><span>Celulares da mesma categoria (${esc(SEG_LONGO[ref.segOrig]||SEG_NOME[ref.seg])}) e faixa de preço parecida. Toque para colocar no Celular ${vazio+1}.</span></div>
      <div class="cp-sug-l">${cand.map(({c})=>{ const pr = precoRef(c); return `<button type="button" class="cp-sug-b" data-id="${c.id}"><span class="cp-sug-img">${catImg(c)}</span><span><small>${esc(c.marca)}</small><b>${esc(c.nome)}</b><em>${pr ? "≈ "+brl(pr) : SEG_NOME[c.seg]}</em></span></button>`; }).join("")}</div></div>`;
    box.querySelectorAll(".cp-sug-b").forEach(b=>b.addEventListener("click", ()=>{ const k = sel.slice(0, visiveis()).findIndex(x=>!x); if(k<0) return; sel[k] = b.dataset.id; draw(); slots[k].scrollIntoView({behavior:"smooth", block:"nearest"}); }));
  };
  const linhas = [
    ["Categoria", c=>SEG_NOME[c.seg]], ["Preço aprox. hoje", (c,n)=>n.preco ? "≈ "+brl(n.preco) : "em pesquisa", (c,n)=>n.preco ? -n.preco : null], ["Preço de lançamento", c=>lancPreco(c) ? brl(lancPreco(c)) : "não informado"],
    ["Nota final", (c,n)=>nota1(n.final), (c,n)=>+n.final.toFixed(1)], ["Nota da crítica", (c,n)=>n.critica!=null ? nota1(n.critica) : "sem nota", (c,n)=>n.critica!=null ? +n.critica.toFixed(1) : null],
    ["Tela", c=>[c.tela.pol ? String(c.tela.pol).replace(".",",")+"\"" : "", c.tela.tec, c.tela.res].filter(Boolean).join(" · "), (c,n)=>n.tela],
    ["Taxa de atualização", c=>c.tela.hz ? c.tela.hz+" Hz" : "60 Hz", c=>c.tela.hz || 60], ["Processador", c=>c.chip, (c,n)=>+n.desempenho.toFixed(1)], ["Memória RAM", c=>c.ram.length ? c.ram.join(" ou ")+" GB" : "—", c=>c.ram.length ? Math.max(...c.ram) : null],
    ["Armazenamento", c=>c.armaz.map(g=>g>=1000 ? (g/1000)+" TB" : g+" GB").join(", "), c=>c.armaz.length ? Math.max(...c.armaz) : null], ["Câmeras traseiras", c=>c.cams.join("<br>"), (c,n)=>n.camera], ["Câmera frontal", c=>c.frontal],
    ["Vídeo", c=>c.video], ["Bateria", c=>c.bat ? c.bat.toLocaleString("pt-BR")+" mAh" : "—", c=>c.bat || null], ["Duração da bateria", c=>c.batTeste ? `${esc(c.batTeste.texto || String(c.batTeste.horas).replace(".",",") + " h")} no teste¹` : `<span class="cp-semteste">Sem teste publicado</span>`, c=>null],   /* testes de fontes diferentes não se comparam: sem destaque */ ["Carregamento", c=>[c.carga ? c.carga+" W com fio" : "", c.semfio && !/^Não/.test(c.semfio) ? c.semfio+" sem fio" : ""].filter(Boolean).join(" · ") || "—", c=>c.carga || null],
    ["Resistência", c=>c.prot || "—"], ["Peso", c=>c.peso ? c.peso+" g" : "—", c=>c.peso ? -c.peso : null], ["Sistema", c=>c.sistema], ["Atualizações", c=>c.upd || (c.marca==="Apple" ? "Sem prazo oficial (costuma ser de 5 a 7 anos)" : "Não informado"), (c,n)=>c.upd || c.marca==="Apple" ? +n.atualizacoes.toFixed(1) : null],
    ["5G", c=>c.g5 ? "Sim" : "Não", c=>c.g5 ? 1 : 0], ["NFC", c=>c.nfc || "—"], ["Venda no Brasil", c=>c.br ? "Confirmada" : "Não confirmada"]];
  const draw = () => {
    slots.forEach((el,i)=>{ const c = sel[i] && byId(sel[i]);
      if(c){ el.querySelector(".cp-marca").value = c.marca; fillModelos(i, c.marca, true); el.querySelector(".cp-modelo").value = c.id; }
      el.querySelector(".cp-foto").innerHTML = c ? `<span class="cp-img">${catImg(c)}</span><b>${esc(c.nome)}</b>${infoLanc(c)}` : `<span class="cp-mais" aria-hidden="true">+</span>`;
      el.classList.toggle("cheio", !!c); el.querySelector(".cp-del").hidden = !c; });
    sugestoes();
    const cs = sel.map(id=>id && byId(id)).filter(Boolean);
    const box = document.getElementById("cpFicha");
    if(cs.length < 2){ box.innerHTML = `<p class="cp-vazio">Escolha pelo menos dois celulares para ver a ficha técnica lado a lado.</p>`; return; }
    const ns = cs.map(notasCat);
    const cab = c => { const of = cpOferta(c); return `<span class="cp-th"><span class="cp-th-img">${catImg(c)}</span><span><small>${esc(c.marca)}</small>${esc(c.nome)}${of ? `<a class="cp-th-of"${trk(of, c, "comparador-topo")} href="${esc(of.url)}" target="_blank" rel="sponsored nofollow noopener">Melhor oferta ↗</a>` : ""}</span></span>`; };
    const rk = cs.map(c=>SEG_RANK[c.segOrig] ?? 2), longe = Math.max(...rk) - Math.min(...rk) >= 2;
    const aviso = longe ? `<div class="cp-aviso"><b>Categorias bem diferentes</b><span>Você está comparando ${(l=>l.length>2 ? l.slice(0,-1).join(", ")+" e "+l[l.length-1] : l.join(" com "))(cs.map(c=>`o ${esc(c.nome)} (${esc(SEG_LONGO[c.segOrig]||SEG_NOME[c.seg])})`))}. A comparação vale, mas as diferenças tendem a ser grandes em quase tudo. Para um comparativo mais equilibrado, escolha celulares da mesma categoria: a lista de modelos mostra primeiro os mais parecidos.</span></div>` : "";
    box.innerHTML = aviso + `<table class="cp-tab" data-k="${cs.map(c=>c.id).join()}" style="--n:${cs.length}"><colgroup><col class="cp-c0">${cs.map(()=>`<col>`).join("")}</colgroup><thead><tr><th></th>${cs.map(c=>`<th>${cab(c)}</th>`).join("")}</tr></thead><tbody>${
      linhas.map(([k,fn,cmp])=>{ const ven = vencedores(cmp, cs, ns);
        return `<tr><th>${k}</th>${cs.map((c,i)=>`<td${ven.includes(i)?' class="ven"':""}>${fn(c,ns[i]) || "—"}</td>`).join("")}</tr>`; }).join("")}</tbody></table>
      <p class="cp-leg"><span class="cp-leg-cor" aria-hidden="true"></span>Destaque em roxo: o celular que se sai melhor em cada item.</p>
      <p class="cp-fonte">Fichas: ${cs.map(c=>c.fonte ? `<a href="${esc(c.fonte)}" target="_blank" rel="noopener">${esc(c.nome)}</a>` : "").filter(Boolean).join(", ")}. Preços de hoje entram conforme a pesquisa semanal.</p>${cs.some(c=>c.batTeste) ? `<p class="cp-fonte">¹ Fonte dos testes de bateria: ${cs.filter(c=>c.batTeste).map(c=>`${esc(c.nome)}, <a href="${esc(c.batTeste.url)}" target="_blank" rel="noopener">${esc(c.batTeste.fonte)}</a>`).join("; ")}. Cada fonte mede de um jeito.</p>` : ""}`;
  };
  const fix = document.getElementById("cpFix"), fixIn = fix.querySelector(".cp-fix-in");
  const posFix = () => {
    const tab = document.querySelector(".cp-tab"); if(!tab){ fix.classList.remove("on"); return; }
    const hdr = document.querySelector(".hdr"), topo = hdr ? hdr.getBoundingClientRect().bottom : 0;
    const head = tab.tHead.getBoundingClientRect(), r = tab.getBoundingClientRect();
    const on = head.bottom < topo && r.bottom > topo + 120;
    fix.style.top = topo + "px"; fix.classList.toggle("on", on);
    if(!on) return;
    const ths = [...tab.tHead.rows[0].cells];
    if(fixIn.dataset.k !== tab.dataset.k){ fixIn.innerHTML = ths.slice(1).map(th=>`<div class="cp-fix-cel">${th.innerHTML}</div>`).join(""); fixIn.dataset.k = tab.dataset.k; }
    const vis = document.getElementById("cpFicha").getBoundingClientRect(), rs = ths.slice(1).map(t=>t.getBoundingClientRect());
    /* no celular as colunas quebram em linhas: a barra fixa divide a largura em partes iguais */
    const quebra = rs.some((b,k)=>rs.some((o,m)=>m!==k && Math.abs(o.left-b.left) < 4));
    fix.classList.toggle("cp-fix-eq", quebra);
    [...fixIn.children].forEach((d,k)=>{ const b = rs[k], n = rs.length;
      if(quebra){ d.style.left = (vis.left + k*vis.width/n) + "px"; d.style.width = (vis.width/n) + "px"; }
      else { d.style.left = b.left+"px"; d.style.width = b.width+"px"; } });
  };
  addEventListener("scroll", posFix, {passive:true}); addEventListener("resize", posFix);
  document.getElementById("cpFicha").addEventListener("scroll", posFix, {passive:true});
  slots.forEach((el,i)=>{
    el.querySelector(".cp-del").addEventListener("click", ()=>{
      sel = sel.filter((_,k)=>k!==i).concat([null]);   // os da direita andam uma casa para a esquerda
      slots.forEach((o,k)=>{ if(!sel[k]){ o.querySelector(".cp-marca").value = ""; const m = o.querySelector(".cp-modelo"); m.innerHTML = `<option value="">Modelo</option>`; m.disabled = true; } });
      draw(); });
    el.querySelector(".cp-marca").addEventListener("change", e=>{ fillModelos(i, e.target.value); sel[i]=null; draw(); });
    el.querySelector(".cp-modelo").addEventListener("change", e=>{ sel[i] = e.target.value || null; draw();
      slots.forEach((o,k)=>{ if(k!==i && !sel[k]){ const mk = o.querySelector(".cp-marca").value; if(mk) fillModelos(k, mk); } }); });
  });
  draw();
}

/* ---------- game: cenas em pixel art 16 bits (canvas 128x72, ampliado sem suavizar) ---------- */
const PIX = (() => {
  const W = 128, H = 68, CH = 56;   /* CH = linha do chão */
  const PAL = {K:"#1b1420",H:"#3a2318",h:"#603c28",S:"#c98a5e",s:"#a86c45",W:"#f2f0ea",P:"#7c5cff",p:"#5b3fd6",D:"#2b2b3a",d:"#1e1e2a",
    G:"#d4af5a",g:"#a8862f",F:"#26262e",L:"#8fe3c8",R:"#d9534f",O:"#4caf50",Y:"#e0a030",B:"#e88a8a",k:"#342446",C:"#468cdc",c:"#2864b4",N:"#f0c896",T:"#5ac878",A:"#9aa0b8",a:"#6a7088"};
  const col = v => PAL[v] || v;
  const R = (c,x,y,w,h,v) => { if(w<=0||h<=0) return; c.fillStyle = col(v); c.fillRect(Math.round(x),Math.round(y),w,h); };
  const put = (c,rows,x,y,flip) => { x = Math.round(x); y = Math.round(y);
    rows.forEach((r,j)=>{ if(flip) r = [...r].reverse().join(""); for(let i=0;i<r.length;i++){ const v = PAL[r[i]]; if(v){ c.fillStyle = v; c.fillRect(x+i,y+j,1,1); } } }); };
  /* ---- personagens ---- */
  const TOP = {
    girl:["......KKKKKK......","....KKHHHHHHKK....","...KHHHHHHHHHHK...","..KHHhhHHHHHHHHK..","..KHHHHHHHHHHHHKK.","..KHSSSSSSSSSSHKHK","..KHSSSSSSSSSSHKHK"],
    boy: ["..................","....KKKKKKKKKK....","...KHhHHHhHHHhK...","..KHHHHHHHHHHHHK..","..KHHHHHHHHHHHHK..","..KHSSSSSSSSSSHK..","..KSSSSSSSSSSSSK.."]};
  const FACE = {
    feliz: ["..KSSKSSSSSSKSSK..","..KSSKSSSSSSKSSK..","..KSBSSSSSSSSBSK..","...KSSSKSSKSSSK...","....KKSSKKSSKK...."],
    neutro:["..KSSKSSSSSSKSSK..","..KSSKSSSSSSKSSK..","..KSBSSSSSSSSBSK..","...KSSSSKKSSSSK...","....KKSSSSSSKK...."],
    triste:["..KSSSSSSSSSSSSK..","..KSKKSSSSSSKKSK..","..KSSSSSSSSSSCSK..","...KSSSSKKSSSCK...","....KKSKSSKSKK...."],
    susto: ["..KSKKSSSSSSKKSK..","..KSKKSSSSSSKKSK..","..KSSSSSSSSSSSSK..","...KSSSSKKSSSSK...","....KKSSKKSSKK...."],
    dorme: ["..KSSSSSSSSSSSSK..","..KSKKSSSSSSKKSK..","..KSBSSSSSSSSBSK..","...KSSSSSSSSSSK...","....KKSSKKSSKK...."],
    pisca: ["..KSSKSSSSSSSSSK..","..KSSKSSSSSSKKSK..","..KSBSSSSSSSSBSK..","...KSSSKSSKSSSK...","....KKSSKKSSKK...."]};
  const LEG = ["....KDDDDDDDDK....","....KDDDKKDDDK....","....KDDK..KDDK....","....KDDK..KDDK....","....KSSK..KSSK....","...KWWWK..KWWWK...","...KKKKK..KKKKK..."];
  const BODY = {
    cel:  ["......KSSSSK......","....KKPPPPPPKK....","...KPPPPPPPPPPK...","..KPPPKFFFFKPPPK..","..KPPSKFLLFKSPPK..","..KPPSKFLLFKSPPK..","..KPpSKFFFFKSpPK..","...KKPPPPPPPPKK...","....KPPPPPPPPK...."],
    cima: ["..KK..KSSSSK..KK..","..KSKKPPPPPPKKSK..","...KSPPPPPPPPSK...","....KPPPPPPPPK....","....KPPPPPPPPK....","....KPPPPPPPPK....","....KPpPPPPpPK....","....KPPPPPPPPK....","....KPPPPPPPPK...."],
    baixo:["......KSSSSK......","....KKPPPPPPKK....","...KPPPPPPPPPPK...","..KPPKPPPPPPKPPK..","..KPPKPPPPPPKPPK..","..KPSKPPPPPPKPPK..","..KSSKPPPPPPKSFK..","...KKKPPPPPPKKFK..","....KPPPPPPPPKK..."],
    jogo: ["......KSSSSK......","....KKPPPPPPKK....","...KPPPPPPPPPPK...","..KSKFFFFFFFFFKSK.","..KSKFLLLLLLLFKSK.","..KSKFLLLLLLLFKSK.","...KKFFFFFFFFFKK..","....KPPPPPPPPK....","....KPPPPPPPPK...."],
    selfie:["......KSSSSK...KK.","....KKPPPPPPKKKFK.","...KPPPPPPPPPKSFK.","..KPPKPPPPPPPKSK..","..KPPKPPPPPPPPK...","..KPSKPPPPPPPPK...","..KSSKPPPPPPPPK...","...KKKPPPPPPPPK...","....KPPPPPPPPK...."]};
  const BUG = ["...K..........K...","....K........K....",".....K......K.....","....KKKKKKKKKK....","...KkkkkkkkkkkK...","..KkWWKkkkkKWWkK..","..KkWKKkkkkKKWkK..","...KkkkkKKkkkkK...","..KKGGGGGKGGGGGKK.",".KGGgGGGGKGGGGgGGK","KGGGGGGGGKGGGGGGGK","KGGGGGGGGKGGGGGGGK","KGGGGGGGGKGGGGGGGK","KGgGGGGGGKGGGGGGgK",".KGGGGGGGKGGGGGGK.",".KGGGGGGGKGGGGGGK.","..KKGGGGGKGGGGKK..","...KKKKKKKKKKKK...","...K.K......K.K...","..K..K......K..K.."];
  /* desenha o personagem com os pés na linha y (28 px de altura); bug tem 20 */
  function pessoa(c, av, x, pe, face="feliz", pose="cel", camisa){
    if(av === "bug"){
      const y = pe - 20; put(c, BUG, x, y);
      if(face==="triste"){ R(c,x+5,y+7,1,2,"C"); } if(face==="susto"){ R(c,x+4,y+4,2,1,"W"); R(c,x+12,y+4,2,1,"W"); }
      if(face==="dorme"){ R(c,x+4,y+5,3,2,"k"); R(c,x+11,y+5,3,2,"k"); R(c,x+4,y+6,3,1,"W"); R(c,x+11,y+6,3,1,"W"); }
      if(face==="feliz"||face==="pisca"){ R(c,x+5,y+6,1,1,"W"); if(face==="pisca"){ R(c,x+12,y+5,2,2,"k"); R(c,x+12,y+6,2,1,"W"); } }
      if(pose==="cel"||pose==="selfie"){ R(c,x+7,y+10,5,7,"K"); R(c,x+8,y+11,3,5,"L"); }
      if(pose==="jogo"){ R(c,x+4,y+11,10,5,"K"); R(c,x+5,y+12,8,3,"L"); }
      if(pose==="baixo"){ R(c,x+14,y+13,3,5,"K"); R(c,x+15,y+14,1,3,"F"); }
      if(pose==="cima"){ R(c,x-1,y+6,2,2,"K"); R(c,x+17,y+6,2,2,"K"); }
      return;
    }
    let rows = TOP[av==="boy"?"boy":"girl"].concat(FACE[face]||FACE.feliz, BODY[pose]||BODY.cel, LEG);
    if(av === "boy") rows = rows.map(r=>r.replace(/P/g,"G").replace(/p/g,"g"));
    if(camisa) rows = rows.map(r=>r.replace(/P/g,camisa[0]).replace(/p/g,camisa[1]));
    put(c, rows, x, pe - rows.length);
  }
  /* ---- objetos ---- */
  const HEART = [".KK.KK.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."];
  const COIN = [".KKK.","KGGgK","KGYgK","KGGgK",".KKK."];
  const PIG = ["....KKKKKKKK.....","..KKBBBBBBBBKK...",".KBBBBBBBBBBBBK..","KBBBKBBBBBBBBBBKK","KBBBBBBBBBBBBBBBK","KBBBBBBBBBBBBBBRK","KBBBBBBBBBBBBBBBK",".KBBBBBBBBBBBBBK.","..KKBBKKKKKBBKK..","...KKK.....KKK..."];
  const CROWN = ["K..K..K","KGKGKGK","KGGGGGK","KKKKKKK"];
  const balao = (c,x,y,w=16,h=7,pts=true) => { R(c,x,y,w,h,"K"); R(c,x+1,y+1,w-2,h-2,"W"); R(c,x+2,y+h,3,2,"K"); R(c,x+3,y+h-1,1,1,"W"); if(pts) for(let i=0;i<3;i++) R(c,x+3+i*4,y+3,2,1,"K"); };
  const bateria = (c,x,y,n,v) => { R(c,x,y,14,7,"K"); R(c,x+14,y+2,2,3,"K"); R(c,x+1,y+1,12,5,"#19191e"); R(c,x+1,y+1,Math.max(1,Math.round(12*n)),5,v); };
  const brilho = (c,x,y,v,f) => { const s = f%2; R(c,x,y,1,1,v); if(s){ R(c,x-1,y,1,1,v); R(c,x+1,y,1,1,v); R(c,x,y-1,1,1,v); R(c,x,y+1,1,1,v); } };
  const sobe = (t, vel, alt, fase=0) => ((t/vel + fase) % 1) * alt;   /* 0..alt em loop */
  /* fonte 3x5 (M e W com 5) */
  const FN = {"0":"111101101101111","1":"010110010010111","2":"111001111100111","3":"111001111001111","4":"101101111001001","5":"111100111001111","6":"111100111101111","7":"111001001001001","8":"111101111101111","9":"111101111001111",
    "%":"101001010100101","A":"010101111101101","T":"111010010010010","C":"111100100100111","H":"101101111101101"," ":"000000000000000","!":"010010010000010","?":"111001011000010","Z":"111001010100111","X":"101101010101101","$":"011110010011110",
    "R":"110101110101101","E":"111100110100111","S":"111100111001111","O":"111101101101111","N":"110101101101101","F":"111100110100100","I":"111010010010111","Q":"111101101111011","U":"101101101101111","D":"110101101101110","L":"100100100100111","P":"111101111100100",
    "V":"101101101101010","B":"110101110101110","G":"111100101101111","J":"001001001101111","K":"101101110101101","Y":"101101010010010","+":"000010111010000",":":"000010000010000","-":"000000111000000"};
  const F5 = {M:"1000111011101011000110001",W:"1000110001101011101110001"};
  function texto(c,x,y,s,v="W"){ for(const ch0 of s){ const ch = ch0.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
      if(F5[ch]){ [...F5[ch]].forEach((b,k)=>{ if(b==="1") R(c,x+k%5,y+(k/5|0),1,1,v); }); x += 6; continue; }
      if(ch==="."){ R(c,x,y+4,1,1,v); x += 2; continue; }
      [...(FN[ch]||FN[" "])].forEach((b,k)=>{ if(b==="1") R(c,x+k%3,y+(k/3|0),1,1,v); }); x += 4; } }
  const largura = s => [...s].reduce((a,ch)=>a + ("MWmw".includes(ch)?6:ch==="."?2:4), 0) - 1;
  const textoC = (c,cx,y,s,v) => texto(c, Math.round(cx - largura(s)/2), y, s, v);
  /* ---- cenários ---- */
  const chao = (c,a,b) => { R(c,0,CH,W,H-CH,a); for(let x=0;x<W;x+=8) R(c,x,CH,1,H-CH,b); };
  const quarto = (c,noite) => { R(c,0,0,W,H,noite?"#161a36":"#463a62"); R(c,86,16,26,18,"K"); R(c,87,17,24,16,noite?"#22285a":"#ffc478"); if(!noite) R(c,87,17,24,6,"#ffe2a0"); R(c,98,17,1,16,"K"); R(c,87,25,24,1,"K");
    if(noite){ for(let dx=0;dx<8;dx++) for(let dy=0;dy<8;dy++) if((dx-3.5)**2+(dy-3.5)**2<=14 && (dx-6)**2+(dy-2)**2>10) R(c,92+dx,19+dy,1,1,"#f0e6aa"); }
    chao(c, noite?"#28243c":"#5c4030", noite?"#221e34":"#4c3426"); };
  const cama = (c,x) => { R(c,x,CH-12,40,12,"K"); R(c,x+1,CH-11,38,11,"#e6e6f0"); R(c,x+1,CH-11,9,5,"W"); R(c,x+11,CH-8,28,8,"C"); R(c,x+11,CH-8,28,2,"c"); };
  const criado = (c,x) => { R(c,x,CH-10,13,10,"K"); R(c,x+1,CH-9,11,9,"#785032"); };
  const sala = c => { R(c,0,0,W,H,"#2e4256"); chao(c,"#46384a","#3c303e"); };
  const sofa = (c,x,w=80) => { R(c,x,CH-16,w,16,"K"); R(c,x+1,CH-15,w-2,14,"p"); R(c,x+1,CH-15,w-2,4,"P"); R(c,x-4,CH-19,6,19,"K"); R(c,x-3,CH-18,4,17,"p"); R(c,x+w-2,CH-19,6,19,"K"); R(c,x+w-1,CH-18,4,17,"p"); };
  const estrelas = (c,t,bg="#120e1e") => { R(c,0,0,W,H,bg); for(let i=0;i<40;i++){ const x = (i*37)%W, y = 12 + (i*23)%44; R(c,x,y,1,1,(i+(t/300|0))%5?"#504678":"#a096d2"); } };
  const rua = (c,t) => { R(c,0,0,W,H,"#96b4d7"); [[0,26],[16,18],[32,30],[96,24],[110,32]].forEach(([x,h])=>R(c,x,CH-6-h,16,h,"#5a6078")); for(let x=4;x<W;x+=8) R(c,x,CH-16,2,2,"#f0dc8c");
    R(c,0,CH-4,W,H,"#46464f"); R(c,0,CH-4,W,1,"#c8c8c8"); for(let x=((t/60|0)%20)-20;x<W;x+=20) R(c,x+4,CH+8,10,1,"W"); R(c,100,CH-30,1,26,"K"); R(c,97,CH-31,7,2,"K"); R(c,98,CH-29,5,1,"#ffe696"); };
  const montanha = (c,t) => { R(c,0,0,W,H,"#f4a46a"); R(c,0,0,W,24,"#e47a5a"); for(let i=0;i<9;i++) for(let j=0;j<9;j++) if((i-4)**2+(j-4)**2<=16) R(c,84+i,18+j,1,1,"#ffe08a");
    for(let x=0;x<W;x++){ const h1 = 18+Math.abs(((x*7)%48)-24)*.6, h2 = 10+Math.abs(((x*5+20)%60)-30)*.4; R(c,x,CH-h1,1,h1,"#6a4a7a"); R(c,x,CH-h2,1,h2,"#4a3260"); } chao(c,"#3a6a46","#2e5a3a"); };
  const palco = (c,t) => { R(c,0,0,W,H,"#0c0a14"); const f = t/150|0; ["#d9534f","#7c5cff","#4caf50","#e0a030"].forEach((v,i)=>{ const x = 10 + i*32 + Math.round(Math.sin(f/2+i)*4);
      c.globalAlpha = .35; for(let y=10;y<CH;y++){ const w = (y-10)*.5; R(c,x-w/2,y,w,1,v); } c.globalAlpha = 1; R(c,x-2,10,4,3,v); });
    R(c,0,CH-8,W,H,"#1e1a2a"); for(let i=0;i<10;i++) R(c,4+i*13,CH-10+((f+i)%2),6,6,"#2c2640"); };
  const estudio = c => { R(c,0,0,W,H,"#2a1e3e"); chao(c,"#3a2e52","#322846"); };
  const ringlight = (c,x,y,f) => { for(let a=0;a<24;a++){ const an = a/24*Math.PI*2; R(c,x+Math.round(Math.cos(an)*9),y+Math.round(Math.sin(an)*9),2,2,f%4<2?"#fff6d8":"#ffeab0"); } R(c,x,y+10,1,CH-y-10,"K"); };
  const escritorio = c => { R(c,0,0,W,H,"#3c4a52"); R(c,10,16,30,18,"K"); R(c,11,17,28,16,"#cfe6ef"); chao(c,"#5a5048","#4e4640"); R(c,52,CH-14,64,3,"#8a5a34"); R(c,54,CH-11,3,11,"#6a4428"); R(c,110,CH-11,3,11,"#6a4428"); };
  const laptop = (c,x,y,f) => { R(c,x,y,22,14,"K"); R(c,x+1,y+1,20,12,"#20242e"); for(let i=0;i<4;i++) R(c,x+3,y+3+i*2,6+((f+i)%3)*4,1,"L"); R(c,x-2,y+14,26,2,"A"); };
  const loja = c => { R(c,0,0,W,H,"#3a2a20"); for(let x=0;x<W;x+=16) R(c,x,10,8,46,"#423024"); chao(c,"#6a5040","#5c4436"); };
  /* ---- painel do topo ---- */
  function hud(c, st){
    R(c,0,0,W,10,"#0e0c14"); const n = st.bat ?? 1, v = n > .6 ? "O" : n > .25 ? "Y" : "R";
    bateria(c,3,2,n, v==="R" && (st.t/300|0)%2 ? "#5a1e1e" : v);
    for(let i=0;i<5;i++){ if(i < (st.moedas||0)) put(c,COIN,24+i*6,3); else R(c,25+i*6,4,3,3,"#3c3746"); }
    texto(c,58,3,"MATCH","G"); R(c,86,3,38,5,"#3c3746"); R(c,86,3,Math.round(38*(st.match||0)),5,"G");
  }
  /* ---- cenas (uma por resposta) ---- */
  const S = {};
  const bob = t => ((t/420|0)%2);
  S.abertura = (c,t,av) => { quarto(c,false); cama(c,8); criado(c,58); const f = t/400|0;
    pessoa(c,av,30,CH-6+0,f%3===0?"pisca":"neutro","cima"); R(c,61,CH-14,6,4,"K"); R(c,62,CH-13,4,2,(f%2)?"L":"#4a8a78"); balao(c,58,CH-30,12,8,false); texto(c,62,CH-28,"?","K"); };
  S.redes = (c,t,av) => { sala(c); sofa(c,24); pessoa(c,av,55,CH-6-bob(t),"feliz","cel");
    [[24,0],[82,.33],[40,.66]].forEach(([x,fs],i)=>{ const y = 38 - sobe(t,2200,26,fs); i===1 ? put(c,HEART,x+12,y) : balao(c,x,y,i?14:16,7); });
    put(c,HEART,100,30 - sobe(t,1800,18,.5)); };
  S.videos = (c,t,av) => { R(c,0,0,W,H,"#141428"); chao(c,"#241e30","#1e1a28"); R(c,76,18,40,26,"K"); const f = t/180|0; R(c,77,19,38,24,["#2864b4","#7c5cff","#d9534f","#4caf50"][f%4]);
    c.globalAlpha = .18; R(c,30,10,90,46,"#8fb4ff"); c.globalAlpha = 1; sofa(c,14,46); pessoa(c,av,26,CH-6,"feliz","cel");
    R(c,50,CH-14,8,6,"K"); R(c,51,CH-13,6,5,"R"); for(let i=0;i<3;i++) R(c,51+i*2,CH-15-((f+i)%2),2,2,"W"); };
  S.fotos = (c,t,av) => { R(c,0,0,W,H,"#8cc8f0"); R(c,0,30,W,26,"#7ab45a"); chao(c,"#5a9a46","#4e8a3c"); for(let i=0;i<5;i++){ R(c,8+i*26,22,6,12,"#4a7a3a"); R(c,10+i*26,34,2,6,"#5a3a24"); }
    const f = t/200|0; pessoa(c,av,52,CH,"feliz","selfie"); if(f%10===0){ c.globalAlpha=.3; R(c,0,10,W,H,"W"); c.globalAlpha=1; } R(c,80,18,20,14,"K"); R(c,81,19,18,12,f%8<4?"#f6d860":"#f0b040"); texto(c,82,22,"REC","R"); };
  S.jogos = (c,t,av) => { estrelas(c,t); chao(c,"#281e3c","#322848"); pessoa(c,av,55,CH,"susto","jogo"); const f = t/140|0;
    [[42,26],[86,24],[38,38],[92,38],[64,18],[76,16]].forEach(([x,y],i)=>{ if((f+i)%3) brilho(c,x,y,["Y","R","G"][i%3],f+i); });
    if(f%6<4) textoC(c,64,CH+6,"COMBO X3!","Y"); };
  S.trabalho = (c,t,av) => { escritorio(c); laptop(c,70,CH-28,t/200|0); R(c,96,CH-20,5,6,"K"); R(c,97,CH-19,3,4,"W"); for(let i=0;i<2;i++) R(c,97+i*2,CH-23-((t/300|0)+i)%3,1,2,"A");
    pessoa(c,av,34,CH,"neutro","cel"); balao(c,12,14 + ((t/600|0)%2),20,8,false); texto(c,15,16 + ((t/600|0)%2),"10H","K"); };
  S.basico = (c,t,av) => { sala(c); pessoa(c,av,40,CH,"feliz","cel"); balao(c,58,16,26,8,false); texto(c,61,18,"MAE","R"); put(c,HEART,78,18);
    const y = 40 - sobe(t,1600,16); put(c,COIN,80,y); texto(c,88,y,"PIX","T"); };
  /* registro */
  S.pessoas = (c,t,av) => { R(c,0,0,W,H,"#f0b4c8"); chao(c,"#c88aa0","#b47a90"); pessoa(c,"boy",30,CH,"feliz","cel");
    pessoa(c,av,52,CH,"feliz","selfie"); pessoa(c,"girl",74,CH,"pisca","cel"); if((t/150|0)%14===0){ c.globalAlpha=.3; R(c,0,10,W,H,"W"); c.globalAlpha=1; } };
  S.viagem = (c,t,av) => { montanha(c,t); pessoa(c,av,30,CH,"feliz","selfie"); R(c,24,CH-24,6,10,"K"); R(c,25,CH-23,4,8,"#c86a3a"); };
  S.noite = (c,t,av) => { palco(c,t); pessoa(c,av,55,CH,"feliz","selfie"); if((t/150|0)%14===0){ c.globalAlpha=.3; R(c,0,10,W,H,"W"); c.globalAlpha=1; } };
  S.postar = (c,t,av) => { estudio(c); ringlight(c,86,30,t/150|0); pessoa(c,av,40,CH,"feliz","cel"); if((t/400|0)%2) { R(c,14,14,4,4,"R"); texto(c,20,14,"REC","R"); } };
  /* bateria */
  S.sobra = (c,t,av) => { quarto(c,true); cama(c,10); if(av==="bug") pessoa(c,av,14,CH-4,"dorme","cel"); else { put(c,TOP[av==="boy"?"boy":"girl"].concat(FACE.dorme.slice(0,4)),12,CH-22); R(c,21,CH-8,28,8,"C"); R(c,21,CH-8,28,2,"c"); }
    criado(c,64); R(c,67,CH-14,7,4,"K"); R(c,68,CH-13,5,2,"O"); R(c,73,CH-12,6,1,"K"); R(c,78,CH-12,1,12,"K");
    const z = sobe(t,1800,14); texto(c,36,30-z,"Z","W"); texto(c,44,24-sobe(t,1800,14,.5),"Z","A"); };
  S.raspando = (c,t,av) => { sala(c); sofa(c,40,56); pessoa(c,av,62,CH-6,"neutro","cel"); bateria(c,20,22,.45,(t/400|0)%2?"Y":"#8a6420"); texto(c,18,32,"ALIVIO","Y"); };
  S.meio = (c,t,av) => { R(c,0,0,W,H,"#5a3e2c"); chao(c,"#7a5a40","#6a4e36"); R(c,82,22,30,20,"K"); R(c,83,23,28,18,"#e8c898"); texto(c,87,28,"CAFE","K");
    const x = 30 + Math.round(Math.sin(t/500)*10); pessoa(c,av,x,CH,"susto","cel"); R(c,8,40,6,8,"K"); R(c,9,41,4,6,"W"); R(c,10,43,1,2,"K"); R(c,12,43,1,2,"K"); bateria(c,x+2,12,.15,(t/300|0)%2?"R":"#5a1e1e"); };
  S.rua = (c,t,av) => { rua(c,t); pessoa(c,av,52,CH-4,"triste","baixo"); R(c,72,22+((t/250|0)%3),2,3,"C"); R(c,71,25+((t/250|0)%3),4,2,"C"); if((t/500|0)%2) textoC(c,64,14,"FIQUEI NA MAO","R"); };
  /* o que incomoda */
  S.lento = (c,t,av) => { quarto(c,false); pessoa(c,av,30,CH,"neutro","cel"); const f = t/120|0;
    for(let i=0;i<8;i++){ const an = i/8*Math.PI*2; R(c,80+Math.round(Math.cos(an)*7),32+Math.round(Math.sin(an)*7),2,2,i===f%8?"W":"#6a6488"); }
    R(c,24+(f%2),CH-2,6,2,"K"); };
  S.memoria = (c,t,av) => { quarto(c,false); pessoa(c,av,24,CH,"susto","cel"); R(c,56,16,50,18,"K"); R(c,57,17,48,16,"W"); R(c,57,17,48,5,"R"); texto(c,60,24,"MEMORIA","K"); texto(c,60,29,"CHEIA!","R");
    for(let i=0;i<4;i++){ const y = 36 + sobe(t,1200,20,i/4); R(c,62+i*10,y,7,6,"K"); R(c,63+i*10,y+1,5,4,["C","O","Y","P"][i]); } };
  S.fotoruim = (c,t,av) => { quarto(c,false); pessoa(c,av,26,CH,"triste","cel"); R(c,60,14,40,30,"K"); R(c,61,15,38,28,"#c8b8a8");
    const o = (t/200|0)%2; c.globalAlpha=.5; R(c,72+o,22,14,18,"#8a7a9a"); R(c,70-o,24,14,18,"#8a7a9a"); c.globalAlpha=1; texto(c,64,46,"BORRADA","R"); };
  S.quebra = (c,t,av) => { R(c,0,0,W,H,"#4c4058"); chao(c,"#6e645a","#605850"); pessoa(c,av,26,CH,"susto","cima"); const cai = Math.min(1,(t%2200)/700);
    const y = 16 + cai*28; R(c,74,y,10,16,"K"); R(c,75,y+1,8,14,"#1e283c");
    if(cai>=1){ [[76,3],[77,5],[79,6],[80,9],[78,10],[81,12],[76,9]].forEach(([x,dy])=>R(c,x,y+dy,1,1,"W")); textoC(c,80,16,"CRAC!","Y"); R(c,68,CH-2,3,1,"W"); R(c,88,CH-3,3,1,"W"); } };
  S.nada = (c,t,av) => { sala(c); pessoa(c,av,52,CH-bob(t),"feliz","cima"); textoC(c,64,18,"TUDO CERTO","T"); };
  /* sistema */
  const celIOS = (c,x,y) => { R(c,x,y,12,20,"K"); R(c,x+1,y+1,10,18,"#d8d2e8"); R(c,x+2,y+2,5,5,"K"); R(c,x+3,y+3,1,1,"A"); R(c,x+5,y+3,1,1,"A"); R(c,x+3,y+5,1,1,"A"); };
  const celAND = (c,x,y) => { R(c,x,y,12,20,"K"); R(c,x+1,y+1,10,18,"#2e6a5a"); R(c,x+2,y+2,3,9,"K"); for(let i=0;i<3;i++) R(c,x+3,y+3+i*3,1,1,"A"); };
  S.ios = (c,t,av) => { loja(c); pessoa(c,av,30,CH,"feliz","cel"); celIOS(c,74,22-bob(t)); for(let i=0;i<3;i++) brilho(c,70+i*10,18+(i%2)*28,"W",(t/200|0)+i); };
  S.android = (c,t,av) => { loja(c); pessoa(c,av,30,CH,"feliz","cel"); celAND(c,74,22-bob(t)); for(let i=0;i<3;i++) brilho(c,70+i*10,18+(i%2)*28,"T",(t/200|0)+i); };
  S.tanto = (c,t,av) => { loja(c); pessoa(c,av,52,CH,"feliz","cima"); const a = t/500; celIOS(c,58+Math.round(Math.cos(a)*18),18+Math.round(Math.sin(a)*6)); celAND(c,58-Math.round(Math.cos(a)*18),18-Math.round(Math.sin(a)*6)); };
  /* orçamento */
  const NIVEL = {1000:1,2000:2,3500:3,5500:4,99999:5};
  S.orcamento = (c,t,av,st) => { R(c,0,0,W,H,"#2c241e"); chao(c,"#5a4632","#4c3a2a"); put(c,PIG,72,CH-10); R(c,78,CH-11,6,1,"K"); pessoa(c,av,30,CH,"feliz","cel");
    const n = st.moedas||0; for(let i=0;i<n;i++){ const y = 14 + sobe(t,900,CH-26,i/Math.max(n,1)); put(c,COIN,78,y); }
    if(st.faixa) textoC(c,64,13,st.faixa,"G"); else textoC(c,64,13,"?","G"); };
  /* atitude */
  S.barato = (c,t,av) => { R(c,0,0,W,H,"#2c241e"); chao(c,"#5a4632","#4c3a2a"); put(c,PIG,72,CH-10); pessoa(c,av,30,CH,(t/500|0)%3?"feliz":"pisca","cel"); textoC(c,64,14,"ECONOMIA","T");
    put(c,COIN,78,14+sobe(t,800,CH-26)); };
  S.dura = (c,t,av) => { quarto(c,false); pessoa(c,av,26,CH,"feliz","cel"); const f = t/160|0; R(c,62,14,22,24,"K"); R(c,63,15,20,22,"W"); R(c,63,15,20,5,"R");
    textoC(c,73,24,String(2026+(f%5)),"K"); R(c,92,18,16,20,"K"); R(c,93,19,14,18,"C"); R(c,99,21,2,12,"W"); R(c,95,25,10,2,"W"); };
  S.bonito = (c,t,av) => { R(c,0,0,W,H,"#3e2a4e"); chao(c,"#4e3a60","#463456"); R(c,70,12,30,44,"K"); R(c,71,13,28,42,"#a8c8e8"); pessoa(c,av,40,CH,"feliz","selfie");
    for(let i=0;i<5;i++) brilho(c,74+(i*7)%24,18+(i*11)%30,"W",(t/180|0)+i); };
  S.melhor = (c,t,av) => { R(c,0,0,W,H,"#2a1a40"); chao(c,"#3a2a56","#33244c"); R(c,40,CH-10,40,10,"K"); R(c,41,CH-9,38,9,"G"); textoC(c,60,CH-7,"1","K");
    pessoa(c,av,51,CH-10,"feliz","cima"); put(c,CROWN,av==="bug"?56:56,CH-10-(av==="bug"?24:31)-bob(t)); };
  /* telas sem resposta ainda (base de cada pergunta) */
  S.base_bateria = (c,t,av) => { sala(c); pessoa(c,av,30,CH,"neutro","cel"); const n = .5+Math.sin(t/700)*.45; bateria(c,70,24,n,n>.6?"O":n>.25?"Y":"R"); textoC(c,77,36,"?","W"); };
  S.base_incomoda = (c,t,av) => { quarto(c,false); pessoa(c,av,30,CH,"neutro","cel"); balao(c,50,18,18,8,true); };
  S.base_sistema = (c,t,av) => { loja(c); pessoa(c,av,30,CH,"neutro","cel"); ((t/700|0)%2 ? celIOS : celAND)(c,74,22); textoC(c,80,46,"?","W"); };
  S.base_atitude = (c,t,av) => { loja(c); celIOS(c,46,24); celAND(c,70,24); textoC(c,64,16,"= ?","W"); pessoa(c,av,10,CH,"neutro","cel"); };
  /* o match: a foto real do celular reduzida vira pixel art */
  S.match = (c,t,av,st) => { R(c,0,0,W,H,"#24183e"); chao(c,"#3c2c5e","#44326a");
    for(let i=0;i<50;i++){ const x = (i*29)%W, y = 10 + ((i*13 + t/30) % 46); R(c,x,y,2,1,["G","P","R","O","Y","W"][i%6]); }
    R(c,90,CH-12,22,12,"K"); R(c,91,CH-11,20,11,"g"); R(c,91,CH-11,20,3,"G"); R(c,100,CH-11,2,11,"R");
    const sobeCel = Math.min(1,(t%100000)/900), base = CH-12 - sobeCel*6;
    for(let i=0;i<4;i++) if(sobeCel>=1) brilho(c,[90,112,92,110][i],[22,24,40,42][i],"Y",(t/160|0)+i);
    if(st.img && st.img.complete && st.img.naturalWidth){ const h = 22, w = Math.round(st.img.naturalWidth/st.img.naturalHeight*h); c.imageSmoothingEnabled = false; c.drawImage(st.img, 101-w/2, base-h, w, h); }
    else { R(c,97,base-16,8,16,"K"); R(c,98,base-15,6,14,"L"); }
    pessoa(c,av,22,CH,"feliz","cima"); put(c,CROWN,27,CH-(av==="bug"?24:31)-bob(t));
    textoC(c,52,14,(st.pct||92)+"% MATCH!","G"); };
  /* desenha uma cena no canvas */
  function desenha(cv, cena, t, st){
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = false; c.clearRect(0,0,W,H);
    (S[cena] || S.abertura)(c, t, st.av || "girl", st); hud(c, Object.assign({t}, st));
  }
  /* avatar parado (para a escolha do personagem) */
  function avatar(cv, av, t){ const c = cv.getContext("2d"); c.clearRect(0,0,24,32); pessoa(c, av, 3, 30 - ((t/420|0)%2), (t/1400|0)%4===3 ? "pisca" : "feliz", "cel"); }
  return { W, H, desenha, avatar, NIVEL };
})();

/* ---------- game "Celular ideal": perguntas rápidas → celular que combina com a pessoa ---------- */
const GSV = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const GIC = {
  chat:GSV('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>'),
  play:GSV('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>'),
  cam:GSV('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  jogo:GSV('<path d="M7 9h10a4 4 0 0 1 3.9 4.9l-.6 2.6a2 2 0 0 1-3.4.9L15 15H9l-1.9 2.4a2 2 0 0 1-3.4-.9l-.6-2.6A4 4 0 0 1 7 9z"/><path d="M8 11.5v3M6.5 13h3M15.5 12h.01M17.5 14h.01"/>'),
  trab:GSV('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
  basico:GSV('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  pessoa:GSV('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>'),
  viagem:GSV('<path d="M3 19l6-9 4 6 3-4 5 7z"/><circle cx="17" cy="6" r="2"/>'),
  noite:GSV('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3v2M16 4h2"/>'),
  postar:GSV('<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 11l6-3v8l-6-3"/><path d="M7 3l.8 1.7L9.5 5.5l-1.7.8L7 8l-.8-1.7L4.5 5.5l1.7-.8z"/>'),
  lento:GSV('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M10 2h4"/>'),
  memoria:GSV('<path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 15h8"/>'),
  fotoruim:GSV('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><path d="M3 3l18 18"/>'),
  quebra:GSV('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 6l-2 4 3 1-2 5"/>'),
  ok:GSV('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),
  ios:GSV('<rect x="7" y="2.5" width="10" height="19" rx="3"/><path d="M10.5 5h3"/><circle cx="12" cy="18.5" r=".6"/>'),
  andr:GSV('<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M6.5 5.5h11M6.5 18h11"/>'),
  tanto:GSV('<path d="M4 7h11l-3-3M20 17H9l3 3"/>'),
  barato:GSV('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4.1 0 1.1-1 2-2.5 2-1.2 0-2.2-.5-2.7-1.3M12 6.5v1.5M12 16v1.5"/>'),
  dura:GSV('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  bonito:GSV('<path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8z"/>'),
  topo:GSV('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>'),
  zoom:GSV('<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21M10 7v6M7 10h6"/>'),
  leve:GSV('<path d="M7 9h10a4 4 0 0 1 3.9 4.9l-.6 2.6a2 2 0 0 1-3.4.9L15 15H9l-1.9 2.4a2 2 0 0 1-3.4-.9l-.6-2.6A4 4 0 0 1 7 9z"/>'),
  pesado:GSV('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  compacto:GSV('<rect x="8" y="5" width="8" height="14" rx="2"/>'),
  padrao:GSV('<rect x="7" y="3.5" width="10" height="17" rx="2.2"/>'),
  grande:GSV('<rect x="5.5" y="2" width="13" height="20" rx="2.5"/><path d="M10.5 18.5h3"/>'),
  ano1:GSV('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M11 14h2v4"/>'),
  ano3:GSV('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M10 14h4l-2 2a1.5 1.5 0 1 1-2 1.5"/>'),
  ano5:GSV('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M12 8v4l2.5 1.5"/>'),
  eu:GSV('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  pais:GSV('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0"/>'),
  filho:GSV('<circle cx="12" cy="9" r="3"/><path d="M6.5 20a5.5 5.5 0 0 1 11 0"/><path d="M9 3.5l3 2 3-2"/>'),
  google:GSV('<path d="M20.5 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.5z"/><path d="M12 21c2.4 0 4.5-.8 5.9-2.2L15 16.5c-.8.5-1.8.9-3 .9a5.3 5.3 0 0 1-5-3.6H4v2.3A9 9 0 0 0 12 21z"/><path d="M7 13.8a5.3 5.3 0 0 1 0-3.6V7.9H4a9 9 0 0 0 0 8.2z"/><path d="M12 6.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 4 7.9l3 2.3a5.3 5.3 0 0 1 5-3.6z"/>'),
  nfc:GSV('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/><path d="M17 2.5a5 5 0 0 1 0 5"/>'),
  raio:GSV('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  peso:GSV('<path d="M6 8h12l2 12H4z"/><circle cx="12" cy="5" r="2"/>'),
  pena:GSV('<path d="M20 4c-8 0-14 5-14 13v3"/><path d="M20 4c0 7-4 12-11 12M10 12h5"/>'),
  marca:GSV('<path d="M3 12l9-9 9 9-9 9z"/><circle cx="12" cy="12" r="2.5"/>')
};
const nivel = n => `<span class="gm-nivel" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>`;
const bateriaIco = (cor, pct) => `<span class="gm-bat" aria-hidden="true"><i style="width:${pct}%;background:${cor}"></i></span>`;
const GAME_Q = [
  {id:"uso", tag:"Seu dia a dia", t:"Para que você mais usa o celular?", sub:"Escolha até 2. Pense no que você faz de verdade.", max:2, ops:[
    {v:"redes", l:"Redes sociais", ic:"chat", sub:"Instagram, TikTok, WhatsApp", dica:"Para isso quase todo celular de hoje dá conta. O que vai pesar é bateria e tela."},
    {v:"videos", l:"Vídeos e séries", ic:"play", sub:"YouTube, Netflix, streaming", dica:"Anotado: tela boa e bateria que aguenta maratona sobem na sua lista."},
    {v:"fotos", l:"Fotos e vídeos", ic:"cam", sub:"Registrar o dia a dia", dica:"Câmera vai pesar bastante. Na próxima, conta para a gente o que você mais registra."},
    {v:"jogos", l:"Jogos", ic:"jogo", sub:"Free Fire, COD, Roblox", dica:"Processador forte e tela rápida vão pesar mais na escolha."},
    {v:"trabalho", l:"Trabalho ou estudo", ic:"trab", sub:"E-mail, reuniões, documentos", dica:"Desempenho e anos de atualização contam mais para quem depende do celular."},
    {v:"basico", l:"Só o básico", ic:"basico", sub:"Ligação, mensagem e banco", dica:"Boa notícia: você não precisa gastar muito. Bateria e durabilidade resolvem."}]},
  {id:"registro", se:r=>(r.uso||[]).includes("fotos"), tag:"Fotos e vídeos", t:"O que você mais registra?", sub:"Escolha até 2.", max:2, ops:[
    {v:"pessoas", l:"Pessoas e selfies", ic:"pessoa", sub:"Amigos, família, você", dica:"Câmera frontal e retrato vão contar pontos."},
    {v:"viagem", l:"Lugares e viagens", ic:"viagem", sub:"Paisagens e passeios", dica:"Lente grande-angular e zoom ajudam a caber tudo na foto."},
    {v:"noite", l:"À noite", ic:"noite", sub:"Festas, shows, rolês", dica:"É no escuro que a diferença entre câmeras mais aparece."},
    {v:"postar", l:"Vídeos para postar", ic:"postar", sub:"Reels, TikTok, YouTube", dica:"Vídeo estável e em boa resolução viram prioridade."},
    {v:"zoom", l:"Coisas de longe", ic:"zoom", sub:"Shows, jogos, bichos", dica:"Lente de zoom (teleobjetiva) passa a contar muito."}]},
  {id:"tipojogo", se:r=>(r.uso||[]).includes("jogos"), tag:"Jogos", t:"Que tipo de jogo você joga?", sub:"Escolha uma.", max:1, ops:[
    {v:"leve", l:"Leves", ic:"leve", sub:"Roblox, Free Fire, Candy Crush", dica:"Quase todo intermediário roda bem. Não precisa pagar por um processador de ponta."},
    {v:"pesado", l:"Pesados, no gráfico alto", ic:"pesado", sub:"COD, Genshin, PUBG", dica:"Processador forte e boa refrigeração viram prioridade."}]},
  {id:"bateria", tag:"Bateria", t:"Quanto a bateria precisa aguentar?", sub:"Pense no seu dia mais corrido. Escolha uma.", max:1, lista:true, ops:[
    {v:"dia", l:"Um dia normal", sub:"Carrego à noite e tudo bem", bat:["#E0A030",45], dica:"Boa notícia: quase todo celular de hoje faz isso. Bateria não vai decidir a sua escolha."},
    {v:"folga", l:"O dia inteiro com folga", sub:"Sem ficar de olho na porcentagem", bat:["#4CAF50",72], dica:"Anotado: só entram com força os que chegam à noite com sobra no seu uso."},
    {v:"dois", l:"Dois dias sem carregar", sub:"Ou um dia muito puxado, na rua", bat:["#4CAF50",100], dica:"Aí precisa de bateria grande de verdade. Vamos ver se cabe no seu bolso."},
    {v:"tanto", l:"Tanto faz", sub:"Se carregar rápido, resolve", ic:"raio", dica:"Então carga rápida conta mais do que o tamanho da bateria."}]},
  {id:"batroca", se:r=>["folga","dois"].includes(r.bateria), tag:"Bateria", t:"Bateria grande pesa. O que você prefere?", sub:"Celular com bateria gigante costuma passar de 200 g. Escolha uma.", max:1, lista:true, ops:[
    {v:"pesado", l:"Topo um celular mais pesado", ic:"peso", sub:"Bateria em primeiro lugar", dica:"Fechado: peso não vai contar contra."},
    {v:"leve", l:"Prefiro um celular leve", ic:"pena", sub:"Até uns 190 g", dica:"Vamos equilibrar: bateria que dá conta, sem tijolo no bolso."},
    {v:"rapida", l:"Prefiro carga rápida", ic:"raio", sub:"Meia hora na tomada e pronto", dica:"Carga rápida passa a contar tanto quanto o tamanho da bateria."}]},
  {id:"tamanho", tag:"Tamanho", t:"Qual tamanho de celular você prefere?", sub:"Escolha uma.", max:1, ops:[
    {v:"compacto", l:"Compacto e leve", ic:"compacto", sub:"Cabe no bolso, dá para usar com uma mão", dica:"Vamos dar preferência para telas até 6,3 polegadas."},
    {v:"padrao", l:"Tamanho normal", ic:"padrao", sub:"Nem grande nem pequeno", dica:"Anotado: o tamanho não vai pesar muito."},
    {v:"grande", l:"Tela grande", ic:"grande", sub:"Para ver vídeo e ler melhor", dica:"Telas de 6,7 polegadas ou mais sobem na lista."},
    {v:"tanto", l:"Tanto faz", ic:"tanto", sub:"O que vier", dica:"Tamanho fora da conta."}]},
  {id:"incomoda", tag:"Seu celular hoje", t:"O que mais te incomoda no seu celular atual?", sub:"Escolha uma.", max:1, ops:[
    {v:"lento", l:"Fica lento", ic:"lento", sub:"Trava e demora para abrir", dica:"Processador mais forte vai fazer diferença no seu dia."},
    {v:"memoria", l:"Memória cheia", ic:"memoria", sub:"Sempre apagando coisa", dica:"Vamos priorizar modelos com 256 GB ou mais."},
    {v:"fotoruim", l:"Fotos ruins", ic:"fotoruim", sub:"Escuras ou sem nitidez", dica:"Câmera ganha peso extra na sua lista."},
    {v:"quebra", l:"Quebra fácil", ic:"quebra", sub:"Tela trincada é rotina", dica:"Resistência a água e poeira vai contar pontos."},
    {v:"nada", l:"Nada, só quero trocar", ic:"ok", sub:"Ou vai ser o primeiro", dica:"Tudo certo. A gente olha o conjunto."}]},
  {id:"troca", tag:"Tempo de uso", t:"De quanto em quanto tempo você troca de celular?", sub:"Escolha uma.", max:1, lista:true, ops:[
    {v:"curto", l:"A cada 1 ou 2 anos", ic:"ano1", sub:"Gosto de trocar logo", dica:"Anos de atualização pesam menos para você."},
    {v:"medio", l:"A cada 3 ou 4 anos", ic:"ano3", sub:"Uso até começar a dar problema", dica:"Atualizações e bateria que envelhece bem passam a contar."},
    {v:"longo", l:"Só quando quebra", ic:"ano5", sub:"5 anos ou mais", dica:"Vamos priorizar quem recebe atualização por mais tempo e resiste mais."}]},
  {id:"quem", tag:"Para quem é", t:"Para quem é o celular?", sub:"Escolha uma.", max:1, ops:[
    {v:"eu", l:"Para mim", ic:"eu", sub:"Uso próprio", dica:"Perfeito, a conta é toda sua."},
    {v:"pais", l:"Para pai, mãe ou avós", ic:"pais", sub:"Quer simples e que dure", dica:"Tela grande, bateria e resistência ganham peso. Recursos de ponta, menos."},
    {v:"filho", l:"Para filho ou filha", ic:"filho", sub:"Criança ou adolescente", dica:"Resistência a queda e água e bateria vão pesar mais."},
    {v:"trabalho", l:"Para o trabalho", ic:"trab", sub:"Celular da firma ou do negócio", dica:"Desempenho e anos de atualização contam mais."}]},
  {id:"sistema", tag:"Sistema", t:"iPhone ou Android?", sub:"Escolha uma.", max:1, ops:[
    {v:"ios", l:"iPhone", ic:"ios", sub:"Só Apple", dica:"Vamos te mostrar só iPhones."},
    {v:"android", l:"Android", ic:"andr", sub:"Samsung, Motorola, Xiaomi", dica:"Vamos olhar todas as marcas Android do catálogo."},
    {v:"tanto", l:"Tanto faz", ic:"tanto", sub:"O que valer mais a pena", dica:"Ótimo: com mais opções, sobra mais chance de achar um bom preço."}]},
  {id:"recursos", se:r=>r.sistema && r.sistema!=="ios", tag:"Não pode faltar", t:"O que não pode faltar no celular?", sub:"Escolha quantos quiser.", max:3, ops:[
    {v:"google", l:"Apps do Google", ic:"google", sub:"Play Store, backup do WhatsApp, Gmail", dica:"Vamos tirar da lista os celulares que vêm sem os serviços do Google, como os Huawei."},
    {v:"nfc", l:"Pagar por aproximação", ic:"nfc", sub:"Pix e cartão no celular (NFC)", dica:"Só entram celulares com NFC."},
    {v:"nada", l:"Nada disso", ic:"ok", sub:"Não faço questão", dica:"Sem filtro extra."}]},
  {id:"marca", se:r=>r.sistema && r.sistema!=="ios", tag:"Marca", t:"Tem alguma marca preferida?", sub:"Escolha uma.", max:1, ops:[
    {v:"Samsung", l:"Samsung", ic:"marca", sub:"Galaxy", dica:"Os Samsung ganham uma vantagem no desempate."},
    {v:"Motorola", l:"Motorola", ic:"marca", sub:"Moto G, Edge e razr", dica:"Os Motorola ganham uma vantagem no desempate."},
    {v:"Xiaomi", l:"Xiaomi", ic:"marca", sub:"Xiaomi, Redmi e POCO", dica:"Os Xiaomi, Redmi e POCO ganham uma vantagem no desempate."},
    {v:"nenhuma", l:"Sem preferência", ic:"tanto", sub:"Quero o que for melhor", dica:"Todas as marcas concorrem igual."}]},
  {id:"orcamento", tag:"Orçamento", t:"Até quanto você pode gastar?", sub:"Arraste até o valor que cabe no seu bolso.", regua:true, max:1, ops:[]},
  {id:"atitude", tag:"Última pergunta", t:"Se dois celulares fizessem tudo o que você precisa, qual você levaria?", sub:"Escolha uma.", max:1, lista:true, ops:[
    {v:"barato", l:"O mais barato", ic:"barato", sub:"E guardo a diferença", dica:"Vamos caçar o que resolve gastando menos."},
    {v:"dura", l:"O que dura mais", ic:"dura", sub:"Para ficar anos com ele", dica:"Anos de atualização e resistência vão pesar mais."},
    {v:"bonito", l:"O mais bonito", ic:"bonito", sub:"Que chama atenção", dica:"Design e acabamento entram na conta."},
    {v:"melhor", l:"O melhor que existe", ic:"topo", sub:"Quero o topo mesmo", dica:"Sem problema. E se tiver algo que faz o mesmo por menos, a gente também mostra."}]}
];
const GAME_MOT = {redes:"você passa bastante tempo nas redes", videos:"você vê muitos vídeos", fotos:"você tira muitas fotos e vídeos", jogos:"você joga", trabalho:"você trabalha ou estuda nele", basico:"você quer o básico bem feito",
  pessoas:"você tira muitas fotos de pessoas", viagem:"você fotografa lugares e viagens", noite:"você fotografa à noite", postar:"você quer postar vídeos",
  zoom:"você fotografa coisas de longe", pesado:"você joga jogos pesados", medio:"você fica 3 ou 4 anos com o celular", longo:"você só troca quando quebra", pais:"é para pai, mãe ou avós", filho:"é para filho ou filha", folga:"você quer chegar à noite com folga", dois:"você quer dois dias longe da tomada", tanto:"para você, carregar rápido resolve", rapida:"você prefere carga rápida",
  lento:"o seu atual trava", memoria:"você vive com a memória cheia", fotoruim:"as fotos do seu atual não ficam boas", quebra:"o seu atual cai e quebra fácil", dura:"você quer ficar anos com ele"};
const G_LS = "bs-perfil";
const G_BASE = {uso:"abertura", registro:"fotos", tipojogo:"jogos", bateria:"base_bateria", batroca:"base_bateria", tamanho:"base_incomoda", incomoda:"base_incomoda", troca:"base_atitude", quem:"abertura", sistema:"base_sistema", recursos:"base_sistema", marca:"base_sistema", orcamento:"orcamento", atitude:"base_atitude"};
/* régua de orçamento: de R$ 500 a R$ 10.000; o fim da régua é "sem limite" */
const G_REG = {min:500, max:10000, passo:100};
const gNivel = v => v>=99999 ? 5 : v>5000 ? 5 : v>3000 ? 4 : v>2000 ? 3 : v>1000 ? 2 : 1;
const gFaixa = v => v>=99999 ? "SEM LIMITE" : "ATE " + brl(v).toUpperCase();
const G_BAT = {dia:.6, folga:.3, dois:.1, tanto:.5, sobra:1, raspando:.45, meio:.15, rua:.04};
/* respostas salvas na versão anterior da pergunta de bateria */
const G_BAT_ANT = {sobra:"dia", raspando:"folga", meio:"folga", rua:"dois"};
/* autonomia estimada em dias de uso: mAh ajustado pela eficiência do processador, pelo sistema e pelo tamanho da tela.
   Um Android intermediário de 5.000 mAh dá ≈ 1,3 dia. É estimativa, não teste de laboratório. */
const gEfic = c => { const ch = String(c.chip||"");
  if(c.marca==="Apple") return /A1[6]/.test(ch) ? 1.25 : /A17/.test(ch) ? 1.3 : /A18/.test(ch) ? 1.35 : 1.45;
  if(/8 Elite|8 Gen 5|Exynos 2[56]00|Dimensity 9[3-9]|Kirin 9/i.test(ch)) return 1.12;
  if(/Dimensity [78]\d{3}|Snapdragon 7|7s Gen|6s? Gen [345]|Exynos 1[4-6]80|Exynos 2400/i.test(ch)) return 1.05;
  return .95; };
const gDias = c => { const pol = (c.tela||{}).pol || 6.5, dobra = c.formato==="dobravel" || pol >= 7.5;
  return (c.bat||4000) * gEfic(c) * Math.sqrt(6.5/Math.min(7, Math.max(6, pol))) * (dobra ? .85 : 1) / 3900; };
const gDiasTxt = d => d < 1.15 ? "1 dia" : `${String(Math.round(d*10)/10).replace(".",",")} ${d >= 1.95 ? "dias" : "dia"}`;
const G_META = {dia:1, folga:1.25, dois:1.75, tanto:.95};
const G_FAIXA = {1000:"ATE R$ 1.000", 2000:"ATE R$ 2.000", 3500:"ATE R$ 3.500", 5500:"ATE R$ 5.500", 99999:"SEM LIMITE"};
const gLer = () => { try{ return JSON.parse(localStorage.getItem(G_LS)); }catch(e){ return null; } };
const gSalva = v => { try{ v ? localStorage.setItem(G_LS, JSON.stringify(v)) : localStorage.removeItem(G_LS); }catch(e){} };

function gameCalcula(r){
  /* pesos: cada resposta mexe no que importa para a pessoa */
  const w = {camera:1, bateria:1, desempenho:1, tela:1, atualizacoes:.6, durab:.5, mem:.5, zoom:0, frontal:0}, mot = {};
  const add = (k, n, m) => { w[k] = Math.max(.2, w[k] + n); if(m && !mot[k] && n > 0) mot[k] = m; };
  const usos = r.uso || [], reg = r.registro || [];
  for(const u of usos){ const m = GAME_MOT[u];
    if(u==="redes"){ add("bateria",1,m); add("tela",.5); add("frontal",.5); }
    if(u==="videos"){ add("tela",2.5,m); add("bateria",1.5,m); }
    if(u==="fotos") add("camera",3,m);
    if(u==="jogos"){ add("desempenho",2,m); add("tela",1,m); add("bateria",.5); }
    if(u==="trabalho"){ add("desempenho",1.5,m); add("atualizacoes",1.5,m); add("bateria",.5); }
    if(u==="basico"){ add("bateria",1.5,m); add("durab",1,m); add("desempenho",-.5); add("camera",-.5); } }
  for(const g of reg){ const m = GAME_MOT[g];
    if(g==="pessoas"){ add("frontal",2.5,m); add("camera",.5); }
    if(g==="viagem") add("camera",1.5,m);
    if(g==="noite") add("camera",2,m);
    if(g==="postar"){ add("camera",1,m); add("desempenho",.5); }
    if(g==="zoom") add("zoom",3.5,m); }
  if(r.tipojogo==="pesado") add("desempenho",3,GAME_MOT.pesado); else if(r.tipojogo==="leve") add("desempenho",-.5);
  /* bateria é meta a cumprir: o peso diz o quanto importa bater a meta, não "quanto maior, melhor" */
  const b = G_BAT_ANT[r.bateria] || r.bateria, bt = r.batroca;
  if(b==="dia") add("bateria",-.3); if(b==="folga") add("bateria",1.5,GAME_MOT.folga); if(b==="dois") add("bateria",2.5,GAME_MOT.dois); if(b==="tanto") add("bateria",.5,GAME_MOT.tanto);
  if(bt==="pesado") add("bateria",.5); if(bt==="leve") add("bateria",-1); if(bt==="rapida") mot.bateria = mot.bateria || GAME_MOT.rapida;
  const meta = bt==="leve" ? Math.min(G_META[b] || 1, 1.25) : (G_META[b] || 1), pesoCarga = (b==="tanto" || bt==="rapida") ? .45 : .15;
  const i = r.incomoda; if(i==="lento") add("desempenho",2,GAME_MOT[i]); if(i==="memoria") add("mem",2.5,GAME_MOT[i]); if(i==="fotoruim") add("camera",1.5,GAME_MOT[i]); if(i==="quebra") add("durab",2.5,GAME_MOT[i]);
  const tr = r.troca; if(tr==="curto") add("atualizacoes",-.6); if(tr==="medio") add("atualizacoes",1.5,GAME_MOT.medio); if(tr==="longo"){ add("atualizacoes",3,GAME_MOT.longo); add("durab",1); }
  const qm = r.quem; if(qm==="pais"){ add("bateria",1,GAME_MOT.pais); add("durab",1); add("tela",.5); add("desempenho",-.5); add("camera",-.3); }
  if(qm==="filho"){ add("durab",2,GAME_MOT.filho); add("bateria",.5); } if(qm==="trabalho"){ add("atualizacoes",1,GAME_MOT.trabalho); add("desempenho",1); }
  const at = r.atitude; if(at==="dura"){ add("atualizacoes",3,GAME_MOT.dura); add("durab",1.5); } if(at==="bonito") add("tela",1);
  const teto = +r.orcamento || 99999, semTeto = teto >= 99999;

  /* catálogo que cabe nas regras duras (sistema, Google, NFC, dobrável) */
  const rec = r.recursos || [];
  const okBase = c => {
    if(!c.preco || c.br === false) return false;
    if(r.sistema==="ios" && c.marca!=="Apple") return false;
    if(r.sistema==="android" && c.marca==="Apple") return false;
    if(rec.includes("google") && c.marca==="Huawei") return false;
    if(rec.includes("nfc") && !/^Sim/.test(c.nfc||"")) return false;
    if(c.formato==="dobravel" && (!["bonito","melhor"].includes(at) || qm==="pais" || qm==="filho")) return false;
    return true;
  };
  const brutas = c => {
    const n = notasCat(c), pr = c.prot||"";
    const durab = (/IP69/.test(pr)?10:/IP68/.test(pr)?9:/IP67/.test(pr)?7.5:/IP6|IP5/.test(pr)?5:3);
    const mx = Math.max(...(c.armaz||[128])), mem = mx>=512?10:mx>=256?8.5:mx>=128?6:3;
    const tel = (c.cams||[]).filter(x=>/tele|periscope/i.test(x)), peri = tel.some(x=>/periscope/i.test(x));
    const zoom = tel.length ? Math.min(10, 5 + tel.length*1.5 + (peri?2:0) + (/OIS/i.test(tel.join(" "))?.5:0)) : 1;
    const fmp = +(String(c.frontal||"").match(/(\d+)\s*MP/i)||[0,0])[1], frontal = Math.min(10, 2 + fmp/6 + (/4K/i.test(String(c.frontal||""))?1:0));
    /* sem dado de atualização no catálogo: usa a política conhecida da marca, para não punir quem só não informou */
    const updEst = {Motorola:[2,3], Redmi:[3,4], POCO:[3,4], Xiaomi:[4,5], Huawei:[2,3]}[c.marca];
    const atualizacoes = !c.upd && updEst ? clamp(updEst[0]*.9 + updEst[1]*.6) : n.atualizacoes;
    const dias = gDias(c), carga = c.carga || (c.marca==="Apple" ? 25 : 18);
    const aut = dias >= meta ? 8 + 2*(1 - Math.exp(-(dias-meta)/.35)) : 8*Math.pow(dias/meta, 3);
    const bateria = (1-pesoCarga)*aut + pesoCarga*clamp(10*Math.log10(carga/10), 0, 10);
    return {n, dias, raw:{camera:n.camera, bateria, desempenho:n.desempenho, tela:n.tela, atualizacoes, durab, mem, zoom, frontal}};
  };
  const cat = CAT().filter(okBase).map(c=>Object.assign({c}, brutas(c)));
  /* notas relativas: posição de cada aparelho no catálogo (0 a 10), misturada com a nota absoluta.
     Assim uma diferença pequena de ficha vira diferença real na escolha. */
  const ks = Object.keys(w), ord = {};
  for(const k of ks){ const v = cat.map(x=>x.raw[k]).sort((a,b)=>a-b); ord[k] = v; }
  const pct = (k, v) => { const a = ord[k]; if(a.length < 2) return 5; let lo = 0; while(lo < a.length && a[lo] < v) lo++; let hi = lo; while(hi < a.length && a[hi] === v) hi++; return 10 * ((lo + hi - 1)/2) / (a.length - 1); };
  const prefMarca = r.marca && r.marca!=="nenhuma" ? (r.marca==="Xiaomi" ? ["Xiaomi","Redmi","POCO"] : [r.marca]) : null;
  const nota = x => {
    const c = x.c, s = {};
    for(const k of ks) s[k] = k==="bateria" ? x.raw[k] : .5*x.raw[k] + .5*pct(k, x.raw[k]);   /* bateria: só a meta, sem ranking */
    /* peso ao quadrado: o que a pessoa disse que importa domina a conta */
    let soma = 0, pw = 0; for(const k of ks){ const wk = w[k]*w[k]; soma += wk*s[k]; pw += wk; }
    let fit = soma/pw;
    const pol = (c.tela||{}).pol || 6.5;
    if(r.tamanho==="compacto") fit += pol <= 6.3 ? .8 : pol >= 6.7 ? -.8 : 0;
    if(r.tamanho==="grande") fit += pol >= 6.7 ? .6 : pol <= 6.3 ? -.6 : 0;
    if(qm==="pais" && pol >= 6.6) fit += .3;
    if(at==="bonito" || at==="melhor") fit += c.seg==="topo" ? .4 : 0;
    if(at==="bonito" && c.formato==="dobravel") fit += .4;
    if(prefMarca && prefMarca.includes(c.marca)) fit += .5;
    if(bt==="leve" && c.peso) fit += c.peso > 195 ? -.6*Math.min(2, (c.peso-195)/25) : c.peso <= 180 ? .2 : 0;
    const q = .85*fit + .15*(x.n.critica != null ? x.n.critica : fit);
    return {c, s, q, preco:c.preco, dias:x.dias};
  };
  const todos = cat.map(nota);

  /* orçamento: o match sai de perto do valor da régua, não do mais barato que existe.
     O preço só pesa de verdade para quem escolheu "o mais barato". */
  let dentro = todos.filter(x=>x.preco <= teto*1.05), fora = false;
  if(!dentro.length){ fora = true; dentro = todos.slice().sort((a,b)=>a.preco-b.preco).slice(0,3); }
  let match;
  if(at==="barato"){
    const ref = semTeto ? 6000 : teto;
    match = dentro.map(x=>Object.assign(x,{u: x.q - 2.6*x.preco/ref})).sort((a,b)=>b.u-a.u)[0];
  } else {
    const piso = semTeto ? (at==="melhor" ? 0 : 4500) : teto * (at==="melhor" ? .7 : .55);
    let faixa = dentro.filter(x=>x.preco >= piso);
    if(faixa.length < 3) faixa = dentro.slice().sort((a,b)=>b.preco-a.preco).slice(0, Math.max(3, faixa.length));
    const qTop = Math.max(...faixa.map(x=>x.q));
    match = faixa.filter(x=>x.q >= qTop - .03).sort((a,b)=>a.preco-b.preco)[0];   /* empate técnico: fica com o mais barato */
  }
  const qMax = Math.max(...dentro.map(x=>x.q)), qMin = Math.min(...dentro.map(x=>x.q));
  match.pct = Math.round(qMax > qMin ? 72 + 26*(match.q-qMin)/(qMax-qMin) : 92);
  const outraMarca = x => r.sistema!=="ios" && x.c.marca!==match.c.marca ? .15 : 0;
  const usados = new Set([match.c.id]);
  const pega = (lista, chave) => { const x = lista.filter(y=>!usados.has(y.c.id)).sort((a,b)=>chave(b)-chave(a))[0]; if(x) usados.add(x.c.id); return x; };
  let ecoTipo = "eco", maisTipo = "mais", eco, mais;
  if(fora && r.sistema==="ios"){ eco = pega(CAT().filter(c=>c.preco && c.br!==false && c.marca!=="Apple" && c.formato!=="dobravel").map(c=>nota(Object.assign({c}, brutas(c)))).filter(x=>x.preco<=teto), x=>x.q); ecoTipo = "android"; }
  else eco = pega(todos.filter(x=>x.preco <= match.preco*.85 && x.q >= match.q - 1.2), x=>x.q + outraMarca(x));
  const tetoMais = semTeto ? match.preco*1.6 : Math.max(teto*1.3, match.preco*1.15);
  mais = pega(todos.filter(x=>x.preco > match.preco && x.preco <= tetoMais && x.q > match.q + .15), x=>x.q - .3*x.preco/match.preco + outraMarca(x));
  if(!eco){ eco = pega(dentro.filter(x=>x.c.marca!==match.c.marca || r.sistema==="ios"), x=>x.q + outraMarca(x)); ecoTipo = "outra"; }
  if(!mais){ mais = pega(dentro, x=>x.q + outraMarca(x)); maisTipo = "outra"; }
  const basta = at==="melhor" ? todos.filter(x=>x.preco < match.preco*.8 && x.q >= match.q - .9).sort((a,b)=>a.preco-b.preco)[0] : null;
  /* retorno sobre a bateria: o match cumpre a meta? existe bateria bem maior na faixa que não precisava? */
  let bat = null;
  if(["folga","dois"].includes(b)){
    const maior = dentro.slice().sort((a,b2)=>(b2.c.bat||0)-(a.c.bat||0))[0];
    bat = {dias:match.dias, meta, leve: bt==="leve" && match.dias < (G_META[b]||1) - .02, ok: match.dias >= meta - .02, maior: maior && (maior.c.bat||0) >= (match.c.bat||0) + 1000 ? maior.c : null};
  }
  /* "quem tem o seu perfil também olhou": os próximos mais bem colocados na faixa */
  const perfil = dentro.filter(x=>!usados.has(x.c.id)).sort((a,b2)=>b2.q-a.q).slice(0,3);
  return {match, eco, mais, ecoTipo, maisTipo, w, mot, fora, teto, basta, bat, perfil};
}
const G_ROT = {camera:"câmera", bateria:"bateria", desempenho:"desempenho", tela:"tela", atualizacoes:"anos de atualização", durab:"resistência", mem:"armazenamento", zoom:"zoom", frontal:"câmera de selfie"};
function gameMotivos(x, w, mot){
  const c = x.c, s = x.s, mil = n => Number(n).toLocaleString("pt-BR");
  const txt = {
    camera:()=>`Câmera principal de ${esc(String((c.cams||[""])[0]).split("·")[0].trim())}${/OIS/i.test((c.cams||[]).join(" "))?" com estabilização óptica":""}`,
    bateria:()=>`Bateria de ${mil(c.bat)} mAh, ≈ ${gDiasTxt(gDias(c))} de uso${c.carga?`, e carga de ${c.carga} W`:""}`,
    desempenho:()=>`Processador ${esc(c.chip)}`,
    tela:()=>`Tela de ${String(c.tela.pol).replace(".",",")}" a ${c.tela.hz||60} Hz`,
    atualizacoes:()=>`Atualizações: ${esc(c.upd)}`,
    durab:()=>`Resistente a água e poeira (${esc(c.prot)})`,
    mem:()=>`Versões de até ${Math.max(...(c.armaz||[128]))} GB`,
    zoom:()=>`Câmera com zoom óptico (${(c.cams||[]).filter(x=>/tele|periscope/i.test(x)).length} teleobjetiva${(c.cams||[]).filter(x=>/tele|periscope/i.test(x)).length>1?"s":""})`,
    frontal:()=>`Câmera de selfie de ${esc(String(c.frontal||"").split("·")[0].trim())}`};
  const fortes = Object.keys(txt).filter(k=>(k!=="durab" || c.prot) && (k!=="atualizacoes" || c.upd) && (k!=="zoom" || s.zoom >= 5) && (k!=="frontal" || c.frontal) && w[k] > 0);
  const boas = fortes.filter(k=>s[k] >= 6.5 || (w[k] >= 2.5 && s[k] >= 4.5));
  const prio = fortes.slice().sort((a,b)=>w[b]-w[a])[0];   /* o que mais pesa nas respostas sempre aparece */
  const resto = (boas.length >= 2 ? boas : fortes).filter(k=>k!==prio).sort((a,b)=> ((w[b]-1)*s[b] + s[b]*.3) - ((w[a]-1)*s[a] + s[a]*.3));
  return [prio, ...resto].slice(0,3)
    .map(k=>`<li><div>${txt[k]()}${mot[k]?` <span>· ${mot[k]}</span>`:""}</div></li>`).join("");
}
function gameAlt(x, ref, tipo, w){
  if(!x) return "";
  const dif = Math.round(x.preco - ref.preco), c = x.c;
  const ks = Object.keys(G_ROT).filter(k=>w[k] >= 1);
  const ganho = ks.slice().sort((a,b)=>(x.s[b]-ref.s[b])-(x.s[a]-ref.s[a]))[0], perda = ks.slice().sort((a,b)=>(x.s[a]-ref.s[a])-(x.s[b]-ref.s[b]))[0];
  const k = {eco:"Se quiser economizar", mais:"Se der para esticar", outra:"Outra boa opção", android:"Se topar Android"}[tipo];
  const preco = `≈ ${brl(x.preco)}${dif ? ` · ${brl(Math.abs(dif))} a ${dif<0?"menos":"mais"}` : ""}`;
  let p = tipo==="eco" ? (x.s[perda] < ref.s[perda]-.4 ? `Abre mão de um pouco de ${G_ROT[perda]}, mas resolve o seu uso.` : "Resolve o seu uso gastando menos.")
        : tipo==="mais" ? (x.s[ganho] > ref.s[ganho]+.4 ? `Ganha em ${G_ROT[ganho]}, que pesa no seu perfil.` : "Um degrau acima no conjunto.")
        : tipo==="android" ? "O melhor para o seu uso dentro do seu orçamento."
        : c.marca!==ref.c.marca ? "Outra marca com um conjunto parecido." : "Outra opção para colocar lado a lado.";
  return `<button type="button" class="gm-alt" data-gm-ver="${c.id}">${catImg(c)}<div><span class="k">${k}</span><b>${esc(c.nome)}</b><span class="p">${preco}</span><p>${p}</p></div></button>`;
}
/* slide de banners da home: troca a cada 5 s, pausa com o mouse em cima ou com foco */
function hbIniciar(hb){
  if(!hb) return;
  const tr = hb.querySelector(".hb-trilho"), dots = [...hb.querySelectorAll(".hb-dots button")], n = dots.length;
  let i = 0, t = null;
  const vai = k => { i = (k + n) % n; tr.style.transform = `translateX(${-i*100}%)`; dots.forEach((d,j)=>d.setAttribute("aria-current", j===i ? "true" : "false")); hb.querySelectorAll(".hb-i").forEach((el,j)=>{ el.tabIndex = j===i ? 0 : -1; el.setAttribute("aria-hidden", j===i ? "false" : "true"); }); };
  const roda = () => { clearInterval(t); t = setInterval(()=>vai(i+1), 5000); };
  dots.forEach((d,j)=>d.onclick = ()=>{ vai(j); roda(); });
  hb.addEventListener("mouseenter", ()=>clearInterval(t)); hb.addEventListener("mouseleave", roda);
  hb.addEventListener("focusin", ()=>clearInterval(t)); hb.addEventListener("focusout", roda);
  let x0 = null; tr.addEventListener("touchstart", e=>{ x0 = e.touches[0].clientX; }, {passive:true});
  tr.addEventListener("touchend", e=>{ if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 40){ vai(i + (dx < 0 ? 1 : -1)); roda(); } x0 = null; });
  vai(0); roda();
}
document.addEventListener("click", e=>{ const g = e.target.closest("[data-game-abre]"); if(g){ e.preventDefault(); gameAbre(true); } });
function gameAbre(forcar){
  if(document.querySelector(".gm-fundo")) return;
  if(!document.documentElement.classList.contains("v2")){ location.href = R + "index.html#celular-ideal"; return; }
  const salvo = gLer();
  let r = {}, passo = -1;
  const f = document.createElement("div"); f.className = "gm-fundo";
  f.innerHTML = `<div class="gm" role="dialog" aria-modal="true" aria-labelledby="gmT"></div>`;
  document.body.appendChild(f); document.documentElement.classList.add("gm-on");
  const box = f.firstChild, volta = document.activeElement;
  /* animação das cenas: um laço só, que desenha no canvas da tela atual */
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const anim = {cv:null, cena:"abertura", t0:0, raf:0, st:{}};
  const passoAnim = now => { if(anim.cv && anim.cv.isConnected) PIX.desenha(anim.cv, anim.cena, reduz ? 2500 : now - anim.t0, anim.st); if(!reduz) anim.raf = requestAnimationFrame(passoAnim); };
  const cena = (nome, st) => { anim.cv = box.querySelector(".gm-cena canvas"); if(nome !== anim.cena) anim.t0 = performance.now(); anim.cena = nome; anim.st = st;
    if(reduz){ passoAnim(performance.now()); } else if(!anim.raf) anim.raf = requestAnimationFrame(passoAnim); };
  const estado = extra => { const qs = visiveis(), feitas = qs.filter(q=>r[q.id]!==undefined && [].concat(r[q.id]).length).length;
    return Object.assign({av:r.av||"girl", bat: G_BAT[r.bateria] ?? 1, moedas: r.orcamento ? gNivel(+r.orcamento) : 0, faixa: r.orcamento ? gFaixa(+r.orcamento) : "", match: Math.min(.9, feitas/(qs.length||6)*.9)}, extra||{}); };
  const fecha = () => { cancelAnimationFrame(anim.raf); anim.raf = 0; f.remove(); document.documentElement.classList.remove("gm-on"); document.removeEventListener("keydown", tecla); try{ if(!gLer()) localStorage.setItem("bs-game","visto"); }catch(e){} document.dispatchEvent(new Event("bs-game-fim")); if(volta && volta.focus) volta.focus(); };
  const tecla = e => { if(e.key==="Escape") fecha(); };
  document.addEventListener("keydown", tecla);
  f.addEventListener("click", e=>{ if(e.target===f) fecha(); });
  const visiveis = () => GAME_Q.filter(q=>!q.se || q.se(r));
  const X = `<button type="button" class="gm-x" aria-label="Fechar">×</button>`;
  const liga = () => { box.querySelector(".gm-x").onclick = fecha; box.scrollTop = 0; const p = box.querySelector("h2"); if(p){ p.setAttribute("tabindex","-1"); p.focus({preventScroll:true}); } };
  const intro = () => {
    box.innerHTML = `${X}<div class="gm-intro">
      <div class="gm-cena gm-cena-intro"><canvas width="${PIX.W}" height="${PIX.H}" aria-hidden="true"></canvas></div>
      <div><span class="gm-k">Game · 2 minutos</span><h2 id="gmT">Qual celular combina com você?</h2>
      <p class="gm-sub">Responda umas perguntas rápidas sobre o seu dia a dia. Assim a gente entende do que você precisa e passa a te mostrar os modelos e as ofertas que fazem sentido para você, sempre que voltar.</p>
      <ul class="gm-lista"><li><span class="d">10</span><span><b>Umas 10 perguntas rápidas</b>, uma por tela</span></li><li><span class="d">✓</span><span>Toque nos cards, sem digitar nada</span></li><li><span class="d">★</span><span>No fim: o seu match e mais duas opções</span></li></ul>
      <div class="gm-acoes"><button type="button" class="gm-b ouro" data-a="ir">Bora jogar →</button><button type="button" class="gm-b txt" data-a="nao">Agora não</button></div>
      <p class="gm-priv">🔒 Suas respostas ficam salvas só neste aparelho. Dá para refazer quando quiser pelo menu.</p></div></div>`;
    liga(); cena("abertura", estado()); box.querySelector('[data-a="ir"]').onclick = escolhe; box.querySelector('[data-a="nao"]').onclick = fecha;
  };
  const escolhe = () => {
    const AV = [["girl","Menina"],["boy","Menino"],["bug","Besouro Bugsale"]];
    if(!r.av) r.av = "girl";
    box.innerHTML = `${X}<span class="gm-k">Antes de começar</span><h2 id="gmT">Quem vai jogar?</h2><p class="gm-sub">Escolha o personagem que vai viver o seu dia com o celular.</p>
      <div class="gm-avs" role="radiogroup" aria-label="Personagem">${AV.map(([k,l])=>`<button type="button" class="gm-av${r.av===k?" on":""}" role="radio" aria-checked="${r.av===k}" data-av="${k}"><canvas width="24" height="32" aria-hidden="true"></canvas><b>${l}</b></button>`).join("")}</div>
      <div class="gm-pe"><button type="button" class="gm-b lin" data-a="volta">← Voltar</button><span class="gm-hint"></span><button type="button" class="gm-b ouro" data-a="seg">Começar →</button></div>`;
    liga();
    const cvs = [...box.querySelectorAll(".gm-av canvas")];
    const gira = now => { if(!box.querySelector(".gm-avs")) return; cvs.forEach((cv,i)=>PIX.avatar(cv, AV[i][0], reduz ? 0 : now)); if(!reduz) requestAnimationFrame(gira); };
    requestAnimationFrame(gira);
    box.querySelectorAll(".gm-av").forEach(b=>b.onclick = ()=>{ r.av = b.dataset.av; box.querySelectorAll(".gm-av").forEach(x=>{ const on = x===b; x.classList.toggle("on",on); x.setAttribute("aria-checked",on); }); });
    box.querySelector('[data-a="volta"]').onclick = intro;
    box.querySelector('[data-a="seg"]').onclick = ()=>{ passo = 0; pergunta(); };
  };
  const pergunta = () => {
    const qs = visiveis(), q = qs[passo], tot = Math.max(qs.length, 6);
    const sel = [].concat(r[q.id] ?? []);
    const opHTML = o => { const on = sel.includes(o.v);
      const vis = o.bat ? bateriaIco(o.bat[0], o.bat[1]) : o.niv ? nivel(o.niv) : `<span class="gm-ic">${GIC[o.ic]}</span>`;
      return `<button type="button" class="gm-card${on?" on":""}" aria-pressed="${on}" data-v="${o.v}">${vis}<span>${esc(o.l)}${o.sub?`<small>${esc(o.sub)}</small>`:""}</span></button>`; };
    if(q.regua) return regua(q, qs, tot);
    const ult = q.ops.find(o=>o.v===sel[sel.length-1]);
    box.innerHTML = `${X}<div class="gm-top"><div class="gm-prog" style="--n:${tot}">${Array.from({length:tot},(_,i)=>`<i class="${i<passo?"ok":i===passo?"at":""}"></i>`).join("")}</div><span class="gm-n">${passo+1} de ${tot}</span></div>
      <div class="gm-cab"><div class="gm-cena"><canvas width="${PIX.W}" height="${PIX.H}" role="img" aria-label="Cena ilustrada da sua resposta"></canvas></div>
      <div class="gm-tit"><span class="gm-k">${esc(q.tag)}</span><h2 id="gmT">${esc(q.t)}</h2><p class="gm-sub">${esc(q.sub)}</p></div></div>
      <div class="gm-ops${q.ops.length===3?" gm-o3":""}" role="group" aria-label="${esc(q.t)}">${q.ops.map(opHTML).join("")}</div>
      <div class="gm-dica" aria-live="polite"${ult&&ult.dica?"":" hidden"}><span class="bug" aria-hidden="true">${LOGO}</span><span>${ult&&ult.dica?esc(ult.dica):""}</span></div>
      <div class="gm-pe"><button type="button" class="gm-b lin" data-a="volta">← Voltar</button><span class="gm-hint">${q.max>1?`${sel.length} de ${q.max} escolhidas`:""}</span><button type="button" class="gm-b ouro" data-a="seg"${sel.length?"":" disabled"}>${passo===qs.length-1?"Ver meu resultado →":"Continuar →"}</button></div>`;
    liga();
    const ultV = sel[sel.length-1];
    cena(ultV === undefined ? G_BASE[q.id] : q.id==="orcamento" ? "orcamento" : String(ultV), estado());
    box.querySelectorAll(".gm-card").forEach(b=>b.onclick = ()=>{
      const o = q.ops.find(x=>String(x.v)===b.dataset.v), v = o.v;
      if(q.max===1) r[q.id] = v;
      else { let a = [].concat(r[q.id]||[]); a = a.includes(v) ? a.filter(x=>x!==v) : a.concat(v); if(a.length > q.max) a.shift(); r[q.id] = a; }
      if(q.id==="uso" && !(r.uso||[]).includes("fotos")) delete r.registro;
      if(q.id==="uso" && !(r.uso||[]).includes("jogos")) delete r.tipojogo;
      if(q.id==="recursos") r.recursos = v==="nada" ? (sel.includes("nada") ? [] : ["nada"]) : [].concat(r.recursos||[]).filter(x=>x!=="nada");
      const top = box.scrollTop; pergunta(); box.scrollTop = top; anim.t0 = performance.now();
      const d = box.querySelector(".gm-dica"); if(d && o.dica && [].concat(r[q.id]).includes(v)){ d.hidden = false; d.lastChild.textContent = o.dica; }
    });
    box.querySelector('[data-a="volta"]').onclick = ()=>{ if(passo===0) escolhe(); else { passo--; pergunta(); } };
    box.querySelector('[data-a="seg"]').onclick = ()=>{ if(passo < visiveis().length-1){ passo++; pergunta(); } else { const res = gameCalcula(r); gSalva({r, data:new Date().toISOString()}); trkGame(r, res); resultado(res); } };
  };
  /* pergunta do orçamento: régua com o valor exato */
  const regua = (q, qs, tot) => {
    const sem = +r.orcamento >= 99999;
    let v = sem ? G_REG.max : Math.min(G_REG.max, Math.max(G_REG.min, +r.orcamento || 2000));
    const txt = x => x >= G_REG.max ? "Sem limite" : "Até " + brl(x);
    const sub = x => x >= G_REG.max ? "Topo de linha e dobráveis entram na conta" : x <= 1000 ? "Básicos que resolvem" : x <= 2000 ? "Onde mora o custo-benefício" : x <= 3000 ? "Intermediários caprichados" : x <= 5000 ? "Quase topo de linha" : "Topo de linha";
    const nCab = x => CAT().filter(c=>c.preco && c.br!==false && (x >= G_REG.max || c.preco <= x*1.05) && (r.sistema!=="ios" || c.marca==="Apple") && (r.sistema!=="android" || c.marca!=="Apple")).length;
    box.innerHTML = `${X}<div class="gm-top"><div class="gm-prog" style="--n:${tot}">${Array.from({length:tot},(_,i)=>`<i class="${i<passo?"ok":i===passo?"at":""}"></i>`).join("")}</div><span class="gm-n">${passo+1} de ${tot}</span></div>
      <div class="gm-cab"><div class="gm-cena"><canvas width="${PIX.W}" height="${PIX.H}" role="img" aria-label="Cena ilustrada do seu orçamento"></canvas></div>
      <div class="gm-tit"><span class="gm-k">${esc(q.tag)}</span><h2 id="gmT">${esc(q.t)}</h2><p class="gm-sub">${esc(q.sub)}</p></div></div>
      <div class="gm-regua"><output class="gm-rv" for="gmR"></output><span class="gm-rs"></span>
        <input id="gmR" type="range" min="${G_REG.min}" max="${G_REG.max}" step="${G_REG.passo}" value="${v}" aria-label="Até quanto você pode gastar">
        <div class="gm-rl"><span>${brl(G_REG.min)}</span><span>${brl(5000)}</span><span>Sem limite</span></div>
        <div class="gm-ratalhos">${[1000,1500,2000,3000,5000].map(x=>`<button type="button" class="gm-rat" data-x="${x}">${brl(x)}</button>`).join("")}</div>
        <p class="gm-rc"></p></div>
      <div class="gm-pe"><button type="button" class="gm-b lin" data-a="volta">← Voltar</button><span class="gm-hint"></span><button type="button" class="gm-b ouro" data-a="seg">${passo < visiveis().length-1 ? "Continuar →" : "Ver meu resultado →"}</button></div>`;
    liga();
    const inp = box.querySelector("#gmR");
    const mostra = () => { const x = +inp.value; r.orcamento = x >= G_REG.max ? 99999 : x;
      box.querySelector(".gm-rv").textContent = txt(x); box.querySelector(".gm-rs").textContent = sub(x);
      const n = nCab(x); box.querySelector(".gm-rc").textContent = `${n} ${n===1?"celular cabe":"celulares cabem"} nesse valor`;
      inp.style.setProperty("--p", ((x-G_REG.min)/(G_REG.max-G_REG.min)*100)+"%");
      cena("orcamento", estado()); };
    inp.addEventListener("input", mostra);
    box.querySelectorAll(".gm-rat").forEach(b=>b.onclick = ()=>{ inp.value = b.dataset.x; mostra(); });
    mostra();
    box.querySelector('[data-a="volta"]').onclick = ()=>{ passo--; pergunta(); };
    box.querySelector('[data-a="seg"]').onclick = ()=>{ if(passo < visiveis().length-1){ passo++; pergunta(); } else { const res = gameCalcula(r); gSalva({r, data:new Date().toISOString()}); trkGame(r, res); resultado(res); } };
  };
  const resumo = () => {
    const nomes = {redes:"redes sociais", videos:"ver vídeos", fotos:"fotos e vídeos", jogos:"jogar", trabalho:"trabalhar ou estudar", basico:"o básico"};
    const u = (r.uso||[]).map(x=>nomes[x]); const uso = u.length ? `Para ${u.join(" e ")}` : "Para o seu dia a dia";
    const bat = {folga:", com bateria para o dia inteiro com folga", dois:", com bateria para dois dias", tanto:", com carga rápida", raspando:", com bateria para o dia inteiro com folga", meio:", com bateria para o dia inteiro com folga", rua:", com bateria para dois dias"}[r.bateria]||"";
    const batL = r.batroca==="leve" && ["folga","dois"].includes(r.bateria) ? ", leve e com boa bateria" : bat;
    const orc = +r.orcamento >= 99999 ? ", sem teto de preço" : `, até ${brl(+r.orcamento)}`;
    const sis = {ios:", no iPhone", android:", no Android", tanto:", tanto faz a marca"}[r.sistema]||"";
    return `${uso}${batL}${orc}${sis}.`;
  };
  const resultado = res => {
    const m = res.match, c = m.c, p = catP(c);
    const lista = p && p.ofertas && p.ofertas.lista ? p.ofertas.lista.slice().sort((a,b)=>a.preco-b.preco) : [];
    const art = p ? publicados().find(a=>a.phone===p.id) : null;
    const pct = Math.max(60, Math.min(98, m.pct || 80));
    /* sempre leva para as ofertas: do próprio match ou, se ele não tiver oferta, dos parecidos */
    const cta = `<a class="gm-b ouro" href="${R}ofertas.html?match">Ver ofertas →</a>`;
    const bi = res.bat, batAviso = !bi ? "" : bi.leve
      ? `<p class="gm-obs">Bateria: ${r.bateria==="dois" ? "dois dias longe da tomada" : "essa folga toda"} só com celular de mais de 200 g. Como você prefere leve, ficamos com o ${esc(c.nome)}${c.peso ? ` (${c.peso} g)` : ""}, que aguenta ≈ ${gDiasTxt(bi.dias)} no seu uso.</p>`
      : bi.ok
      ? `<p class="gm-obs">Bateria: no seu uso, o ${esc(c.nome)} aguenta ≈ ${gDiasTxt(bi.dias)}, o que você pediu.${bi.maior ? ` Não precisa de uma bateria de ${Number(bi.maior.bat).toLocaleString("pt-BR")} mAh como a do ${esc(bi.maior.nome)}: ela deixa o celular mais pesado sem mudar o seu dia.` : ""}</p>`
      : `<p class="gm-obs">Bateria: nenhum celular que combina com você nessa faixa garante ${bi.meta >= 1.7 ? "dois dias" : "o dia com folga"}. O ${esc(c.nome)} chega a ≈ ${gDiasTxt(bi.dias)}; um carregador rápido ou uma bateria externa cobrem o resto.</p>`;
    const topoAviso = res.basta ? `<p class="gm-obs">Se mudar de ideia: pelo que você contou, o <b>${esc(res.basta.c.nome)}</b> já dá conta do seu uso por ${brl(m.preco - res.basta.preco)} a menos.</p>` : "";
    box.innerHTML = `${X}<div class="gm-cena"><canvas width="${PIX.W}" height="${PIX.H}" role="img" aria-label="Seu celular ideal chegando"></canvas></div><span class="gm-k">Resultado</span><h2 id="gmT">Seu celular ideal é…</h2><p class="gm-sub">${esc(resumo())}</p>
      ${res.fora ? `<p class="gm-obs">${r.sistema==="ios" ? `O iPhone mais em conta hoje custa ≈ ${brl(m.preco)}, acima do seu orçamento. Se topar Android, tem opção boa dentro dele.` : "Nenhum modelo do catálogo cabe nesse orçamento com o que você escolheu. Estes são os mais em conta."}</p>` : ""}
      <div class="gm-res"><div class="gm-match"><span class="tag">Seu match</span><div class="ft">${catImg(c)}</div><div>
        <h3>${esc(c.nome)}</h3><div class="gm-af"><span class="bar"><i style="width:${pct}%"></i></span><b>${pct}%</b> a ver com você</div>
        <ul class="gm-por">${gameMotivos(m, res.w, res.mot)}</ul>
        <div class="gm-preco"><span class="p">≈ ${brl(m.preco)}<small>preço médio hoje</small></span><span class="gm-acoes"><button type="button" class="gm-b lin" data-a="cmp">Comparar os 3</button>${cta}</span></div></div></div>
        ${topoAviso}${batAviso}
        <div class="gm-alts">${gameAlt(res.eco, m, res.ecoTipo, res.w)}${gameAlt(res.mais, m, res.maisTipo, res.w)}</div>
        ${gameCaminhos(res, c, p, art)}
        <div class="gm-res-pe"><span>🔒 Salvo só neste aparelho.</span><button type="button" class="gm-b txt" data-a="refaz">↻ Refazer o game</button></div></div>`;
    liga();
    const im = new Image(); im.src = R + "img/cat/" + c.id + ".webp";
    cena("match", estado({match:1, pct, img:im}));
    const vaiCmp = ids => { try{ localStorage.setItem("cmp-sel2", JSON.stringify(ids)); }catch(e){} location.href = comTema(R+"comparador.html") || R+"comparador.html"; };
    box.querySelector('[data-a="cmp"]').onclick = ()=> vaiCmp([c.id, res.eco && res.eco.c.id, res.mais && res.mais.c.id]);
    const cm = box.querySelector('[data-a="cmp2"]'); if(cm) cm.onclick = ()=> vaiCmp([c.id, res.eco && res.eco.c.id, res.mais && res.mais.c.id]);
    box.querySelectorAll("[data-gm-ver]").forEach(b=>b.addEventListener("click", e=>{ e.stopPropagation(); vaiCmp([b.dataset.gmVer, b.dataset.gmVer===c.id ? null : c.id]); }));
    box.querySelector('[data-a="refaz"]').onclick = ()=>{ const av = r.av; r = {av}; passo = 0; escolhe(); };
  };
  if(salvo && salvo.r && !forcar){ r = salvo.r; resultado(gameCalcula(r)); } else intro();
}
/* depois do resultado: 4 caminhos para continuar no site */
function gameCaminhos(res, c, p, art){
  const alts = [res.eco, res.mais].filter(Boolean).map(x=>x.c.nome);
  /* preço: minigráfico do histórico do match, quando existe */
  const h = p ? (p.historico||[]).slice().sort((a,b)=>a.data.localeCompare(b.data)).slice(-8) : [];
  let spark = "";
  if(h.length >= 2){
    const vs = h.map(x=>x.preco), mx = Math.max(...vs), mn = Math.min(...vs), W = 220, H = 56;
    const pt = h.map((x,i)=>`${(i/(h.length-1)*W).toFixed(1)},${(H-4-(mx===mn?.5:(x.preco-mn)/(mx-mn))*(H-8)).toFixed(1)}`).join(" ");
    const caiu = vs[vs.length-1] < vs[0];
    spark = `<svg class="gc-sp" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pt}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><small>${caiu ? "Caiu" : "Subiu"} de ${brl(vs[0])} para ${brl(vs[vs.length-1])}</small>`;
  }
  const temOf = p && p.ofertas && p.ofertas.lista && p.ofertas.lista.length;
  /* artigos: o do match, senão os da mesma marca/categoria */
  const arts = art ? [art] : publicados().filter(a=>{ const q = a.phone ? P(a.phone) : null; return q && (q.marca===c.marca); }).sort(porData).slice(0,2);
  const perfil = (res.perfil||[]).map(x=>{ const q = catP(x.c); const of = q && q.ofertas && q.ofertas.lista && q.ofertas.lista.length ? Math.min(...q.ofertas.lista.map(o=>o.preco)) : null;
    return `<button type="button" class="gc-mini" data-gm-ver="${x.c.id}">${catImg(x.c)}<span><b>${esc(x.c.nome)}</b><small>${of ? "hoje " + brl(of) : "≈ " + brl(x.preco)}</small></span></button>`; }).join("");
  return `<section class="gm-cam" aria-label="Próximos passos"><h3 class="gc-h">E agora?</h3><div class="gc-grid">
    <div class="gc"><span class="gc-k">1 · Compare</span><b>Seu match lado a lado com as alternativas</b><p>${esc(c.nome)}${alts.length ? " contra " + esc(alts.join(" e ")) : ""}: ficha, preço de hoje e anos de atualização.</p><button type="button" class="gc-btn" data-a="cmp2">Abrir o comparador →</button></div>
    <div class="gc"><span class="gc-k">2 · Preço</span><b>${spark ? "Quanto ele custou nos últimos meses" : "Fique de olho no preço"}</b>${spark || `<p>Veja as lojas de hoje e ative um alerta para saber quando baixar.</p>`}<a class="gc-btn" href="${R}ofertas.html?match${temOf ? "#of-" + esc(p.id) : ""}">${temOf ? "Ver lojas e ativar alerta →" : "Ver ofertas parecidas →"}</a></div>
    <div class="gc"><span class="gc-k">3 · Leia antes de comprar</span>${arts.length ? arts.map(a=>`<a class="gc-art" href="${artURL(a)}">${esc(a.titulo)}</a>`).join("") : `<p>Ainda não temos análise do ${esc(c.nome)}. Veja a ficha completa no comparador.</p>`}${(m => m ? `<a class="gc-btn" href="${R}${m}.html">Mais sobre ${esc(c.marca==="Apple" ? "iPhone" : ["Redmi","POCO"].includes(c.marca) ? "Xiaomi" : c.marca)} →</a>` : "")({Samsung:"samsung", Apple:"iphone", Motorola:"motorola", Xiaomi:"xiaomi", Redmi:"xiaomi", POCO:"xiaomi", Huawei:"huawei"}[c.marca])}</div>
    <div class="gc"><span class="gc-k">4 · Quem tem o seu perfil também olhou</span><div class="gc-minis">${perfil || "<p>Sem outros modelos na sua faixa.</p>"}</div></div>
  </div></section>`;
}
function gameInicia(){
  if(!GAME_ON) return;
  document.addEventListener("click", e=>{ const a = e.target.closest && e.target.closest('a[href*="#celular-ideal"]'); if(!a || !document.documentElement.classList.contains("v2")) return; e.preventDefault(); const mm = document.getElementById("menuM"); if(mm && !mm.hidden) document.querySelector(".hdr-menu").click(); gameAbre(); });
  if(!document.documentElement.classList.contains("v2")) return;
  if(location.hash === "#celular-ideal"){ setTimeout(()=>gameAbre(), 300); return; }
  let visto = null; try{ visto = localStorage.getItem("bs-game"); }catch(e){ visto = "sem-storage"; }
  if(!visto && !gLer() && !/[?&]semgame\b/.test(location.search)) setTimeout(()=>{ if(!document.querySelector(".busca:not([hidden])")) gameAbre(); }, 3000);
}


function renderAgendados(){
  const main = document.getElementById("content");
  const L = MQ_DATA.articles.filter(a=>a.locked).sort((a,b)=>a.pub.localeCompare(b.pub));
  const dia = d => { const x = new Date(d+"T12:00:00"); return x.toLocaleDateString("pt-BR",{weekday:"long", day:"2-digit", month:"2-digit"}); };
  const grupos = {}; L.forEach(a=>{ (grupos[a.pub.slice(0,10)] = grupos[a.pub.slice(0,10)] || []).push(a); });
  const TIP = {lista:"Guia", noticia:"Notícia", comparativo:"Comparativo", vale:"Vale a pena?", ocasiao:"Black Friday", novidade:"Novidade", review:"Review"};
  main.innerHTML = `<section class="ag"><span class="kicker">Só na prévia</span><h1>Artigos agendados</h1>
    <p class="ag-sub">Esta página existe só aqui no artifact. Ela não é gerada no site oficial: lá, cada artigo aparece sozinho no horário marcado.</p>
    ${Object.keys(grupos).length ? Object.entries(grupos).map(([d, as])=>`<h2 class="ag-dia">${esc(dia(d))}</h2><div class="ag-lista">${as.map(a=>{
      const p = PA(a), ok = !a.chamada;
      return `<${ok?"a":"div"} class="ag-item${ok?"":" ag-falta"}"${ok?` href="${artURL(a)}"`:""}><span class="ag-img">${img2(p)}</span>
        <span class="ag-txt"><span class="ag-meta"><b>${a.pub.slice(11,16)}</b> · ${esc(TIP[a.tipo]||a.cat)}${ok?"":" · <i>sem texto ainda</i>"}</span>
        <span class="ag-tit">${esc(a.titulo)}</span><span class="ag-dek">${esc(a.dek)}</span></span>${ok?`<span class="ag-ir">Ler prévia →</span>`:""}</${ok?"a":"div"}>`;}).join("")}</div>`).join("") : `<p>Nenhum artigo agendado.</p>`}
  </section>`;
}
/* ---------- Ofertas: loja de ofertas + ranking por uso ---------- */
/* categoria de cada aparelho (5 faixas pedidas pelo Gubbio) */
const OF_SEG = {
  "galaxy-a07":"entrada",
  "galaxy-a17-5g":"int-entrada", "moto-g86":"int-entrada", "moto-g-max":"int-entrada",
  "galaxy-a57":"int", "redmi-note-17-pro":"int", "poco-x8-pro":"int", "nova-15-max":"int",
  "edge-70":"int-pro", "edge-70-pro":"int-pro", "poco-x8-pro-max":"int-pro",
  "galaxy-s26":"topo", "galaxy-s26-ultra":"topo", "iphone-15":"topo", "iphone-16":"topo", "iphone-17":"topo", "razr-70-ultra":"topo", "razr-flex":"topo", "pura-80-pro":"topo", "mate-80-pro":"topo", "mate-xt":"topo"
};
const OF_SEGS = [["entrada","Entrada"],["int-entrada","Intermediário de entrada"],["int","Intermediário"],["int-pro","Intermediário Pro"],["topo","Topo de linha"]];
const OF_USOS = [
  ["jogos","Jogos","🎮","Desempenho", n=>n.desempenho],
  ["foto","Fotografia","📷","Câmera", n=>n.camera],
  ["filmar","Filmar e produzir conteúdo","🎬","Vídeo", (n,p)=>clamp(n.camera + (/8K/.test(p.specs.video)?1:/4K a (60|120)/.test(p.specs.video)?.6:/4K/.test(p.specs.video)?.3:-.5))],
  ["videos","Ver vídeos e séries","📺","Tela e bateria", n=>(n.tela+n.bateria)/2],
  ["bateria","Bateria que dura","🔋","Bateria", n=>n.bateria],
  ["tela","Tela bonita","✨","Tela", n=>n.tela]
];
const OF_ORD = [["desconto","Maior desconto"],["menor","Menor preço"],["maior","Maior preço"]];
const ICO_FILTRO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
/* armazenamento da oferta (não o máximo do modelo): o preço só vale para essa versão */
const gbTxt = g => g ? (g>=1000 ? g/1000 + " TB" : g + " GB") : null;
const lojaPrep = l => /amazon/i.test(l) ? "na" : "no";
/* ---------- Alerta de preço ----------
   A pessoa escolhe o valor; o alerta vale só para a versão exata da oferta (modelo, RAM e armazenamento).
   Guardado neste aparelho. O envio (notificação do navegador ou e-mail) é feito pelo serviço de notificações. */
const ICO_SINO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.94 1.94 0 0 0 3.4 0"/></svg>';
const PA_LS = "bs-alertas";
/* sininho no site (OneSignal carregado) e na prévia (para testar, sem enviar nada) */
const PA_ON = !!(window.OneSignalDeferred || (window.MQ_DATA && MQ_DATA.preview));
/* OneSignal pronto, ou null (prévia, bloqueador de anúncio, falha de rede) */
const paOS = () => new Promise(res => { if(!window.OneSignalDeferred) return res(null); let ok = false; window.OneSignalDeferred.push(o => { ok = true; res(o); }); setTimeout(() => { if(!ok) res(null); }, 6000); });
/* a etiqueta a_<celular> = valor pedido; a tarefa de ofertas avisa quem tem etiqueta acima do preço novo */
const paTag = async (os, id, valor) => { try{ if(valor) await os.User.addTag("a_" + id, String(valor)); else await os.User.removeTag("a_" + id); }catch(e){} };
const paLer = () => { try{ return JSON.parse(localStorage.getItem(PA_LS)) || {}; }catch(e){ return {}; } };
const paGrava = v => { try{ localStorage.setItem(PA_LS, JSON.stringify(v)); }catch(e){} };
const paTem = id => !!paLer()[id];
const paSugere = v => { const s = v*.93; return v >= 1000 ? Math.floor(s/100)*100 : Math.floor(s/10)*10; };
const paIOSsemApp = () => /iP(hone|ad|od)/.test(navigator.userAgent) && !(navigator.standalone || matchMedia("(display-mode: standalone)").matches);
function paAbre(x, aoMudar){
  const o = x.melhor, ativo = paLer()[x.id];
  /* menor preço já visto só aparece quando o histórico é da mesma versão de armazenamento da oferta */
  const base = +((String(x.p.specs.armaz||"").match(/\d+/)||[0])[0]), baseGB = base && base < 10 ? base*1000 : base;
  const minimo = x.p.specs.minimoN && o.gb && o.gb === baseGB && x.p.specs.minimoN < o.preco ? x.p.specs.minimoN : null;
  const f = document.createElement("div"); f.className = "pa-fundo";
  f.innerHTML = `<div class="pa" role="dialog" aria-modal="true" aria-labelledby="paT"><button type="button" class="pa-x" aria-label="Fechar">×</button><div class="pa-c"></div></div>`;
  document.body.appendChild(f);
  const c = f.querySelector(".pa-c"), volta = document.activeElement;
  const fecha = () => { f.remove(); document.removeEventListener("keydown", esc_); if(volta) volta.focus(); };
  const esc_ = e => { if(e.key==="Escape") fecha(); };
  document.addEventListener("keydown", esc_);
  f.addEventListener("click", e=>{ if(e.target===f || e.target.closest(".pa-x")) fecha(); });
  const topo = `<div class="pa-top"><img src="${R}${x.p.catImg||x.p.cut}" alt=""><div><b id="paT">${esc(x.p.nome)}</b><span>${esc(x.versao)}</span><small>Hoje ${brl(o.preco)} ${lojaPrep(o.loja)} ${esc(o.loja)}</small></div></div>`;
  const salva = (valor, canal, email) => { const a = paLer(); a[x.id] = {valor, gb:o.gb, ram:o.ram||null, canal, email:email||null, criado:new Date().toISOString()}; paGrava(a); aoMudar(); };
  const pronto = (valor, canal) => { c.innerHTML = `${topo}<div class="pa-ok"><span class="pa-ok-i">${ICO_SINO}</span><b>Alerta criado</b><p>${canal==="email" ? "Você recebe um e-mail" : "Você recebe uma notificação"} quando o ${esc(x.p.nome)} de ${esc(x.versao)} chegar a <strong>${brl(valor)}</strong> ou menos.</p></div><button type="button" class="pa-b" data-a="ok">Fechar</button>`; c.querySelector('[data-a="ok"]').onclick = fecha; };
  const email = (valor, os) => {
    c.innerHTML = `${topo}<p class="pa-l">Prefere receber por e-mail?</p><p class="pa-sub">${paIOSsemApp() ? "No iPhone, o aviso do navegador só funciona com a Bugsale na tela de início. Por e-mail chega em qualquer aparelho." : "Sem notificação do navegador, a gente avisa por e-mail quando chegar a " + brl(valor) + "."}</p>
      <label class="pa-campo pa-mail"><input type="email" inputmode="email" autocomplete="email" placeholder="seu@email.com" aria-label="Seu e-mail"></label><p class="pa-err" role="alert"></p>
      <button type="button" class="pa-b" data-a="mail">Receber por e-mail</button><button type="button" class="pa-txt" data-a="nao">Agora não</button>`;
    const inp = c.querySelector("input"), err = c.querySelector(".pa-err"); inp.focus();
    inp.oninput = () => { err.textContent = ""; };
    c.querySelector('[data-a="mail"]').onclick = () => { const v = inp.value.trim(); if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ err.textContent = "Digite um e-mail válido."; inp.focus(); return; } if(os){ try{ os.User.addEmail(v); }catch(e){} paTag(os, x.id, valor); } salva(valor, "email", v); pronto(valor, "email"); };
    c.querySelector('[data-a="nao"]').onclick = fecha;
  };
  const form = () => {
    const ini = ativo ? ativo.valor : paSugere(o.preco);
    c.innerHTML = `${topo}<label class="pa-l" for="paV">Me avise quando cair para</label>
      <div class="pa-campo"><span>R$</span><input id="paV" inputmode="numeric" autocomplete="off" value="${Number(ini).toLocaleString("pt-BR")}"></div>
      ${minimo ? `<p class="pa-min">Menor preço já visto: <b>${brl(minimo)}</b></p>` : ""}<p class="pa-err" role="alert"></p>
      <button type="button" class="pa-b" data-a="ativa">${ativo ? "Salvar novo valor" : "Ativar alerta"}</button>${ativo ? `<button type="button" class="pa-txt" data-a="tira">Remover alerta</button>` : ""}`;
    const inp = c.querySelector("input"), err = c.querySelector(".pa-err");
    const ler = () => +inp.value.replace(/\D/g, "");
    inp.oninput = () => { const n = ler(); inp.value = n ? n.toLocaleString("pt-BR") : ""; err.textContent = ""; };
    inp.focus(); inp.select();
    const tira = c.querySelector('[data-a="tira"]');
    if(tira) tira.onclick = async () => { const a = paLer(); delete a[x.id]; paGrava(a); aoMudar(); fecha(); const os = await paOS(); if(os) paTag(os, x.id, null); };
    c.querySelector('[data-a="ativa"]').onclick = async () => {
      const v = ler();
      if(!v){ err.textContent = "Digite o valor que você quer pagar."; inp.focus(); return; }
      if(v >= o.preco){ err.textContent = `Escolha um valor abaixo de hoje (${brl(o.preco)}).`; inp.focus(); return; }
      if(v < o.preco*.3){ err.textContent = "Esse valor está baixo demais para este celular."; inp.focus(); return; }
      const bt = c.querySelector('[data-a="ativa"]'); bt.disabled = true; bt.textContent = "Ativando…";
      const os = await paOS();
      if(ativo){ if(os) await paTag(os, x.id, v); salva(v, ativo.canal, ativo.email); pronto(v, ativo.canal); return; }
      if(!("Notification" in window) || paIOSsemApp()) return email(v, os);
      if(os){
        /* nada do OneSignal pode travar o botão: cada passo tem prazo; sem permissão, cai para o e-mail */
        const prazo = (p, ms) => Promise.race([Promise.resolve(p).catch(()=>{}), new Promise(r=>setTimeout(r, ms))]);
        if(!os.Notifications.permission && Notification.permission !== "denied") await prazo(os.Notifications.requestPermission(), 15000);
        if(os.Notifications.permission && Notification.permission === "granted"){ await prazo(os.User.PushSubscription.optIn(), 6000); await prazo(paTag(os, x.id, v), 4000); salva(v, "push"); pronto(v, "push"); }
        else email(v, os);
        return;
      }
      /* prévia: só simula */
      let perm = Notification.permission;
      if(perm === "default"){ try{ perm = await Notification.requestPermission(); }catch(e){ perm = "denied"; } }
      if(perm === "granted"){ salva(v, "push"); pronto(v, "push"); } else email(v, null);
    };
    inp.addEventListener("keydown", e=>{ if(e.key==="Enter") c.querySelector('[data-a="ativa"]').click(); });
  };
  form();
}
/* "ver todas as lojas": janela ao lado do card (no celular, sobe de baixo), da mais barata para a mais cara */
function ljAbre(btn){
  document.querySelectorAll(".lj-fundo").forEach(n=>n.remove()); document.querySelectorAll(".lj-foco").forEach(n=>n.classList.remove("lj-foco"));
  const card = btn.closest(".of-card"), fonte = card.querySelector(".of-lojas");
  const nome = card.querySelector("h3").textContent.trim(), chips = [...card.querySelectorAll(".of-chips span")].slice(-2).map(c=>c.textContent).join(" · ");
  const f = document.createElement("div"); f.className = "lj-fundo";
  f.innerHTML = `<div class="lj" role="dialog" aria-modal="true" aria-label="Todas as lojas do ${esc(nome)}"><button type="button" class="pa-x" aria-label="Fechar">×</button><b class="lj-t">Todas as lojas</b><span class="lj-s">${esc(nome)}${chips ? " · " + esc(chips) : ""}</span><div class="lj-l">${fonte.innerHTML}</div><small class="lj-n">Do menor para o maior preço. Preço à vista conferido na loja.</small></div>`;
  document.body.appendChild(f);
  card.classList.add("lj-foco");   /* o card fica nítido acima do desfoque */
  const box = f.querySelector(".lj");
  const posiciona = () => {
    if(innerWidth <= 640){ box.style.cssText = ""; return; }
    const r = card.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight;
    let left = r.right + 16; if(left + w > innerWidth - 16) left = r.left - w - 16; if(left < 16) left = Math.min(innerWidth - w - 16, r.left);
    const top = Math.max(16 + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr-h"))||64), Math.min(r.top, innerHeight - h - 16));
    box.style.left = left + "px"; box.style.top = top + "px";
  };
  posiciona();
  const fecha = () => { f.remove(); card.classList.remove("lj-foco"); removeEventListener("scroll", fecha); removeEventListener("resize", posiciona); document.removeEventListener("keydown", tecla); btn.focus(); };
  const tecla = e => { if(e.key==="Escape") fecha(); };
  f.addEventListener("click", e=>{ if(e.target===f || e.target.closest(".pa-x")) fecha(); });
  document.addEventListener("keydown", tecla); addEventListener("resize", posiciona);
  if(innerWidth > 640) setTimeout(()=>addEventListener("scroll", fecha, {passive:true, once:true}), 50);
  box.querySelector(".pa-x").focus();
}
function ofertasLista(){
  return Object.values(MQ_DATA.phones).map(p=>{
    const lista = ((p.ofertas||{}).lista||[]).filter(o=>o.loja && o.preco && o.url).slice().sort((a,b)=>a.preco-b.preco);
    if(!lista.length) return null;
    const melhor = lista[0], n = notas(p.id, p);
    const pct = p.precoN ? Math.round((1 - melhor.preco/p.precoN)*100) : 0;
    const usos = Object.fromEntries(OF_USOS.map(([k,,,,f])=>[k, f(n,p)]));
    const s = p.specs || {};
    const tela = (s.tela||"").split(" ")[0];
    const chips = [tela, s.bateria, melhor.ram ? melhor.ram + " GB RAM" : null, gbTxt(melhor.gb)].filter(Boolean);   /* specs técnicas no mesmo formato; RAM e armazenamento são os da oferta */
    /* versão exata da oferta: o preço só vale para esta combinação de RAM e armazenamento */
    const versao = [melhor.ram ? melhor.ram + " GB RAM" : null, gbTxt(melhor.gb)].filter(Boolean).join(" · ");
    const minimo = p.specs && p.specs.minimoN && melhor.preco <= p.specs.minimoN + 1;
    return {p, id:p.id, lista, melhor, pct, usos, chips, versao, minimo, seg:OF_SEG[p.id] || "int", marca:/^poco/.test(p.id) ? "POCO" : p.marca};
  }).filter(Boolean);
}

function renderOfertas(){
  const main = document.getElementById("content");
  main.classList.add("h2","of");
  const todos = ofertasLista();
  const marcas = [...new Set(todos.map(x=>x.marca))];
  const maxP = Math.ceil(Math.max(...todos.map(x=>x.melhor.preco))/500)*500;
  const st = {seg:[], marca:[], uso:null, min:0, max:maxP, ord:"desconto", ids:null, idsNome:""};
  { const q = new URLSearchParams(location.search);   /* atalhos da página inicial: ?max=1000, ?uso=foto, ?marca=Apple, ?ord=menor */
    if(+q.get("max")) st.max = Math.min(maxP, +q.get("max"));
    if(q.get("uso") && OF_USOS.some(u=>u[0]===q.get("uso"))) st.uso = q.get("uso");
    if(q.get("marca")) st.marca = q.get("marca").split(",");
    if(["menor","maior","desconto"].includes(q.get("ord"))) st.ord = q.get("ord"); }
  const pesquisa = todos.map(x=>(x.p.ofertas||{}).pesquisa).filter(Boolean).sort().pop();
  const segN = k => (OF_SEGS.find(s=>s[0]===k)||[,""])[1];

  document.documentElement.classList.add("pg-of");   /* nesta página a busca é o campo grande; o menu esconde a lupa */
  st.q = "";
  const RAPIDOS = [["todas","Todas"],["max:1000","Até R$ 1.000"],["max:2000","Até R$ 2.000"],["uso:foto","Câmera"],["uso:jogos","Jogos"],["uso:bateria","Bateria"],["marca:Apple","iPhone"],["marca:Samsung","Samsung"]];
  main.innerHTML = `<section class="ox-hero"><h1>Encontre a oferta certa para o seu próximo celular</h1>
      <form class="ox-busca" role="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Buscar por aparelho" aria-label="Buscar por aparelho" autocomplete="off"><button type="submit" class="ox-go">Buscar</button></form>
      <p class="ox-sug">Mais buscados: ${["iPhone 17","Galaxy A57","Moto G86"].map(t=>`<button type="button" data-q="${t}">${t}</button>`).join("")}</p></section>
    <div class="ox-ctl">
      <div class="ox-chips" role="group" aria-label="Filtros rápidos">${RAPIDOS.map(([k,l])=>`<button type="button" class="ox-chip" data-r="${k}">${l}</button>`).join("")}<button type="button" class="ox-chip ox-mais ox-fb" data-f="tudo" aria-expanded="false">${ICO_FILTRO}Mais filtros<b class="of-cnt" hidden></b></button></div>
      <div class="ox-match"></div>
      <p class="of-aviso" hidden></p>
      <div class="of-tags"></div>
      <div class="hx-sec-h ox-sec-h"><h2>Melhores ofertas</h2><div class="ox-hbts"><button type="button" class="ox-sel ox-fil ox-fb" data-f="tudo" aria-expanded="false">${ICO_FILTRO}Filtros<b class="of-cnt" hidden></b></button><button type="button" class="ox-sel ox-ord ox-fb" data-f="ord" aria-expanded="false" aria-label="Ordenar"><span class="ox-ord-k">Ordenar por</span><span class="ox-ord-v"></span><svg class="ox-ch" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg><svg class="ox-ord-i" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg></button></div></div>
      <div class="of-pop" hidden></div>
    </div>
    <p class="of-res"></p>
    <div class="of-grid ox-grid"></div>
    <p class="of-nota">Desconto calculado sobre o preço de lançamento. Preços pesquisados ${pesquisa ? "em " + dataHora(pesquisa) : "hoje"} na Amazon, no Mercado Livre e no Magalu, e mudam ao longo do dia. Os links levam à loja; a Bugsale pode receber comissão, sem custo extra para você.</p>`;

  const $ = s => main.querySelector(s);
  const grid = $(".of-grid"), pop = $(".of-pop"), bar = $(".ox-ctl");
  const hdrH = () => { const h = document.querySelector(".hdr"); document.documentElement.style.setProperty("--hdr-h", (h ? h.offsetHeight : 64) + "px"); };
  hdrH(); addEventListener("resize", hdrH);
  const norm = t => (t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
  const inp = $(".ox-busca input");
  inp.addEventListener("input", ()=>{ st.q = inp.value; desenha(); });
  $(".ox-busca").addEventListener("submit", e=>{ e.preventDefault(); st.q = inp.value; desenha(); inp.blur(); grid.scrollIntoView({behavior:"smooth", block:"start"}); });
  main.querySelectorAll(".ox-sug [data-q]").forEach(b=>b.onclick = ()=>{ inp.value = b.dataset.q; st.q = b.dataset.q; desenha(); });
  const rapidoOn = k => { if(k==="todas") return !st.q && !st.ids && !st.seg.length && !st.marca.length && !st.uso && st.min===0 && st.max===maxP;
    const [t,v] = k.split(":"); return t==="max" ? st.min===0 && st.max===+v : t==="uso" ? st.uso===v : st.marca.length===1 && st.marca[0]===v; };
  main.querySelectorAll(".ox-chip[data-r]").forEach(b=>b.onclick = ()=>{
    const k = b.dataset.r, on = rapidoOn(k);
    if(k==="todas"){ Object.assign(st, {seg:[], marca:[], uso:null, min:0, max:maxP, ids:null, idsMatch:null, q:""}); inp.value = ""; }
    else { const [t,v] = k.split(":");
      if(t==="max"){ st.min = 0; st.max = on ? maxP : Math.min(maxP, +v); }
      else if(t==="uso") st.uso = on ? null : v;
      else st.marca = on ? [] : [v]; }
    desenha(); });

  /* ---- match do game: o próprio aparelho (se tiver oferta) e os parecidos ---- */
  const matchInfo = () => {
    const salvo = typeof gLer === "function" ? gLer() : null;
    let m = null;
    if(salvo && salvo.r){ try{ m = gameCalcula(salvo.r).match; }catch(e){} }
    if(!m) return null;
    const c = m.c, x = todos.find(t=>t.id===c.antigo);
    const segCat = {entrada:["entrada","int-entrada"], intermediario:["int-entrada","int","int-pro"], topo:["topo","int-pro"]}[c.seg] || [];
    const so = salvo.r.sistema, okSO = t => so==="ios" ? t.p.marca==="Apple" : so==="android" ? t.p.marca!=="Apple" : true;
    const pareci = todos.filter(t=>t!==x && okSO(t) && (so==="ios" || segCat.includes(t.seg)) && t.melhor.preco >= c.preco*.65 && t.melhor.preco <= c.preco*1.35)
      .sort((a,b)=>Math.abs(a.melhor.preco-c.preco)-Math.abs(b.melhor.preco-c.preco)).slice(0,4);
    return {c, x, pareci};
  };
  const mostraMatch = () => {
    const mi = matchInfo(); if(!mi) return false;
    const {c, x, pareci} = mi;
    const ids = (x ? [x.id] : []).concat(pareci.map(t=>t.id));
    if(!ids.length) return false;
    Object.assign(st, {seg:[], marca:[], uso:null, min:0, max:maxP, ids, idsNome:c.nome, idsMatch:x ? x.id : null,
      aviso: x ? `Estas são as ofertas do <b>${esc(c.nome)}</b>, o celular que deu match com você, e de aparelhos parecidos.`
               : `Não temos ofertas relacionadas ao seu match, o <b>${esc(c.nome)}</b>, mas seguem abaixo as melhores ofertas de aparelhos da mesma categoria.`});
    return true;
  };

  /* ---- faixa do match do game ---- */
  const banner = () => {
    const el = $(".ox-match");
    el.innerHTML = matchFaixa("#");
    const a = el.querySelector(".mx");
    if(a) a.onclick = e => { e.preventDefault(); mostraMatch(); desenha(); grid.scrollIntoView({behavior:"smooth", block:"start"}); };
  };
  banner();
  document.addEventListener("bs-game-fim", banner);
  const veioDoGame = /[?&]match\b/.test(location.search) && mostraMatch();

  /* ---- lista ---- */
  const filtra = () => {
    const q = norm(st.q).trim();
    let l = todos.filter(x=>(!q || norm(x.p.full + " " + x.marca).includes(q)) && (!st.ids || st.ids.includes(x.id)) && (!st.seg.length || st.seg.includes(x.seg)) && (!st.marca.length || st.marca.includes(x.marca)) && x.melhor.preco >= st.min && x.melhor.preco <= st.max);
    if(st.ids) l.sort((a,b)=>st.ids.indexOf(a.id)-st.ids.indexOf(b.id));
    else if(st.uso) l.sort((a,b)=>b.usos[st.uso]-a.usos[st.uso]);
    else if(st.ord==="menor") l.sort((a,b)=>a.melhor.preco-b.melhor.preco);
    else if(st.ord==="maior") l.sort((a,b)=>b.melhor.preco-a.melhor.preco);
    else l.sort((a,b)=>b.pct-a.pct || a.melhor.preco-b.melhor.preco);
    return l;
  };
  const usoDe = k => OF_USOS.find(u=>u[0]===k);
  const card = (x, i) => {
    const u = st.uso ? usoDe(st.uso) : null, v = u ? x.usos[st.uso] : 0;
    return oxCard(x, {selo: u ? `<span class="ox-selo ox-rk">#${i+1} em ${esc(u[1].toLowerCase())}</span>` : "",
      nota: u ? `<div class="of-nota-b"><span>${u[3]}</span><i><b style="width:${Math.round(v*10)}%"></b></i><strong>${v.toFixed(1).replace(".",",")}</strong></div>` : ""});
  };
  const tags = () => {
    const t = [...st.seg.map(k=>["seg",k,segN(k)]), ...st.marca.map(k=>["marca",k,k])];
    if(st.uso) t.push(["uso",st.uso,usoDe(st.uso)[1]]);
    if(st.min>0 || st.max<maxP) t.push(["preco","",`${brl(st.min)} a ${brl(st.max)}`]);
    if(st.ids) t.unshift(["ids","",st.idsMatch ? `Seu match: ${st.idsNome} e parecidos` : `Parecidos com o ${st.idsNome}`]);
    $(".of-tags").innerHTML = t.length ? t.map(([f,k,l])=>`<button type="button" class="of-tag" data-f="${f}" data-k="${esc(k)}">${esc(l)} <span aria-hidden="true">×</span><span class="sr">remover filtro</span></button>`).join("") + `<button type="button" class="of-limpa">Limpar filtros</button>` : "";
    const extra = st.seg.length + (st.marca.length && !(st.marca.length===1 && ["Apple","Samsung"].includes(st.marca[0])) ? 1 : 0) + (st.min>0 || (st.max<maxP && ![1000,2000].includes(st.max)) ? 1 : 0) + (st.uso && !["foto","jogos","bateria"].includes(st.uso) ? 1 : 0);
    main.querySelectorAll(".ox-mais .of-cnt").forEach(c=>{ c.hidden = !extra; c.textContent = extra; });
    main.querySelectorAll(".ox-fil .of-cnt").forEach(c=>{ c.hidden = !t.length; c.textContent = t.length; });
    main.querySelectorAll(".ox-chip[data-r]").forEach(b=>{ const on = rapidoOn(b.dataset.r); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $(".ox-ord-v").textContent = st.uso ? "Melhor em " + usoDe(st.uso)[1].toLowerCase() : OF_ORD.find(o=>o[0]===st.ord)[1];
  };
  const desenha = () => {
    const l = filtra();
    grid.innerHTML = l.length ? l.map(card).join("") : `<div class="b-vazio"><span>${st.q ? `Nenhuma oferta hoje para “${esc(st.q)}”. Tente outro nome ou tire algum filtro.` : "Nenhum celular com esses filtros. Tente tirar algum."}</span></div>`;
    $(".of-res").innerHTML = `<b>${l.length} ${l.length===1?"celular":"celulares"}</b> · preços pesquisados ${pesquisa ? "em " + dataHora(pesquisa) : "hoje"} na Amazon, no Mercado Livre e no Magalu`;
    tags();
    const av = $(".of-aviso"); av.hidden = !(st.ids && st.aviso); if(!av.hidden) av.innerHTML = st.aviso;
    if(st.idsMatch){ const mc = document.getElementById("of-"+st.idsMatch); if(mc){ mc.classList.add("of-seu"); } }
  };

  /* ---- pop-ups dos filtros ---- */
  let aberto = null;
  const fechaPop = () => { pop.hidden = true; pop.className = "of-pop"; aberto = null; main.querySelectorAll(".ox-fb").forEach(b=>b.setAttribute("aria-expanded","false")); document.documentElement.classList.remove("of-sheet-on"); };
  const chk = (grp, k, l, on) => `<button type="button" class="of-op${on?" on":""}" data-grp="${grp}" data-k="${esc(k)}" aria-pressed="${on}">${l}</button>`;
  const precoHTML = (mn, mx) => {
    const barras = Array.from({length:18}, (_,i)=>{ const a = i*maxP/18, b = (i+1)*maxP/18, n = todos.filter(x=>x.melhor.preco>=a && x.melhor.preco<b).length; return `<span style="height:${8+n*24}px" class="${b>mn && a<mx?"in":""}"></span>`; }).join("");
    return `<div class="of-hist" aria-hidden="true">${barras}</div>
      <div class="of-rg"><input type="range" min="0" max="${maxP}" step="100" value="${mn}" aria-label="Preço mínimo" data-r="min"><input type="range" min="0" max="${maxP}" step="100" value="${mx}" aria-label="Preço máximo" data-r="max"></div>
      <div class="of-ins"><label>Mínimo<span><em>R$</em><input type="number" inputmode="numeric" min="0" max="${maxP}" step="50" value="${mn}" data-i="min"></span></label><span class="of-ate">–</span><label>Máximo<span><em>R$</em><input type="number" inputmode="numeric" min="0" max="${maxP}" step="50" value="${mx}" data-i="max"></span></label></div>`;
  };
  const ligaPreco = box => {
    const r = k => box.querySelector(`[data-r="${k}"]`), i = k => box.querySelector(`[data-i="${k}"]`);
    const sync = (from) => {
      let mn = +(from==="i" ? i("min").value : r("min").value) || 0, mx = +(from==="i" ? i("max").value : r("max").value) || 0;
      if(from!=="i"){ if(mn > mx){ if(document.activeElement===r("min")) mn = mx; else mx = mn; } i("min").value = mn; i("max").value = mx; }
      r("min").value = Math.min(mn,maxP); r("max").value = Math.min(mx,maxP);
      const a = Math.min(mn,mx), b = Math.max(mn,mx);
      box.querySelectorAll(".of-hist span").forEach((s,j)=>s.classList.toggle("in", (j+1)*maxP/18 > a && j*maxP/18 < b));
      box.querySelector(".of-rg").style.setProperty("--a", a/maxP*100+"%"); box.querySelector(".of-rg").style.setProperty("--b", b/maxP*100+"%");
    };
    box.querySelectorAll("input[type=range]").forEach(x=>x.addEventListener("input", ()=>sync("r")));
    box.querySelectorAll("input[type=number]").forEach(x=>x.addEventListener("input", ()=>sync("i")));
    sync("r");
    return () => { const a = +i("min").value||0, b = +i("max").value||maxP; return [Math.max(0,Math.min(a,b)), Math.min(maxP,Math.max(a,b))]; };
  };
  const abrePop = (f, btn) => {
    if(aberto===f){ fechaPop(); return; }
    fechaPop(); aberto = f; btn.setAttribute("aria-expanded","true");
    let h = "";
    if(f==="seg") h = `<h4>Categoria</h4><div class="of-ops">${OF_SEGS.map(([k,l])=>chk("seg",k,l,st.seg.includes(k))).join("")}</div>`;
    else if(f==="marca") h = `<h4>Marca</h4><div class="of-ops">${marcas.map(m=>chk("marca",m,m,st.marca.includes(m))).join("")}</div>`;
    else if(f==="uso") h = `<h4>Para que você mais usa o celular?</h4><div class="of-ops of-ops-l">${OF_USOS.map(([k,l,ic])=>chk("uso",k,`<em aria-hidden="true">${ic}</em>${l}`,st.uso===k)).join("")}</div>`;
    else if(f==="ord") h = `<h4>Ordenar por</h4><div class="of-ops of-ops-l">${(st.uso?[["uso","Melhor em "+usoDe(st.uso)[1].toLowerCase()]]:[]).concat(OF_ORD).map(([k,l])=>chk("ord",k,l,(st.uso?"uso":st.ord)===k)).join("")}</div>`;
    else if(f==="preco") h = `<h4>Faixa de preço</h4><p>Arraste ou digite o menor e o maior valor.</p>${precoHTML(st.min, st.max)}<div class="of-pact"><button type="button" class="of-lk" data-a="limpa">Limpar</button><button type="button" class="of-ap" data-a="aplica">Aplicar</button></div>`;
    else if(f==="tudo") h = `<div class="of-sh-hd"><b>Filtros</b><button type="button" class="of-lk" data-a="limpa-tudo">Limpar</button></div>
      <h4>Categoria</h4><div class="of-ops">${OF_SEGS.map(([k,l])=>chk("seg",k,l,st.seg.includes(k))).join("")}</div>
      <h4>Marca</h4><div class="of-ops">${marcas.map(m=>chk("marca",m,m,st.marca.includes(m))).join("")}</div>
      <h4>Uso</h4><div class="of-ops">${OF_USOS.map(([k,l,ic])=>chk("uso",k,`<em aria-hidden="true">${ic}</em>${l}`,st.uso===k)).join("")}</div>
      <h4>Faixa de preço</h4>${precoHTML(st.min, st.max)}
      <div class="of-sbar"><button type="button" class="of-cn" data-a="cancela">Cancelar</button><button type="button" class="of-ap" data-a="aplica-tudo">Ver celulares</button></div>`;
    pop.innerHTML = h; pop.hidden = false;
    pop.classList.add("of-pop-"+f);
    if(f==="tudo") document.documentElement.classList.add("of-sheet-on");
    if(f!=="tudo" || innerWidth > 760){ const r = btn.getBoundingClientRect(), b = bar.getBoundingClientRect(); const left = Math.min(r.left - b.left, b.width - pop.offsetWidth); pop.style.left = Math.max(0,left) + "px"; pop.style.top = (r.bottom - b.top + 8) + "px"; }
    const lerPreco = (f==="preco" || f==="tudo") ? ligaPreco(pop) : null;
    /* no "Filtros" do celular, as escolhas só valem ao tocar em "Ver celulares" */
    const rasc = f==="tudo" ? {seg:st.seg.slice(), marca:st.marca.slice(), uso:st.uso} : st;
    const conta = () => { if(f!=="tudo") return; const [mn,mx] = lerPreco(); const n = todos.filter(x=>(!rasc.seg.length||rasc.seg.includes(x.seg))&&(!rasc.marca.length||rasc.marca.includes(x.marca))&&x.melhor.preco>=mn&&x.melhor.preco<=mx).length; pop.querySelector('[data-a="aplica-tudo"]').textContent = `Ver ${n} ${n===1?"celular":"celulares"}`; };
    pop.querySelectorAll("input").forEach(x=>x.addEventListener("input", conta)); conta();
    pop.onclick = e => {
      const o = e.target.closest(".of-op"), a = e.target.closest("[data-a]");
      if(o){
        const g = o.dataset.grp, k = o.dataset.k;
        if(g==="ord"){ if(k!=="uso"){ st.uso = null; st.ord = k; } fechaPop(); desenha(); return; }
        if(g==="uso"){ rasc.uso = rasc.uso===k ? null : k; pop.querySelectorAll('[data-grp="uso"]').forEach(b=>{ const on = b.dataset.k===rasc.uso; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); }); }
        else { const arr = rasc[g], j = arr.indexOf(k); j<0 ? arr.push(k) : arr.splice(j,1); o.classList.toggle("on", j<0); o.setAttribute("aria-pressed", j<0); }
        if(f!=="tudo"){ if(g==="uso") fechaPop(); desenha(); } else conta();
        return;
      }
      if(!a) return;
      const act = a.dataset.a;
      if(act==="aplica"){ [st.min, st.max] = lerPreco(); fechaPop(); desenha(); }
      else if(act==="limpa"){ st.min = 0; st.max = maxP; fechaPop(); desenha(); }
      else if(act==="cancela") fechaPop();
      else if(act==="limpa-tudo"){ rasc.seg = []; rasc.marca = []; rasc.uso = null; pop.querySelectorAll(".of-op").forEach(b=>{ b.classList.remove("on"); b.setAttribute("aria-pressed","false"); }); pop.querySelector('[data-i="min"]').value = 0; pop.querySelector('[data-i="max"]').value = maxP; pop.querySelector('[data-i="min"]').dispatchEvent(new Event("input")); }
      else if(act==="aplica-tudo"){ Object.assign(st, {seg:rasc.seg, marca:rasc.marca, uso:rasc.uso}); [st.min, st.max] = lerPreco(); fechaPop(); desenha(); }
    };
  };
  main.querySelectorAll(".ox-fb").forEach(b=>b.addEventListener("click", e=>{ e.stopPropagation(); abrePop(b.dataset.f, b); }));
  pop.addEventListener("click", e=>e.stopPropagation());
  document.addEventListener("click", e=>{ if(!pop.hidden && !pop.contains(e.target)) fechaPop(); });
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !pop.hidden) fechaPop(); });
  main.addEventListener("click", e=>{
    const t = e.target.closest(".of-tag");
    if(t){ const f = t.dataset.f, k = t.dataset.k; if(f==="seg"||f==="marca") st[f] = st[f].filter(x=>x!==k); else if(f==="uso") st.uso = null; else if(f==="ids"){ st.ids = null; st.idsMatch = null; } else { st.min = 0; st.max = maxP; } desenha(); return; }
    if(e.target.closest(".of-limpa")){ Object.assign(st, {seg:[], marca:[], uso:null, min:0, max:maxP, ids:null, idsMatch:null, q:""}); inp.value = ""; desenha(); return; }
  });
  desenha();
  if(veioDoGame) setTimeout(()=>grid.scrollIntoView({behavior:"smooth", block:"start"}), 300);
  if(location.hash && location.hash.startsWith("#of-")) setTimeout(()=>{ const c = document.getElementById(location.hash.slice(1)); if(c){ c.scrollIntoView({behavior:"smooth", block:"center"}); c.classList.add("ox-real"); } }, 400);
}

window.MQ = { header, footer, renderArticles, renderArticle, renderRanking: ()=>renderRanking2(), renderComparador, renderAgendados, renderOfertas, renderTodos };
})();
