// @ts-nocheck
/* =====================================================================
   Drastikos · Storyboard de Soluções — seção com rolagem (React / Lovable)

   Uso:  <DrastikosStoryboard ctaLink="https://wa.me/55DDDNUMERO" offsetTop={64} />
     ctaLink   → link do botão "Quero minha equipe 24h" (última cena)
     offsetTop → altura, em px, do menu fixo do topo do site (0 se não houver)

   Arquivo autocontido: estilos, textos e animação ficam todos aqui.
   Para mudar um texto, edite a lista SCENES abaixo.
   ===================================================================== */
import { useEffect, useRef } from "react";

export default function DrastikosStoryboard({ ctaLink = "#", offsetTop = 0 }) {
  const ref = useRef(null);
  useEffect(() => initStoryboard(ref.current, { ctaLink, offsetTop }), [ctaLink, offsetTop]);
  return <section ref={ref} className="dk-story" aria-label="Drastikos: equipe de agentes de IA 24h" />;
}

/* ==CORE== */
const SCENES=[
 {label:"Abertura",nav:"Início",kick:"Drastikos · equipe de IA 24h",title:"Seu escritório [nunca mais dorme.]",sub:"Uma equipe de agentes de IA atende, faz retornos, anuncia e posta por você. Você cuida dos casos — ela cuida do resto.",team:"",chips:["24h por dia","7 dias por semana","Zero folgas"],motion:"Sob um céu noturno, a pirâmide se monta camada por camada. Um pulso de luz percorre as quatro faixas. Na primeira rolagem, a tampa se eleva e revela quem trabalha lá dentro.",beat:"02:59 · a equipe já está de plantão"},
 {label:"Captação e atendimento",nav:"Atendimento",title:"Ninguém fica [sem resposta.]",sub:"A IA responde no WhatsApp em segundos, 24h, filtra quem tem caso e marca a consulta. Você para de perder cliente para quem respondeu primeiro.",team:"Recepcionista + atendente",chips:["Resposta em segundos","Horário direto na agenda"],motion:"A tampa sobe. O celular vibra às 03:00 e chega a mensagem: preciso de um advogado. A recepcionista recolhe o pedido e o passa ao atendente, que digita, responde e confirma a consulta na agenda.",beat:"Mensagem às 03:00 → consulta marcada"},
 {label:"CRM",nav:"CRM",title:"Atendente [Comercial]",sub:"Todo contato registrado, com histórico e retorno automático no dia certo. O retorno que você esquecia vira contrato.",team:"CRM + Agente Comercial",chips:["Follow-up automático","Histórico de cada cliente"],motion:"A primeira abertura se fecha enquanto a segunda se abre. A secretária puxa a ficha de um cliente com retorno marcado para hoje. O robô de lembretes leva a ficha até a bandeja de retorno, que acende quando a mensagem é enviada.",beat:"Retorno pendente → mensagem enviada"},
 {label:"Pesquisa e anúncios",nav:"Anúncios",title:"Tráfego Pago Inteligente [com I.A]",sub:"Google e Meta ajustados com os dados de quem realmente fechou. Menos curioso, mais cliente.",team:"Analista + gestor de tráfego",chips:["Termos filtrados","Verba no lugar certo"],motion:"O terceiro andar se abre. Uma busca é digitada. O analista examina os termos com a lupa, risca “modelo grátis” e separa a busca de quem quer contratar. O gestor recebe o termo, ativa o anúncio e o clique acontece.",beat:"Busca relevante → anúncio ativo"},
 {label:"Instagram",nav:"Instagram",title:"Instagram no [Piloto Automático]",sub:"Posts prontos, dentro das regras da OAB, esperando só o seu ok. Você vira referência sem gravar vídeo todo dia.",team:"Designer + social media",chips:["Aprovação pelo WhatsApp","Calendário sempre em dia"],motion:"Na última camada, o designer monta um card e o entrega ao social media. O celular do advogado pergunta se pode publicar e a aprovação chega. O card ganha lugar no calendário e as curtidas começam a subir.",beat:"Card pronto → sua aprovação → post agendado"},
 {label:"Fechamento",nav:"Equipe 24h",kick:"Enquanto você dormia",title:"Você acorda com [clientes prontos para fechar.]",sub:"Atendimentos feitos, retornos enviados, anúncios filtrados e posts esperando seu ok. Seu escritório fecha às 18h. Sua equipe digital continua.",team:"",chips:["Atendimento","CRM","Anúncios","Instagram"],motion:"O sol nasce atrás da pirâmide. As camadas voltam a se encaixar, as quatro faixas acendem juntas, os ícones de cada função orbitam ao redor e o topo marca 24h.",beat:"07:00 · sua agenda já tem consultas marcadas"}
];

