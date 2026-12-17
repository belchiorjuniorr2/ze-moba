const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./portrait-BIrRc5Aw.js","./rolldown-runtime-P3Pd_6ND.js","./three-BwUlB-bb.js","./math-BeznQeaw.js","./formation-BJ2HbTJH.js","./models-Dr93gRH9.js","./index-BUc-f9XV.js","./index-m5UqC7Ds.css"])))=>i.map(i=>d[i]);
import{a as e,n as t,o as n,s as r,u as i}from"./formation-BJ2HbTJH.js";import{_ as a,d as o,g as s,h as c,m as l,p as u,t as d}from"./index-BUc-f9XV.js";var f={top:`M4 20V7l3-3h13l-4 4H9l-1 1v7z M13 19h6v-6`,mid:`M3 15V4h11M10 20h11V9 M4 20l6-6m4-4 6-6 M12 8l4 4-4 4-4-4z`,jungle:`M12 21C5 20 3 15 3 9c6 1 9 5 9 12Zm0 0c7-1 9-6 9-12-6 1-9 5-9 12Zm0-9L9 7l3-5 3 5z`,carry:`M20 4v13l-3 3H4l4-4h7l1-1V8z M5 11V5h6`,support:`M12 21C6 18 4 14 4 6l8-3 8 3c0 8-2 12-8 15Z M12 7v8m-4-4h8`,easy:`m12 4 3 4-3 4-3-4z M4 18l8-4 8 4`,normal:`m12 2 3 4-3 4-3-4z M4 15l8-4 8 4 M4 20l8-4 8 4`,hard:`m12 1 2.5 3L12 7 9.5 4z M4 12l8-4 8 4 M4 16.5l8-4 8 4 M4 21l8-4 8 4`,pose:`m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z`,walk:`M6 14c-2-3-2-8 1-8s3 5 2 8zm0 3h3v3H6z M15 10c-1-3-1-8 2-8s3 5 1 8zm0 3h3v3h-3z`,run:`M3 6h6m-8 6h7m-5 6h6 M12 4l9 8-9 8 3-8z`,attack:`M3 17 17 3l4 0 0 4L7 21 M6 12l6 6 M8 16l-5 5`};function p(e){return`<svg class="pick-mark" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${f[e]}"/></svg>`}function m(e,t,n,r,i,a,o){let c=Object.keys(r),l=e=>p(e)+`<span>`+r[e]+`</span>`;e.innerHTML=`
    ${t===`motion`?``:`<label for="${t}">${n}</label>`}
    <button id="${t}" type="button" class="pick-trigger" role="combobox" aria-label="${n}"
      aria-expanded="false" aria-haspopup="listbox" aria-controls="${t}-menu"></button>
    <div id="${t}-menu" class="pick-menu" role="listbox" aria-label="${n}" hidden>
      ${c.map(e=>`<button type="button" tabindex="-1" role="option" id="${t}-${e}" value="${e}">
        ${l(e)}${s(`check`)}</button>`).join(``)}
    </div>`;let u=e.querySelector(`.pick-trigger`),d=e.querySelector(`.pick-menu`),f=Array.from(d.querySelectorAll(`button`)),m={signal:o},h=0,g=``,_=0;function v(e){if(u.value!==e){u.value=e,u.innerHTML=l(e)+s(`chevron`);for(let t of f)t.setAttribute(`aria-selected`,String(t.value===e))}}function y(e){f[h].removeAttribute(`data-active`),h=Math.max(0,Math.min(e,c.length-1));let t=f[h];t.setAttribute(`data-active`,``),u.setAttribute(`aria-activedescendant`,t.id);let n=t.offsetTop,r=n+t.offsetHeight;n<d.scrollTop?d.scrollTop=n:r>d.scrollTop+d.clientHeight&&(d.scrollTop=r-d.clientHeight)}function b(){u.focus({preventScroll:!0}),u.setAttribute(`aria-expanded`,`true`),d.hidden=!1,y(f.findIndex(e=>e.value===u.value))}function x(){d.hidden||(d.hidden=!0,u.setAttribute(`aria-expanded`,`false`),u.removeAttribute(`aria-activedescendant`),g=``)}function S(e){x(),v(c[e]),a(c[e])}return v(i),u.addEventListener(`click`,()=>d.hidden?b():x(),m),f.forEach((e,t)=>{e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&t!==h&&y(t)},m),e.addEventListener(`click`,()=>{S(t),u.focus({preventScroll:!0})},m)}),d.addEventListener(`pointerdown`,e=>e.preventDefault(),m),u.addEventListener(`keydown`,e=>{if(e.key===`Escape`&&d.hidden)return;if(e.stopPropagation(),e.key===`Tab`){d.hidden||S(h);return}if(e.metaKey||e.ctrlKey)return;let t=e.key;if(t===`Enter`||t===` `)e.preventDefault(),e.repeat||(d.hidden?u:f[h]).click();else if(t===`Escape`)e.preventDefault(),x();else if([`ArrowDown`,`ArrowUp`,`Início`,`End`].includes(t)){e.preventDefault();let n=d.hidden;n&&b(),t===`Início`||t===`End`?y(t===`Início`?0:f.length-1):n||y(h+(t===`ArrowDown`?1:-1))}else if(!e.altKey&&t.length===1){e.preventDefault(),d.hidden&&b();let n=t.toLowerCase();g=e.timeStamp-_<650&&g!==n?g+n:n,_=e.timeStamp;for(let e=0;e<c.length;e++){let t=(h+e+Number(g.length===1))%c.length;if(r[c[t]].toLowerCase().startsWith(g)){y(t);break}}}},m),document.addEventListener(`pointerdown`,t=>{e.contains(t.target)||x()},m),u.addEventListener(`blur`,x,m),window.addEventListener(`blur`,x,m),window.addEventListener(`resize`,x,m),v}var h={pose:`Parado`,walk:`Andar`,run:`Correr`,attack:`Atacar`},g={top:`Rota superior`,mid:`Central`,jungle:`Selva`,carry:`Atirador`,support:`Suporte`},_={easy:`Fácil`,normal:`Normal`,hard:`Difícil`},v={sola:`Lanceira da aurora`,vesk:`Forjador de brasas`,kiri:`Batedora da tempestade`,orro:`Guardião dos sinos`,vela:`Tecelã do eclipse`,pip:`Engenheira de cerco`,rook:`Navegador das estrelas`,ossa:`Guardiã do templo`,luma:`Médica shinobi`,nix:`Espreitador das torres`},y={sola:`Plane sobre um muro baixo e gaste a luz solar acumulada no seu próximo golpe.`,vesk:`Salte para dentro de uma multidão, atordoe a linha de frente e segure sua posição atrás de um escudo de brasas.`,kiri:`Mande uma rajada pela esquina e então salte o muro para terminar a perseguição.`,orro:`Derrube um sino celeste na rota, depois abra as asas e passe por cima de um muro.`,vela:`Puxe os inimigos para a órbita e pegue-os na volta do seu anel.`,pip:`Arme uma armadilha num caminho estreito e feche a rota de fuga com uma barragem de sinalizadores.`,rook:`Encontre inimigos escondidos e então trace uma linha pelas fileiras deles a uma distância segura.`,ossa:`Lidere a investida com tambores gêmeos. Proteja seu esquadrão enquanto eles alcançam você.`,luma:`Prenda inimigos com seda e mande andorinhas de papel para curar seu time.`,nix:`Deslize pelos telhados, suma sob um véu e isole um rival.`},b=e=>`./art/start/${e}.webp`;
