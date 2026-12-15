/* ===== Datos de la persona registrada (conéctalos a tu sistema de cuentas) ===== */
const USUARIO={nombre:'Valeria',puntos:100};
try{const g=JSON.parse(localStorage.getItem('rose.usuario')||'null');if(g)Object.assign(USUARIO,g)}catch(e){}
try{const q=new URLSearchParams(location.search).get('nombre');if(q)USUARIO.nombre=q.slice(0,24)}catch(e){}
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const br=s=>esc(s).split('|').join('<br>');
const money=v=>typeof v==='number'?'$'+v:v;

/* ===== Carta ===== */
const ICONS={
 fork:'<svg viewBox="291 91 60 68" fill="none" stroke="#ca6445" stroke-width="3" stroke-miterlimit="10" aria-hidden="true"><line x1="302.85" y1="157.14" x2="302.85" y2="92.89"/><polyline points="293.67 92.89 293.67 120.42 312.02 120.42 312.02 92.89"/><path d="M348.74,157.14v-64.25h0c-10.14,0-18.36,8.22-18.36,18.35v22.95s18.36,0,18.36,0"/></svg>',
 glass:'<svg viewBox="294 90 50 68" fill="none" stroke="#ca6445" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M315.09,137.4v9.49c0,3.23-1.9,6.17-4.84,7.49l-6.13,2.76h30.71l-6.12-2.76c-2.95-1.32-4.85-4.26-4.85-7.49v-9.49"/><ellipse cx="319.48" cy="108.13" rx="21.93" ry="5.85"/><path d="M297.55,108.13l3.38,20.28c.65,3.9,3.62,7.01,7.48,7.83,2.7.57,5.77,1,9.16,1.12,4.96.18,9.36-.36,13.01-1.13,3.85-.82,6.8-3.94,7.44-7.82q1.69-10.14,3.38-20.28"/><path fill="#ca6445" d="M319.48,113.98c1.25-2.26,8.77-20.45,8.77-20.45l11.69,2.22-1.46,3.62-7.31-1.46-7.31,16.07H319.48Z"/></svg>',
 fruit:'<svg viewBox="288 90 68 70" fill="#efdfd9" aria-hidden="true"><path d="M322.13,108.75c12.74,0,23.1,10.36,23.1,23.1s-10.36,23.09-23.1,23.09-23.09-10.36-23.09-23.09S309.4,108.75,322.13,108.75H322.13ZM322.13,105.4c-14.6,0-26.45,11.84-26.45,26.45s11.85,26.45,26.45,26.45,26.45-11.84,26.45-26.45S336.74,105.4,322.13,105.4H322.13Z"/><path d="M290.39,147.72h63.49v6.77c-2.11,0-3.81,1.7-3.81,3.81h-55.87c0-2.11-1.7-3.81-3.81-3.81V147.72Z"/><path d="M335.36,92.17c-8.02,1.22-12.27,5.77-13.23,13.23C329.59,104.43,334.14,100.19,335.36,92.17Z"/><path d="M308.91,92.17c8.02,1.22,12.26,5.77,13.22,13.23C314.68,104.43,310.12,100.19,308.91,92.17Z"/></svg>'
};
/* it: [nombre, descripción, precio(s)]; en 'hc' el precio es [caliente, frío]; "|" = salto de línea */
const CARTA={
alimentos:{titulo:'Alimentos',icono:'fork',tabs:[
 {t:'Para empezar',s:[
  {h:'Ensaladas',k:'r',it:[
   ['Espárragos del huerto','Espárragos asados y frescos, con|champiñones, tomate cherry, pesto, queso|crema y frutos secos.',150],
   ['Frutos del bosque','Ensalada fresca y frutal, con frutos rojos, roast|beef, queso cottage, nueces y almendras.',150],
   ['César','Ensalada fresca y crujiente, con pollo,|lechuga, crutones, parmesano y pistache.',150]]},
  {h:'Charcutería',k:'r',it:[
   ['Tabla de charcutería','Selección de quesos, carnes frías, pan|brioche, galletas artesanales, frutos secos,|chocolates y fruta de temporada.',150]]}]},
 {t:'Entre panes',s:[
  {h:'Sándwiches',k:'r',it:[
   ['Arrachera','Sándwich jugoso y sabroso, con arrachera,|cebolla caramelizada, aguacate, queso y|mayonesa al ajo.',150],
   ['al Pesto','Sándwich fresco y cremoso, con pollo al pesto,|nueces, parmesano, aguacate y tomate confitado.',150],
   ['Americano','Sándwich sustancioso y salado, con filete de res,|cebolla caramelizada, pepinillos, queso y jamón.',150]]},
  {h:'Croissants',k:'r',it:[
   ['Roast Beef','Croissant dorado y crujiente, con roast beef,|queso, champiñones, pesto, nueces y espinacas.',150],
   ['Argentino','Croissant dorado, con chistorra, queso,|aguacate, cebolla caramelizada y chipotle.',150]]},
  {h:'Brioche',k:'r',it:[
   ['Brioche de Pollo','Brioche dorado y cremoso, con pollo a la plancha,|queso fundido, tomate cherry y miel con chipotle.',150],
   ['Brioche de Tocino','Brioche dorado y crujiente, con tocino,|queso manchego fundido y salsa bechamel.',150]]}]},
 {t:'Pastas',s:[
  {h:'Pasta',k:'r',it:[
   ['Raviolis de Queso Ricotta','Raviolis rellenos de ricotta y espinacas,|con salsa cremosa de quesos, champiñones al|pesto y parmesano.',150],
   ['Pasta del Huerto y Filete','Pasta al pesto y filete de res a la parrilla, con|tomate cherry asado, queso fresco y cebolla|caramelizada.',150],
   ['Fusili al Fuego con pollo','Fusilli cremoso y ligeramente picante, con pollo|dorado, tocino, queso parmesano y salsa macha.',150],
   ['Lasaña a los Cuatro Quesos','Lasaña horneada y gratinada, con salsa|boloñesa, bechamel y parmesano.',150]]}]},
 {t:'Cortes y carnes',s:[
  {h:'Carne',k:'r',it:[
   ['Pechuga de Pollo|con Ravioles','Pechuga de pollo a la plancha con finas hierbas,|acompañada de ravioles de ricotta y espinacas|en salsa cremosa de quesos.',150],
   ['Filete de Res Marinado','Dos medallones de res asados, con salchicha|ahumada, espárragos, tomate cherry y cebolla|cambray.',150],
   ['Filete con Espárragos','Medallones de res marinados, con espárragos|asados, puré de papa y mantequilla al romero.',150],
   ['Filete con Ensalada|de Frutos del Bosque','Medallones de res marinados, con frutos rojos,|hierbas frescas, queso cottage y roast beef.',150]]}]}
]},
bebidas:{titulo:'Bebidas',icono:'glass',tabs:[
 {t:'Café',s:[
  {h:'Clásicos',k:'hc',it:[
   ['Americano','Café intenso y ligero, preparado|con espresso y agua.',[40,70]],
   ['Capuccino','Café cremoso y espumoso,|con espresso y leche.',[60,70]],
   ['Flat white','Café suave y sedoso, con espresso|y leche vaporizada.',[65,75]],
   ['Mocaccino','Café dulce e intenso, con espresso,|chocolate y leche.',[65,50]],
   ['Cold brew','Café frío y refrescante,|de extracción lenta en agua.',[65,50]]]},
  {h:'Lattes',k:'hc',it:[
   ['Latte','Café suave y cremoso,|con espresso y leche.',[70,75]],
   ['Cheesecake latte','Café cremoso y dulce, con leche|y sabor a cheesecake.',[70,75]],
   ['Caramel latte','Café dulce y cremoso,|con espresso, leche y caramelo',[75,75]],
   ['Pistache latte','Café suave y aromático, con leche y|pistache.',[80,90]],
   ['Tiramissu latte','Café cremoso y delicado,|con notas de tiramisú.',[80,85]]]},
  {h:'Filtrados',k:'hc',nl:1,it:[['V60','',[65,null]],['Prensa francesa','',[60,null]]]}]},
 {t:'Tés y tisanas',s:[
  {h:'Especialidades',k:'hc',it:[
   ['Matcha Latte','Bebida cremosa y vegetal,|con matcha y leche.',[65,75]],
   ['Taro Latte','Bebida suave y dulce, con taro y leche.',[65,75]],
   ['Chai Latte','Bebida especiada y aromática,|con chai y leche.',[65,75]]]},
  {h:'Tés y tisanas',k:'hc',it:[
   ['Planeta Tierra','Bebida fría y refrescante,|de preparación especial.',[null,75]],
   ['Nube de fresa','Bebida fría y dulce, con notas de fresa.',[null,75]],
   ['Té herbal','Infusión ligera y aromática de hierbas.',[50,60]],
   ['María Bonita','Infusión especial de sabor aromático.',[65,90]],
   ['Sueños de Frida','Infusión especial de sabor aromático.',[65,75]],
   ['Rojo Mío','Infusión especial de sabor aromático.',[65,75]],
   ['La Vida en Rosa','Infusión especial de sabor aromático.',[65,75]]]}]},
 {t:'Frappés',s:[
  {h:'Frappés',k:'c',it:[
   ['Taro','Bebida fría, cremosa y dulce, con|sabor a taro.',80],
   ['Nutella','Bebida fría y cremosa, con sabor a|chocolate y avellana.',80],
   ['Matcha','Bebida fría y ligeramente herbal, con|matcha.',80],
   ['Mazapán','Bebida fría y dulce, con sabor a|mazapán.',80],
   ['Pay de limón','Bebida fría y cremosa, con notas|cítricas de limón.',80],
   ['Clásico café','Bebida fría e intensa, con sabor a café.',80],
   ['Cookies and cream','Bebida fría y cremosa, con galleta y|crema.',80],
   ['Cheesecake','Bebida fría y cremosa, con sabor a|cheesecake y frutos rojos.',80],
   ['Chocolate Dubái y fresas','Bebida fría y dulce, con chocolate y|fresas.',85]]}]},
 {t:'Alcohol',s:[
  {h:'Vinos',k:'c',it:[
   ['Descorche de botella','Selección de vinos tintos, rosados y blancos,|en constante renovación. Consulta la|recomendación de temporada.','desde\n$450'],
   ['Copa de vino','Selección de vinos disponibles por copa,|según las botellas de temporada.',85]]},
  {h:'Coctelería',k:'c',it:[
   ['Rosē'.replace('ē','é'),'Cóctel afrutado y delicado, con vino|rosado y frutos rojos.',140],
   ['Amor','Cóctel dulce y frutal, con vino tinto y|frutas doradas.',140],
   ['Pensamiento','Cóctel aromático y equilibrado, con vino|blanco, brandy y frutos azules.',140],
   ['Mojito de vino tinto','Cóctel refrescante y frutal, con ron blanco,|limón, hierbabuena y vino tinto.',140],
   ['Mojito de frutos rojos','Cóctel fresco y afrutado, con ron blanco,|limón, hierbabuena y frutos rojos.',140],
   ['Mojito de maracuyá','Cóctel tropical y refrescante, con ron blanco,|limón, hierbabuena y maracuyá.',140],
   ['Alfonso XIII','Cóctel intenso y cremoso, con brandy,|Baileys y licor de café.',95],
   ['Carajillo','Cóctel aromático y dulce, con espresso,|Licor 43 y Conejo Turín.',120],
   ['Canela Ahumada','Cóctel especiado y cítrico, con tequila,|canela, jamaica y naranja.',140],
   ['Luna Roja','Cóctel frutal y cítrico, con sangría,|limón y tequila.',140],
   ['Cielo Azul','Cóctel cítrico y refrescante, con limón,|toronja y tequila.',140],
   ['Gin Tonic de frutos rojos','Cóctel fresco y afrutado, con ginebra,|agua tónica y frutos rojos.',140],
   ['Piña colada','Cóctel tropical y cremoso, con piña,|crema de coco y ron.',140],
   ['Mimosa','Cóctel ligero y cítrico, con vino|espumoso y jugo de naranja.',100]]}]},
 {t:'Sin alcohol',s:[
  {h:'Limonadas',k:'c',it:[
   ['Natural','Bebida fría, cremosa y dulce, con|sabor a taro.',60],
   ['Mineral','Bebida fría y cremosa, con sabor a|chocolate y avellana.',65],
   ['Limonada ROSĒ','Bebida fría y ligeramente herbal, con|matcha.',65],
   ['Blue Flowers','Bebida fría y dulce, con sabor a|mazapán.',70],
   ['Maracuyá','Bebida fría y cremosa, con notas|cítricas de limón.',70]]},
  {h:'Chocolate',k:'c',lab:'Caliente',it:[
   ['Chocolate y avellana','Bebida cremosa y vegetal,|con matcha y leche.',70],
   ['Chocolate y nuez','Bebida suave y dulce, con taro y leche.',75]]},
  {h:'Gasificadas',k:'c',it:[
   ['Refresco','Coca-Cola, Fresca, Sprite, Fanta, Mundet',35],
   ['Agua mineral','Bebida ligera y burbujeante, de agua|gasificada.',35]]}]}
]},
postres:{titulo:'Postres',icono:'fruit',oscuro:1,tabs:[
 {t:'',s:[
  {h:'Cheese cakes',k:'r',it:[
   ['Cheesecake','Pastel de queso cremoso y suave,|disponible en distintos sabores:',100,['Frutos rojos','Cajeta, nueces y almendras','Chocolate, Nutella y fresas','Galleta Oreo y Nutella','Chocolate Dubái','Galleta Lotus','Pay de limón']],
   ['Crepas','Crepa dorada y suave, rellena de una|mezcla cremosa y personalizable.',110,['Chocolate',['Chocolate Dubái','$120'],'Frutos rojos','Oreo','Pay de limón','Cajeta','Brownie','Lottus']]]},
  {h:'French Toast',k:'r',it:[
   ['Nutella y fresas','Pan dorado y suave, bañado en tres|leches, con fresas, Nutella y miel.',110],
   ['Tiramisú','Pan dorado y cremoso, bañado en tres leches de|café, con mascarpone y chocolate semiamargo.',110],
   ['Frutos Rojos','Pan dorado y suave, bañado en tres leches, con|frutos rojos, queso crema y chocolate blanco.',110]]},
  {h:'Otros',k:'r',it:[
   ['Brownie','Brownie dulce y cremoso, con Nutella,|cheesecake, fresas y salsa de Baileys y miel.',110],
   ['Panecito','Pan de mantequilla suave, con puré de|frutos rojos, fruta natural y syrup.',110],
   ['Rebanada de pastel','Selección de pastelería con sabores|disponibles del día.',110],
   ['Macaroons','Galleta francesa delicada y crujiente,|rellena de ganache de chocolate.',110],
   ['Waffle','Waffle con frutos rojos, fruta fresca,|queso crema y mini cheesecake.',110]]},
  {h:'De temporada',k:'r',it:[
   ['Jardines Florales','Tarta de vainilla y almendra, con cremoso de|pistache, gel de frambuesa y mousse de queso.',90]]}]}
]}
};
function itemHTML(it,k){
 const [n,d,p,sub]=it; let price='';
 if(k==='hc'){ const [h,c]=p; price=(h!=null?`<span class="pc h">${money(h)}</span>`:'')+(c!=null?`<span class="pc c">${money(c)}</span>`:''); }
 else if(k==='c'){ price=`<span class="pc c${typeof p==='string'?' two':''}">${esc(money(p))}</span>`; }
 else { price=`<span class="pc r">${money(p)}</span>`; }
 const subl=sub?`<ul class="subl">${sub.map(x=>Array.isArray(x)?`<li>${esc(x[0])}<b>${x[1]}</b></li>`:`<li>${esc(x)}</li>`).join('')}</ul>`:'';
 return `<div class="item"><h4 class="nm">${br(n)}</h4>${d?`<p class="ds">${br(d)}</p>`:''}${subl}${price}</div>`;
}
function secHTML(s){
 let lab='';
 if(s.k==='hc'&&!s.nl) lab='<span class="cl h">Caliente</span><span class="cl c">Frío</span>';
 if(s.lab) lab=`<span class="cl c">${s.lab}</span>`;
 return `<div class="sec"><h3>${esc(s.h)} </h3>${lab}</div>${s.it.map(i=>itemHTML(i,s.k)).join('')}`;
}
function buildCat(id){
 const c=CARTA[id], el=$('#'+id);
 const tabs=c.tabs.length>1?`<div class="tabs" role="tablist" aria-label="${c.titulo}">${c.tabs.map((t,i)=>`<button type="button" role="tab" id="${id}-t${i}" aria-selected="${i===0}" aria-controls="${id}-p${i}" data-i="${i}">${esc(t.t)}</button>`).join('')}</div>`:'';
 el.innerHTML=`<header class="band ${c.oscuro?'darkb':'cream'}">
  <a class="back" href="#menu" aria-label="Volver al menú"><svg viewBox="24 75 20 19" aria-hidden="true"><line x1="24" y1="84.72" x2="44" y2="84.72"/><polyline points="32.8 93.53 24 84.72 32.74 75.98"/></svg></a>
  <h2 class="htitle">${c.titulo}</h2><div class="hicon">${ICONS[c.icono]}</div>${tabs}</header>`
  +c.tabs.map((t,i)=>`<div class="panel" role="tabpanel" id="${id}-p${i}" ${c.tabs.length>1?`aria-labelledby="${id}-t${i}"`:''} ${i?'hidden':''}>${t.s.map(secHTML).join('')}</div>`).join('');
 $$('.tabs button',el).forEach(b=>b.addEventListener('click',()=>selectTab(id,+b.dataset.i)));
}
function selectTab(id,i){
 const el=$('#'+id);
 $$('.tabs button',el).forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 $$('.panel',el).forEach((p,j)=>{p.hidden=j!==i; if(j===i){p.classList.remove('swap');void p.offsetWidth;p.classList.add('swap')}});
 const strip=$('.tabs',el), btn=$$('.tabs button',el)[i];
 if(!strip||!btn){window.scrollTo(0,0);return}
 const fully=btn.offsetLeft>=strip.scrollLeft-1&&btn.offsetLeft+btn.offsetWidth<=strip.scrollLeft+strip.clientWidth+1;
 if(!fully) strip.scrollTo({left:btn.offsetLeft+btn.offsetWidth>strip.clientWidth?strip.scrollWidth:0,behavior:'smooth'});
 if(window.scrollY>200) window.scrollTo({top:0,behavior:'smooth'});
}
['alimentos','bebidas','postres'].forEach(buildCat);