const CSS = `
.dk-story{--paper:#FFFFFF;--ink:#16132E;--sub:#615F7C;--muted:#8B89A6;--line:#ECEAF7;--gold:#5B4FE0;--gold2:#3AA9C4;--gold3:#C9C3F5;--orchid:#B76BD6;--green:#5B4FE0;--iris:linear-gradient(105deg,#5B4FE0 0%,#7A5BE4 45%,#3A86C8 100%);--gutter:clamp(22px,5.8vw,105px);position:relative;height:calc(6 * (100vh - var(--dk-top,0px)));height:calc(6 * (100svh - var(--dk-top,0px)));background:var(--paper);color:var(--ink);font-family:'Figtree',system-ui,sans-serif;line-height:normal;text-align:left}
.dk-story *,.dk-story *:before,.dk-story *:after{box-sizing:border-box}
.dk-story button{color:inherit;font:inherit;cursor:pointer;margin:0}
.dk-story button:focus-visible,.dk-story .dk-cta:focus-visible{outline:2px solid var(--green);outline-offset:4px}
.dk-reader{position:sticky;top:var(--dk-top,0px);height:calc(100vh - var(--dk-top,0px));height:calc(100svh - var(--dk-top,0px));display:grid;grid-template-rows:70px 1fr auto;overflow:hidden;overflow:clip;isolation:isolate;padding:0 var(--gutter);background:radial-gradient(50% 60% at 78% 40%,#E9E4FF 0%,rgba(233,228,255,0) 70%),radial-gradient(40% 50% at 58% 85%,#DDF5F6 0%,rgba(221,245,246,0) 70%),radial-gradient(35% 45% at 100% 85%,#FBE6F6 0%,rgba(251,230,246,0) 70%),radial-gradient(30% 40% at 0% 10%,#EEF3FF 0%,rgba(238,243,255,0) 70%),#FFFFFF}
.dk-head{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);font-size:12px;color:var(--muted)}
.dk-brand{font-size:18px;letter-spacing:-.03em;font-weight:500;color:var(--ink)}
.dk-main{width:100%;max-width:1600px;justify-self:center;display:grid;grid-template-columns:minmax(280px,.84fr) minmax(0,1.3fr);align-items:center;gap:1.1vw;min-height:0}
.dk-copy{position:relative;z-index:1;padding-left:clamp(0px,1.7vw,32px);padding-right:10px}
.dk-kicker{display:flex;align-items:center;gap:10px;font-family:'Geist Mono',ui-monospace,monospace;font-size:12px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:var(--green);margin:0 0 clamp(16px,2.3vh,27px)}
.dk-kicker:before{content:'✦';width:auto;height:auto;background:none;font-size:13px}
.dk-title{font-family:'Figtree',system-ui,sans-serif;font-weight:500;letter-spacing:-.045em;text-transform:none;font-size:clamp(35px,min(4.4vw,7.7vh),80px);line-height:1.04;max-width:14ch;margin:0;text-wrap:balance;color:var(--ink)}
.dk-sub{max-width:39ch;font-size:clamp(15px,1.22vw,20px);line-height:1.55;color:var(--sub);margin:clamp(13px,2.3vh,25px) 0 0}
.dk-team{margin-top:clamp(16px,3.3vh,36px);align-items:flex-start;gap:12px;display:flex}
.dk-team[hidden]{display:none}
.dk-teammark{width:4px;height:34px;background:linear-gradient(180deg,var(--gold),var(--gold2),var(--orchid));border-radius:2px}
.dk-team small,.dk-team b{display:block}
.dk-team small{font-family:'Geist Mono',ui-monospace,monospace;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--sub);font-weight:500;margin:0 0 5px}
.dk-team b{font-size:14px;font-weight:500}
.dk-figure{margin:0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0;position:relative}
.dk-figure canvas{display:block;width:100%;height:auto;max-height:65vh;object-fit:contain;aspect-ratio:760/535}
.dk-beat{font-size:12px;color:var(--sub);letter-spacing:.015em;margin:2px 0 0;text-align:center;line-height:1.4}
.dk-foot{width:100%;max-width:1660px;justify-self:center;display:flex;align-items:center;gap:25px;border-top:1px solid var(--line);min-height:83px}
.dk-hint{margin:0 auto 0 0;white-space:nowrap;font-size:12px;color:var(--muted)}
.dk-hint span{display:inline-block;color:var(--green);margin-right:6px;animation:dk-nudge 1.6s ease-in-out infinite}
.dk-nav{display:flex;align-items:center;gap:4px;position:relative}
.dk-nav button{position:relative;z-index:1;padding:8px 11px;background:transparent;border:0;font-size:12px;border-radius:99px;color:var(--muted);transition:color .3s}
.dk-nav button[aria-current="step"]{color:var(--gold);font-weight:700}
.dk-pill{position:absolute;left:0;top:0;width:0;height:0;border-radius:99px;background:#FFFFFF;box-shadow:0 4px 14px -6px rgba(91,79,224,.45),inset 0 0 0 1px #DCD7FA;transition:transform .5s cubic-bezier(.3,.9,.2,1),width .5s cubic-bezier(.3,.9,.2,1)}
.dk-arrows{display:flex;gap:6px}
.dk-arrows button{width:35px;height:35px;padding:0;border-radius:50%;background:rgba(255,255,255,.7);border:1px solid #C9C3F5;color:var(--gold);font-size:20px;line-height:1}
.dk-arrows button:disabled{opacity:.28;cursor:default}
.dk-reader:before,.dk-reader:after{content:'';position:absolute;border-radius:50%;pointer-events:none;z-index:-1;will-change:transform;animation:dk-drift 19s ease-in-out infinite alternate}
.dk-reader:before{width:56vw;height:56vw;right:-6vw;top:-8vh;background:radial-gradient(circle,rgba(201,195,245,.45) 0%,rgba(201,195,245,0) 62%)}
.dk-reader:after{width:46vw;height:46vw;left:-14vw;bottom:-22vh;background:radial-gradient(circle,rgba(150,222,236,.40) 0%,rgba(150,222,236,0) 62%);animation-duration:25s;animation-direction:alternate-reverse}
.dk-progress{position:absolute;left:0;right:0;top:0;height:3px;z-index:5}
.dk-progress i{display:block;height:100%;background:linear-gradient(90deg,var(--gold),var(--gold2),var(--orchid));transform:scaleX(0);transform-origin:0 50%;transition:transform .25s linear}
.dk-num{position:absolute;left:-.07em;top:-.52em;z-index:-1;font:300 clamp(110px,12.5vw,220px)/1 'Figtree',system-ui,sans-serif;letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1.2px rgba(91,79,224,.16);pointer-events:none;user-select:none}
.dk-title .w{display:inline-block;opacity:0;transform:translateY(.42em) rotate(2deg);filter:blur(5px);animation:dk-word .75s cubic-bezier(.2,.75,.25,1) forwards;animation-delay:calc(var(--i)*60ms + 60ms)}
.dk-title .hl{color:var(--gold)}
@supports (-webkit-background-clip:text) or (background-clip:text){.dk-title .hl .w{background:linear-gradient(95deg,#5B4FE0 0%,#2F9BBA 60%,#B05FD0 120%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;padding-bottom:.06em}}
.dk-enter .dk-kicker{animation:dk-slide .6s cubic-bezier(.2,.8,.2,1) both}
.dk-enter .dk-num{animation:dk-numin 1.1s cubic-bezier(.2,.8,.2,1) both}
.dk-enter .dk-sub{animation:dk-up .7s .28s cubic-bezier(.2,.8,.2,1) both}
.dk-enter .dk-team{animation:dk-up .6s .5s both}
.dk-enter+.dk-figure .dk-beat{animation:dk-up .6s .35s both}
.dk-chips{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:clamp(14px,2.4vh,24px) 0 0;padding:0}
.dk-chips li{display:flex;align-items:center;gap:7px;padding:6px 12px 6px 9px;border-radius:8px;background:rgba(255,255,255,.85);border:1px solid #E2DEFA;font-family:'Geist Mono',ui-monospace,monospace;text-transform:uppercase;letter-spacing:.04em;font-size:11px;font-weight:500;color:var(--ink);box-shadow:0 2px 8px -4px rgba(91,79,224,.25);animation:dk-chip .55s cubic-bezier(.3,1.4,.5,1) both;animation-delay:calc(.42s + var(--i)*90ms)}
.dk-chips li:before{content:'';width:7px;height:7px;border-radius:50%;background:linear-gradient(135deg,#5B4FE0,#3AA9C4 60%,#B76BD6);box-shadow:none}
.dk-chips.done li:before{content:'✓';width:auto;height:auto;background:none;box-shadow:none;color:var(--green);font-size:12px}
.dk-cta{display:inline-flex;align-items:center;gap:10px;margin-top:clamp(16px,3vh,30px);padding:14px 20px;border-radius:6px;background:var(--iris);color:#FFFFFF;box-shadow:0 10px 28px -10px rgba(91,79,224,.55)!important;text-decoration:none;font-family:'Geist Mono',ui-monospace,monospace;text-transform:uppercase;letter-spacing:.04em;font-weight:500;font-size:13px;position:relative;overflow:hidden;box-shadow:none;animation:dk-up .6s .6s both}
.dk-cta[hidden]{display:none}
.dk-cta:after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(250,250,251,.3) 50%,transparent 65%);transform:translateX(-110%);animation:dk-shine 3.4s 1.4s infinite}
.dk-cta span{transition:transform .25s}.dk-cta:hover span{transform:translate(2px,-2px)}
.dk-clock{position:absolute;top:1.5%;right:1%;z-index:2;display:flex;align-items:center;gap:8px;padding:7px 13px 7px 11px;border-radius:99px;background:rgba(255,255,255,.84);border:1px solid #E2DEFA;box-shadow:0 8px 22px -14px rgba(91,79,224,.55);font-size:11px;color:var(--muted);backdrop-filter:blur(6px)}
.dk-clock i{width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#5B4FE0,#3AA9C4);animation:dk-live 1.8s infinite}
.dk-clock b{font-size:14px;color:var(--ink);font-variant-numeric:tabular-nums;letter-spacing:.03em}
@keyframes dk-drift{to{transform:translate(-5vw,6vh) scale(1.12)}}
@keyframes dk-word{to{opacity:1;transform:none;filter:blur(0)}}
@keyframes dk-marker{to{background-size:100% 100%}}
@keyframes dk-slide{from{opacity:0;transform:translateX(-22px)}}
@keyframes dk-up{from{opacity:0;transform:translateY(14px)}}
@keyframes dk-numin{from{opacity:0;transform:translateY(40px) scale(.9)}}
@keyframes dk-chip{from{opacity:0;transform:translateY(10px) scale(.85)}}
@keyframes dk-shine{55%,100%{transform:translateX(110%)}}
@keyframes dk-live{0%{box-shadow:0 0 0 0 rgba(91,79,224,.5)}70%,100%{box-shadow:0 0 0 9px rgba(91,79,224,0)}}
@keyframes dk-nudge{50%{transform:translateY(4px)}}
@media(min-width:1600px){.dk-main{gap:40px}}
@media(max-width:980px){.dk-reader{grid-template-rows:58px 1fr auto}.dk-hint{display:none}.dk-foot{justify-content:space-between;min-height:67px}.dk-nav{gap:0}.dk-nav button{padding-inline:9px}.dk-copy{padding-left:0}}
@media(max-width:700px){.dk-reader{padding:0 20px;grid-template-rows:45px 1fr 55px}.dk-head{font-size:10px}.dk-brand{font-size:15px}.dk-main{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);align-content:center;gap:0;padding:clamp(10px,2.1svh,22px) 0 4px}.dk-copy{padding:0}.dk-kicker{font-size:9px;gap:8px;margin:0 0 7px}.dk-kicker:before{width:17px}.dk-title{font-size:clamp(28px,7.4vw,43px);max-width:23ch;line-height:1.02}.dk-sub{font-size:clamp(13px,3.5vw,16px);line-height:1.38;max-width:48ch;margin:8px 0 0}.dk-team{margin-top:9px;gap:8px;align-items:center}.dk-teammark{height:14px;width:3px}.dk-team small,.dk-team b{display:inline}.dk-team small{font-size:8px;letter-spacing:.09em;margin-right:7px}.dk-team b{font-size:11px}.dk-figure{width:100%;height:100%;justify-content:center}.dk-figure canvas{width:100%;height:auto;max-height:calc(100% - 24px);object-fit:contain}.dk-beat{font-size:11px;margin:0}.dk-foot{min-height:0;gap:5px}.dk-nav{gap:9px;align-items:center}.dk-nav button{padding:0;width:20px;height:32px;border-radius:0;font-size:0}.dk-nav button:after{content:'';display:block;width:100%;height:3px;background:#DCD7FA;border-radius:3px}.dk-nav button[aria-current="step"]:after{background:var(--green)}.dk-arrows button{height:31px;width:31px;font-size:17px}.dk-num,.dk-pill{display:none}.dk-chips{gap:5px;margin-top:9px}.dk-chips li{font-size:10px;padding:4px 9px 4px 7px;gap:5px}.dk-chips li:before{width:5px;height:5px}.dk-cta{padding:9px 16px;font-size:13px;margin-top:10px}.dk-clock{top:0;right:0;padding:4px 9px;font-size:10px;gap:6px}.dk-clock b{font-size:11px}.dk-clock span{display:none}}
@media(max-height:540px) and (min-width:701px){.dk-reader{grid-template-rows:38px 1fr 45px}.dk-foot{min-height:0}.dk-kicker,.dk-team{margin-block:9px}.dk-title{font-size:31px}.dk-sub{font-size:13px;margin-top:7px}.dk-figure canvas{max-height:66vh}.dk-chips,.dk-num{display:none}.dk-cta{margin-top:10px;padding:9px 16px}}
@media(prefers-reduced-motion:reduce){.dk-story *,.dk-story *:before,.dk-story *:after{animation:none!important;transition:none!important}.dk-title .w{opacity:1;transform:none;filter:none}.dk-title .hl{background-size:100% 100%}}
`;

