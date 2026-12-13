const PAGES=[["","Inicio"],["resumen/materia/","1 · Materia"],["resumen/atomo/","2 · Átomo"],["resumen/compuestos/","3 · Compuestos"],["resumen/estequiometria/","4 · Estequiometría"],["tabla/","Tabla periódica"],["practica/","Práctica"],["simulacro/","Simulacro"],["modelo/","Parcial resuelto"],["machete/","Fórmulas"]];
const ROOT=document.body.dataset.root||"";
const TEMAS={materia:"Materia",atomo:"Átomo y tabla",compuestos:"Compuestos y nomenclatura",esteq:"Estequiometría"};
document.body.insertAdjacentHTML("afterbegin","<nav>"+PAGES.map(([p,n])=>`<a href="${ROOT}${p}index.html" class="${(document.body.dataset.page||"")===p?"on":""}">${n}</a>`).join("")+"</nav>");
let MEM={h:[],s:[]};
function load(){try{return JSON.parse(localStorage.getItem("quim"))||MEM}catch(e){return MEM}}
function save(d){MEM=d;try{localStorage.setItem("quim",JSON.stringify(d))}catch(e){}}
function log(t,ok){const d=load();d.h.push([t,ok?1:0]);d.h=d.h.slice(-600);save(d)}
/* dominio: últimas 20 respuestas por tema; con menos de 8 se penaliza */
function stats(){const d=load(),o={};for(const t in TEMAS){const l=d.h.filter(x=>x[0]===t).slice(-20);const a=l.reduce((s,x)=>s+x[1],0);o[t]={n:l.length,p:Math.round(100*a/Math.max(l.length,8))}}return o}
/* peso aproximado de cada tema en el parcial 15/12/25 */
const PESO={materia:.14,atomo:.12,compuestos:.12,esteq:.62};
function prep(){const s=stats();return Math.round(Object.keys(PESO).reduce((a,t)=>a+PESO[t]*s[t].p,0))}
