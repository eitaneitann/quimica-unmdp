const PAGES=[["","Inicio"],["resumen/materia/","1 · Materia"],["resumen/atomo/","2 · Átomo"],["resumen/compuestos/","3 · Compuestos"],["resumen/estequiometria/","4 · Estequiometría"],["mapa/","Mapa general"],["tabla/","Tabla periódica"],["ranking/","Ranking"],["practica/","Práctica"],["simulacro/","Simulacro"],["modelo/","Parcial resuelto"],["machete/","Fórmulas"]];
const ROOT=document.body.dataset.root||"";
const TEMAS={materia:"Materia",atomo:"Átomo y tabla",compuestos:"Compuestos y nomenclatura",esteq:"Estequiometría"};
document.body.insertAdjacentHTML("afterbegin","<nav>"+PAGES.map(([p,n])=>`<a href="${ROOT}${p}index.html" class="${(document.body.dataset.page||"")===p?"on":""}">${n}</a>`).join("")+"</nav>");
let MEM={h:[],s:[]};
function load(){try{return JSON.parse(localStorage.getItem("quim"))||MEM}catch(e){return MEM}}
function save(d){MEM=d;try{localStorage.setItem("quim",JSON.stringify(d))}catch(e){}SB.pronto()}
function log(t,ok){const d=load();d.h.push([t,ok?1:0]);d.h=d.h.slice(-600);save(d)}
/* dominio: últimas 20 respuestas por tema; con menos de 8 se penaliza */
function stats(){const d=load(),o={};for(const t in TEMAS){const l=d.h.filter(x=>x[0]===t).slice(-20);const a=l.reduce((s,x)=>s+x[1],0);o[t]={n:l.length,p:Math.round(100*a/Math.max(l.length,8))}}return o}
/* peso aproximado de cada tema en el parcial 15/12/25 */
const PESO={materia:.14,atomo:.12,compuestos:.12,esteq:.62};
function prep(){const s=stats();return Math.round(Object.keys(PESO).reduce((a,t)=>a+PESO[t]*s[t].p,0))}

/* Cuentas y ranking con Supabase (REST). Sin config.js completo, todo queda local. */
const SB=(()=>{const C=window.SUPA||{},on=!!(C.url&&C.key);let t;
const get=()=>{try{return JSON.parse(localStorage.getItem("quim_s"))}catch(e){return null}},set=s=>{try{s?localStorage.setItem("quim_s",JSON.stringify(s)):localStorage.removeItem("quim_s")}catch(e){}};
async function raw(path,o={},tok){const r=await fetch(C.url.replace(/\/$/,"")+path,{...o,headers:{apikey:C.key,"Content-Type":"application/json",...(tok?{Authorization:"Bearer "+tok}:{}),...o.headers}});const x=await r.text(),j=x?JSON.parse(x):null;if(!r.ok)throw Error(j&&(j.msg||j.error_description||j.message)||"Error "+r.status);return j}
function guardar(j,apodo){set({tok:j.access_token,ref:j.refresh_token,exp:Date.now()+(j.expires_in-60)*1000,id:j.user.id,apodo:apodo||j.user.user_metadata.apodo||"anónimo"})}
async function sesion(){let s=get();if(s&&Date.now()>s.exp){try{guardar(await raw("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:s.ref})}),s.apodo)}catch(e){return null}s=get()}return s}
const api=async(p,o)=>raw(p,o,(await sesion())?.tok);
const up=(tab,row)=>api("/rest/v1/"+tab,{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify(row)});
async function subir(){const s=await sesion();if(!s)return;const d=load();await up("progreso",{id:s.id,datos:d});await up("ranking",{id:s.id,apodo:s.apodo,prep:prep(),respuestas:d.h.length,simulacro:d.s.length?Math.max(...d.s):0})}
return{on,api,user:()=>on?get():null,
pronto(){if(!on||!get())return;clearTimeout(t);t=setTimeout(()=>subir().catch(()=>{}),800)},
async sync(){if(on&&get())await subir().catch(()=>{})},
async entrar(nuevo,email,password,apodo){if(nuevo&&apodo.length<2)throw Error("Poné un apodo de al menos 2 letras");
const j=await raw(nuevo?"/auth/v1/signup":"/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email,password,...(nuevo?{data:{apodo}}:{})})});
if(!j.access_token)throw Error("Cuenta creada, pero Supabase pide confirmar el email.");guardar(j,nuevo?apodo:null);
const r=await api("/rest/v1/progreso?select=datos&id=eq."+j.user.id);if(r.length){MEM=r[0].datos;try{localStorage.setItem("quim",JSON.stringify(MEM))}catch(e){}}await subir()},
salir(){set(null);MEM={h:[],s:[]};try{localStorage.removeItem("quim")}catch(e){}}}})();