function initStoryboard(root, { ctaLink = "#", offsetTop = 0 } = {}) {
 if (!root) return;
 const scenes = SCENES, CTA_LINK = ctaLink || "#";
 root.style.setProperty("--dk-top", (offsetTop || 0) + "px");
 const navBtns = scenes.map((s, i) => '<button type="button" aria-label="Cena ' + (i + 1) + ' · ' + s.label + '">' + s.nav + '</button>').join("");
 root.innerHTML = '<style>' + CSS + '</style>' +
  '<div class="dk-reader"><div class="dk-progress" aria-hidden="true"><i></i></div>' +
  '<header class="dk-head"><span class="dk-brand">DRASTIKOS</span><span>Storyboard de Soluções</span></header>' +
  '<div class="dk-main"><article class="dk-copy" aria-live="polite" aria-atomic="true"><span class="dk-num" aria-hidden="true">24h</span><p class="dk-kicker"></p><h2 class="dk-title"></h2><p class="dk-sub"></p><ul class="dk-chips"></ul>' +
  '<div class="dk-team" hidden><i class="dk-teammark"></i><div><small>Na sua equipe</small><b></b></div></div>' +
  '<a class="dk-cta" href="#" target="_blank" rel="noopener noreferrer" hidden>Quero minha equipe 24h <span aria-hidden="true">↗</span></a></article>' +
  '<figure class="dk-figure"><div class="dk-clock" aria-hidden="true"><i></i><b>02:59</b><span>enquanto você dorme</span></div><canvas width="1520" height="1070" role="img"></canvas><figcaption class="dk-beat"></figcaption></figure></div>' +
  '<footer class="dk-foot"><p class="dk-hint"></p><nav class="dk-nav" aria-label="Cenas do storyboard"><i class="dk-pill" aria-hidden="true"></i>' + navBtns + '</nav>' +
  '<div class="dk-arrows"><button type="button" class="dk-prev" aria-label="Cena anterior">↑</button><button type="button" class="dk-next" aria-label="Próxima cena">↓</button></div></footer></div>';
 const $ = (q) => root.querySelector(q);
 const canvas = $("canvas"), ctx = canvas.getContext("2d");

 /* ---------- desenho (pirâmide, céu, robôs, efeitos) ---------- */
 const W=760,H=535,scale=2, pi=Math.PI,tau=2*pi;
const mix=(a,b,k)=>a+(b-a)*k, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const win=(p,k)=>ease(1-Math.abs(p-k));
let origin=346;
const iso=(x,y,z)=>[380+.97*(x-y),origin+.38*(x+y)-z];
function fillPath(path,fill,stroke=null,lw=1){ctx.fillStyle=fill;ctx.fill(path);if(stroke){ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.stroke(path)}}
function grad(x,y,ex,ey,stops){const g=ctx.createLinearGradient(x,y,ex,ey);for(const [n,c] of stops)g.addColorStop(n,c);return g}
function ellipse(x,y,rx,ry,fill,stroke=null,lw=1){let p=new Path2D();p.ellipse(x,y,rx,ry,0,0,tau);fillPath(p,fill,stroke,lw)}
function rr(x,y,w,h,r,fill,stroke=null,lw=1){let p=new Path2D();p.roundRect(x,y,w,h,r);fillPath(p,fill,stroke,lw)}
function line(points,stroke,lw=1){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}
function chars(s,x,y,size,col,weight='600',align='center'){ctx.save();ctx.fillStyle=col;ctx.font=weight+' '+size+'px Arial, sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore()}
function boundary(cx,cy,half,rad,z){
 let points=[];for(const [x,y,a] of [[half-rad,half-rad,0],[-half+rad,half-rad,90],[-half+rad,-half+rad,180],[half-rad,-half+rad,270]]){
  for(let i=0;i<=8;i++){const ang=(a+90*i/8)*pi/180;points.push(iso(cx+x+rad*Math.cos(ang),cy+y+rad*Math.sin(ang),z))}}
 const path=new Path2D();path.moveTo(...points[0]);for(const q of points.slice(1))path.lineTo(...q);path.closePath();return path
}
function slab(cx,cy,z,r,depth,top,side,edge=null,rad=14){
 let topPath=boundary(cx,cy,r,Math.min(rad,r*.43),z);
 for(let j=depth;j>0;j-=2){ctx.fillStyle=side;ctx.fill(boundary(cx,cy,r,Math.min(rad,r*.43),z-j))}
 fillPath(topPath,top,edge,1);
}
function floor(){
 ctx.save();
 const v=ctx.createRadialGradient(380,374,22,380,374,365);v.addColorStop(0,'rgba(110,98,232,.18)');v.addColorStop(1,'rgba(110,98,232,0)');
 for(let j=-560;j<=560;j+=52){line([[380+j-480,219],[380+j+480,219+960*.39]],v,.8);line([[380+j+480,219],[380+j-480,219+960*.39]],v,.8)}
 ctx.restore()
}
function shadow(x,y,rx,ry,a){ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,.12,0,0,1);g.addColorStop(0,'rgba(52,44,120,'+a+')');g.addColorStop(.56,'rgba(60,52,135,'+a*.49+')');g.addColorStop(1,'rgba(70,62,150,0)');ellipse(0,0,1,1,g);ctx.restore()}
// cada camada acende na cor de uma faceta do vidro da logo (Instagram, Anúncios, CRM, Atendimento)
const LAYER_RGB=[[183,107,214],[58,169,196],[79,143,224],[91,79,224]];
function plate(i,z,activity,end,t){
 const r=[148,139,130,120,102][i];const by=iso(0,0,z)[1];
 const side=grad(85,by,665,by,[[0,'#BDB5F2'],[.25,'#D6EEF6'],[.49,'#F3F1FE'],[.51,'#E4E0FB'],[.82,'#F2D9F0'],[1,'#B8AEEE']]);
 if(i<4){
  const lamp=clamp(activity+end*.9),c=LAYER_RGB[i];
  const led=lamp>.05?'rgb('+Math.round(mix(214,c[0],lamp))+','+Math.round(mix(209,c[1],lamp))+','+Math.round(mix(246,c[2],lamp))+')':'#D6D1F6';
  if(lamp>.05){ctx.save();ctx.shadowColor='rgba('+c.join(',')+','+(.55*lamp)+')';ctx.shadowBlur=18*lamp;slab(0,0,z-8,r-.4,4.5,led,led,null,16);ctx.restore()}
  else slab(0,0,z-8,r-.4,4.5,led,led,null,16);
 }
 slab(0,0,z,r,i<4?9:12,grad(210,by-70,506,by+90,[[0,'#FFFFFF'],[.45,'#F5F3FE'],[.75,'#EEF8FB'],[1,'#F6ECF8']]),side,'#D3CDF6',16);
 if(i<4){
  const edgeR=iso(r-14,r,z-4), edgeL=iso(-r+15,r,z-4);
  line([edgeR,edgeL],'rgba(255,255,255,.75)',.75);
  for(let bit=0;bit<3;bit++){const [x,y]=iso(r-28-bit*8,r,z-7);ellipse(x,y,1.4,1.1,bit===0&&activity>.6?'#5B4FE0':'#A79FE6')}
  const [x,y]=iso(r,r-45,z-6);line([[x,y],[x+16,y-6]],'#A79FE6',1.6);
 }
 fillPath(boundary(0,0,r-7,12,z+.2),'transparent','rgba(150,138,230,.38)',.9);
 if(i!==4)return;
 const cols=['#5B4FE0','#3AA9C4','#B76BD6','#8FC9F0'],sides=['#463BC2','#2C8AA3','#9450B5','#6AA9D6'];
 const arr=[[-13,-13],[13,-13],[-13,13],[13,13]];
 arr.forEach(([x,y],j)=>slab(x,y,z+3.2,10.7,3.2,cols[j],sides[j],null,4));
 ctx.save();const [nx,ny]=iso(0,42,z+1);ctx.transform(.95,.36,-.52,.62,nx,ny);
 chars(end>.52?'24h':'DRASTIKOS',0,0,end>.52?15:7.1,'#4A3FC4','700');ctx.restore()
}
function glyph(kind,x,y,s,color){ctx.save();ctx.translate(x,y);ctx.scale(s,s);let p;
 if(kind==='check'){line([[-6,0],[-1,5],[7,-5]],color,2.5)}
 if(kind==='mail'){rr(-8,-6,16,12,2,'transparent',color,1.6);line([[-7,-5],[0,1],[7,-5]],color,1.6)}
 if(kind==='bell'){p=new Path2D('M -6 3 Q -4 1 -4 -2 Q -4 -7 0 -7 Q 4 -7 4 -2 Q 4 1 6 3 Z');fillPath(p,'transparent',color,1.5);line([[-1,5],[1,5]],color,1.7)}
 if(kind==='search'){ellipse(-2,-2,4.8,4.8,'transparent',color,1.8);line([[2,2],[7,7]],color,2)}
 if(kind==='post'){rr(-7,-7,14,14,3.8,'transparent',color,1.6);ellipse(0,0,3.2,3.2,'transparent',color,1.4);ellipse(4,-4,1,1,color)}
 ctx.restore()}
function taskTile(x,y,kind,phase,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);
 rr(-15,-11,30,23,5,'#C9C3F5');rr(-15,-13,30,23,5,'#FFFFFF','#B3ABEE',1);glyph(kind,0,-1,.81,'#5B4FE0');ctx.restore()}
