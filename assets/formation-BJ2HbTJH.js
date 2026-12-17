import{a as e}from"./math-BeznQeaw.js";var t=[`tide`,`ember`],n=e=>e===`tide`?`ember`:`tide`,r=[`top`,`mid`,`bot`],i=[`Q`,`W`,`E`,`R`],a=[`Q`,`W`,`E`,`R`,`D`,`F`,`B`],o={id:`sola`,name:`Sola`,title:`a Lanceira da Aurora`,desc:`Uma lanceira da Maré que atravessa muros num raio de luz do dia. Seu primeiro golpe depois de planar queima com a luz acumulada.`,short:`Alcance e desgaste com uma lança de luz`,radius:10,base:{hp:560,mana:400,attack:64,armour:26,resist:30,attackSpeed:.68,range:125,speed:155,hpRegen:1.4,manaRegen:1.6},growth:{hp:88,mana:35,attack:3.6,armour:3.6,resist:1.3,hpRegen:.12,manaRegen:.1},attack:{windup:.26,recovery:.29},skills:{Q:{key:`Q`,name:`Raio de Lúmen`,short:`Perfure os minions da rota com um raio de luz`,desc:`Causa dano mágico através dos minions, parando no primeiro Piloto inimigo ou criatura da selva.`,maxRank:5,cost:45,cooldown:[6,5.5,5,4.5,4],windup:.2,recovery:.14,effect:{kind:`bolt`,speed:1900,range:900,width:60,pierce:!1,squadPierce:`lane`,damage:{base:[84,132,180,228,276],power:.6,type:`magic`}}},W:{key:`W`,name:`Mostrador do meio-dia`,short:`Um anel de luz que explode e lentifica`,desc:`Traça um mostrador de luz solar. Após um breve atraso ele explode, causando dano mágico e lentificando os inimigos em 30% por 1,5 segundo.`,maxRank:5,cost:70,cooldown:[11,11,11,11,11],windup:.24,recovery:.16,effect:{kind:`zone`,range:700,radius:170,delay:.6,linger:.35,damage:{base:[65,100,135,170,210],power:.7,type:`magic`},slow:{pct:.3,sec:1.5}}},E:{key:`E`,name:`Planar`,short:`Atravesse um muro baixo e carregue seu próximo golpe`,desc:`Sola plana pelo chão sobre muros baixos. Seu próximo ataque em até 4 s causa dano mágico adicional.`,maxRank:5,cost:50,cooldown:[14,13,12,11,10],windup:0,recovery:0,effect:{kind:`dash`,toPoint:!1,distance:380,speed:1250,air:0,arc:0,maxWallCross:140,landSec:.08,empower:{sec:4,damage:{base:[25,40,55,70,85],type:`magic`}}}},R:{key:`R`,name:`Lança da Aurora`,short:`Mantenha um grande feixe de luz numa linha longa`,desc:`Sola se firma e mantém um grande feixe de luz numa linha longa, queimando tudo o que estiver nela.`,maxRank:3,cost:100,cooldown:[90,75,60],windup:1,recovery:0,locks:!0,effect:{kind:`beam`,length:1800,width:150,duration:1.2,end:.35,ticks:6,damage:{base:[300,480,660],power:1,type:`magic`}}}}},s={id:`vesk`,name:`Vesk`,title:`o Forjador de Brasas`,desc:`Um ferreiro das Brasas que guarda as fornalhas de Aster Reach. O calor guardado em sua armadura explode quando seu escudo se quebra.`,short:`Mergulhe na luta e segure a linha`,radius:12,base:{hp:640,mana:320,attack:64,armour:34,resist:32,attackSpeed:.62,range:90,speed:150,hpRegen:1.7,manaRegen:1.4},growth:{hp:102,mana:30,attack:3.6,armour:4.2,resist:1.6,hpRegen:.15,manaRegen:.09},attack:{windup:.3,recovery:.3},skills:{Q:{key:`Q`,name:`Fenda da fornalha`,short:`Rache o chão para lentificar uma linha de inimigos`,desc:`Abre uma fenda de pedra derretida. Causa dano físico e lentifica em 35% os inimigos no caminho por 1,5 segundo.`,maxRank:5,cost:50,cooldown:[8,7.5,7,6.5,6],windup:.3,recovery:.2,effect:{kind:`bolt`,speed:2600,range:520,width:70,pierce:!0,damage:{base:[65,105,145,185,225],bonusAttack:.9,type:`physical`},slow:{pct:.35,sec:1.5}}},W:{key:`W`,name:`Guarda de Cinzas`,short:`Um escudo ardente que explode quando termina`,desc:`Uma carapaça de luz de brasa protege Vesk por 3 s. Quando termina ou se quebra, explode e queima os inimigos ao redor dele.`,maxRank:5,cost:60,cooldown:[14,14,14,14,14],windup:0,recovery:0,instant:!0,effect:{kind:`shield`,amount:[80,120,160,200,240],maxHp:.08,sec:3,burst:{radius:150,damage:{base:[60,90,120,150,180],type:`magic`}}}},E:{key:`E`,name:`Salto da Forja`,short:`Salte um muro baixo e atordoe ao aterrissar`,desc:`Vesk salta até um ponto, passando sobre muros baixos. A aterrissagem causa dano físico ao redor dele e atordoa por 0,5 s.`,maxRank:5,cost:60,cooldown:[13,12,11,10,9],windup:0,recovery:0,effect:{kind:`dash`,toPoint:!0,distance:420,speed:0,air:.45,arc:26,maxWallCross:160,landSec:.18,land:{radius:130,damage:{base:[70,110,150,190,230],bonusAttack:.6,type:`physical`},stun:.5}}},R:{key:`R`,name:`Veredito Derretido`,short:`Desça o martelo: um grande círculo atordoa`,desc:`Vesk ergue o martelo e o desce: um grande círculo à sua frente explode, causando dano físico e atordoando por 1 s. Nada lentifica ou interrompe a preparação.`,maxRank:3,cost:100,cooldown:[100,85,70],windup:.8,recovery:.35,ccImmune:!0,locks:!0,effect:{kind:`circle`,ahead:180,radius:230,damage:{base:[300,450,600],bonusAttack:1,type:`physical`},stun:1}}}};function c(e,t,n,r,i,a,o,s,c={}){let l=e===`R`?3:5;return{key:e,name:t,desc:o,short:o,maxRank:l,cost:n,cooldown:Array.from({length:l},(t,n)=>Math.round(r*(1-n*(e===`R`?.155:.075))*10)/10),windup:i,recovery:a,effect:s,...c}}var l=(e,t)=>[e,e+t,e+t*2,e+t*3,e+t*4],u=(e,t,n)=>({type:`magic`,base:l(e,t),power:n}),d=(e,t,n)=>({type:`physical`,base:l(e,t),bonusAttack:n}),f=u(0,0,0);function p(e,t,n,r,i,a,o=[.21,.25]){let[s,c,l,u,d,f,p,m,h]=i,g=c>=620;return{id:e,name:t,title:n,desc:r,short:r,radius:s,base:{hp:c,mana:l,speed:h,attack:u,armour:d,resist:f,range:m,attackSpeed:p,hpRegen:g?2.1:1.6,manaRegen:l>=415?2.75:2.1},growth:{hp:g?103:m>235?78:90,mana:32,attack:m>290?3.3:3.8,armour:g?4.15:3.15,resist:g?1.85:1.3,hpRegen:.15,manaRegen:.13},attack:{windup:o[0],recovery:o[1]},skills:a}}var m={sola:o,vesk:s,kiri:p(`kiri`,`Kiri`,`Batedora da tempestade`,`Kiri patrulha os passos altos acima da cidade. Dobre o vento ao redor dos muros e ataque lá de cima.`,[12,588,360,66,30,29,.76,123,177],{Q:c(`Q`,`Cisalha de vento`,34,4.6,.11,.17,`Lança um crescente de vento. Ele pode ricochetear em dois muros antes de atingir o primeiro inimigo no caminho.`,{kind:`bolt`,speed:1320,range:1380,width:69,pierce:!1,damage:d(104,47,.95)}),W:c(`W`,`Vento cruzado`,40,11,0,0,`Ergue um escudo de vento por 2,1 segundos. Você se move 37% mais rápido enquanto ele durar.`,{kind:`shield`,amount:l(75,29),maxHp:.05,sec:2.1,burst:{radius:0,damage:f}},{instant:!0}),E:c(`E`,`Salto do cume`,42,9,0,0,`Salta sobre muros baixos. Seu próximo ataque em até 4 segundos causa dano extra.`,{kind:`dash`,toPoint:!0,distance:320,speed:1450,air:0,arc:5,maxWallCross:115,landSec:.048,empower:{sec:4,damage:d(55,29,.54)}}),R:c(`R`,`Rompimento da tempestade`,75,59,0,0,`Cavalga uma tempestade até o alvo. A onda de choque da aterrissagem atordoa os inimigos próximos por 1 segundo.`,{kind:`dash`,toPoint:!0,distance:560,speed:0,air:.48,arc:55,maxWallCross:225,landSec:.13,land:{radius:182,damage:d(215,130,1.1),stun:1}})}),orro:p(`orro`,`Orro`,`Guardião dos sinos`,`Um maestro mecânico que tranca uma rota com penas douradas e estrondos de trovão.`,[14,634,385,60,32,34,.635,149,150],{Q:c(`Q`,`Voo de três`,47,6.4,.204,.18,`Solta um leque de três penas. Caminhos sobrepostos contam como um só golpe por inimigo.`,{kind:`bolt`,speed:1320,range:635,width:53,pierce:!1,damage:u(93,46,.58)}),W:c(`W`,`Sino celeste`,55,12,.22,.16,`Marca um trecho do ar. Um sino cai após um breve atraso, atordoando os inimigos por 0,85 segundo.`,{kind:`zone`,range:620,radius:139,delay:.48,linger:.33,damage:u(75,39,.49)}),E:c(`E`,`Asa de sino`,48,13,0,0,`Abre as duas asas e mergulha sobre muros baixos. Seu próximo golpe bate mais forte.`,{kind:`dash`,toPoint:!0,distance:350,speed:0,air:.36,arc:44,maxWallCross:161,landSec:.035,empower:{sec:4,damage:u(43,24,.35)}}),R:c(`R`,`Grande carrilhão`,85,77,.64,.245,`Toca um carrilhão ao seu redor. A onda de choque empurra os Pilotos para longe e atordoa por 1,2 segundo.`,{kind:`circle`,ahead:0,radius:289,damage:u(202,117,.77),stun:1.2},{locks:!0,ccImmune:!0})}),vela:p(`vela`,`Vela`,`Tecelã do eclipse`,`Vela dobra a gravidade entre duas luas. Puxe os inimigos para o caminho de um anel que volta.`,[11,537,455,55,24,30,.672,232,157],{Q:c(`Q`,`Arco de retorno`,50,6.6,.148,.165,`Envia um anel que vai e volta. Cada passagem pode acertar cada inimigo uma vez.`,{kind:`bolt`,speed:1340,range:677,width:68,pierce:!0,damage:u(54,23,.37)}),W:c(`W`,`Nó orbital`,67,11.8,.21,.125,`Dá um nó em duas fitas ao redor de um ponto. Os inimigos deslizam até o cruzamento e ficam 26% mais lentos.`,{kind:`zone`,range:645,radius:163,delay:.417,linger:.41,damage:u(64,38,.48),slow:{pct:.26,sec:1.18}}),E:c(`E`,`Passo de fita`,54,13,0,0,`Dá um salto mortal sobre muros baixos e espalha faíscas ao aterrissar.`,{kind:`dash`,toPoint:!0,distance:295,speed:0,air:.322,arc:36,maxWallCross:145,landSec:.022,land:{radius:119,damage:u(51,25,.36),stun:0}}),R:c(`R`,`Dupla hélice`,90,82,.56,0,`Desenrola as duas fitas numa espiral larga de gravidade que causa dano repetido por 0,77 segundo.`,{kind:`beam`,length:942,width:192,duration:.77,end:.196,ticks:5,damage:u(254,153,1.08)},{locks:!0})}),pip:p(`pip`,`Tavi`,`Engenheira de cerco`,`Tavi manteve os portões de pé durante o cerco. Arme armadilhas nas rotas de fuga e corte a retirada com sinalizadores.`,[12,544,390,62,25,27,.762,310,149],{Q:c(`Q`,`Sinalizador`,41,5.7,.19,.16,`Lança um sinalizador brilhante. Ele explode no primeiro inimigo ou no alcance máximo.`,{kind:`bolt`,speed:1350,range:730,width:59,pierce:!1,damage:d(86,40,.83)}),W:c(`W`,`Armadilha de mola`,47,10.5,.2,.17,`Enrola uma bobina sob a estrada. Ela arma após 0,45 segundo e dura 12 segundos. O primeiro Piloto inimigo que passar por ela fica atordoado por um segundo.`,{kind:`zone`,range:580,radius:100,delay:.45,linger:.34,damage:u(67,36,.62)}),E:c(`E`,`Rolagem de pressão`,48,12,0,0,`Rola para a frente e libera uma explosão de pressão que atordoa brevemente os inimigos próximos.`,{kind:`dash`,toPoint:!0,distance:262,speed:0,air:.34,arc:22,maxWallCross:65,landSec:.092,land:{radius:117,damage:d(56,22,.5),stun:.3}}),R:c(`R`,`Barragem de sinalizadores`,98,68,.47,.21,`Dispara três sinalizadores numa linha sobre o alvo. Cada explosão lentifica os inimigos em 30%.`,{kind:`zone`,range:920,radius:150,delay:.36,linger:.47,damage:u(153,92,.52),slow:{pct:.3,sec:1.45}},{locks:!0})}),rook:p(`rook`,`Rook`,`Navegador das estrelas`,`Um astrônomo que traça linhas de visão entre as estrelas. Use um sinalizador para preparar um disparo distante.`,[11,539,356,63,24,26,.74,341,150],{Q:c(`Q`,`Paralaxe`,42,6.1,.42,.21,`Puxa a corda e envia um feixe de luz estelar através de todos os inimigos no caminho.`,{kind:`bolt`,speed:1730,range:963,width:58,pierce:!0,damage:d(74,38,.91)}),W:c(`W`,`Sinalizador de visão`,54,12,.22,.18,`Ilumina uma área por 4 segundos. Revela os Pilotos no clarão e os marca para receberem 20% a mais de dano de você.`,{kind:`zone`,range:845,radius:183,delay:.26,linger:4,damage:u(42,24,.41),slow:{pct:.22,sec:1.07}}),E:c(`E`,`Meia órbita`,51,15,0,0,`Salta na direção do ponteiro e prepara um disparo fortalecido. Dispare em até 4 segundos.`,{kind:`dash`,toPoint:!0,distance:247,speed:0,air:.29,arc:14,maxWallCross:95,landSec:.07,empower:{sec:4,damage:d(45,22,.42)}}),R:c(`R`,`Estrela polar`,100,81,1.08,0,`Mantém sua posição e então dispara um raio de luz de longo alcance através de tudo o que estiver no caminho.`,{kind:`beam`,length:2240,width:103,duration:.21,end:.13,ticks:1,damage:d(286,149,1.38)},{locks:!0})},[.2,.23]),ossa:p(`ossa`,`Ossa`,`Guardiã do templo`,`Um santuário ambulante de jade e latão. Coloque-se entre seus aliados e o perigo.`,[18,706,355,63,39,34,.598,112,145],{Q:c(`Q`,`Batida de tambor`,39,7.5,.39,.29,`Golpeia a estrada à frente com um pulso rolante que atordoa os inimigos brevemente.`,{kind:`circle`,ahead:134,radius:142,damage:u(78,39,.43),stun:.52}),W:c(`W`,`Cúpula do lar`,60,14,0,0,`Firma os dois escudos-tambor por 3 segundos. Aliados próximos recebem 35% menos dano enquanto o escudo durar.`,{kind:`shield`,amount:l(95,40),maxHp:.08,sec:3,burst:{radius:0,damage:f}},{instant:!0}),E:c(`E`,`Investida de tambor`,52,12,0,0,`Investe com o ombro à frente. O impacto atordoa os inimigos pegos no fim da investida.`,{kind:`dash`,toPoint:!0,distance:321,speed:0,air:.36,arc:4,maxWallCross:0,landSec:.125,land:{radius:119,damage:d(56,26,.51),stun:.64}}),R:c(`R`,`Coro sísmico`,90,86,.76,.34,`Provoca um tremor que lança os inimigos próximos para o ar e os atordoa por 1,55 segundo.`,{kind:`circle`,ahead:0,radius:245,damage:u(169,109,.64),stun:1.55},{locks:!0,ccImmune:!0})},[.34,.35]),luma:p(`luma`,`Luma`,`Médica shinobi`,`Luma conhece cada telhado de Aster Reach. Quando uma patrulha desaparece, ela manda suas andorinhas de papel na frente e traz os feridos para casa.`,[11,537,465,54,26,30,.66,263,154],{Q:c(`Q`,`Dardo dobrado`,41,5.8,.19,.2,`Lança um dardo dobrado em linha reta. O primeiro inimigo atingido sofre dano mágico e fica 24% mais lento.`,{kind:`bolt`,speed:1450,range:786,width:68,pierce:!1,damage:u(79,42,.55),slow:{pct:.24,sec:1.1}}),W:c(`W`,`Selo da misericórdia`,69,11,.26,.22,`Desdobra um selo de papel que cura você e seus aliados dentro do círculo.`,{kind:`zone`,range:646,radius:167,delay:.18,linger:.73,damage:u(102,40,.53)}),E:c(`E`,`Laço de seda`,56,13,.36,.26,`Estica fios de seda pelo chão. Os inimigos pegos dentro não podem se mover nem avançar rapidamente por 1,4 segundo.`,{kind:`zone`,range:636,radius:124,delay:.3,linger:1.4,damage:u(68,32,.47)}),R:c(`R`,`Voo de volta`,110,96,.71,.34,`Solta um bando de andorinhas de papel. Pilotos aliados próximos recuperam vida e se livram de lentidões e enraizamentos.`,{kind:`circle`,ahead:0,radius:490,damage:u(212,122,.72),stun:0},{locks:!0})},[.23,.23]),nix:p(`nix`,`Nix`,`Espreitador das torres`,`Nix caça dos telhados. Use a cobertura para isolar um alvo e ataque pelo lado.`,[13,592,338,68,30,29,.765,103,173],{Q:c(`Q`,`Corte cruzado`,38,5.1,.17,.21,`Golpeia com as duas garras em arcos cruzados logo à frente.`,{kind:`circle`,ahead:102,radius:128,damage:d(98,43,.93),stun:0}),W:c(`W`,`Véu da noite`,50,13,0,0,`Sai de vista por 2,75 segundos e ganha 24% de velocidade. Atacar, perder o véu ou chegar perto demais revela você.`,{kind:`shield`,amount:l(62,21),maxHp:.035,sec:2.75,burst:{radius:0,damage:f}},{instant:!0}),E:c(`E`,`Salto do telhado`,48,10,0,0,`Salta sobre um muro e atordoa os inimigos no ponto de aterrissagem por meio segundo.`,{kind:`dash`,toPoint:!0,distance:397,speed:0,air:.32,arc:30,maxWallCross:165,landSec:.094,land:{radius:100,damage:d(67,31,.69),stun:.5}}),R:c(`R`,`Dilaceração da meia-noite`,82,68,.44,0,`Avança com as garras num arco curto e largo. Alvos com menos de 35% de vida recebem 40% a mais de dano.`,{kind:`beam`,length:364,width:211,duration:.31,end:.07,ticks:4,damage:d(235,125,1.31)},{locks:!0})},[.156,.22])},h=[`sola`,`vesk`,`kiri`,`orro`,`vela`,`pip`,`rook`,`ossa`,`luma`,`nix`],g=new Map,_=`./art/`,v=[`arbor/district.bin.gz`,`arcana/court.arc.gz`,`legion/company.lgr.gz`,`arbor/plots.bin.gz`,`wildlife/spirits.wld.gz`];async function y(e,t=!1){let n=_+e,r=await fetch(n,t?{priority:`low`}:{});if(!r.ok)throw Error(`Recursos do jogo ausentes `+e+` (`+r.status+`)`);let i=await r.arrayBuffer();if(i.byteLength<48)throw Error(`Pacote vazio `+e);return i}function b(e){let t=g.get(e);return t?(g.delete(e),t.catch(()=>y(e))):y(e)}async function x(e){for(let t of v){if(!e())return;if(g.has(t))continue;let n=y(t,!0);g.set(t,n);try{await n}catch{g.get(t)===n&&g.delete(t);return}}}var S=[`top`,`mid`,`jungle`,`carry`,`support`],C=e=>e===`carry`||e===`support`?`bot`:e===`jungle`?`mid`:e,w={sola:`mid`,vesk:`top`,kiri:`jungle`,orro:`top`,vela:`mid`,pip:`carry`,rook:`carry`,ossa:`support`,luma:`support`,nix:`jungle`};
// The second flight. Each Pilot owns its gameplay data. Motion families refer
// to compatible joint choreography, telegraph shapes and non-verbal sounds.
{
 const bolt=(range,width,speed,damage,pierce=false,extra={})=>({kind:"bolt",range,width,speed,damage,pierce,...extra});
 const circle=(ahead,radius,damage,stun=0)=>({kind:"circle",ahead,radius,damage,stun});
 const zone=(range,radius,delay,damage,extra={})=>({kind:"zone",range,radius,delay,linger:.43,damage,...extra});
 const slow=(pct,sec)=>({slow:{pct,sec}});
 const beam=(length,width,duration,ticks,damage)=>({kind:"beam",length,width,duration,ticks,damage,end:.16});
 const shield=(hp,inc,maxHp,sec,extra={})=>({kind:"shield",amount:l(hp,inc),maxHp,sec,burst:{radius:0,damage:f},...extra});
 const vault=(distance,air,arc,maxWallCross,damage,radius,stun=0)=>({
   kind:"dash",toPoint:true,distance,speed:0,air,arc,maxWallCross,landSec:.09,
   ...(radius?{land:{radius,damage,stun}}:{empower:{sec:4,damage}})
 });
 const instant={instant:true}, lock={locks:true}, brace={locks:true,ccImmune:true};
 function add(id,slot,family,light,title,desc,stats,moves){
   const def=p(id,id==="quin"?"Vitra":id[0].toUpperCase()+id.slice(1),title,desc,stats,
       Object.fromEntries(moves.map(move=>[move.key,move])),Object.values(m[family].attack));
   Object.assign(def,{slot,family,light});
   h.push(id); m[id]=def; w[id]=slot;
 }
 add("tor","top","vesk","#f7b875","Guardiã do passo",
 "Segure o passo com uma guarda de lã. Ataque enquanto a guarda durar, ou deixe-a quebrar no meio de uma multidão.",
 [15,647,338,64,34,31,.63,105,149],[
  c("Q","Fenda de cascalho",44,7,.28,.19,"Racha uma linha curta de rocha. O golpe lentifica os inimigos em 28% e causa 30% a mais de dano enquanto você estiver protegida.",bolt(484,82,2050,d(72,35,.86),true,{...slow(.28,1.3),guardBonus:.3})),
  c("W","Manto de feltro",55,13,0,0,"Protege por 2,6 segundos. O manto espalha lascas quentes ao seu redor quando se quebra ou acaba.",shield(73,32,.074,2.6,{burst:{radius:166,damage:u(53,27,.22)}}),instant),
  c("E","Escalada",52,12,0,0,"Salta sobre um muro baixo e atordoa brevemente os inimigos onde aterrissa.",vault(360,.39,22,132,d(64,31,.58),137,.38)),
  c("R","Avalanche",92,89,.69,.29,"Resiste a controles de grupo e então derruba a encosta à sua frente. Atordoa por 1,15 segundo.",circle(139,247,d(265,143,1.08),1.15),brace)
 ]);
 add("brin","top","orro","#69e0d4","Mergulhadora de resgates",
 "Arraste um grupo para um redemoinho e então mergulhe pelo meio para preparar uma explosão de pressão.",
 [16,639,385,59,34,36,.64,145,151],[
  c("Q","Correnteza",41,6.3,.21,.18,"Uma corrente densa corta uma linha de inimigos, lentificando-os em 26% por 1,3 segundo.",bolt(636,74,1400,u(81,40,.58),true,slow(.26,1.3))),
  c("W","Sumidouro",65,13,.24,.16,"Abre um redemoinho que puxa os inimigos até a metade do caminho ao centro após um breve atraso.",zone(559,167,.52,u(72,39,.51),{draw:.5})),
  c("E","Mergulho profundo",46,12,0,0,"Mergulha sobre muros baixos. Seu próximo ataque em até 4 segundos causa dano mágico adicional.",vault(327,.37,32,133,u(52,29,.41))),
  c("R","Descompressão",90,79,.57,.27,"Firma-se e então libera uma onda de pressão ao seu redor. Atordoa por um segundo e causa 25% a mais de dano a alvos lentificados.",{...circle(0,275,u(220,130,.85),1),slowBonus:.25},brace)
 ]);
 add("senn","mid","vela","#ffb098","Pipeira",
 "Corte a rota com papel dobrado. Acerte um Piloto com sua pipa para trazer seu próximo salto mais cedo.",
 [11,542,445,55,25,30,.665,224,158],[
  c("Q","Gume dobrado",43,5.8,.16,.16,"Uma pipa de papel corta a onda. Acertar um Piloto recupera 2 segundos de Linha frouxa.",bolt(753,61,1540,u(85,42,.59),true,{refund:"E",seconds:2})),
  c("W","Emaranhar",59,11,.22,.15,"Estica a linha da pipa ao redor de um círculo. Os inimigos dentro ficam enraizados por um segundo quando ela aperta.",zone(658,141,.55,u(69,35,.46),{root:1})),
  c("E","Linha frouxa",52,14,0,0,"Pega uma rajada sobre um muro baixo, espalhando dobras afiadas de papel ao aterrissar.",vault(316,.34,36,141,u(56,29,.42),124)),
  c("R","Fita longa",98,83,.65,0,"Estende uma fita longa pelo campo. Causa dano mágico em cinco pulsos ao longo de 0,8 segundo.",beam(1170,164,.8,5,u(281,159,1.07)),lock)
 ]);
 add("eira","mid","rook","#a6e8ff","Vigia da geada",
 "Espalhe geada antes de arriscar um disparo longo. Alvos lentificados congelam no caminho da sua pena.",
 [11,524,454,55,24,30,.665,242,154],[
  c("Q","Pena de gelo",45,6.5,.28,.16,"Perfura uma linha de inimigos. Pilotos lentificados ficam enraizados por 0,85 segundo.",bolt(855,65,1680,u(85,40,.59),true,{freeze:.85})),
  c("W","Nevasca",66,11,.21,.17,"A neve atinge o chão após um breve atraso, lentificando os inimigos em 35% por 2 segundos.",zone(710,168,.4,u(72,33,.54),slow(.35,2))),
  c("E","Pulo na geada",48,13,0,0,"Pula sobre um vão estreito. Seu próximo ataque em até 4 segundos causa dano mágico adicional.",vault(279,.29,14,92,u(48,24,.4))),
  c("R","Frente fria",100,86,.86,0,"Envia uma única frente larga de gelo pela rota. Causa 20% a mais de dano a alvos lentificados.",{...beam(1500,156,.24,1,u(269,148,1)),slowBonus:.2},lock)
 ]);
 add("tarn","jungle","kiri","#f59c61","Corredora do cedro",
 "Cace pelos jardins. Use o rastro deixado por um golpe certeiro para recuperar sua guarda mais cedo.",
 [12,601,359,66,31,30,.75,121,174],[
  c("Q","Rastro vermelho",35,4.9,.13,.16,"Uma folha de cedro atinge o primeiro inimigo, lentificando-o em 24%. Acertar um Piloto reduz 3 segundos de Casca.",bolt(759,74,1570,d(99,44,.95),false,{...slow(.24,1),refund:"W",seconds:3})),
  c("W","Casca",43,12,0,0,"Protege-se com um escudo leve de casca. Move-se 27% mais rápido por até 2,4 segundos enquanto ele durar.",shield(72,27,.045,2.4,{haste:.27}),instant),
  c("E","Zigue-zague",42,9.7,0,0,"Salta um muro pequeno. Seu próximo ataque em até 4 segundos acerta um segundo golpe físico.",vault(335,.245,9,124,d(54,31,.58))),
  c("R","Queda da copa",78,65,0,0,"Salta sobre o terreno e prende os inimigos próximos com a aterrissagem. Atordoa por 0,8 segundo.",vault(518,.46,49,209,d(233,138,1.14),175,.8))
 ]);
 add("ibis","jungle","nix","#efcc81","Dançarina dos juncos",
 "Contorne a beira da luta e então cruze o vão. Uma aterrissagem certeira prepara seu golpe final em arco.",
 [12,589,348,66,30,29,.738,105,172],[
  c("Q","Arco ceifador",37,5.3,.18,.18,"Varre o chão à frente. Acertar um Piloto recupera 2 segundos de Deslize.",{...circle(112,139,d(96,43,.9)),refund:"E",seconds:2}),
  c("W","Manto de junco",46,12,0,0,"Ganha um escudo de 2,3 segundos e 32% de velocidade de movimento enquanto ele durar.",shield(72,29,.045,2.3,{haste:.32}),instant),
  c("E","Deslize",49,11,0,0,"Passa por um muro baixo e prende os inimigos próximos em juncos. Atordoa por 0,65 segundo.",vault(374,.31,23,151,d(70,32,.65),118,.65)),
  c("R","Maré cheia",82,72,.41,0,"Varre quatro correntes por um caminho curto e largo. Cada pulso causa até 33% a mais de dano conforme o alvo perde vida.",{...beam(408,198,.36,4,d(225,128,1.2)),missing:.33},lock)
 ]);
 add("fen","carry","pip","#ffd77a","Entregadora do pomar",
 "Conduza os rivais para uma rota estreita com frutas amargas e então derrube uma caixa pesada de colheita lá de cima.",
 [12,557,398,64,25,27,.767,322,151],[
  c("Q","Pedra saltitante",39,5.5,.19,.16,"Um caroço de fruta polido atinge o primeiro inimigo. Acertar um Piloto recupera 2,5 segundos de Passo lateral.",bolt(758,60,1540,d(94,42,.87),false,{refund:"E",seconds:2.5})),
  c("W","Casca amarga",49,10,.22,.16,"Espalha cascas escorregadias por um trecho do chão. Os inimigos atingidos perdem 40% da velocidade de movimento por 1,6 segundo.",zone(654,158,.37,u(78,38,.5),slow(.4,1.6))),
  c("E","Passo lateral",48,13,0,0,"Rola por um vão curto. Seu próximo ataque em até 4 segundos bate mais forte.",vault(257,.3,16,63,d(53,25,.57))),
  c("R","Entrega especial",95,75,.45,.18,"Derruba uma única caixa pesada a longa distância. Os inimigos embaixo sofrem dano físico e ficam atordoados por 0,85 segundo.",zone(987,211,.51,d(248,143,1.16),{stun:.85}),lock)
 ]);
 add("quin","carry","rook","#9becc9","Lapidadora de prismas",
 "Mantenha um trecho de campo aberto entre você e o alvo. Seus estilhaços de vidro ganham força com a distância.",
 [10,527,371,62,23,27,.747,326,153],[
  c("Q","Corte longo",43,6,.35,.2,"Dispara um estilhaço fino pela rota. Ele ganha até 35% de dano ao longo de 800 unidades de percurso.",bolt(980,52,1810,d(70,34,.82),true,{travel:.35})),
  c("W","Sílica",53,12,.23,.16,"Pó de vidro fica suspenso na luz. A primeira explosão lentifica em 27% por 1,4 segundo e revela os Pilotos por 3 segundos.",zone(790,164,.31,u(49,27,.35),{...slow(.27,1.4),reveal:3,linger:3})),
  c("E","Passo do espelho",46,14,0,0,"Refrata-se por cima de uma saliência. Seu próximo ataque em até 4 segundos causa dano físico adicional.",vault(266,.28,15,93,d(43,23,.44))),
  c("R","Linha de visão",100,82,.96,0,"Mira um único disparo longo. Ganha 25% de dano contra alvos a mais de 750 unidades de distância.",{...beam(2110,96,.205,1,d(266,140,1.28)),far:.25},lock)
 ]);
 add("muir","support","ossa","#97d1a4","Guardião da balsa",
 "Fique ao lado de um aliado. Abrir sua concha dá aos amigos próximos uma cura imediata, deixando você livre para avançar.",
 [17,685,383,61,37,35,.615,123,148],[
  c("Q","Amarração",41,7.2,.32,.22,"Varre um círculo à sua frente. Os inimigos atingidos ficam atordoados por 0,6 segundo.",circle(141,143,u(77,37,.49),.6)),
  c("W","Porto seguro",65,13,0,0,"Ergue um escudo por 2,8 segundos e cura os aliados próximos em 75–195 de vida. Você recebe 80% da cura.",shield(61,26,.057,2.8,{mend:l(75,30),reach:246}),instant),
  c("E","Onda de proa",51,12,0,0,"Avança pelo chão, atordoando os inimigos por meio segundo ao chegar.",vault(322,.37,4,0,d(61,28,.55),127,.5)),
  c("R","Quebra-mar",90,86,.7,.31,"Resiste a controles de grupo e envia uma onda. Os inimigos ao seu redor ficam atordoados por 1,4 segundo.",circle(0,259,u(183,112,.71),1.4),brace)
 ]);
 add("rue","support","luma","#ffac91","Cuidadora de esporos",
 "Cultive um abrigo para um aliado ferido. Acerte um esporo num rival para trazer a próxima florada mais cedo.",
 [11,548,454,54,26,31,.655,251,153],[
  c("Q","Bufa-de-lobo",40,6,.19,.18,"Um esporo flutuante atinge o primeiro inimigo. Acertar um Piloto recupera 2,5 segundos de Viveiro.",bolt(768,73,1380,u(84,41,.58),false,{refund:"W",seconds:2.5})),
  c("W","Viveiro",68,11.8,.27,.2,"Cura os aliados num pequeno trecho de musgo após um breve atraso. Você recebe 80% da cura.",zone(676,149,.23,u(108,41,.52),{heal:true,linger:.68})),
  c("E","Micélio",57,12,.29,.19,"Fios irrompem sob o seu alvo, causando dano mágico e lentificando os inimigos em 49% por 1,9 segundo.",zone(655,154,.39,u(77,34,.5),slow(.49,1.9))),
  c("R","Depois da chuva",109,94,.63,.3,"Restaura vida num círculo largo ao seu redor. Remove enraizamentos e lentidões de todos os curados.",{...circle(0,433,u(225,114,.76)),heal:true},lock)
 ]);
 // Third flight
 add("arlo","top","vesk","#ffc354","Relojoeiro",
 "Sincronize seus golpes com a duração do seu escudo. Feche a distância pouco antes de a carcaça quebrar.",
 [15,655,351,65,35,30,.65,120,152],[
  c("Q","Catraca",39,5.9,.2,.18,"Golpeia num arco de latão. Enquanto protegido, causa 32% a mais de dano.",{...circle(122,165,d(83,38,.92)),guardBonus:.32}),
  c("W","Mola mestra",58,13,0,0,"Dá corda num escudo por 2,4 segundos. Libera uma rajada de engrenagens quando ele termina.",shield(71,32,.08,2.4,{burst:{radius:185,damage:u(56,28,.26)}}),instant),
  c("E","Corda demais",49,11,0,0,"Salta sobre uma saliência e atordoa os inimigos próximos por 0,44 segundo.",vault(362,.33,24,126,d(57,29,.54),129,.44)),
  c("R","Badalada das doze",90,84,.59,.3,"Firma-se e então atordoa os inimigos ao redor por 1,1 segundo. Causa até 30% a mais de dano contra alvos feridos.",{...circle(0,246,d(237,135,1.03),1.1),missing:.3},brace)
 ]);
 add("nera","top","orro","#a9deec","Carneiro glacial",
 "Junte os rivais, avance pela neve e prenda os retardatários sob o gelo.",
 [16,651,369,60,34,34,.632,137,150],[
  c("Q","Rastro de geada",42,6.4,.23,.17,"Uma crista de gelo corta a rota. Acertar um Piloto reduz 2 segundos de Caminhada.",bolt(585,79,1570,u(82,39,.6),true,{refund:"E",seconds:2})),
  c("W","Fenda glacial",59,12,.23,.19,"A neve desaba para dentro, puxando os inimigos um terço do caminho e lentificando-os em 30% por 2 segundos.",zone(526,153,.48,u(66,34,.48),{draw:.34,...slow(.3,2)})),
  c("E","Caminhada",50,12.8,0,0,"Sobe uma crista e atordoa os inimigos ao aterrissar por 0,45 segundo.",vault(303,.39,24,112,u(58,29,.43),127,.45)),
  c("R","Solo congelado",95,81,.52,.29,"Firma-se e estilhaça o gelo à frente. Atordoa por 0,8 segundo e causa 28% a mais de dano a alvos lentificados.",{...circle(133,225,u(221,127,.86),.8),slowBonus:.28},brace)
 ]);
 add("lyra","mid","vela","#de99ff","Musicista de vidro",
 "Toque uma nota grave para lentificar um grupo. Pegue-os com uma segunda nota antes que o eco suma.",
 [11,535,450,54,24,30,.67,238,155],[
  c("Q","Ressonância",42,5.7,.18,.16,"Uma nota clara atravessa os inimigos e causa 24% a mais de dano a alvos lentificados.",bolt(803,59,1600,u(77,36,.56),true,{slowBonus:.24})),
  c("W","Som grave",56,10.6,.24,.15,"Um acorde grave lentifica os inimigos em 38% por 2,2 segundos.",zone(688,161,.36,u(71,35,.51),slow(.38,2.2))),
  c("E","Glissando",53,14,0,0,"Desliza sobre um muro, atordoando os inimigos próximos por 0,4 segundo ao aterrissar.",vault(311,.35,22,125,u(51,24,.39),114,.4)),
  c("R","Onda estacionária",102,81,.57,0,"Sustenta um acorde por seis pulsos. Cada pulso causa 20% a mais de dano a alvos lentificados.",{...beam(1075,178,.9,6,u(260,150,1)),slowBonus:.2},lock)
 ]);
 add("elio","mid","rook","#ffae61","Guardiã do sol",
 "Ilumine o mato. Mire um disparo distante ou derrube uma explosão de luz do dia sobre um inimigo preso.",
 [11,533,446,54,25,30,.66,235,155],[
  c("Q","Primeiro raio",45,6.2,.24,.17,"Atravessa a rota como uma lança, revelando os Pilotos por 2,5 segundos. Ganha até 22% de dano ao longo de 800 unidades.",bolt(883,57,1690,u(75,36,.54),true,{reveal:2.5,travel:.22})),
  c("W","Sombra longa",61,11.8,.23,.18,"Prende os Pilotos inimigos às suas sombras por 1,1 segundo após um atraso.",zone(690,140,.55,u(68,32,.5),{root:1.1})),
  c("E","Mancha solar",47,13,0,0,"Salta um vão. Seu próximo ataque em até 4 segundos causa dano mágico extra.",vault(275,.26,14,92,u(55,26,.43))),
  c("R","Meio-dia",102,85,.51,.25,"Invoca uma coluna de luz. Causa 22% a mais de dano além de 750 unidades.",zone(1200,192,.55,u(268,143,1.02),{far:.22}),lock)
 ]);
 add("kest","jungle","kiri","#a9ed75","Lebre da colina",
 "Espreite as bordas do mato. Marque um rival para mantê-lo à vista enquanto você cruza um muro.",
 [12,601,364,66,31,30,.753,126,174],[
  c("Q","Marcador de trilha",36,5,.16,.14,"Marca o primeiro inimigo. Revela os Pilotos por 3 segundos e lentifica o alvo em 33% por 1,6 segundo.",bolt(740,67,1550,d(101,44,.96),false,{reveal:3,...slow(.33,1.6)})),
  c("W","Vento a favor",46,12,0,0,"Ergue um escudo por 2,2 segundos e move-se 31% mais rápido enquanto ele durar.",shield(77,28,.045,2.2,{haste:.31}),instant),
  c("E","Troca de trilha",43,10,0,0,"Pula um muro baixo. Seu próximo ataque em até 4 segundos causa dano adicional.",vault(362,.275,17,131,d(60,29,.6))),
  c("R","Canivete",82,68,0,0,"Salta para dentro de um grupo e atordoa por 0,83 segundo. Inimigos lentificados recebem 25% a mais de dano.",{...vault(505,.42,44,195,d(225,133,1.1),182,.83),slowBonus:.25})
 ]);
 add("zuri","jungle","nix","#c78aff","Lince do crepúsculo",
 "Ataque da cobertura. Guarde seu escudo para a varredura final ou gaste-o para perseguir.",
 [12,581,355,64,30,30,.728,108,168],[
  c("Q","Pata de veludo",37,5.1,.16,.16,"Uma varredura rápida à frente. Causa até 32% a mais de dano conforme os inimigos perdem vida.",{...circle(118,138,d(84,37,.82)),missing:.32}),
  c("W","Espreitar",46,12,0,0,"Ganha um escudo por 2,6 segundos. Move-se 25% mais rápido enquanto ele durar.",shield(73,28,.049,2.6,{haste:.25}),instant),
  c("E","Emboscada",48,11,0,0,"Salta por cima de um muro. Atordoa por 0,6 segundo ao aterrissar.",vault(377,.3,24,137,d(65,31,.61),116,.6)),
  c("R","Coro noturno",85,73,.34,0,"Arranha o chão três vezes numa linha larga. Enquanto protegido, cada golpe causa 27% a mais de dano.",{...beam(429,178,.39,3,d(222,126,1.13)),guardBonus:.27},lock)
 ]);
 add("coda","carry","pip","#ff9265","Tamborileiro de rua",
 "Desfaça uma formação com uma batida rolante. Acerte um golpe para trazer o próximo rulo mais cedo.",
 [12,546,387,63,25,27,.759,317,152],[
  c("Q","Contratempo",40,5.7,.17,.16,"Atinge o primeiro inimigo com uma batida seca. Acertar um Piloto reduz 3 segundos de Rulo.",bolt(786,62,1610,d(94,43,.91),false,{refund:"W",seconds:3})),
  c("W","Rulo",53,12,.21,.17,"Uma batida rolante explode após um atraso, enraizando os Pilotos inimigos por 0,8 segundo.",zone(673,142,.5,u(67,34,.46),{root:.8})),
  c("E","Giro de chute",45,13,0,0,"Quica por cima de um vão. Seu próximo ataque em até 4 segundos bate mais forte.",vault(266,.29,17,76,d(52,24,.52))),
  c("R","Tempo forte",90,78,.39,.22,"Derruba uma batida pesada sobre uma multidão distante. Causa até 36% de dano extra a inimigos feridos.",zone(1037,219,.5,d(240,139,1.14),{missing:.36}),lock)
 ]);
 add("wynn","carry","rook","#8bd9ff","Falcoeira da ventania",
 "Observe da retaguarda. Pegue um rival num vento cruzado para mantê-lo na sua mira.",
 [10,532,386,63,24,27,.748,328,153],[
  c("Q","Pena de voo",44,6.3,.29,.21,"Perfura uma linha de inimigos, enraizando Pilotos lentificados por 0,7 segundo.",bolt(913,55,1750,d(76,36,.85),true,{freeze:.7})),
  c("W","Vento cruzado",52,11,.21,.15,"Uma rajada varre um círculo, lentificando em 32% por 1,8 segundo.",zone(754,172,.38,u(57,28,.38),slow(.32,1.8))),
  c("E","Esteira de vento",47,14,0,0,"Cavalga o vento por cima de uma saliência. Fortalece seu próximo ataque em até 4 segundos.",vault(278,.29,18,91,d(44,23,.45))),
  c("R","Caçada no céu",99,80,.88,0,"Envia duas ondas por um caminho longo. Inimigos lentificados recebem 26% de dano extra.",{...beam(1800,114,.39,2,d(257,141,1.23)),slowBonus:.26},lock)
 ]);
 add("paz","support","ossa","#bdef86","Copeira do chá",
 "Leve uma chaleira para a frente. Sirva seus aliados e mantenha os rivais longe da mesa.",
 [17,649,389,59,35,34,.621,120,147],[
  c("Q","Nuvem de vapor",43,7,.26,.19,"O vapor passa pelos inimigos, lentificando-os em 31% por 1,45 segundo.",bolt(477,92,1230,u(72,34,.46),true,slow(.31,1.45))),
  c("W","Segunda infusão",66,13.6,0,0,"Protege você por 2,6 segundos. Cura os aliados próximos em 75–183 de vida e você em 80% disso.",shield(61,25,.061,2.6,{mend:l(75,27),reach:247}),instant),
  c("E","Dose curta",50,12,0,0,"Desliza para a frente, atordoando os inimigos próximos por 0,55 segundo.",vault(311,.34,4,0,d(54,27,.51),130,.55)),
  c("R","Fervura",92,87,.65,.29,"Firma-se e então atordoa os inimigos à frente por 1,12 segundo. Causa 30% a mais de dano a inimigos lentificados.",{...circle(104,246,u(177,103,.68),1.12),slowBonus:.3},brace)
 ]);
 add("tess","support","luma","#fff078","Guia dos vaga-lumes",
 "Ilumine um caminho pela escuridão. Pegue um rival no brilho da lanterna para escapar com seu time.",
 [11,552,470,54,27,31,.66,261,155],[
  c("Q","Inseto-farol",39,6.2,.17,.16,"Um vaga-lume atinge o primeiro inimigo, revelando os Pilotos por 3 segundos e lentificando em 25% por 1,4 segundo.",bolt(797,66,1430,u(78,38,.55),false,{reveal:3,...slow(.25,1.4)})),
  c("W","Luz de lanterna",65,11.1,.27,.18,"Após um atraso, cura os aliados num círculo. Você recebe 80% da cura.",zone(728,165,.32,u(106,40,.49),{heal:true,linger:.61})),
  c("E","Rede de luz",60,12.8,.25,.18,"Uma teia de luz se aperta após um atraso, enraizando os Pilotos inimigos por 1,05 segundo.",zone(671,153,.46,u(65,31,.46),{root:1.05})),
  c("R","Enxame estelar",109,96,.62,.3,"Reúne vaga-lumes para curar os aliados próximos e remover enraizamentos e lentidões.",{...circle(0,464,u(210,110,.74)),heal:true},lock)
 ]);

 // The touring roster. Each score specifies reach, a hit perk, utility,
 // traversal and finisher independently of the skeleton chosen for animation.
 const cast=[
  ["Mako","Capitão do quebra-mar","shark 198 anchor","asbjf","Corte de quilha/Doca seca/Quebra de onda/Onda traiçoeira","Clube Quebra-mar/Marlim-azul","Costa salgada","#6ecef7","Enfrente a onda de frente. Lentifique a linha de frente com Corte de quilha, depois salte para trás dela e atordoe a retaguarda."],
  ["Della","Mergulhadora de pérolas","bun 168 shell","pwplo","Linha de pérolas/Corrente de retorno/Mergulho livre/Ostra negra","Vidro-do-mar/Sala das Pérolas","Costa salgada","#6ef7dc","Arraste uma multidão na sua esteira. Uma Linha de pérolas bem mirada traz o próximo puxão mais cedo."],
  ["Olan","Faroleiro","beard 34 sun","prsrb","Pavio da lamparina/Banco de névoa/Vigia curta/Primeira luz","Deck do Sol/Teatro do Farol","Costa salgada","#f7bc6e","Varra a névoa com Pavio da lamparina. Aponte o feixe do farol para tudo o que a luz revelar."],
  ["Cilla","Escultora de recifes","coral 326 coral","zxswt","Florada do recife/Concha/Anêmona/Recife vivo","Lagoa Rosa/Revista Coral","Costa salgada","#f76ebc","Molde o recife ao redor dos pés deles. Sua primeira explosão bate mais forte se a corrente os tiver lentificado."],
  ["Corvin","Mensageiro águia-pesqueira","hawk 211 wing","sedvj","Anzol/Vento salgado/Mergulho rasante/Pescaria do dia","Hidroavião/Clube Peregrino","Costa salgada","#6eb0f7","Voe pelo caminho curto sobre um muro. Acerte um Piloto com Anzol para reduzir o tempo da viagem de volta."],
  ["Veya","Fantasma do porto","veil 180 moon","ambjx","Lamento/Névoa marinha/Passo afogado/Última balsa","Depois do Expediente/Suíte Fantasma","Costa salgada","#6ef7f7","Assombre as docas atrás de um escudo. Tanto sua varredura quanto seu último golpe punem quem está com pouca vida."],
  ["Joelle","Cartógrafa das marés","cap 24 compass","strvz","Sondagem/Mesa de cartas/Amura a bombordo/Além do baixio","Mapa da Marina/Atlas de Seda","Costa salgada","#f7a56e","Meça a distância antes de disparar. Prenda um alvo, salte para longe e então deixe a Sondagem viajar."],
  ["Nomi","Peixe-voador","fin 188 fin","pfslb","Lâmina de barbatana/Borrifo alto/Rota de planeio/Horizonte do mar","Corredor das Ondas/Luzes da Lagoa","Costa salgada","#6ee5f7","Deslize sobre a água para lentificar uma multidão. Passe a Lâmina de barbatana por eles antes que se recuperem."],
  ["Balto","Carregador da ilha","bear 39 barrel","asmdo","Empurrão na doca/Barril cheio/Deslize de carga/Todos a bordo","Carregador da Piscina/Cordão de Veludo","Costa salgada","#f7c76e","Coloque-se entre o inimigo e sua tripulação. Barril cheio compartilha uma cura enquanto você segura a linha."],
  ["Ione","Astrônoma das marés","sweep 248 star","pwhsh","Nascer da lua/Tábua de marés/Maré morta/Mar celestial","Spa Astral/Maré da Meia-noite","Costa salgada","#806ef7","Leia a maré da última fileira. Cure primeiro, depois mire um disparo através de vários Pilotos."],
  ["Fennel","Operador de agulhas","ram 12 mallet","abbdj","Lastro/Cabine de sinais/Deslize no trilho/Troca de via","Passeio de Trem/Linha Expressa","Ferrovia alpina","#f7896e","A agulha fecha rápido. Deslize para o vão, golpeie enquanto protegido e salte para longe do perigo."],
  ["Maud","Pastora do cume","wool 202 bell","asplf","Tosquia/Chamado da pastora/Salto do rebanho/Vale branco","Pousada das Nuvens/Alta Sociedade","Ferrovia alpina","#6ec5f7","Conduza os retardatários para um grupo apertado. Aterrisse logo à frente deles para cortar a fuga."],
  ["Silvio","Maestro de metais","cap 45 wheel","pervb","Furador/Sinal vermelho/Baldeação/Serviço direto","Terminal Central/Vagão Real","Ferrovia alpina","#f7d56e","Dê o ritmo com Sinal vermelho. Cada Piloto atingido por Furador traz seu próximo salto mais cedo."],
  ["Yuki","Calígrafa da neve","braid 211 scroll","pfswz","Pincel fino/Tinta de neve/Escrita silenciosa/Pincelada final","Banho de Gelo/Escrita da Geada","Ferrovia alpina","#6eb0f7","Trace uma pincelada lenta na neve e então passe por ela de novo com Pincel fino para prender os Pilotos no lugar."],
  ["Orin","Marta-do-pinheiro","marten 22 axe","pmblx","Lasca de casca/Esconderijo/Queda de agulhas/Queda do pinheiro","Piquenique na Trilha/Clube Âmbar","Ferrovia alpina","#f7a06e","Salte dos pinheiros para lentificar sua presa. Guarde os dois golpes finais para alvos feridos."],
  ["Tilda","Mecânica de cabos","braid 347 gear","awdjf","Corte de fio/Tensão/Giro de gancho/Vagão desgovernado","Equipe da Tirolesa/Sala do Céu","Ferrovia alpina","#f76e8b","Persiga uma linha rompida em alta velocidade. Ataque com Corte de fio enquanto seu escudo de pressa estiver em recarga."],
  ["Bex","Topógrafa do penhasco","goggle 50 prism","pspvb","Pino de levantamento/Fio de prumo/Caminhada na crista/Rumo verdadeiro","Rota Panorâmica/Corte Geométrico","Ferrovia alpina","#f7e06e","Mire ao longo da beira de um penhasco. Puxe os rivais para perto e então dispare um único tiro através do grupo."],
  ["Halden","Pescador do gelo","beard 190 fish","stalt","Isca fria/Gelo fino/Caixa de tralha/Inverno profundo","Passe do Lago/Pescaria Sortuda","Ferrovia alpina","#6ee0f7","Pesque da margem distante. Pegue um Piloto em Gelo fino e deixe sua linha correr o máximo que puder."],
  ["Edda","Sineiro","hood 252 bell","pwmdf","Nota da capela/Carrilhão da tarde/Sino grave/Grande badalada","Hora de Acordar/Ouro da Catedral","Ferrovia alpina","#896ef7","Toque o sino de um resgate. Use Carrilhão da tarde, atravesse os atacantes e antecipe sua próxima cura."],
  ["Juna","Médica da montanha","hare 4 cross","swhwa","Sinalizador vermelho/Kit de campo/Rede de resgate/Contagem","Primeiros Socorros/Cruz de Prata","Ferrovia alpina","#f7776e","Corra contra a avalanche. Segure os inimigos no lugar enquanto se aproxima para uma limpeza rápida em grupo."],
  ["Russo","Produtor de cidra","boar 27 mallet","awblo","Maçã silvestre/Prensagem forte/Queda de barril/Esmagamento do pomar","Bar da Maçã/Alambique de Cobre","Pomar","#f7ac6e","Acumule pressão e então salte para dentro de uma multidão pouco antes de seu escudo explodir."],
  ["Alba","Jardineira de peras","blossom 92 fruit","pspjj","Fatia de pera/Espaldeira/Queda de frutas/Galho pesado","Sombrinha de Pera/Ouro do Pomar","Pomar","#aef76e","Curve uma linha de inimigos para dentro. Alterne suas duas aterrissagens para manter o grupo desequilibrado."],
  ["Indra","Leitora do tempo","waves 225 storm","pxswb","Agulha de chuva/Garoa/Nuvem de trovoada/Abertura nas nuvens","Spa da Chuva/Vidro da Tempestade","Aeródromo","#6e90f7","Espere o ar ficar pesado. Agulha de chuva causa dano extra a quem estiver pego na sua lentidão."],
  ["Harlow","Corretora de mel","curls 46 honey","zrswb","Selo de cera/Mel grosso/Muro de favo/Caminho dourado","Favo de Mel/Grande Abelha","Pomar","#f7d76e","Marque um rival com Selo de cera. Mantenha-o à vista tempo suficiente para acertar a armadilha retardada."],
  ["Lark","Ás da aviação","Ás da aviação","ssdlj","Corte de asa/Parafuso/Tonel/Looping","Parapente/Baronesa Vermelha","Aeródromo","#f7876e","Acerte o corredor da frente com um disparo lentificador, depois venha baixo e salte de novo para atordoar."],
  ["Rin","Batedora dedaleira","fox 302 flower","ahdvt","Mordida de néctar/Cobertura astuta/Salto na trilha/Estação roxa","Nado no Jardim/Ato da Orquídea","Pomar","#f76ef3","Plane sobre um muro e acerte um Piloto para recuperar vida. Mantenha seu feixe curto alinhado."],
  ["Peaches","Colhedora de damascos","wrap 26 fruit","pwsjz","Arremesso de caroço/Suco grudento/Pulo no galho/Queda da cesta","Banca de Frutas/Damasco Real","Pomar","#f7a96e","Espalhe um campo de lentidão pela rota. Cada Piloto atravessado traz o próximo campo mais cedo."],
  ["Glen","Guardião das vinhas","vine 131 leaf","sfsvb","Tiro de caule/Nó de vinha/Videira/Fileira reta","Terraço Verde/Reserva Vintage","Pomar","#6ef787","Prepare as vinhas antes de disparar. Um Piloto lentificado atingido por Tiro de caule fica enraizado."],
  ["Odo","Fazendeiro texugo","badger 13 kettle","aemjo","Varredura de terra/Caldo quente/Torrão de raízes/Revolver a terra","Brunch de Fim de Semana/Guardião da Adega","Pomar","#f78b6e","Cuide da linha de frente. Pule para dentro para atordoar, cure seus vizinhos e varra para uma fuga mais rápida."],
  ["Zinnia","Coletora de sementes","bud 145 seed","phhsh","Sopro de sementes/Canteiro/Anel de espinhos/Jardim aberto","Festa no Jardim/Sala da Florada","Pomar","#6ef7a7","Plante um trecho de cura sob o grupo. Uma linha de Pilotos inimigos pode recarregar sua própria vida."],
  ["Jettie","Capataz do hangar","goggle 25 wrench","abdvf","Torque/Luvas de trabalho/Reparo rápido/Rotação completa","Equipe da Pista/Pistão Cromado","Aeródromo","#f7a76e","Sele as portas do hangar. Deslize pela rota e aplique uma varredura protegida antes da invasão."],
  ["Kara","Piloto de testes","helmet 196 wing","pwsjo","Aerofólio/Esteira do jato/Pouso/Queda de pressão","Piscina do Céu/Show Aéreo","Aeródromo","#6ed3f7","Teste os freios numa multidão. Aplique um atordoamento, lentifique a retirada deles e atravesse a linha para lentificá-los de novo mais cedo."],
  ["Kirra","Artista de vitral","crown 290 prism","ptpvb","Linha de chumbo/Rosácea/Refração/Espectro","Spa Prisma/Estrela Prismática","Fundição","#e06ef7","Encontre um ângulo longo através do vidro. Puxe os alvos para uma mesma linha e dispare de longe."],
  ["Tobin","Projetista de dirigíveis","sweep 34 wheel","zerlt","Asa de latão/Cabos de amarração/Decolagem/Canção da hélice","Iate Aéreo/Dirigível Dourado","Aeródromo","#f7bc6e","Arme uma armadilha sob o dirigível. Salte para longe e acerte Asa de latão para encurtar a espera por outro salto."],
  ["Kody","Escaladora de liga","horn 171 hook","pedvj","Fio de aço/Pegada temperada/Gancho rápido/Saliência","Sino de Mergulho/Esmeralda Dura","Fundição","#6ef7e3","Escale direto por cima da cobertura. Acerte um ataque fortalecido e atravesse um Piloto para recarregar seu salto."],
  ["Orla","Planadora noturna","bat 269 moon","aebvx","Asa dobrada/Copa escura/Curva inclinada/Descida final","Planeio do Pôr do Sol/Voo Noturno","Aeródromo","#b06ef7","Plane até a distância de ataque, atinja um grupo com Asa dobrada e guarde o feixe para a retirada deles."],
  ["Basil","Vigia","Vigia","ptrvz","Telêmetro/Sinalizadores/Terreno alto/Zona de queda","Mirante/Lounge do Céu","Aeródromo","#97f76e","Observe a aproximação mais longa. Enraíze um corredor e salte para trás para abrir um disparo mais longo."],
  ["Cato","Fiandeira de cobre","curls 22 coil","ptrlb","Fio enrolado/Solda/Passo de mola/Fieira","Deslize de Cobre/Fio Vivo","Fundição","#f7a06e","Gire uma linha pela rota. Lentificar inimigos ao aterrissar dá tempo para mirar o feixe."],
  ["Garth","Engenheiro de balões","beard 18 balloon","pmmdo","Rebite/Ar quente/Saco de areia/Pouso duro","Passeio de Balão/Circo","Aeródromo","#f7976e","Mantenha a equipe unida num pouso difícil. Proteja, cure e deslize contra quem estiver perseguindo."],
  ["Neve","Enfermeira do vento a favor","bun 174 wing","pehwa","Toque de pluma/Segundo fôlego/Ar parado/Pouso suave","Cruzeiro Cobalto/Primeira Classe","Aeródromo","#6ef7ea","Pegue um aliado em queda com uma limpeza rápida. Disparos através de Pilotos encurtam a espera pela sua armadilha."],
  ["Dirk","Fundidor de ferro","golem 24 hammer","abblf","Cravo/Porta da fornalha/Salto de fundição/Chão derretido","Sauna/Latão Pesado","Fundição","#f7a56e","Despeje o primeiro golpe no seu escudo. Golpeie antes que esfrie e salte para o próximo grupo."],
  ["Enid","Ferreira de porcelana","mask 199 mask","zrpdo","Esmalte/Moldagem/Passo do forno/Craquelê","Argila Branca/Máscara de Marfim","Fundição","#6eccf7","Marque a linha de falha com Esmalte. Puxe os inimigos para perto e deslize para dentro da fratura."],
  ["Bijou","Perfumista","Perfumista","zerwb","Bergamota/Nuvem de jasmim/Nota de coração/Perfume duradouro","Água de Rosas/Perfume de Seda","Mercado noturno","#f76ed5","Sobreponha duas armadilhas como notas de um perfume. Uma explosão sob vários Pilotos recupera tempo de Nota de coração."],
  ["Romi","Pintor de carvão","wrap 12 ember","smrlz","Marca de carvão/Pó negro/Dança das cinzas/Mural ardente","Máscara de Carvão/Opala Negra","Fundição","#f7896e","Esboce um limite com Pó negro. Salte por cima da linha e finalize um alvo ferido com Marca de carvão."],
  ["Kian","Acrobata de rua","crest 169 staff","swdjf","Bastão de equilíbrio/Seda de segurança/Salto de mãos/Salto espacate","Show de Respingos/Picadeiro","Mercado noturno","#6ef7de","Leve a velocidade do seu escudo para um salto. Um golpe certeiro num Piloto traz o próximo escudo mais cedo."],
  ["Dax","Limpador de chaminés","cap 215 brush","asbjx","Leque de cerdas/Nuvem de fuligem/Pulo na chaminé/Última brasa","Começo Limpo/Ato da Cartola","Fundição","#6ea7f7","Caia sobre um grupo pouco antes de seu escudo explodir. Varra os sobreviventes e finalize com Última brasa."],
  ["Yara","Avaliadora de cristais","goggle 168 jewel","zmsvt","Lasca de pedra/Detecção de falhas/Olhar de perto/Tempestade de facetas","Água-marinha/Grande Avaliação","Fundição","#6ef7dc","Espere uma rachadura aparecer. Lentifique o grupo e mire sua explosão retardada no rival mais fraco."],
  ["Anki","Tecelã de seda","bun 169 spool","pxslb","Ponta de seda/Brocado/Passo do tear/Trama longa","Cobertura de Seda/Noite de Damasco","Mercado noturno","#6ef7de","Pegue um corredor na seda antes de passar Ponta de seda por ele. Tanto seu campo quanto sua aterrissagem lentificam."],
  ["Bora","Gigante da lareira","golem 16 ember","asmjo","Pá de carvão/Calor guardado/Balde de carvão/Lareira rugindo","Pedras Quentes/Grande Lareira","Fundição","#f7926e","Mantenha a lareira atrás de você. Seu escudo cura os aliados próximos enquanto você pula para bloquear a perseguição."],
  ["Meli","Restauradora de esmalte","bob 216 vase","srhsa","Pó fino/Camada de reparo/Esmalte azul/Como novo","Piscina de Cerâmica/Sala de Delft","Fundição","#6ea5f7","Encontre a primeira rachadura numa retirada. Marque um Piloto e lentifique o resto enquanto seus aliados se recuperam."],
  ["Hoban","Importador de chá","beard 101 kettle","aebdf","Tijolo de chá/Bule de barro/Empurrão de carrinho/Tempo de infusão","Gelo de Menta/Blend Privado","Mercado noturno","#99f76e","Traga a carga. Deslize para dentro de uma multidão, proteja-se do impacto e varra para encurtar a volta."],
  ["Dara","Mercadora de especiarias","wrap 17 pepper","psslj","Pimenta-do-reino/Névoa de páprica/Salteado na wok/Fritura rápida","Pimenta e Limão/Chef Escarlate","Mercado noturno","#f7956e","Espalhe especiarias pela rota. Espaçe três lentidões para que a perseguição dure o máximo possível."],
  ["Mira","Caçadora de cometas","pony 345 comet","prsvt","Cauda de cometa/Vento solar/Órbita de estilingue/Luz de retorno","Deslize do Cometa/Caçador de Estrelas","Observatório","#f76e90","Avise um cometa com Cauda de cometa. Lentifique o caminho dele, salte para um ângulo melhor e siga com um fluxo de luz."],
  ["Tao","Fabricante de lanternas de papel","knot 7 lantern","phplt","Faísca do pavio/Redemoinho de papel/Subida da lanterna/Rio vermelho","Nado das Lanternas/Luzes do Dragão","Mercado noturno","#f77e6e","Puxe uma multidão para a luz da lanterna. Um disparo através de vários Pilotos restaura vida por cada um."],
  ["Rigel","Guia de satélites","helm 161 satellite","seblj","Chave orbital/Casco gravitacional/Salto atmosférico/Reentrada","Órbita Alta/Clube Orbital","Observatório","#6ef7cc","Pule entre órbitas. Marque um Piloto após aterrissar para reduzir a espera pelo seu próximo salto."],
  ["Nessa","Gata de beco","cat 269 fish","ambvt","Garra rápida/Casaco de veludo/Pulo no telhado/Sete vidas","Gata da Piscina/Passe dos Bastidores","Mercado noturno","#b06ef7","Mantenha uma saída do beco. Salte para atacar uma vez e pegue um rival ferido com sua varredura."],
  ["Koji","Vendedor de fogos de artifício","spike 353 rocket","ssrvz","Papel relâmpago/Pavio giratório/Risco de fósforo/Bomba peônia","Noite de Estrelinhas/Bombinha","Mercado noturno","#f76e7e","Acenda primeiro o pavio lento. Enraíze um Piloto e solte o último fogo de artifício onde ele estiver."],
  ["Blythe","Analista de espectro","mask 196 prism","sfslt","Pino de fótons/Trava de fase/Salto de fase/Luz visível","Espectro da Piscina/Lounge Laser","Observatório","#6ed3f7","Divida o espectro sobre um grupo. Lentifique-os ao aterrissar e pegue o primeiro Piloto com Pino de fótons."],
  ["Bram","Cozinheiro de ostras","boar 206 pan","pwmjf","Frigideira quente/Caldo de conchas/Arremesso de ostras/Casa cheia","Bar de Ostras/Clube do Jantar","Mercado noturno","#6ebcf7","Quebre uma formação com um salto. Cure sua equipe e atravesse a linha para renovar sua guarda mais cedo."],
  ["Mara","Vendedora de frutas","braid 328 citrus","pehsh","Gomo de limão/Tigela cítrica/Trecho azedo/Banquete do mercado","Suco Fresco/Toranja Rosa","Mercado noturno","#f76eb7","Monte uma barraca atrás da linha de frente. Lentifique a aproximação e atire através da multidão para fazer isso de novo."],
  ["Tycho","Movedor de planetas","helmet 219 planet","abbjo","Planeta menor/Estratosfera/Poço gravitacional/Queda orbital","Planetário/Gigante Azul","Observatório","#6e9ef7","Coloque seu escudo em órbita, pule para o centro e golpeie antes que a casca se quebre."],
  ["Ursa","Urso do norte","bear 236 star","aspdf","Pata polar/Grande Ursa/Rastro estelar/Coroa do norte","Mergulho Polar/Estrela do Norte","Observatório","#6e77f7","Puxe um bando para perto. Deslize pelo caminho dele e sincronize seu atordoamento frontal para cobrir uma retirada."],
  ["Sonnet","Cantora de ópera","plume 274 note","pxslt","Harmônico/Registro grave/Salto de soprano/Salão ressonante","Serenata da Piscina/Grande Ária","Teatro","#bc6ef7","Comece numa nota grave. Tanto sua aterrissagem quanto seu campo preparam um disparo inicial mais forte."],
  ["Niles","Guardião do astrolábio","crown 41 astrolabe","stpwb","Paralaxe/Alinhamento/Nó sideral/Zênite","Relógio de Sol/Salão Solar","Observatório","#f7cc6e","Alinhe as estrelas à distância. Puxe os rivais para um só ponto, prenda-os e dispare pela linha."],
  ["Kit","Artista da corda bamba","cat 166 rope","psdvj","Fio esticado/Sapatilhas macias/Estilingue/Sem rede","Corda Alta/Trapézio","Teatro","#6ef7d7","Saia da corda com um disparo lentificador. Guarde seu salto longo para o momento em que a multidão se juntar."],
  ["Rhoda","Dançarina do eclipse","veil 266 moon","ahdjx","Gume da sombra/Penumbra/Salto lunar/Totalidade","Praia do Crescente/Palácio da Lua","Observatório","#a96ef7","Cruze a rota sob a proteção do seu escudo. Recupere vida de perto e finalize ao longo de uma linha curta."],
  ["Nico","Malabarista","Malabarista","swalz","Arremesso de clave/Três bolas/Salto mortal para trás/Grande pegada","Malabarista da Praia/Royal Flush","Teatro","#f7a26e","Mantenha um Piloto sendo jogado entre duas explosões retardadas. Acerte-o com Arremesso de clave para começar o próximo ato mais cedo."],
  ["Mae","Operadora de holofote","bob 53 lantern","ptsvb","Holofote seguidor/Luzes da ribalta/Blecaute/Farol alto","Lâmpada Solar/Holofote Dourado","Teatro","#f7e76e","Aponte o holofote para um corredor distante. Lentifique a aproximação e salte para trás antes de disparar."],
  ["Castor","Técnico solar","goggle 37 sun","aemdf","Pincel solar/Placa coletora/Virada do dia/Erupção solar","Protetor Solar/Cassino Sol","Observatório","#f7c36e","Entre no clarão para proteger um aliado. Uma varredura através de vários Pilotos acelera seu próximo deslize."],
  ["Elara","Guia da aurora","waves 155 veil","pwhwa","Fita polar/Cortina verde/Campo magnético/Oval da aurora","Spa do Norte/Miragem Verde","Observatório","#6ef7be","Reúna os aliados sob a aurora. Cure cedo, atravesse a linha inimiga e guarde a limpeza para enraizamentos."],
  ["Marlo","Carpinteiro de palco","beard 34 hammer","awbjo","Gancho de palco/Parede falsa/Alçapão/Troca de cenário","Calçadão/Diretor de Palco","Teatro","#f7bc6e","Prepare o palco para uma explosão de escudo. Salte para dentro de uma multidão e golpeie para preparar a próxima."],
  ["Vera","Marionetista","Marionetista","zsprf","Corte de fio/Puxão de fio/Nó de armadilha/Queda da cortina","Cabana de Brinquedo/Cortina Vermelha","Teatro","#f76e97","Mova um grupo em dois puxões. Lentifique-os entre as batidas e atordoe a linha quando ela se juntar."],
  ["Zoya","Criadora de miragens","horn 291 prism","serwz","Raio falso/Tremor de calor/Espelho de areia/Sóis gêmeos","Piscina Cintilante/Visão Dupla","Caravana do deserto","#e36ef7","Prenda um Piloto na miragem, arme uma segunda armadilha à frente dele e invoque o céu."],
  ["Vale","Titereiro das sombras","hood 231 fan","zmrwb","Silhueta/Teste de tela/Dobra de sombra/Show de lanternas","Lounge das Sombras/Prestidigitação","Teatro","#6e82f7","Mantenha a sombra parada com uma de duas armadilhas. Guarde sua explosão para um grupo ferido."],
  ["Raff","Deslizador das dunas","fox 34 fan","ahblj","Mordida de areia/Casaco de poeira/Corrida na duna/Morro à deriva","Buggy das Dunas/Raposa da Areia","Caravana do deserto","#f7bc6e","Deslize por uma duna e lentifique todos ao aterrissar. Varra os Pilotos para recuperar vida."],
  ["Sabine","Dançarina das espadas","ponytail 7 ribbon","ambjf","Meia-volta/Guarda de fita/Giro de calcanhar/Final vermelho","Mergulho da Fita/Dançarina de Veludo","Teatro","#f77e6e","Enfrente uma investida com um salto. Deixe seu escudo explodir e então varra a linha de frente ferida."],
  ["Dune","Guia da caravana","wrap 25 compass","pesvz","Pedra-guia/Areia movediça/Atalho/Queda da caravana","Tour do Deserto/Rota Vermelha","Caravana do deserto","#f7a76e","Conduza a caravana para longe do perigo. Salte para longe, lentifique a perseguição e atire de volta para encurtar seu próximo salto."],
  ["Selma","Navegador das estrelas","Astróloga das estrelas","stplb","Conta estelar/Constelação/Salto estelar/Caminho noturno","Vela Noturna/Rosa dos Ventos","Caravana do deserto","#6e8ef7","Tome o rumo de alvos distantes. Puxe-os para a sua linha e deixe Conta estelar viajar."],
  ["Wilbur","Contramestre de cena","ram 0 mask","armdo","Varredura do palco/Cenário reserva/Troca rápida/Luzes da plateia","Piscina de Fantasias/O Anfitrião","Teatro","#f76e6e","Erga uma guarda para o elenco. Revele a primeira investida e deslize para detê-la."],
  ["Flor","Pintora de cenários","flower 138 brush","shhsh","Respingo de tinta/Demão fresca/Lavagem verde/Jardim pintado","Estampas da Cabana/Palco Esmeralda","Teatro","#6ef797","Pinte um trecho seguro atrás da luta. Cure seus aliados ali e recupere vida com um golpe direto."],
  ["Bjorn","Quebra-gelo","Quebra-gelo","abbdf","Divisão do bloco/Casco de aço/Frente fria/Plataforma de gelo","Banho Frio/Aço Azul","Gelo do porto","#6ecef7","Abra uma passagem pelo gelo. Ataque enquanto protegido, depois deslize pela brecha e atordoe."],
  ["Naima","Guardiã do oásis","veil 178 water","pwpdo","Linha da nascente/Tirar água/Nascente caudalosa/Inundação do oásis","Anfitrião do Oásis/Poço de Safira","Caravana do deserto","#6ef7f3","Defenda a nascente com um puxão. Dispare através de Pilotos agrupados e a próxima maré vem mais cedo."],
  ["Fern","Adivinha dos fetos","vine 141 scroll","zspwb","Anel de esporos/Curva de raiz/Gaiola de fetos/Desabrochar","Terraço dos Fetos/Pergaminho de Jade","Floresta profunda","#6ef79e","Leia o caminho nos fetos. Puxe seus alvos para um trecho lentificador, enraíze-os e dispare."],
  ["Faris","Fabricante de relógios de sol","knot 44 sun","ptrsb","Lâmina dos minutos/Hora roubada/Linha de sombra/Arco do dia","Deck Solar/Hora Dourada","Caravana do deserto","#f7d36e","Deixe a sombra se esticar. Prenda um alvo na ponta mais distante da rota para aproveitar ao máximo Lâmina dos minutos."],
  ["Fjord","Piloto papagaio-do-mar","puffin 17 fish","ssdjj","Lança de peixe/Casaco de mergulho/Mergulho de bico/Queda no fiorde","Safári Marinho/Clube do Smoking","Gelo do porto","#f7956e","Mergulhe uma vez para interromper uma perseguição. Segure a segunda aterrissagem até o primeiro atordoamento passar."],
  ["Yasmin","Domadora de escorpiões","scorpion 339 thorn","smdvt","Ferrão/Guarda de quitina/Peteleco da cauda/Dança venenosa","Sombra da Palmeira/Rainha Escorpião","Caravana do deserto","#f76e9e","Fique logo fora de alcance com um escudo de pressa. Salte para atacar quando o alvo estiver ferido."],
  ["Mikko","Artesão de bolas de neve","cap 196 snow","strjz","Neve compactada/Dedos frios/Pulo na neve/Bola de neve gigante","Raspadinha/Cúpula de Cristal","Gelo do porto","#6ed3f7","Deixe a bola de neve ganhar velocidade. Enraíze um Piloto à distância e mire sua explosão final sob os pés dele."],
  ["Dagny","Lapidadora de lentes de gelo","goggle 236 scope","pxsvb","Agulha de luz/Lente congelada/Deslize lateral/Gelo ardente","Azul Gelo/Lente Violeta","Gelo do porto","#6e77f7","Foque através do gelo. Lentifique um grupo antes do seu disparo perfurante e salte para manter distância."],
  ["Gunnar","Construtor de trenós","beard 31 hammer","awmdo","Lâmina de ferro/Cobertor de lã/Investida de trenó/Engavetamento","Deslize de Trenó/Corrida do Champanhe","Gelo do porto","#f7b56e","Traga o trenó de resgate. Cure sua equipe antes de uma varredura para trazer a próxima cura mais cedo."],
  ["Anise","Cuidadora de incenso","bob 169 incense","prhra","Fumaça doce/Tigela sagrada/Volta de fumaça/Sândalo","Spa de Gengibre/Casa de Perfumes","Caravana do deserto","#6ef7de","Puxe os inimigos para um círculo pequeno e marque-os. Fique perto o bastante para limpar os aliados rapidamente."],
  ["Otis","Guardião das árvores antigas","tree 124 log","asblo","Golpe de raiz/Casaco de casca/Queda de tora/Grande carvalho","Deck de Madeira/Carvalho Velho","Floresta profunda","#6ef777","Fique firme como um carvalho antigo. Lentifique um avanço com uma varredura e salte pelo caminho da próxima onda."],
  ["Inga","Guardiã das focas","seal 188 shell","ahpjo","Tapa de bigode/Redemoinho/Banco de neve/Rugido glacial","Show das Focas/Seda do Mar","Gelo do porto","#6ee5f7","Traga os perdidos de volta ao grupo. Puxe os inimigos para perto e atravesse-os para recuperar vida."],
  ["Ada","Dicionário vivo","owl 198 book","peplt","Hífen/Frase corrida/Pausa longa/Verso épico","Clube do Livro/Sociedade da Pena","Biblioteca","#6ecef7","Comece com um puxão. Cada Piloto atravessado por Hífen reduz o tempo do seu próximo salto."],
  ["Linn","Campeã de patinação","braid 330 skate","zwsrb","Ponta da lâmina/Traço de cristal/Giro em espiral/Oito","Pista de Patinação/Patins de Prata","Gelo do porto","#f76eb3","Trace uma curva lenta no gelo. Puxe um grupo de volta para o caminho do seu feixe."],
  ["Ash","Lince escalador","cat 196 claw","pwdvj","Amentilho/Sombra profunda/Perseguição na copa/Bote selvagem","Casa na Árvore/Veludo Azul","Floresta profunda","#6ed3f7","Escale uma saliência sob um escudo de pressa. Ataque e então dispare através do grupo para preparar outro escudo."],
  ["Ivy","Rastreadora do musgo","hood 134 leaf","aeblx","Corte de junco/Camuflagem/Pouso macio/Colheita de musgo","Copa de Folhas/Malaquita","Floresta profunda","#6ef78e","Encontre um pouso macio no musgo. Varra para recuperar seu salto mais cedo e persiga alvos feridos."],
  ["Puck","Mensageiro das bolotas","squirrel 23 nut","seavz","Arremesso de bolota/Casca de noz/Balanço no galho/Estoque derramado","Mix de Trilha/Clube da Castanha","Floresta profunda","#f7a26e","Salte com uma bolota na mão. Acerte um Piloto após aterrissar e a próxima entrega vem mais cedo."],
  ["Leif","Arqueiro de teixo","antler 167 feather","ptrvt","Pino de teixo/Laço verde/Madeira curvada/Chuva de agulhas","Pátio da Sombra/Rei da Floresta","Floresta profunda","#6ef7da","Estique o teixo até o limite. Prenda um corredor distante e atravesse todos entre vocês."],
  ["Hazel","Estalajadeira da árvore oca","mushroom 32 kettle","ahmjf","Vassourada/Cidra doce/Pulo da lareira/Última rodada","Casa de Hóspedes/Folha de Ouro","Floresta profunda","#f7b76e","Receba o problema na porta. Seu escudo cura os hóspedes e uma varredura restaura sua própria vida."],
  ["Mallow","Cuidadora de cogumelos","mushroom 279 mushroom","swhsh","Chapéu de cogumelo/Esporos curativos/Anel de musgo/Maré micelial","Boia de Cogumelo/Clube Lilás","Floresta profunda","#c76ef7","Cultive um refúgio atrás do grupo. Cure primeiro, depois acerte um Piloto para encurtar a espera por outro trecho."],
  ["Dorian","Guardião do índice","beard 224 book","aeblo","Folha de guarda/Capa dura/Queda de livro/Acervo fechado","Sala de Leitura/Primeira Edição","Biblioteca","#6e92f7","Mantenha o dedo na página certa. Salte, atravesse a multidão e use a espera menor para se reposicionar."],
  ["Elowen","Cavaleira dos espinhos","antler 84 thorn","pepvf","Lança de espinhos/Raízes aprisionadoras/Pula-sela/Portão da floresta","Spa dos Pinheiros/Coroa de Espinhos","Floresta profunda","#c0f76e","Pegue um grupo nos espinhos. Salte até o alcance e atravesse a linha de frente para recuperar seu salto mais cedo."],
  ["Otto","Escriba autômato","clock 37 gear","ptsvt","Ponta de engrenagem/Ponteiro lento/Passo de mola/Pêndulo","Chave de Latão/Relógio","Distrito mecânico","#f7c36e","Posicione a pena na ponta mais distante da rota. Sua tinta bate mais forte depois de um voo longo."],
  ["Keir","Ilustrador de atlas","cap 39 map","zmsrb","Marco/Tinta de fronteira/Escala/Linha do mundo","Guia Turístico/Globo Dourado","Biblioteca","#f7c76e","Marque uma rota lenta pelo mapa. Puxe os inimigos para ela e exploda o grupo mais ferido."],
  ["Penn","Ladrão de penas","hawk 276 feather","smbvj","Dardo de tinta/Capa impermeável/Salto na margem/Página em branco","Chapéu de Pena/Tinteiro","Biblioteca","#c06ef7","Passe por cima de um muro, dê um golpe rápido e guarde sua pena para um Piloto ferido."],
  ["Eris","Caçadora de erratas","mask 354 pen","asdjx","Caneta vermelha/Riscar/Salto de revisão/Edição final","Revisora/Edição Autografada","Biblioteca","#f76e7b","Risque o primeiro erro. Varra para lentificar, pule para atordoar e finalize a linha com Edição final."],
  ["Dex","Engenheiro de papel","sweep 180 kite","pwajz","Avião de papel/Pop-up/Desdobrar/Cidade de papel","Barco de Papel/Corte do Crupiê","Biblioteca","#6ef7f7","Dobre a rota fechando-a em volta de um atordoamento retardado. Pule para dentro e atravesse uma multidão para renovar a armadilha mais cedo."],
  ["Wren","Batedora do arquivo","owl 21 feather","pfsvt","Pena de voo/Zona silenciosa/Marcador de página/Capítulo longo","Leitora Noturna/Pena Âmbar","Biblioteca","#f79e6e","Lentifique uma linha de invasores. Pena de voo prende Pilotos lentificados enquanto você se afasta das estantes."],
  ["Ludo","Bibliotecário","Bibliotecário","pemdo","Carimbo de data/Luz de leitura/Deslize na estante/Silêncio, por favor","Pausa para Estudo/Padrão Ouro","Biblioteca","#f7c36e","Mantenha a sala de leitura em silêncio. Deslize para interromper uma investida, depois atravesse a linha para recuperar seu deslize mais cedo."],
  ["Page","Restauradora de histórias","braid 292 book","pwhra","Frase de abertura/Reparo da lombada/Corrente de papel/Final feliz","Diário de Viagem/Hora da História","Biblioteca","#e56ef7","Junte as páginas espalhadas. Um disparo perfurante depois de uma cura ajuda você a remendar a equipe de novo."],
  ["Koa","Construtor de canais","otter 170 mallet","awbjf","Remo de lama/Comporta/Mergulho no píer/Muro do rio","Polo Aquático/Palácio dos Juncos","Cidade fluvial","#6ef7e0","Enfrente a enchente atrás do seu escudo. Pule para dentro de um grupo e varra enquanto o escudo recarrega."],
  ["Beryl","Encadernadora","bun 355 spool","pspdj","Pino de encadernação/Cola de livro/Investida na lombada/Encadernado em couro","Carrinho da Biblioteca/Couro Vermelho","Biblioteca","#f76e79","Junte as capas. Lentifique a linha com Pino de encadernação e alterne um deslize com um salto longo."],
  ["Nerio","Flautista de junco","fin 122 flute","sxswt","Nota curta/Maré baixa/Contraponto/Coro de juncos","Deck da Flauta/Valsa Veneziana","Cidade fluvial","#6ef772","Toque primeiro a passagem lenta. Nota curta bate mais forte enquanto a nota ecoa."],
  ["Sable","Engenheira de caixas de música","bob 324 note","serlz","Pino de carrilhão/Tambor de pinos/Mudança de tom/Sala de música","Chave de Corda/Valsa Mecânica","Distrito mecânico","#f76ec0","Arme uma armadilha, salte para longe e marque um Piloto para dar corda no seu salto de novo. Guarde a última explosão para a armadilha."],
  ["Vico","Chaveiro","Chaveiro","aedvj","Gazua/Deslize do ferrolho/Giro da chave/Porta do cofre","Chave da Cabana/Corredor do Cofre","Distrito mecânico","#6eb2f7","Encontre a brecha na fechadura. Salte sob um escudo de pressa e varra a multidão para uma saída mais rápida."],
  ["Voss","Escalador da torre do relógio","goggle 25 hook","swbjx","Gancho de escalada/Ancoragem/Impulso na parede/Ponteiro das horas","Circuito de Cordas/Grande Apostador","Distrito mecânico","#f7a76e","Desça da torre do relógio atrás de um escudo. Um golpe direto num Piloto traz seu próximo escudo mais cedo."],
  ["Polly","Fabricante de brinquedos","twin 329 doll","ssalz","Mola do boneco/Caixa de corda/Rolar para trás/Brinquedo gigante","Patinho de Borracha/Fliperama","Distrito mecânico","#f76eb5","Arme uma armadilha de brinquedo sob um grupo lentificado. Mantenha-os ali tempo suficiente para a segunda explosão."],
  ["Calder","Fabricante de telescópios","helmet 192 scope","prsvb","Lente estreita/Alívio ocular/Foco traseiro/Ponto focal","Óptica da Piscina/Raio Azul","Distrito mecânico","#6edcf7","Encontre a linha de visão mais longa. Revele movimentos escondidos com Lente estreita e salte para ajustar sua mira."],
  ["Ugo","Guardião do relógio do trem","clock 37 bell","aemdj","Sino dos segundos/Sino do jantar/Catraca/Último trem","Sino do Café/Trem da Meia-noite","Distrito mecânico","#f7c36e","Mantenha o trem no horário. Deslize contra uma investida e atravesse vários Pilotos para voltar a andar mais cedo."],
  ["Mimi","Espírito do relógio de bolso","mouse 281 clock","phhwa","Tique pequeno/Empréstimo de tempo/Volta do minuto/Tempo encontrado","Hora do Chá/Hora da Meia-noite","Distrito mecânico","#cc6ef7","Volte atrás num momento ruim com uma limpeza rápida. Atravesse uma multidão para recuperar sua própria vida."],
  ["Mace","Chef de ferro","chef 9 pan","asbdo","Virada de frigideira/Guarda de tampa/Deslize quente/Correria da cozinha","Mestre da Grelha/Grelha de Fogo","Quarteirão da cozinha","#f7826e","Segure a linha na porta da cozinha. Lentifique a multidão com uma varredura e deixe seu escudo explodir no meio."],
  ["Mila","Relojoeira","Relojoeira","zspro","Marca do tique/Tempo reverso/Contratempo/Quinze minutos","Cronômetro da Piscina/Turbilhão","Distrito mecânico","#6ef7c3","Programe dois puxões com uma batida de diferença. Lentifique os rivais entre eles e atordoe todos reunidos ao seu redor."],
  ["Chai","Astróloga do chá","braid 18 cup","srswz","Folha de chá/Mancha de chá/Anel de chá/Leitura da xícara","Bar de Boba/Chai Temperado","Quarteirão da cozinha","#f7976e","Leia as folhas sob um rival em retirada. Marque-o, prenda-o e mire a última explosão à frente."],
  ["Lua","Aquarelista","Aquarelista","zrrlb","Borrão azul/Borda molhada/Deslize do pincel/Lavar tudo","Cabana Azul/Retrato na Água","Cidade fluvial","#6ebcf7","Trace uma marca brilhante pela água. Segure um grupo parado e envie um feixe através da cor."],
  ["Pike","Guarda-florestal garça","bird 190 feather","pedlj","Bico de lança/Escudo de asa/Passada longa/Golpe nas águas rasas","Pássaro da Piscina/Torre da Garça","Cidade fluvial","#6ee0f7","Salte baixo sobre os juncos. Dispare através de vários Pilotos para encurtar a espera por outra aterrissagem."],
  ["Tora","Guardiã das carpas","koi 18 fish","aebvt","Cauda em leque/Casaco de escamas/Giro rápido/Cardume dourado","Lago das Carpas/Peixe Dourado","Cidade fluvial","#f7976e","Plane por cima de um muro antes de seu escudo explodir. Ataque de perto e varra para recuperar seu salto mais cedo."],
  ["Amos","Carteiro do rio","cap 43 letter","swpvz","Postagem/Carta devolvida/Passo de mensageiro/Entrega aérea","Correio do Hotel/Lance Selado","Cidade fluvial","#f7d06e","Reúna uma multidão na travessia do rio. Um golpe direto num Piloto traz seu próximo puxão mais cedo."],
  ["Vida","Sopradora de vidro","Sopradora de vidro","strjb","Conta de vidro/Vidro quente/Pulo da bolha/Linha clara","Piscina de Vidro/Vaso de Cristal","Cidade fluvial","#6ef7ea","Deixe um longo trecho de espaço entre você e o alvo. Dispare de longe e pule para terminar a perseguição."],
  ["Umber","Troll da ponte","golem 122 stone","psmjo","Pedra do rio/Cabine de pedágio/Pulo de pedra/Queda da ponte","Banho de Pedra/Salão de Mármore","Cidade fluvial","#6ef772","Segure a ponte para os aliados atrás de você. Lentifique uma investida, salte para interromper e compartilhe uma cura."],
  ["Nila","Sacerdotisa do lótus","lotus 325 flower","pwhlh","Semente de lótus/Flor sagrada/Corrente lenta/Hino do rio","Spa do Lótus/Lírio de Seda","Cidade fluvial","#f76ebe","Prepare uma lagoa de cura antes de pular. Dispare através da multidão lentificada para preparar outra lagoa."],
  ["Flint","Quebrador de basalto","golem 12 stone","ambdf","Punho de basalto/Manto negro/Deslize de lava/Linha de falha","Rocha de Lava/Diamante Negro","Ilhas vulcânicas","#f7896e","Deslize pela linha de falha. Guarde sua varredura pesada até a linha de frente estar ferida."],
  ["Marta","Guardiã da eclusa","bun 235 key","pmpdo","Pino do portão/Puxão do canal/Passo da eclusa/Reservatório cheio","Tour das Eclusas/Rainha do Canal","Cidade fluvial","#6e79f7","Abra a eclusa para puxar um grupo para dentro. Deslize pelo caminho deles e atravesse a linha ferida."],
  ["Saffron","Bruxa das brasas","witch 37 flame","psrlt","Rastro de faíscas/Círculo de carvão/Salto de fumaça/Língua de fogo","Protetor Dourado/Ato de Fogo","Ilhas vulcânicas","#f7c36e","Acenda um rastro com seu disparo lentificador. Salte por cima de um grupo enraizado e canalize de volta através dele."],
  ["Noor","Escultora de açúcar","crown 339 candy","pfssb","Lança de doce/Ponto de quebra/Caramelo/Açúcar vítreo","Listras de Doce/Açúcar Rosa","Quarteirão da cozinha","#f76e9e","Teça uma teia de açúcar com qualquer uma das lentidões. Um disparo perfurante prende todos os Pilotos lentificados no caminho."],
  ["Clove","Moedora de especiarias","rat 32 pestle","aebvj","Corte de cravo/Canela/Moagem rápida/Anis-estrelado","Porta-temperos/Traje de Canela","Quarteirão da cozinha","#f7b76e","Quebre a linha com um salto. Varra os Pilotos próximos para saltar de novo mais cedo, depois acerte um golpe fortalecido."],
  ["Zest","Corredora cítrica","fin 48 citrus","pmdlx","Casca de limão/Zing/Mola de limão/Final amargo","Limonada/Highball","Quarteirão da cozinha","#f7dc6e","Corra entre alvos sob um escudo de pressa. Tanto seu disparo perfurante quanto seu feixe final recompensam um golpe tardio."],
  ["Pippa","Vendedora de pipoca","twin 15 jar","sealz","Estouro do milho/Manteiga quente/Pulo pipoca/Chuva de milho","Lanchonete/Bilheteria","Quarteirão da cozinha","#f7906e","Programe duas explosões para estourar em sequência. Lentifique um grupo ao aterrissar e acerte um Piloto para pular de novo mais cedo."],
  ["Benoit","Confeiteiro","chef 190 cake","strvt","Estilhaço de açúcar/Cobertura/Dobra rápida/Croquembouche","Carrinho de Bolos/Confeitaria do Palácio","Quarteirão da cozinha","#6ee0f7","Dê espaço para o primeiro disparo crescer. Enraíze um alvo, salte para trás e dispare da beira da rota."],
  ["Wes","Cozinheiro de café da manhã","bear 24 pan","awmjf","Frigideira/Primeira refeição/Salto da pilha/Correria do café","Brunch da Piscina/Lanchonete 24 Horas","Quarteirão da cozinha","#f7a56e","Sirva uma cura antes de pular. Atravesse os Pilotos para deixar a próxima pronta mais cedo."],
  ["Berry","Sorveteira","curls 322 fruit","swhsa","Explosão de frutas/Bola gelada/Sorvete derramado/Bola dupla","Carrinho de Sorvete/Rosa Congelada","Quarteirão da cozinha","#f76ec5","Esfrie a aproximação e então coloque uma cura na retirada. Um golpe direto traz a próxima cura mais cedo."],
  ["Osric","Jardineiro suspenso","tree 156 vine","ahbjf","Cipó/Armadura de folhas/Salto da copa/Esmagamento da selva","Jardim do Telhado/Portão Verdejante","Jardim suspenso","#6ef7c0","Caia sobre uma multidão vindo dos jardins suspensos. Cada Piloto dentro da sua varredura restaura vida."],
  ["Olive","Padeira do pomar","bun 62 bread","pepjo","Onda de farinha/Puxão de massa/Salto de manteiga/Porta do forno","Bandeja da Padaria/Crosta Dourada","Quarteirão da cozinha","#f3f76e","Junte a fornada inteira com um puxão. Pule para atordoar e dispare através deles para encurtar seu próximo salto."],
  ["Wisteria","Oráculo das flores","flower 274 petal","zssrb","Deriva de pétalas/Névoa roxa/Guirlanda/Caminho florido","Spa de Lavanda/Jardim Violeta","Jardim suspenso","#bc6ef7","Puxe os inimigos de volta para um canteiro de flores. Encadeie as duas lentidões antes de disparar o feixe."],
  ["Vulcan","Poeta das cinzas","sweep 255 smoke","zeswb","Marca de cinza/Rede de brasas/Brasa lenta/Verso de cinzas","Cinza/Cortina de Fumaça","Ilhas vulcânicas","#906ef7","Escreva uma linha lenta em cinzas. Prenda o grupo e então acerte Marca de cinza para trazer sua armadilha de volta mais cedo."],
  ["Kiko","Beija-flor","Beija-flor","swdlj","Bico de agulha/Batida de asa/Voo curto/Mergulho no néctar","Beija-flor/Raio Verde","Jardim suspenso","#6ef7e5","Dispare por cima da cobertura e lentifique a aterrissagem. Um disparo certeiro ganha tempo no seu próximo escudo de pressa."],
  ["Nell","Louva-a-deus","mantis 114 claw","ambvx","Corte de tesoura/Disfarce de folha/Investida lateral/Clarão verde","Deslize da Folha/Luva Verde","Jardim suspenso","#7bf76e","Espere logo fora de alcance. Salte da cobertura e varra um grupo ferido antes de enviar um feixe através dele."],
  ["Pepin","Sinaleiro de fumaça","goggle 43 flare","pralz","Sinalizador quente/Bomba de fumaça/Pulo do pavio/Nuvem de cinzas","Bandeiras de Sinalização/Faísca Dourada","Ilhas vulcânicas","#f7d06e","Marque um Piloto com fumaça. Coloque o atordoamento retardado na rota de fuga dele e salte para lentificá-lo."],
  ["Soren","Escultor de obsidiana","mask 265 shard","ptslb","Vidro negro/Pó afiado/Raspão no muro/Linha de obsidiana","Areia Negra/Sala de Ônix","Ilhas vulcânicas","#a76ef7","Mire ao longo da borda da pedra. Dispare de longe, depois faça um salto lentificador pelo caminho deles."],
  ["Linus","Fazendeiro das nuvens","wool 208 water","phmdo","Gota de chuva/Cobertura de nuvens/Investida baixa/Rolo de trovão","Pancada de Chuva/Nas Nuvens","Jardim suspenso","#6eb7f7","Mantenha o banco de nuvens entre seus aliados e a perseguição. Atravesse Pilotos inimigos para recuperar vida."],
  ["Cleo","Mariposa-lanterna","moth 297 lantern","pehsa","Pó lunar/Brilho da lanterna/Pó de veludo/Campo de lanternas","Banho da Lua/Mariposa Lunar","Jardim suspenso","#f06ef7","Guie os aliados de volta para a sua luz. Lentifique uma perseguição, depois dispare através dos Pilotos para uma segunda lentidão mais rápida."],
  ["Hugo","Caçador de relíquias","hat 26 relic","abbdx","Martelo de argila/Escudo de bronze/Sítio de escavação/Queda das ruínas","Tour do Museu/Relíquia de Ouro","Museu","#f7a96e","Leve um escudo para as ruínas. Golpeie enquanto ele durar e use seu último golpe em alvos feridos."],
  ["Bina","Cavalheira de besouro","beetle 213 shell","pwplj","Investida de chifre/Rede de quitina/Salto de asa/Grande besouro","Boia de Besouro/Escaravelho Azul","Jardim suspenso","#6eacf7","Puxe o grupo para uma curva apertada. Atravesse vários Pilotos para juntá-los de novo mais cedo."],
  ["Nori","Leitora de fósseis","bun 170 fossil","zwrwb","Marca de concha/Círculo de pedras/Vinhas enterradas/Mar antigo","Exposição da Maré/Ouro Fóssil","Museu","#6ef7e0","Descubra uma trilha com duas armadilhas. Acerte Marca de concha num grupo preso para preparar Círculo de pedras mais cedo."],
  ["Raul","Guardião dos sinos de vento","knot 184 bell","pervt","Conta de vento/Gaiola de arame/Passo no ar/Dez sinos","Sinos de Vento/Sinos de Jade","Jardim suspenso","#6eeef7","Pegue um corredor numa armadilha e salte para longe. Um disparo através de Pilotos dá a você um retorno mais rápido."],
  ["Rumi","Ladra de artefatos","hood 275 jewel","aedlx","Lâmina oculta/Manto de disfarce/Salto pela janela/Joia roubada","Mergulho no Telhado/O Golpe","Museu","#be6ef7","Deixe um rastro lentificador depois de um salto. Varra seus perseguidores e finalize os feridos com um feixe."],
  ["Giza","Corredora de tumbas","cat 37 scarab","smbjj","Dente de cobra/Faixa de ouro/Salto na areia/Câmara selada","Terraço da Esfinge/Olho de Gato","Museu","#f7c36e","Salte a primeira saliência e atordoe ao aterrissar. Guarde o salto mais longo para quem escapar."],
  ["Pollen","Batedora abelha","bee 44 honey","ptrjz","Dardo de pólen/Armadilha de mel/Peteleco de asa/Queda da colmeia","Spa do Mel/Abelha Rainha","Jardim suspenso","#f7d36e","Siga um alvo distante. Prenda-o num círculo, atire de longe e use a aterrissagem para mantê-lo ali."],
  ["Yves","Libélula","Libélula","sxsvt","Agulha de asa/Lago parado/Curva à esquerda/Deslizadora","Cruzeiro da Lagoa/Asas Turquesa","Jardim suspenso","#6ed0f7","Paira fora da escaramuça. Lentifique um alvo antes do seu disparo e salte para longe do contra-ataque."],
  ["Petra","Guardiã da galeria","helm 29 key","pemdj","Chave de latão/Cordão de segurança/Bloqueio/Vigia noturna","Segurança dos Hóspedes/Galeria Privada","Museu","#f7b06e","Proteja a galeria com duas aterrissagens. Deslize para deter uma investida e atravesse a linha para recuperar o deslize mais cedo."],
  ["Dove","Restauradora de tecidos","dove 218 spool","shhwh","Fio de algodão/Lado bom/Seda com nós/Tapeçaria","Roupão de Algodão/Cetim Branco","Museu","#6ea0f7","Costure uma armadilha pelo caminho. Cure os aliados próximos e recupere sua própria vida com um golpe direto."],
  ["Ronan","Chefe de estibordo","walrus 190 anchor","awbdf","Mordida da âncora/Sino do navio/Investida no convés/Onda pesada","Clube da Vela/Almirante","Mar aberto","#6ee0f7","Proteja o convés atrás de um escudo. Varra os invasores e recupere o próximo escudo mais cedo."],
  ["Anka","Sentinela de mármore","statue 44 column","aspjo","Palma de mármore/Puxão da coluna/Passo pesado/Panteão","Estátua da Piscina/Coroa de Mármore","Museu","#f7d36e","Puxe um grupo para fora da escadaria e pule para o centro dele. Sincronize seu próximo atordoamento com o fim do primeiro."],
  ["Marlis","Compositora sereia","waves 197 note","sfrst","Nota de sereia/Corda do mar/Poça de maré/Canto da sereia","Coral da Piscina/Cabaré Azul","Mar aberto","#6ed0f7","Toque um acorde grave para lentificar um grupo. Seu próximo disparo enraíza um Piloto lentificado para o refrão."],
  ["Felix","Moldureiro","curls 39 frame","prslz","Canto dourado/Arrasto da moldura/Rolo de tela/Parede da galeria","Piscina dos Quadros/Moldura Dourada","Museu","#f7c76e","Marque a borda da moldura. Salte por cima do grupo para lentificá-lo antes que a explosão final caia."],
  ["Zeph","Cortador de velas","hawk 165 wing","pmdvj","Corte de vento/Tecido de vela/Salto do cordame/Pouso no convés","Regata/Caudas Verde-azuladas","Mar aberto","#6ef7d5","Pegue uma rajada com seu escudo de pressa. Salte para atacar, depois atravesse uma linha de alvos feridos."],
  ["Ari","Batedor lula","squid 284 ink","asblt","Tentáculo/Casco de tinta/Salto a jato/Jato de tinta","Mergulho de Bolhas/Tinta Roxa","Mar aberto","#d36ef7","Varra um arco lento pelo convés. Salte para espalhar a lentidão e canalize um feixe curto de perto."],
  ["Bindi","Curadora de moedas","braid 45 coin","stpvz","Moeda de cobre/Troco/Contagem rápida/Chuva de moedas","Fichas da Piscina/Jackpot","Museu","#f7d56e","Junte alvos espalhados com um puxão. Recue para um disparo mais longo e mire a última explosão nos pés deles."],
  ["Lawson","Arquivista de lentes","cap 169 scope","pxsvt","Disparo focal/Reflexo da lente/Negativo/Longa exposição","Fotos do Passeio/Flash","Museu","#6ef7de","Foque a lente em alvos lentificados. Atravesse a formação deles e salte para um ângulo livre para o feixe."],
  ["Shelby","Caranguejo-eremita","crab 19 shell","asmjf","Varredura de pinça/Concha reserva/Pulo na areia/Choque de concha","Caminhada na Praia/Garra Vermelha","Mar aberto","#f7996e","Leve abrigo para a luta. Cure a equipe antes de pular e enfrente a próxima onda com um atordoamento."],
  ["Thalia","Jardineira de corais","coral 328 seed","pwhsa","Semente de pólipo/Berçário de corais/Armadilha do recife/Mar de corais","Piscina de Coral/Joia do Mar","Mar aberto","#f76eb7","Cultive um recife de cura sob o time. Cada Piloto atravessado traz o próximo trecho mais cedo."]
 ];
 const tuning={
 "della": {
  "reach": 8,
  "attack": 2
 },
 "inga": {
  "hp": 13,
  "attack": 2
 },
 "bjorn": {
  "hp": 11,
  "reach": 6
 },
 "koa": {
  "reach": -5
 },
 "enid": {
  "hp": -13,
  "attack": -1
 },
 "mila": {
  "hp": -13,
  "attack": -1
 },
 "marlis": {
  "hp": 12
 },
 "chai": {
  "attack": 1,
  "reach": 5
 },
 "niles": {
  "hp": 17,
  "reach": 8,
  "attack": 2,
  "speed": 1
 },
 "tao": {
  "reach": -7,
  "attack": -1
 },
 "vale": {
  "hp": -9
 },
 "rin": {
  "attack": 3,
  "hp": 11,
  "reach": 9
 },
 "corvin": {
  "hp": 16,
  "rate": 0.008
 },
 "orin": {
  "attack": -2
 },
 "clove": {
  "attack": -1,
  "hp": -9
 },
 "kody": {
  "hp": -10,
  "attack": -1
 },
 "glen": {
  "reach": 6,
  "attack": 2
 },
 "koji": {
  "attack": 2
 },
 "pepin": {
  "reach": -5,
  "attack": -1
 },
 "wren": {
  "reach": -6
 },
 "bindi": {
  "reach": -6,
  "hp": -8
 },
 "petra": {
  "hp": 13,
  "attack": 2
 },
 "balto": {
  "hp": 14
 },
 "wes": {
  "reach": 6
 },
 "mara": {
  "hp": -8,
  "attack": -1
 },
 "berry": {
  "attack": -1
 },
 "nerio": {
  "reach": 10,
  "attack": 2
 },
 "romi": {
  "hp": 28,
  "attack": 4,
  "reach": 11,
  "rate": 0.021
 },
 "yves": {
  "rate": 0.016,
  "reach": 6,
  "attack": 3
 },
 "sable": {
  "reach": 9,
  "attack": 2,
  "hp": 10
 },
 "ash": {
  "reach": -8,
  "speed": -2,
  "rate": -0.013
 },
 "pike": {
  "hp": -17,
  "attack": -2,
  "speed": -1
 },
 "zest": {
  "hp": -9,
  "attack": -1,
  "rate": -0.011
 },
 "thalia": {
  "reach": -6,
  "attack": -1,
  "hp": -9
 }
};
 for(const [idx,[name,title,design,kit,moves,outfits,district,light,tip]] of cast.entries()){
   const id=name.toLowerCase(),col=idx%10,row=Math.floor(idx/10);
   const base=m[["arlo","nera","lyra","elio","kest","zuri","coda","wynn","paz","tess"][col]];
   const {slot,family}=base,style=["bruiser","guard","mage","mage","diver","diver","marks","marks","guard","support"][col];
   const [head,hue,prop]=design.split(" "),[pool,city]=outfits.split("/");
   const [q,mod,wk,ek,rk]=kit,[Q,W,E,R]=moves.split("/");
   const mage=slot==="mid",bot=slot==="carry",roam=slot==="jungle",aid=col===9,bulwark=col===8;
   const long=mage||bot||aid,physical=col===0||bot||roam,hit=physical?d:u;
   const short=q==="a",single=q==="s",ground=q==="z";
   const stride=(row*7+col*2)%9-4,focus=(row*3+col)%7-3,pace=(row*8+2*col)%5-2;
   const b=base.base, reach=3*stride, tough=focus*6-2*reach;
   const tune=tuning[id]||{};
   const stats=[base.radius,b.hp+tough+(tune.hp||0),b.mana+pace*7,b.attack+pace+(tune.attack||0),b.armour-focus,b.resist+focus,
     +(b.attackSpeed-pace*.013+(tune.rate||0)).toFixed(3),b.range+reach+(tune.reach||0),b.speed-pace+(tune.speed||0)];
   // Single-hit mages give up lane pressure to stop a bolt on the first unit.
   // Piercing shots in the Gardens can hit an entire camp from safety.
   const crossfire=mage&&single, trail=roam&&q==="p";
   const boost=crossfire?21:single?16:short?7:ground?9:trail?-6:0;
   const span=short?0:(long?823:trail?628:roam?669:525)+stride*16-(ground?90:0);
   const qD=hit((aid||bulwark?65:roam?81:77)+boost+focus, (aid||bulwark?31:36)+(crossfire?9:single?6:trail?-3:0),physical?(single?.97:trail?.78:.85):(single?.62:.53));
   const [bonus,hint]={
     s:[slow(.32,1.65),"Lentifica os alvos em 32% por 1,65 s."],
     r:[{reveal:3,...slow(.2,1.2)},"Revela os Pilotos por 3 s e lentifica os alvos em 20% por 1,2 s."],
     e:[{refund:"E",seconds:2},"Cada Piloto atingido reduz 2 s de "+E+"."],
     w:[{refund:"W",seconds:2.5},"Cada Piloto atingido reduz 2,5 s de "+W+"."],
     x:[{slowBonus:.29},"Causa 29% a mais de dano a alvos lentificados."],
     b:[{guardBonus:.32},"Causa 32% a mais de dano enquanto protegido."],
     m:[{missing:.35},"Causa até 35% a mais de dano conforme os alvos perdem vida."],
     f:[{freeze:.72},"Enraíza Pilotos lentificados por 0,72 s."],
     t:[{travel:.32},"Ganha até 32% de dano ao longo de 800 unidades."],
     h:[{siphon:true},"Restaura 17 de vida mais 2 por nível para cada Piloto atingido."]
   }[mod];
   const first=short?circle(120+stride*4,153+focus*4,qD):ground?zone(span,128+4*pace,.32+.02*pace,qD):bolt(span,65+focus*3,(single?1580:1490)+45*focus,qD,!single);
   // A stopped bolt needs some wave clear in the Crossing. Splash never
   // applies the special hit perk, and cannot affect Pilots or structures.
   if(single&&(mage||bot))first.splash=mage?.73:.26;
   const quick=c("Q",Q,39+focus,+( (roam?5.2:bulwark?6.6:5.9)+focus*.15).toFixed(2),.2+.02*focus,.17,
     ({a:"Varre o chão à frente. ",s:"Atinge o primeiro inimigo. ",p:"Atravessa uma linha de inimigos. ",z:"Detona um círculo após um atraso. "})[q]+hint+(first.splash?" Minions próximos recebem "+Math.round(100*first.splash)+"% de dano.":""),{...first,...bonus});
   const ward=wk==="m",snap="bdm".includes(wk);
   const field=zone(long?703+12*stride:501,147+focus*4,wk==="a"?.57:wk==="s"?.33:.46,
       aid?u(107+2*focus,40,.5):u(bot?60:68,32,.46),
       {p:{draw:.36,...slow(.28,1.7)},s:slow(.38,2.1),a:{stun:.56},r:{root:1.04},h:{heal:true,linger:.65}}[wk]);
   const block=shield(ward?58:72,ward?25:30,ward?.06:roam?.045:.07,2.4,
     {b:{burst:{radius:173+focus*4,damage:u(54,26,.27)}},d:{haste:.3},m:{mend:l(73,27),reach:255}}[wk]);
   const middle=c("W",W,ward||aid?65:roam?47:55,(ward?13.5:snap?12:11.5)+focus*.2,snap?0:.24,snap?0:.18,
     {b:"Escudo por 2,4 s. Explode para fora quando o escudo termina.",d:"Ergue um escudo por 2,4 s e move-se 30% mais rápido enquanto protegido.",
      m:"Escudo por 2,4 s e cura os aliados próximos. Você recebe 80% da cura.",p:"Puxa os inimigos para o centro e os lentifica em 28% por 1,7 s.",
      s:"Lentifica os inimigos num círculo em 38% por 2,1 s.",a:"Atordoa os inimigos num círculo por 0,56 s após um atraso.",
      r:"Enraíza os Pilotos num círculo por 1,04 s após um atraso.",h:"Cura os Pilotos aliados num círculo. Você recebe 80% da cura."}[wk],snap?block:field,snap?instant:{});
   const leap="jldv".includes(ek),flat=ek==="d",empower=ek==="v",landing=ek==="l";
   const meters=(roam?371:long?275:324)+stride*8;
   const jump=vault(meters,(empower?.26:.34)+pace*.018,flat?4:empower?16:25+focus*2,flat?0:Math.floor(meters*.35),
     hit(roam?62:54,27,physical?.56:.43),empower?0:(landing?148:120)+3*focus,landing?0:flat?.58:.43);
   const shift=c("E",E,roam?45:leap?49:58,(roam?10.8:long?13:11.8)+stride*.25,leap?0:.24,leap?0:.18,
      {j:"Salta um muro e atordoa os inimigos próximos por 0,43 s ao aterrissar.",l:"Salta sobre o terreno e lentifica os inimigos próximos em 37% por 2 s.",
       d:"Desliza para a frente e atordoa os inimigos no destino por 0,58 s.",v:"Salta sobre uma saliência. Seu próximo ataque em até 4 s bate mais forte.",
       r:"Puxa os inimigos até a metade do caminho ao centro de uma explosão retardada.",w:"Enraíza os Pilotos num círculo por 1 s após um atraso.",s:"Lentifica os inimigos num círculo em 35% por 2 s."}[ek],
       leap?(landing?{...jump,...slow(.37,2)}:jump):zone(670+stride*15,146+pace*6,.44,u(62,30,.44),{w:{root:1},s:slow(.35,2),r:{draw:.5}}[ek]));
   const nova=bulwark?178:roam?225:223,ult=hit(nova+4*focus,bulwark?106:130,physical?1.09:.86);
   const line=hit((long?251:223)+4*focus, long?144:125,physical?1.16:.96);
   const final={
     j:[0,0,"Salta para dentro de um grupo e atordoa por 0,88 s.",vault(482+stride*9,.41,42,184,ult,184,.88),{}],
     o:[.55,.28,"Firma-se e então atordoa os inimigos ao alcance por 1,15 s.",circle(0,249+stride*5,ult,1.15),brace],
     f:[.54,.3,"Firma-se e atordoa os inimigos à sua frente por 0,94 s.",circle(145,220+stride*4,ult,.94),brace],
     b:[long?.7:.4,0,"Dispara um único tiro poderoso através de uma linha de inimigos.",beam((bot?1560:1075)+25*stride,152+7*focus,.25,1,line),lock],
     t:[long?.48:.31,0,"Canaliza "+(4+pace)+" pulsos por um caminho largo.",beam((bot?1360:mage?1060:460)+stride*16,185+4*focus,.66+pace*.08,4+pace,line),lock],
     z:[.42,.22,"Solta uma explosão retardada e atordoa os inimigos por 0,74 s.",zone(894+stride*18,226+focus*6,.59,line,{stun:.74}),lock],
     x:[.33,0,"Atravessa uma linha curta. Causa até 43% a mais de dano conforme os inimigos perdem vida.",{...beam(547+stride*13,153,.28,1,ult),missing:.43},lock],
     h:[.62,.3,"Cura os aliados próximos e remove enraizamentos e lentidões.",{...circle(0,469+stride*8,u(209,110,.73)),heal:true},lock],
     a:[.32,.25,"Remove rapidamente enraizamentos e lentidões e cura os aliados num círculo apertado.",{...circle(0,354+stride*7,u(240,120,.77)),heal:true},lock]
   }[rk];
   const finisher=c("R",R,aid?108:roam?85:97,(aid?96:roam?72:82)+2*focus,...final);
   add(id,slot,family,light,title,tip,stats,[quick,middle,shift,finisher]);
   m[id].atlas={idx,head,hue:+hue,prop,pool,city,district,style,kit};
 }


}