function x(e){let n=e.id&&r.includes(e.id)?e.id:`sola`,i=e.lane;return{id:n,slot:i===`bottom`?e.role===`support`?`support`:`carry`:i===`jungle`||i===`mid`||i===`top`?i:t[n],rank:e.difficulty===`easy`||e.difficulty===`hard`?e.difficulty:`normal`}}var S=class{root;options;motion=`pose`;displaySlot;displayMotion;current;preview;closed=!1;paused=!1;ticket=0;active;handlers=new AbortController;find=e=>this.root.querySelector(e);constructor(e,t,i,f=!0){this.root=e,this.options=i,this.current=x(t);this.pool=themeIndex(t?.theme);let{slot:p,rank:v}=this.current;e.innerHTML=`<div class="sky-draft">
       <div class="sky-distant" aria-hidden="true"></div>${l(20)}
       <header class="pick-head">${a(`home`,`Voltar ao início`,`back`)}<h2><span>Escolha seu </span>Piloto</h2>
         <div class="pick-arena" role="group" aria-label="Cenário">
           <button type="button" data-arena="aster"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 8 8l4 7 4-6 6 10H2ZM11 6l2-4 2 4-2 3Z"/></svg>Aster Reach</button>
           <button type="button" data-arena="palma"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14V6a3 3 0 0 1 6 0m3 8V6a3 3 0 0 1 6 0M5 8h9m-9 4h9M2 16q2 2 5 0t5 0 5 0 5 0M2 20q2 2 5 0t5 0 5 0 5 0"/></svg>Hotel Palma</button>
           <button type="button" data-arena="jackpot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l5-6h10l5 6-10 12zM2 9h20M12 3L8 9l4 12 4-12z"/></svg>Jackpot City</button>
           <select aria-label="Cenário"><option value="aster">Aster Reach</option><option value="palma">Hotel Palma</option><option value="jackpot">Jackpot City</option></select>
         </div>
         <div class="pick-mini"></div>
         ${u(i.muted)}</header>
       <div class="pick-body">
         <div class="pick-view">
            <div class="pick-astrolabe" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="pick-wash"></div>
            <div class="pick-photo"><img alt="" draggable="false"></div>
            <canvas id="fitting" tabindex="0" aria-label="Gire o Piloto selecionado arrastando ou usando as setas"></canvas>
            <div class="pick-trial" role="group" aria-label="Prévia de movimento">
               ${Object.entries(h).map(([e,t])=>`<button type="button" data-motion="${e}" aria-pressed="${e===`pose`}">${t}</button>`).join(``)}
            </div>
            <span class="pick-motion">${s(`turn`)}<span>Arraste para girar</span></span>
         </div>
         <section class="pick-browser" aria-label="Elenco de Pilotos">
          <div class="roster-filter">
           <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><input type="search" enterkeyhint="search" aria-label="Buscar um piloto ou visual" placeholder="Buscar entre 200" spellcheck="false" autocomplete="off" maxlength="48"></label>
           <select aria-label="Filtrar por posição"><option value="">Todas as funções</option><option value="top">Rota superior</option><option value="mid">Central</option><option value="jungle">Selva</option><option value="carry">Atirador</option><option value="support">Suporte</option></select>
          </div>
          <nav class="pick-list" aria-label="Pilotos"></nav>
          <div class="roster-pages"><button type="button" class="roster-prev" aria-label="Pilotos anteriores">‹</button><span class="roster-count"></span><output aria-live="polite"></output><button type="button" class="roster-next" aria-label="Próximos pilotos">›</button></div>
         </section>
         <section class="pick-about">
           <div class="pick-name" aria-live="polite"><h3></h3><p></p></div>
           <div class="pick-tools" role="group" aria-label="Prévia das habilidades"></div>
           <div class="pick-copy" aria-live="polite"><b></b><p></p></div>
         </section>
       </div>
       <footer class="pick-tail">
         <div class="pick-field pick-slot"></div>
         <div class="pick-field pick-rank"></div>
         ${c(`Iniciar partida`,`launch`)}
       </footer>
    </div>`;let y={signal:this.handlers.signal};this.displaySlot=m(this.find(`.pick-slot`),`slot`,`Posição`,g,p,e=>{this.current.slot=e},y.signal),m(this.find(`.pick-rank`),`rank`,`Dificuldade dos bots`,_,v,e=>{this.current.rank=e},y.signal),this.displayMotion=m(this.find(`.pick-mini`),`motion`,`Prévia de movimento`,h,this.motion,e=>this.setMotion(e),y.signal),this.find(`.pick-list`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.pilot;t&&t!==this.current.id?this.show(t):t&&this.find(`.pick-view`).classList.contains(`still`)&&this.fit(t)},y),this.find(`.pick-trial`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-motion]`)?.dataset.motion;t&&Object.hasOwn(h,t)&&this.setMotion(t)},y),this.find(`.pick-tools`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.move;t&&this.move(t)},y),window.addEventListener(`resize`,()=>this.reveal(),y),pilotBrowser(this,y),setupArena(this,y),f&&!i.saving&&!o()&&setTimeout(()=>this.prime(),1120);let S=this.find(`#fitting`),C=!1,w=()=>d(async()=>{let{Fitting:e}=await import(`./portrait-BIrRc5Aw.js`).then(e=>e.n);return{Fitting:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(({Fitting:e})=>{this.closed||C||this.preview||(this.preview=new e(S,this.options.reduced),this.preview.sleep(this.paused),this.fit(this.current.id))}).catch(e=>this.fallback(e));S.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),C=!0,this.ticket++,this.find(`.pick-view`).classList.add(`context-lost`),this.preview?.dispose(),this.preview=void 0},y),S.addEventListener(`webglcontextrestored`,()=>{C=!1,w()},y),w()}prime(){let t=()=>!this.closed&&!this.options.saving&&!document.hidden&&!o();t()&&e(t)}fallback(e){this.closed||(this.find(`.pick-view`).classList.add(`still`),this.find(`.pick-motion span`).textContent=`Retrato do Piloto`,console.warn(`Preview unavailable`,e))}fit(e){if(!this.preview)return;let t=++this.ticket;this.find(`.pick-view`).classList.remove(`still`),this.find(`.pick-motion span`).textContent=`Arraste para girar`,this.preview.choose(e,this.pool).then(()=>{this.closed||t!==this.ticket||(this.find(`.pick-view`).classList.remove(`context-lost`),this.preview?.motion(this.motion),this.active&&this.preview?.perform(this.active))}).catch(e=>{t===this.ticket&&this.fallback(e)})}reveal(){this.browse?.refresh()}show(e,a=!1){this.current.id=e,this.active=void 0,a||(this.current.slot=t[e]);let o=n[e];this.displaySlot(this.current.slot);for(let t of this.root.querySelectorAll(`[data-pilot]`))t.setAttribute(`aria-pressed`,String(t.dataset.pilot===e));this.find(`.sky-draft`).style.setProperty(`--pilot-light`,[`#ffc76d`,`#ff9867`,`#85f5d6`,`#96d8ff`,`#debdff`,`#ffcd71`,`#82ebff`,`#88ead6`,`#ffafc4`,`#d6b6ff`][r.indexOf(e)]??o.light),this.find(`.pick-name h3`).textContent=o.name,this.find(`.pick-name p`).textContent=this.pool===2?cityNames[e]:this.pool?palmaNames[e]:v[e]??o.title,this.find(`.pick-copy b`).textContent=``,this.find(`.pick-copy p`).textContent=y[e]??o.desc,this.find(`.pick-copy`).scrollTop=0,this.find(`.pick-photo img`).src=this.pool?"./art/"+themeKey(this.pool)+"/"+e+".webp":b(e),this.find(`.pick-tools`).innerHTML=i.map((t,n)=>`<button data-move="${t}" aria-label="Prévia de ${o.skills[t].name}" aria-pressed="false" type="button">
      <i style="background-position:${n*100/3}% ${r.indexOf(e)%10*100/9}%;${r.indexOf(e)>=30?"background-image:url(./art/start/deck"+Math.floor(r.indexOf(e)/10)+".webp)":r.indexOf(e)>=20?"background-image:url(./art/start/encore.webp)":o.family?"background-image:url(./art/start/flight.webp)":""}"></i><b>${t}</b></button>`).join(``),this.reveal(),this.fit(e)}setMotion(e){this.motion=e,this.active=void 0,this.displayMotion(e);for(let t of this.root.querySelectorAll(`[data-motion]`))t.setAttribute(`aria-pressed`,String(t.dataset.motion===e));for(let e of this.root.querySelectorAll(`[data-move]`))e.setAttribute(`aria-pressed`,`false`);this.find(`.pick-copy b`).textContent=``,this.find(`.pick-copy p`).textContent=y[this.current.id]??n[this.current.id].desc,this.find(`.pick-copy`).scrollTop=0,this.preview?.motion(e)}move(e){let t=n[this.current.id].skills[e];this.active=e;for(let t of this.root.querySelectorAll(`[data-move]`))t.setAttribute(`aria-pressed`,String(t.dataset.move===e));this.find(`.pick-copy b`).textContent=t.name,this.find(`.pick-copy p`).textContent=t.desc,this.find(`.pick-copy`).scrollTop=0,this.find(`.pick-view`).classList.contains(`still`)?this.fit(this.current.id):this.preview?.perform(e)}key(e){
 if(e.target.closest?.('.pick-arena')){
   if(e.target.matches('button')&&['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();
     const all=[...this.root.querySelectorAll('[data-arena]')];
     const option=all[(all.indexOf(e.target)+(e.key==='ArrowLeft'?2:1))%3];
     option.focus();option.click();
   }
   return;
 }
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.key.toUpperCase();i.includes(t)&&(e.preventDefault(),this.move(t)),(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),this.browse.advance(e.key==="ArrowLeft"?-1:1),e.target.closest(`[data-pilot]`)&&this.root.querySelector(`[data-pilot][aria-pressed=true]`)?.focus({preventScroll:!0}))}selection(){let{id:e,slot:t,rank:n}=this.current;return{id:e,theme:themeKey(this.pool),difficulty:n,...t===`support`||t===`carry`?{lane:`bottom`,role:t}:{lane:t}}}pause(e){this.paused=e,this.preview?.sleep(e)}update(e){this.options=e,this.preview?.setMotion(e.reduced)}destroy(){this.closed=!0,this.handlers.abort(),this.ticket++,this.preview?.dispose(),this.preview=void 0}};export{S as Select};
// The draft choice stays local until Start match. A suspended match keeps
// its original arena even if the player previews a different collection.
const cityNames = {
  "sola": "Ás Escarlate",
  "vesk": "Leão Dourado",
  "kiri": "Cortina de Veludo",
  "orro": "Regente da Meia-noite",
  "vela": "Revista Rosé",
  "pip": "Ases no Bolso",
  "rook": "O Ilusionista",
  "ossa": "Guarda Dourada",
  "luma": "Suíte Luz das Estrelas",
  "nix": "Vantagem da Casa",
  "tor": "Veludo Vermelho",
  "brin": "Fortuna Profunda",
  "senn": "Dança dos Leques",
  "eira": "Clube de Diamante",
  "tarn": "Porta dos Artistas",
  "ibis": "Apostas Altas",
  "fen": "Refrigerante de Cereja",
  "quin": "Lounge Aurora",
  "muir": "Chefe da Mesa",
  "rue": "Marrasquino",
  "arlo": "Banda de Metais",
  "nera": "Luzes Polares",
  "lyra": "Hora Violeta",
  "elio": "Rei Sol",
  "kest": "Truque da Cartola",
  "zuri": "Noites de Orquídea",
  "coda": "Síncope",
  "wynn": "Nota Azul",
  "paz": "Sala de Jade",
  "tess": "Cabaré dos Vaga-lumes"
};
const themeKey = pool => pool === 2 ? 'jackpot' : pool ? 'palma' : 'aster';
const themeIndex = key => key === 'jackpot' ? 2 : key === 'palma';
const palmaNames = {
  "arlo": "Equipe da Cabana",
  "nera": "Brisa do Mar",
  "lyra": "Terraço do Oceano",
  "elio": "Amanhecer",
  "kest": "Profissional de Tênis",
  "zuri": "Mergulho ao Luar",
  "coda": "DJ da Piscina",
  "wynn": "Iate Clube",
  "paz": "Refresco de Menta",
  "tess": "Sorbet de Melão",
  sola: 'Patrulha da Piscina',
  vesk: 'Clube do Jardim',
  kiri: 'Clube da Raquete',
  orro: 'Capitão da Marina',
  vela: 'Terraço Cítrico',
  pip: 'Clube do Mergulho',
  rook: 'Concierge',
  ossa: 'Longboard',
  luma: 'Hibisco',
  nix: 'Nado Noturno',
  tor: 'Capitão dos Mensageiros',
  brin: 'Mergulho no Recife',
  senn: 'Lounge do Pôr do Sol',
  eira: 'Spa Diurno',
  tarn: 'Clube de Raquetes',
  ibis: 'Serviço de Quarto',
  fen: 'Carrinho de Picolé',
  quin: 'Disco Voador',
  muir: 'Patrulha da Praia',
  rue: 'Melancia',
};
function showArena(draft) {
  const pool = draft.pool;
  draft.find('.sky-draft').classList.toggle('palma', pool === true);
  draft.find('.sky-draft').classList.toggle('jackpot', pool === 2);
  for (const option of draft.root.querySelectorAll('[data-arena]'))
    option.setAttribute('aria-pressed', String(option.dataset.arena === themeKey(pool)));
  draft.find('.pick-arena select').value = themeKey(pool);
  draft.show(draft.current.id, true);
}
function setupArena(draft, events) {
  const options = draft.find('.pick-arena');
  function change(key) {
    if (!key || draft.pool === themeIndex(key)) return;
    draft.pool = themeIndex(key);
    showArena(draft);
  }
  options.addEventListener('click', (event) => change(event.target.closest('button')?.dataset.arena), events);
  options.addEventListener('change', (event) => change(event.target.value), events);
  showArena(draft);
}

for(const id of r)if(n[id].atlas){palmaNames[id]=n[id].atlas.pool;cityNames[id]=n[id].atlas.city}

// Prioritize the displayed Pilot name, then an exact wardrobe match.
// Some original Pilots have internal IDs that differ from their name.
function pilotLookup(phrase){
  const fold=value=>(value||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const needle=fold(phrase);
  return (name,...terms)=>{
    if(!needle)return 0;
    const display=fold(name);
    if(display===needle)return 0;
    const tags=terms.map(fold);
    if(tags.includes(needle))return 1;
    if(display.startsWith(needle))return 2;
    if(display.includes(needle))return 3;
    return tags.some(term=>term.includes(needle))?4:-1;
  };
}

// A page is sized to the available space. Only visible cards own an image.
function pilotBrowser(draft,events){
  const browser=draft.find(".pick-browser"),list=draft.find(".pick-list");
  const field=browser.querySelector("input"),role=browser.querySelector("select");
  const count=browser.querySelector("output"),back=browser.querySelector(".roster-prev"),next=browser.querySelector(".roster-next");
  let page=0,all=r,limit=20,cols=5,rows=4,signature="",start;
  function paint(){
    const pages=Math.max(1,Math.ceil(all.length/limit));
    page=(page+pages)%pages;
    const batch=all.slice(page*limit,(page+1)*limit);
    const token=[draft.pool,rows,cols,batch.join(",")].join("/");
    list.style.setProperty("--cols",cols);
    list.style.setProperty("--rows",rows);
    if(token!==signature){
      signature=token;
      if(batch.length){
        list.replaceChildren(...batch.map(id=>{
          const def=n[id],btn=document.createElement("button"),img=new Image(),medal=document.createElement("i"),label=document.createElement("span");
          btn.type="button";btn.dataset.pilot=id;
          label.textContent=def.name;
          const skin=draft.pool===2?cityNames[id]:draft.pool?palmaNames[id]:def.title;
          btn.title=def.name+" · "+g[t[id]]+" · "+skin;
          btn.setAttribute("aria-label","Escolher "+def.name);
          img.draggable=false;img.alt="";img.decoding="async";
          img.src=draft.pool?"./art/"+themeKey(draft.pool)+"/"+id+".webp":b(id);
          medal.append(img);btn.append(medal,label);
          return btn;
        }));
      }else{
        const empty=document.createElement("button");empty.type="button";empty.className="empty-pilots";
        empty.textContent="Nenhum resultado · Limpe os filtros";empty.onclick=()=>{field.value=role.value="";filter();field.focus()};
        list.replaceChildren(empty);
      }
    }
    for(const btn of list.querySelectorAll("[data-pilot]"))btn.setAttribute("aria-pressed",String(btn.dataset.pilot===draft.current.id));
    count.textContent=all.length?((page+1)+" / "+pages):"0";
    count.title=all.length+" pilotos";
    count.setAttribute("aria-label",all.length+" pilotos, página "+(page+1)+" de "+pages);
    browser.querySelector(".roster-count").textContent=all.length+" piloto"+(all.length===1?"":"s");
    back.disabled=next.disabled=pages===1;
  }
  function filter(){
    const score=pilotLookup(field.value),rank=new Map();
    all=r.filter(id=>{
      if(role.value&&role.value!==t[id])return false;
      const pilot=n[id],weight=score(pilot.name,pilot.title,palmaNames[id],cityNames[id],pilot.atlas?.district);
      rank.set(id,weight);
      return weight>=0;
    });
    all.sort((a,b)=>rank.get(a)-rank.get(b));
    page=0;paint();
  }
  function resize(){
    const portrait=matchMedia("(max-aspect-ratio:10/11),(max-width:580px) and (min-height:591px)").matches;
    const small=innerHeight<=590;
    const current=all.indexOf(draft.current.id),first=page*limit;
    cols=portrait?Math.min(10,Math.max(5,Math.floor(browser.clientWidth/56))):small?Math.max(3,Math.min(6,Math.floor(browser.clientWidth/44))):innerWidth<1000?4:5;
    rows=portrait?(innerHeight<=670?1:2):small?Math.max(2,Math.min(4,Math.floor((browser.clientHeight-73)/48))):4;
    const newSize=cols*rows;
    if(newSize!==limit)page=Math.floor((current>=first&&current<first+limit?current:first)/newSize);
    limit=newSize;paint();
  }
  draft.browse={
    refresh:paint,
    advance(direction){
      if(!all.length)return;
      const current=all.indexOf(draft.current.id);
      const i=current<0||Math.floor(current/limit)!==page?page*limit:(current+direction+all.length)%all.length;
      page=Math.floor(i/limit);paint();draft.show(all[i]);
    }
  };
  field.addEventListener("input",filter,events);role.addEventListener("change",filter,events);
  field.addEventListener("keydown",ev=>{
    ev.stopPropagation();
    if(ev.key==="Escape"){ev.preventDefault();field.value="";filter();field.blur()}
    if(ev.key==="Enter"&&all.length){ev.preventDefault();field.blur();draft.show(all[page*limit]);list.querySelector("[aria-pressed=true]")?.focus({preventScroll:true})}
  },events);
  role.addEventListener("keydown",e=>e.stopPropagation(),events);
  back.addEventListener("click",()=>{page--;paint()},events);
  next.addEventListener("click",()=>{page++;paint()},events);
  list.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null},events);
  list.addEventListener("touchend",e=>{
    if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
    if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.7){page+=dx<0?1:-1;paint()}
  },events);
  window.addEventListener("resize",resize,events);
  resize();page=Math.floor(Math.max(0,all.indexOf(draft.current.id))/limit);paint();
}