function limb(points,fill){line(points,'#3B3470',5.2);line(points,fill,3.6);const [a,b]=points[1];ellipse(a,b,2.8,2.5,'#C9C3F5','#4A4380',.7)}
function robot(x,y,kind,tool,dir,t,reach,seed){
 ctx.save();ctx.translate(x,y);ctx.scale(dir,1);const pulse=(Math.sin(t*2.5+seed)*1.3), arm=ease(reach), bob=pulse-.8*arm;
 const clay=kind==='clay',light=clay?'#F1EEFE':'#FFFFFF',mid=clay?'#CFC8F7':'#E3F2F9',dark=clay?'#9E95E6':'#A9CFE3',rim=clay?'#8F85DE':'#93BFD8',ink='#2B2650';
 shadow(0,0,28,8,.18);
 for(const s of [-1,1]){limb([[s*7,-17],[s*10,-8],[s*10,-5]],'#B7AFEE');rr(s*10-6,-7,14,7,3.1,mid,rim,.8)}
 ctx.translate(0,bob);
 const bodyG=grad(-13,-40,17,-17,[[0,light],[.54,mid],[1,dark]]);
 rr(-13,-40,28,25,8,bodyG,rim,.9);rr(-5,-31,9,4,1.6,clay?'#5B4FE0':'#3AA9C4');ellipse(7,-29,1.35,1.35,'#B76BD6');
 limb([[-10,-34],[-17,-27],[-16,-19]],dark);rr(-19,-22,6.5,7,2.6,mid,rim,.7);
 const hx=17+9*arm,hy=-27-7*arm;limb([[12,-35],[18,-28],[hx+1,hy]],dark);
 rr(hx-2,hy-3,7,7,2.8,light,rim,.8);
 ctx.save();ctx.translate(0,-54);ctx.rotate(.026*Math.sin(t*2+seed)+.055*arm);
 if(!clay){line([[-8,-14],[-11,-23]],ink,1.7);ellipse(-11,-24,2.4,2.4,'#B76BD6')}
 const g=grad(-21,-17,23,17,[[0,light],[.43,mid],[1,dark]]);
 rr(-22,-16,45,34,13,g,rim,1);
 rr(-16,-2,36,15,6.6,grad(-18,-4,19,12,[[0,'#1E1A3D'],[1,'#3B3470']]),'#3B3470',.8);
 let blink=(t+seed)%4.8;const eye=blink>4.51&&blink<4.72?.7:2.6;
 const eyeC=clay?'#B9B2FF':'#9FE6F5';ellipse(-5,4.5,1.5,eye,eyeC);ellipse(9,4.5,1.5,eye,eyeC);
 if(clay){for(let j=0;j<10;j++){const a=j*tau/10;line([[1+Math.cos(a)*2,-8+Math.sin(a)*1.5],[1+Math.cos(a)*6,-8+Math.sin(a)*4.4]],'#8F85DE',1.1)}}
 else{for(let j=0;j<5;j++){const a=j*tau/5;ctx.save();ctx.translate(1+Math.cos(a)*2,-8+Math.sin(a)*1.4);ctx.rotate(a);ellipse(0,0,3.7,1.9,'transparent','#7FB8D6',.9);ctx.restore()}}
 if(tool==='headset'){let p=new Path2D('M-21 1 C-26 -24 17 -28 24 -1');ctx.strokeStyle='#4A4380';ctx.lineWidth=2.9;ctx.stroke(p);rr(-24,-3,5.5,10,2.6,'#5B4FE0');line([[-20,5],[-17,13],[-5,14]],ink,1.8);ellipse(-5,14,2.4,1.6,ink)}
 if(tool==='pencil'){line([[-20,-1],[-7,-22]],'#5B4FE0',3.4);line([[-18,-3],[-8,-20]],'#D9D4FA',1.8)}
 ctx.restore();
 if(tool==='glass'){const px=hx+3,py=hy-3;line([[px,py],[px+4,py-7]],'#4A4380',2.6);ellipse(px+8,py-12,7,7,'rgba(220,242,250,.65)','#3AA9C4',2)}
 if(tool==='brush'){line([[hx+2,hy+1],[hx+10,hy-13]],'#B76BD6',2.7);line([[hx+10,hy-13],[hx+12,hy-17]],'#4A4380',2.5)}
 ctx.restore()}