// Role tuning after side-swapped, full team games. Sola and Vesk had the
// lowest sustain and reach in their lanes. Keep both in the short-range band.
{
 Object.assign(m.vesk.base,{hp:662,range:109,mana:351,manaRegen:1.72,attackSpeed:.64});
 Object.assign(m.orro.base,{hp:651,attackSpeed:.65});
 Object.assign(m.sola.base,{hp:582,range:184,hpRegen:1.65,manaRegen:2.05,attackSpeed:.697});
 Object.assign(m.sola.growth,{hp:90});
 Object.assign(m.kiri.base,{hp:595,range:128});
 Object.assign(m.rook.base,{range:328,attackSpeed:.727});
 Object.assign(m.pip.base,{range:319});
 Object.assign(m.ossa.base,{speed:147,range:119});
 Object.assign(m.luma.base,{hp:541,armour:26});
}

function T(t,n,r,i){let a=e(n),o={tide:[],ember:[]},s={},c=w[t],l=r===`bottom`?i??(c===`support`?`support`:`carry`):r??c;for(let e of S){let n=Object.keys(w).filter(t=>w[t]===e);// Draw two different Pilots for each position, including off-role picks.
    const ally=n.splice(e===c?n.indexOf(t):a.int(n.length),1)[0];
    n=[ally,n[a.int(n.length)]];
    let r=e===c?l:e===l?c:e;s[n[0]]={team:`tide`,slot:r},s[n[1]]={team:`ember`,slot:e},n[0]===t?o.tide.unshift(t):o.tide.push(n[0]),o.ember.push(n[1])}return{lineups:o,slots:s}}export{x as a,a as c,t as d,n as f,b as i,r as l,w as n,m as o,C as r,h as s,T as t,i as u};