/* ===== Saludo según la hora y nombre ===== */
function saludar(){
 const h=new Date().getHours(), noche=(h>=19||h<6);
 $('#saludo').textContent=noche?'Buenas noches,':'Buenos días,';
 $('#nombre').textContent=USUARIO.nombre;
}

/* ===== Rewards ===== */
const PREMIOS=[{c:100,n:'Latte'},{c:125,n:null},{c:150,n:null},{c:175,n:null},{c:200,n:null}];
const COIN='<svg viewBox="0 0 30 30" aria-hidden="true"><use href="#coin"/></svg>';
function pintarRewards(){
 const p=USUARIO.puntos;
 $('#rw-nombre').textContent=USUARIO.nombre; $('#rw-pts').textContent=p;
 const W=345, X=i=>57.5*(i+1);
 let w; if(p<100) w=57.5*p/100; else { const s=Math.min((p-100)/25,4); w=57.5+57.5*s; }
 $('#fill').style.width=(w/W*100)+'%';
 $('#track').querySelectorAll('.dot').forEach(d=>d.remove());
 PREMIOS.forEach((m,i)=>{const d=document.createElement('span');d.className='dot'+(p>=m.c?' on':'');d.style.left=(X(i)/W*100)+'%';$('#track').appendChild(d)});
 $('#marks').innerHTML=PREMIOS.map((m,i)=>`<b style="left:${X(i)/W*100}%">${m.c}</b>`).join('');
 $('#rows').innerHTML=PREMIOS.map((m,i)=>{
  const abierto=m.n&&p>=m.c;
  const inner=`<span class="n">0${i+1}</span><span class="t">${m.n?esc(m.n):'*****'}</span><span class="chip">${COIN}${m.c}</span>`;
  return `<li>${abierto?`<button type="button" class="row open" data-premio="${esc(m.n)}">${inner}</button>`:`<div class="row" aria-disabled="true">${inner}</div>`}</li>`}).join('');
 $$('#rows .open').forEach(b=>b.addEventListener('click',()=>aviso(`Muestra tu ${b.dataset.premio.toLowerCase()} en caja para canjearlo.`)));
}
/* 1 punto por cada $20 de compra (para conectarlo con tu caja o backend) */
window.ROSE={usuario:USUARIO,sumarCompra(monto){USUARIO.puntos+=Math.floor(monto/20);try{localStorage.setItem('rose.usuario',JSON.stringify(USUARIO))}catch(e){}pintarRewards();return USUARIO.puntos}};

/* ===== Aviso ===== */
let tt; function aviso(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2400)}
$('#b-cuenta').addEventListener('click',()=>aviso('La pantalla de cuenta llegará pronto.'));

/* ===== Navegación ===== */
const RUTAS=['inicio','opciones','nosotros','menu','alimentos','bebidas','postres','rewards','codigo'];
const NAVMAP={inicio:'inicio',menu:'menu',alimentos:'menu',bebidas:'menu',postres:'menu',rewards:'rewards',codigo:'rewards'};
function mostrar(){
 let r=location.hash.slice(1); if(!RUTAS.includes(r)) r='inicio';
 $$('.screen').forEach(s=>{s.hidden=s.id!==r});
 $('#tabbar').hidden=(r==='opciones');
 $$('#tabbar a').forEach(a=>{const on=a.dataset.n===NAVMAP[r]; a.classList.toggle('on',on); on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(r==='inicio') saludar();
 if(r==='rewards'||r==='codigo') pintarRewards();
 if(CARTA[r]) selectTab(r,0);
 window.scrollTo(0,0);
 document.title='ROSĒ app móvil';
}
addEventListener('hashchange',mostrar);
saludar(); pintarRewards(); mostrar();