function phone(x,y,mode,done,t,shake=0){
 ctx.save();ctx.translate(x,y);shadow(0,1,26,6,.16);ctx.rotate(-.105+shake);
 rr(-15,-55,32,55,5,'#2B2650','#1E1A3D',1.5);
 rr(-12,-51,26,46,4,'#F4F2FE');line([[-4,-48],[5,-48]],'#C9C3F5',1.2);
 if(mode==='time'){chars('03:00',1,-38,7.2,'#2B2650','700');rr(-8,-28,18,14,3,'#5B4FE0');glyph('mail',1,-21,.66,'#FFFFFF')}
 else{glyph(done?'check':'post',1,-28,1,done?'#3AA9C4':'#8F85DE')}
 rr(-3,-3,8,1.4,.7,'#C9C3F5');ctx.restore()}
function deskDisplay(x,y,title,kind,done){ctx.save();ctx.translate(x,y);shadow(0,2,34,6,.16);line([[0,-16],[0,-2]],'#8F85DE',4);rr(-14,-3,29,4,2,'#C9C3F5');rr(-31,-47,62,34,5,'#2B2650','#1E1A3D',1);
 rr(-28,-44,56,27,3,done?'#E8F7FB':'#F4F2FE');glyph(kind,0,-35,.61,done?'#3AA9C4':'#8F85DE');chars(title,0,-24,7.3,'#2B2650','700');ctx.restore()}
function fileBox(x,y,t){ctx.save();ctx.translate(x,y);shadow(0,0,26,5,.13);
 rr(-22,-18,44,18,3,'#B7AFEE');for(let i=0;i<3;i++){let lift=i===2?4*Math.sin(t*1.5):0;rr(-18+i*2,-32+i*3+lift,30,22,2,['#D9D4FA','#EAF5FB','#FFFFFF'][i],'#B3ABEE',.6);line([[-12,-23+i*3+lift],[0,-23+i*3+lift]],'#A79FE6',1)}
 rr(-22,-15,44,16,3,'#C9C3F5','#8F85DE',.8);rr(-6,-10,12,4,1,'#F1EEFE');ctx.restore()}
function board(x,y,done){ctx.save();ctx.translate(x,y);shadow(0,0,29,6,.13);
 rr(-23,-37,46,36,3.5,'#FFFFFF','#B3ABEE',1);
 rr(-23,-37,46,8,3,'#5B4FE0');for(let j=0;j<2;j++)for(let i=0;i<4;i++){const px=-17+i*9,py=-23+j*9;rr(px,py,6,6,1,j===1&&i===1&&done?'#B76BD6':'#E6E2FB')}
 if(done)glyph('check',-5,-11,.33,'#FFFFFF');ctx.restore()}
function strips(x,y,cut=0,sel=0){ctx.save();ctx.translate(x,y);ctx.rotate(-.08);
 rr(-28,-25,57,11,2,'#F4F2FE','#C9C3F5',.6);chars('modelo grátis',0,-19,6,'#8B89A6','600');
 if(cut>0)line([[-24,-19.5],[-24+48*cut,-19.5]],'#B76BD6',1.3);
 if(sel>0)sprite(8,-6,40,sel*.7);
 rr(-24,-12,65,12,2,'#FFFFFF',sel>0?'rgba(58,169,196,'+(.45+.55*sel)+')':'#C9C3F5',sel>0?1.4:.7);chars('advogado contratual',8,-5,5.8,'#2B2650','600');ctx.restore()}
function workstation(service,z,progress,t){
 const pos=iso(0,0,z);const size=[0,.98,1.00,1.02,1.05][service];
 const intro=ease((progress-.30)/.65);if(intro<.004)return;
 const phase=(t%6.4)/6.4; const transfer=ease((phase-.20)/.50);
 ctx.save();ctx.globalAlpha=intro;ctx.translate(pos[0],pos[1]+27);ctx.scale(size,size*(.82+.18*intro));
 shadow(0,7,135,30,.075);
 {const lg=ctx.createRadialGradient(0,0,8,0,0,150);lg.addColorStop(0,'rgba(233,228,255,.7)');lg.addColorStop(1,'rgba(233,228,255,0)');ctx.save();ctx.scale(1,.42);ctx.fillStyle=lg;ctx.beginPath();ctx.arc(0,0,150,0,tau);ctx.fill();ctx.restore()}
 const left=-65,right=60;
 if(service===1){phone(-127,-4,'time',false,t,phase<.24?Math.sin(t*48)*.07*(1-phase/.24):0);deskDisplay(120,14,transfer>.7?'09:30':'AGENDA','check',transfer>.7)}
 if(service===2){fileBox(-123,2,t);deskDisplay(122,14,transfer>.75?'ENVIADO':'RETORNO','bell',transfer>.75)}
 if(service===3){strips(-120,6,ease((phase-.3)/.14),ease((phase-.46)/.1));deskDisplay(128,13,transfer>.74?'ANÚNCIO ATIVO':'ANÚNCIO','search',transfer>.74)}
 if(service===4){phone(13,-12,'approve',phase>.52,t);board(128,13,phase>.73)}
 robot(left,12,'clay',['','headset','pencil','glass','brush'][service],1,t,Math.sin(pi*ease((phase-.08)/.67)),service*.31);
 robot(right,17,'ivory',service===1?'headset':service===4?'pencil':'',-1,t,Math.sin(pi*ease((phase-.22)/.73)),service*.81+1);
 const item=['','mail','bell','search','post'][service],tp=ph=>{const tr=ease((ph-.20)/.50),sc=ease((ph-.72)/.22);return[mix(-43,40,tr)+sc*63,mix(-13,-9,tr)-8*Math.sin(tr*pi)-sc*7]};
 const [tx,ty]=tp(phase),vis=ease(phase/.075)*(1-ease((phase-.91)/.09));
 for(const g of [.06,.04,.02]){const [gx,gy]=tp(phase-g);if(Math.hypot(gx-tx,gy-ty)<2)continue;ctx.save();ctx.globalAlpha*=vis*(.46-g*5.5);rr(gx-15,gy-13,30,23,5,'#DCD7FA');ctx.restore()}
 ctx.save();ctx.globalAlpha*=vis;taskTile(tx,ty,item,phase,-.09+.1*transfer);ctx.restore();
 if(service===4&&phase>.49&&phase<.76){ctx.save();ctx.globalAlpha*=Math.sin(pi*(phase-.49)/.27);rr(-23,-88,92,18,7,'#F4F2FE','#C9C3F5',.8);chars('Você aprovou ✓',23,-79,9.4,'#4A3FC4');ctx.restore()}
 const cy0=service===4?-13:-23;
 if(phase>.70&&phase<.95){const q=(phase-.7)/.25;ctx.save();ctx.globalAlpha*=(1-q);ellipse(121,cy0,15+q*14,8+q*9,'transparent','#3AA9C4',1.25);
  for(let n=0;n<8;n++){const a=n*tau/8+.4,r1=12+q*22,r2=r1+4+q*5;line([[121+Math.cos(a)*r1,cy0+Math.sin(a)*r1*.7],[121+Math.cos(a)*r2,cy0+Math.sin(a)*r2*.7]],n%2?'#B76BD6':'#8FD3E6',1.5)}ctx.restore()}
 if(service===1){
  if(phase<.26){const q=phase/.26;ctx.save();ctx.strokeStyle='#5B4FE0';ctx.lineWidth=1.5;ctx.lineCap='round';for(let n=0;n<2;n++){const f=(q*2.2+n*.5)%1;ctx.globalAlpha=intro*(1-f);for(const sd of [0,pi]){ctx.beginPath();ctx.arc(-126,-31,20+f*16,sd-.55,sd+.55);ctx.stroke()}}ctx.restore()}
  bubble(-131,-66,'Preciso de um advogado',env(phase,.04,.42));bubble(66,-68,'...',env(phase,.44,.66),{dir:-1});bubble(124,-40,'Consulta marcada ✓',env(phase,.74,.99),{fill:'#E6F6FA',stroke:'#A6DCEA',color:'#1F6F86'})}
 if(service===2){bubble(-118,-38,'Retorno: hoje, 14h',env(phase,.04,.5),{dir:-1});bubble(124,-40,'Mensagem enviada ✓✓',env(phase,.76,.99),{fill:'#E6F6FA',stroke:'#A6DCEA',color:'#1F6F86'})}
 if(service===3){const full='advogado contratual',typed=full.slice(0,Math.floor(clamp(phase/.26)*full.length));
  ctx.save();ctx.globalAlpha*=env(phase,0,.97,.04);rr(-196,-94,132,20,10,'#FFFFFF','#C9C3F5',.9);glyph('search',-184,-84,.5,'#5B4FE0');chars(typed,-175,-83.5,7.6,'#2B2650','700','left');
  ctx.font='700 7.6px Arial, sans-serif';const cw=ctx.measureText(typed).width;if(phase<.34&&now*2.4%1<.6)line([[-174+cw,-89],[-174+cw,-78]],'#5B4FE0',1);ctx.restore();
  const ck=env(phase,.72,.95,.04);if(ck>0){ctx.save();ctx.globalAlpha*=ck;ctx.translate(132,-22+3*Math.max(0,Math.sin((phase-.72)*40)));fillPath(cursor,'#2B2650','#FFFFFF',1.1);ctx.restore()}}
 if(service===4){bubble(15,-74,'Posso publicar?',env(phase,.2,.47));
  for(let n=0;n<4;n++){const q=clamp((phase-.75-n*.045)/.2);if(q<=0||q>=1)continue;ctx.save();ctx.globalAlpha*=Math.sin(pi*q);ctx.translate(118+n*8+Math.sin(q*7+n)*4,-36-q*46);ctx.scale(1.3,1.3);fillPath(heart,['#B76BD6','#5B4FE0','#3AA9C4','#D96AB8'][n]);ctx.restore()}}
 ctx.restore()
}
/* ===== v2 · céu, relógio 24h, partículas, órbita, balões ===== */
let sx=0,sy=0,now=0;
const backOut=x=>{x=clamp(x)-1;return 1+2.7*x*x*x+1.7*x*x};
const env=(x,a,b,r=.05)=>clamp((x-a)/r)*clamp((b-x)/r);
const rgb=(a,b,k)=>'rgb('+a.map((v,n)=>Math.round(mix(v,b[n],k))).join(',')+')';
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const stars=Array.from({length:38},()=>{const a=rnd()*tau,r=Math.sqrt(rnd())*188;return[Math.cos(a)*r,Math.sin(a)*r,.45+rnd()*1.05,rnd()*tau]});
const motes=Array.from({length:34},()=>[rnd()*W,rnd()*H,.8+rnd()*1.6,5+rnd()*12,rnd()*tau]);
const glow=document.createElement('canvas');glow.width=glow.height=48;{const g=glow.getContext('2d'),r=g.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(190,180,250,.75)');r.addColorStop(1,'rgba(160,215,240,0)');g.fillStyle=r;g.fillRect(0,0,48,48)}
const heart=new Path2D('M0 3.2C-7 -1.5 -4.5 -7.5 0 -3.6C4.5 -7.5 7 -1.5 0 3.2Z');
const cursor=new Path2D('M0 0L0 14L3.6 10.6L6.4 16.2L8.8 15L6.1 9.6L11 9.6Z');
function sprite(x,y,r,a){if(a<=0)return;ctx.save();ctx.globalAlpha*=Math.min(1,a);ctx.drawImage(glow,x-r,y-r,r*2,r*2);ctx.restore()}
function bubble(x,y,text,k,o={}){
 if(k<.02)return;ctx.save();ctx.translate(x,y);const s=.5+.5*backOut(k);ctx.scale(s,s);ctx.globalAlpha*=clamp(k*1.6);
 ctx.font='700 8px Arial, sans-serif';const dots=text==='...',w=dots?32:ctx.measureText(text).width+18,h=18,bx=o.dir<0?12-w:-12,by=-h-6,fill=o.fill||'#FFFFFF';
 rr(bx,by+2,w,h,9,'rgba(60,50,140,.14)');rr(bx,by,w,h,9,fill,o.stroke||'#D6D0F6',.8);
 const tail=new Path2D();tail.moveTo(-4.5,-7.2);tail.lineTo(0,0);tail.lineTo(4.5,-7.2);tail.closePath();fillPath(tail,fill);
 if(dots)for(let n=0;n<3;n++)ellipse(bx+w/2-7+n*7,by+h/2-2*Math.max(0,Math.sin(now*9-n*.9)),1.9,1.9,['#5B4FE0','#3AA9C4','#B76BD6'][n]);
 else chars(text,bx+w/2,by+h/2+.5,8,o.color||'#2B2650','700');
 ctx.restore()}
function backdrop(p,t,day,mins,A){
 const R=196*(.86+.14*A),cx=380+sx*12,cy=226+sy*7,night=1-day;
 ctx.save();ctx.globalAlpha=A;
 const halo=ctx.createRadialGradient(cx,cy,R*.8,cx,cy,R*1.5);
 halo.addColorStop(0,'rgba('+[mix(60,190,day),mix(50,180,day),mix(150,250,day)].map(Math.round)+','+mix(.24,.36,day)+')');halo.addColorStop(1,'rgba(246,244,255,0)');
 ctx.fillStyle=halo;ctx.fillRect(cx-R*1.5,cy-R*1.5,R*3,R*3);
 const disc=new Path2D();disc.arc(cx,cy,R,0,tau);
 // noite: índigo profundo · dia: vidro iridescente (lavanda → água → rosa), como a logo
 const g=ctx.createLinearGradient(cx-R*.7,cy-R,cx+R*.7,cy+R);g.addColorStop(0,rgb([30,26,70],[214,208,252],day));g.addColorStop(.5,rgb([42,36,98],[214,242,248],day));g.addColorStop(1,rgb([76,58,140],[248,220,244],day));
 ctx.fillStyle=g;ctx.fill(disc);ctx.save();ctx.clip(disc);
 if(night>.02){
  ctx.fillStyle='#F1EEFF';for(const[x,y,r,ph]of stars){ctx.globalAlpha=A*night*(.3+.7*Math.abs(Math.sin(t*.8+ph)));ctx.beginPath();ctx.arc(cx+x,cy+y*.9,r,0,tau);ctx.fill()}
  const q=(t%7.5)/7.5;if(q<.14){const k=q/.14,hx=cx-R*.75+k*R*1.1,hy=cy-R*.62+k*R*.42;ctx.globalAlpha=A*night*Math.sin(pi*k);const sg=ctx.createLinearGradient(hx,hy,hx-43,hy-16.5);sg.addColorStop(0,'rgba(225,245,252,.95)');sg.addColorStop(1,'rgba(200,190,255,0)');line([[hx,hy],[hx-43,hy-16.5]],sg,1.4)}
  const mx=cx+R*.44-p*7,my=cy-R*.52+p*11;ctx.globalAlpha=A*night;sprite(mx,my,46,.55);ellipse(mx,my,15,15,'#F1EEFF');ellipse(mx-4,my-3,3.4,3,'rgba(170,160,235,.5)');ellipse(mx+5,my+4,2.4,2.1,'rgba(170,160,235,.45)');ellipse(mx+4,my-6,1.6,1.5,'rgba(170,160,235,.4)')}
 ctx.globalAlpha=A;const hg=ctx.createRadialGradient(cx,cy+R*.95,0,cx,cy+R*.95,R*1.15);hg.addColorStop(0,'rgba(190,236,246,'+(.18+.5*day)+')');hg.addColorStop(1,'rgba(190,236,246,0)');ctx.fillStyle=hg;ctx.fillRect(cx-R,cy-R,R*2,R*2);
 const sk=ease((p-4.05)/.95);
 if(sk>0){const sy0=cy+R*.5-sk*R*.68;ctx.save();ctx.translate(cx,sy0);ctx.rotate(t*.06);ctx.globalAlpha=A*sk*.5;
  for(let n=0;n<16;n++){ctx.rotate(tau/16);const L=R*.42+8*Math.sin(t*1.3+n),ray=new Path2D();ray.moveTo(-5,44);ray.lineTo(0,44+L);ray.lineTo(5,44);ray.closePath();fillPath(ray,n%3===0?'rgba(255,214,240,.75)':n%3===1?'rgba(214,208,255,.75)':'rgba(200,240,250,.75)')}
  ctx.restore();ctx.globalAlpha=A*sk;sprite(cx,sy0,150,.8);ellipse(cx,sy0,38,38,'#FBE3F4');ellipse(cx,sy0,31,31,'#FFF7FC')}
 ctx.restore();
 ctx.globalAlpha=A;ctx.lineWidth=1;ctx.strokeStyle='rgba(91,79,224,.28)';ctx.stroke(disc);
 const Rr=R+16,ang=h=>h/24*tau-pi/2;
 for(let h=0;h<24;h++){const a=ang(h),big=h%6===0,r1=Rr-(big?4:2),r2=Rr+(big?5:2);line([[cx+Math.cos(a)*r1,cy+Math.sin(a)*r1],[cx+Math.cos(a)*r2,cy+Math.sin(a)*r2]],big?'rgba(91,79,224,.6)':'rgba(91,79,224,.28)',big?1.5:1)}
 const a0=ang(3),a1=ang(mins/60),arcG=ctx.createLinearGradient(cx-Rr,cy-Rr,cx+Rr,cy+Rr);arcG.addColorStop(0,'#5B4FE0');arcG.addColorStop(.5,'#3AA9C4');arcG.addColorStop(1,'#B76BD6');
 ctx.strokeStyle=arcG;ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.arc(cx,cy,Rr,a0,Math.max(a0+.001,a1));ctx.stroke();
 const kx=cx+Math.cos(a1)*Rr,ky=cy+Math.sin(a1)*Rr;sprite(kx,ky,16,.9+.1*Math.sin(t*4));ellipse(kx,ky,3.6,3.6,'#FFFFFF','#5B4FE0',1.6);
 ctx.restore()}
function ping(t,k){if(k<.02)return;ctx.save();for(let n=0;n<2;n++){const q=(t*.42+n*.5)%1,rx=292+q*120;ctx.globalAlpha=k*(1-q)*.6;ellipse(380,origin-4,rx,rx*.392,'transparent',n?'#3AA9C4':'#8F85DE',1.3)}ctx.restore()}
function orbit(t,k,side){if(k<.03)return;const oy=origin-36;
 if(side<0){ctx.save();ctx.globalAlpha=k*.5;ctx.setLineDash([2,6]);ellipse(380,oy,330,128,'transparent','#A79FE6',1.1);ctx.setLineDash([]);ctx.restore()}
 ['mail','bell','search','post'].forEach((kind,j)=>{const a=t*.5+j*tau/4,d=Math.sin(a);if((d<0?-1:1)!==side)return;const s=(.8+.25*(d+1)/2)*backOut(k);ctx.save();ctx.globalAlpha=k*(.55+.45*(d+1)/2);ctx.translate(380+Math.cos(a)*330,oy+d*128);ctx.scale(s,s);sprite(0,0,30,.5*k);taskTile(0,0,kind,0,0);ctx.restore()})}
function drawMotes(t,k){for(const[x0,y0,s,v,ph]of motes){const y=((y0-t*v)%H+H)%H+sy*14,x=x0+Math.sin(t*.5+ph)*10+sx*24;sprite(x,y,s*4.2,k*Math.max(0,.15+.35*Math.sin(t*1.2+ph)))}}
function renderScene(p,t,intro=1){
 now=t;ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,W,H);
 const levels=[4,3,2,1].map(k=>win(p,k));let sum=levels.reduce((a,b)=>a+b,0);const end=win(p,5);
 origin=343+64*sum;
 const A=ease(intro*1.5),day=ease((p-3.4)/1.6);
 backdrop(p,t,day,clockMins(p),A);
 floor();
 ctx.save();ctx.translate(sx*5,sy*3);
 ping(t,Math.max(1-clamp(p*1.6),end)*A);
 orbit(t,end,-1);
 shadow(381,origin+48,265,83,.22*A);
 let z=5;
 for(let i=0;i<5;i++){
   const s=4-i,a=i<4?levels[i]:0,closedLight=p<1?.24*(.5+.5*Math.cos(t*2-i*.85)):0,k=clamp(intro*2.1-i*.22);
   if(k>0){ctx.save();ctx.globalAlpha=clamp(k*3);plate(i,z+(1-backOut(k))*230,Math.max(a,closedLight),end,t);ctx.restore()}
   if(i<4&&a>.12)workstation(s,z+1,a,t);
   if(i<4)z+=15.4+145*a;
 }
 orbit(t,end,1);
 ctx.restore();
 drawMotes(t,A);
}

 /* ---------- interface e rolagem ---------- */
 const reader=$('.dk-reader'),copy=$('.dk-copy'),pill=$('.dk-pill'),bar=$('.dk-progress i'),cta=$('.dk-cta'),clockTime=$('.dk-clock b'),clockLabel=$('.dk-clock span'),btns=[...root.querySelectorAll('.dk-nav button')],prevB=$('.dk-prev'),nextB=$('.dk-next');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let current=-1,raw=0,lastDraw=-1000,ptx=0,pty=0,t0=null,visible=false,raf=0,snapTimer=0,alive=true;
 const top0=()=>offsetTop||0,stepH=()=>reader.clientHeight||innerHeight;
 const go=i=>{i=clamp(i,0,scenes.length-1);scrollTo({top:scrollY+root.getBoundingClientRect().top-top0()+i*stepH(),behavior:reduced.matches?'auto':'smooth'})};
 btns.forEach((b,i)=>{b.onclick=()=>go(i)});
 prevB.onclick=()=>go(current-1);nextB.onclick=()=>go(current+1);
 cta.href=CTA_LINK;cta.onclick=e=>{if(CTA_LINK==='#')e.preventDefault()};
 function movePill(){const b=btns[current];if(!b)return;pill.style.width=b.offsetWidth+'px';pill.style.height=b.offsetHeight+'px';pill.style.transform='translate('+b.offsetLeft+'px,'+b.offsetTop+'px)'}
 function buildTitle(h,title){h.textContent='';let n=0;
  for(const part of title.split(/(\[[^\]]+\])/)){if(!part.trim())continue;let box=h;
   if(part[0]==='['){box=document.createElement('span');box.className='hl';box.style.setProperty('--d',n);h.append(box)}
   for(const w of part.replace(/[\[\]]/g,'').trim().split(/\s+/)){const sp=document.createElement('span');sp.className='w';sp.style.setProperty('--i',n++);sp.textContent=w;box.append(sp,' ')}}}
 function setScene(i){
  if(current===i)return;current=i;const s=scenes[i];
  $('.dk-kicker').textContent=i>0&&i<5?'Camada '+String(i).padStart(2,'0')+' / '+s.label:s.kick;
  buildTitle($('.dk-title'),s.title);$('.dk-sub').textContent=s.sub;$('.dk-team b').textContent=s.team;$('.dk-team').hidden=!s.team;
  const ch=$('.dk-chips');ch.textContent='';ch.classList.toggle('done',i===5);s.chips.forEach((c,k)=>{const li=document.createElement('li');li.textContent=c;li.style.setProperty('--i',k);ch.append(li)});
  cta.hidden=i!==5;$('.dk-num').textContent=i>0&&i<5?String(i).padStart(2,'0'):'24h';
  $('.dk-beat').textContent=s.beat;canvas.setAttribute('aria-label',s.motion);
  prevB.disabled=i===0;nextB.disabled=i===scenes.length-1;
  btns.forEach((b,n)=>{if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});movePill();
  $('.dk-hint').innerHTML=i===5?'<span aria-hidden="true">↑</span> Role para rever as camadas':'<span aria-hidden="true">↓</span> Role para abrir as camadas';
  copy.classList.remove('dk-enter');void copy.offsetWidth;copy.classList.add('dk-enter');
 }
 const clockKeys=[179,180,250,320,375,420];
 function clockMins(p){const k=Math.min(4,Math.floor(p));return mix(clockKeys[k],clockKeys[k+1],clamp(p-k))}
 function updateClock(p){const m=Math.round(clockMins(p)),txt=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),lb=p<4.5?'enquanto você dorme':'bom dia ☀';
  if(clockTime.textContent!==txt)clockTime.textContent=txt;if(clockLabel.textContent!==lb)clockLabel.textContent=lb}
 // encaixe suave: ao parar de rolar no meio da seção, desliza até a cena mais próxima
 function scheduleSnap(){clearTimeout(snapTimer);if(reduced.matches)return;snapTimer=setTimeout(()=>{if(!alive)return;const p=(top0()-root.getBoundingClientRect().top)/stepH();if(p<=.02||p>=4.98)return;const k=Math.round(p);if(Math.abs(p-k)>.015)go(k)},180)}
 function onScroll(){raw=clamp((top0()-root.getBoundingClientRect().top)/stepH(),0,5);setScene(Math.round(raw));bar.style.transform='scaleX('+(raw/5).toFixed(4)+')';updateClock(raw);if(reduced.matches)renderScene(current,4.7);scheduleSnap()}
 function onResize(){onScroll();movePill()}
 // setas do teclado só funcionam enquanto a seção ocupa a tela; nas pontas, a página rola normalmente
 function onKey(e){if(e.altKey||e.ctrlKey||e.metaKey)return;const el=e.target;if(el&&(el.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)))return;
  const r=root.getBoundingClientRect();if(r.top>top0()+2||r.bottom<top0()+stepH()-2)return;
  const d={ArrowDown:1,PageDown:1,ArrowRight:1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1}[e.key];if(!d)return;const k=current+d;if(k<0||k>5)return;e.preventDefault();go(k)}
 function onPointer(e){if(e.pointerType!=='mouse')return;ptx=e.clientX/innerWidth*2-1;pty=e.clientY/innerHeight*2-1}
 // a animação de entrada começa quando a seção aparece na tela; fora da tela, nada é desenhado
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&t0===null){t0=performance.now();current=-1;onScroll()}},{threshold:.01});
 io.observe(root);
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onResize);addEventListener('keydown',onKey);addEventListener('pointermove',onPointer,{passive:true});
 if(reduced.addEventListener)reduced.addEventListener('change',onScroll);
 function frame(ms){if(!alive)return;if(visible&&!document.hidden&&!reduced.matches&&ms-lastDraw>32){sx+=(ptx-sx)*.08;sy+=(pty-sy)*.08;renderScene(raw,ms/1000,t0===null?0:clamp((ms-t0)/1700));lastDraw=ms}raf=requestAnimationFrame(frame)}
 onScroll();renderScene(raw,4.7,reduced.matches?1:0);raf=requestAnimationFrame(frame);
 if(document.fonts)document.fonts.ready.then(()=>{if(alive)movePill()});
 return()=>{alive=false;cancelAnimationFrame(raf);clearTimeout(snapTimer);io.disconnect();removeEventListener('scroll',onScroll);removeEventListener('resize',onResize);removeEventListener('keydown',onKey);removeEventListener('pointermove',onPointer);if(reduced.removeEventListener)reduced.removeEventListener('change',onScroll);root.innerHTML=''};
}
