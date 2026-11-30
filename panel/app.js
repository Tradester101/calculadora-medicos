(function(){
'use strict';
/* ====== Constantes ====== */
var KEY='sdm-panel-v1';
var SERV={web:'Web',agente:'Asistente WhatsApp',panel:'Panel médico',secre:'Secretaria + avisos',redes:'Redes (extra)'};
var STAT={prospecto:'Prospecto',propuesta:'Propuesta',activo:'Activo',pausado:'Pausado',cerrado:'Cerrado'};
var STG={pend:'Pendiente',proc:'En proceso',ok:'Listo'};
var ETYPE={reunion:'Reunión',entrega:'Entrega',cobro:'Cobro',recordatorio:'Recordatorio',otro:'Otro'};
var REP={'':'No se repite',d:'Cada día',w:'Cada semana',m:'Cada mes'};
var MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var DIA=['dom','lun','mar','mié','jue','vie','sáb'];
var NAV=[['inicio','Inicio','home'],['clientes','Clientes','users'],['agenda','Agenda','cal'],['tareas','Tareas','check'],['avisos','Avisos','bell'],['calc','Calculadora','calc']];
var IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14.2c2.4.2 4 1.8 4.5 4.8"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',check:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.5l3 3 5-6"/>',bell:'<path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',calc:'<rect x="4.5" y="3" width="15" height="18" rx="3"/><path d="M8 7.5h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',chevl:'<path d="M15 5l-7 7 7 7"/>',chevr:'<path d="M9 5l7 7-7 7"/>',rep:'<path d="M4 12a6 6 0 016-6h8l-3-3M20 12a6 6 0 01-6 6H6l3 3"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',tick:'<path d="M6 12.5l4 4 8-9"/>'};
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>'}
/* ====== Utilidades ====== */
function pad(n){return n<10?'0'+n:''+n}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function tod(){return ymd(new Date())}
function pd(s){var a=s.split('-');return new Date(+a[0],+a[1]-1,+a[2])}
function addD(s,n){var d=pd(s);d.setDate(d.getDate()+n);return ymd(d)}
function addM(s,n){var d=pd(s),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);var last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return ymd(d)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function fmtD(s){if(!s)return '';var t=tod();if(s===t)return 'Hoy';if(s===addD(t,1))return 'Mañana';if(s===addD(t,-1))return 'Ayer';var d=pd(s);return DIA[d.getDay()]+' '+d.getDate()+' '+MES[d.getMonth()].slice(0,3)}
function money(n){return '$'+(Math.round((+n||0)*100)/100).toLocaleString('es',{maximumFractionDigits:2})}
function $(s,r){return (r||document).querySelector(s)}
/* ====== Estado ====== */
var S,memOnly=false;
function seed(){
  var t=tod();
  return {v:1,clients:[{id:'interno',interno:true,name:'ServDigiMed (interno)',spec:'Negocio propio',status:'activo',services:{},notes:'Tareas del propio negocio: sitio, redes, WhatsApp y precios.',created:t}],
    tasks:[
      {id:uid(),title:'Poner el número de WhatsApp en el sitio (bloque CONFIG)',client:'interno',due:addD(t,1),rep:'',done:false,pri:'alta'},
      {id:uid(),title:'Publicar los 5 primeros posts en el canal de Telegram t.me/servdigimed',client:'interno',due:t,rep:'',done:false,pri:'alta'},
      {id:uid(),title:'Seguir la revisión de Meta de la cuenta de WhatsApp (WAgent101)',client:'interno',due:addD(t,3),rep:'',done:false},
      {id:uid(),title:'Entrevistar a 3–5 médicos para validar precios',client:'interno',due:addD(t,7),rep:'',done:false},
      {id:uid(),title:'Decidir la promo para clientes fundadores',client:'interno',due:addD(t,7),rep:'',done:false},
      {id:uid(),title:'Número de prueba, webhook y agente de WhatsApp',client:'interno',due:addD(t,10),rep:'',done:false},
      {id:uid(),title:'Revisión semanal: clientes, cobros y tareas',client:'interno',due:nextMon(t),time:'09:00',rep:'w',done:false}
    ],events:[],fired:{},seen:{},settings:{theme:'auto',remind:15,notif:false}};
}
function nextMon(t){var d=pd(t),n=(8-d.getDay())%7||7;return addD(t,n)}
function load(){
  try{var j=localStorage.getItem(KEY);if(j){var s=JSON.parse(j);s.settings=s.settings||{theme:'auto',remind:15};s.fired=s.fired||{};s.seen=s.seen||{};return s}}catch(e){memOnly=true}
  return seed();
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){memOnly=true}}
S=load();save();
var U={view:'inicio',filter:'todos',tab:'pend',cm:ymd(new Date()).slice(0,7),sel:tod()};
function cl(id){for(var i=0;i<S.clients.length;i++)if(S.clients[i].id===id)return S.clients[i]}
function cname(id){var c=cl(id);return c?c.name:''}
/* ====== Cálculos ====== */
function real(){return S.clients.filter(function(c){return !c.interno})}
function progress(c){var k=Object.keys(c.services||{});if(!k.length)return 0;var p=0;k.forEach(function(x){var v=c.services[x];p+=v==='ok'?1:v==='proc'?.5:0});return Math.round(p/k.length*100)}
function itemsOn(d){var ev=S.events.filter(function(e){return e.date===d}).map(function(e){return {k:'e',o:e,time:e.time||'',t:d}});var ts=S.tasks.filter(function(x){return x.due===d}).map(function(x){return {k:'t',o:x,time:x.time||'',t:d}});return ev.concat(ts).sort(function(a,b){return (a.time||'99').localeCompare(b.time||'99')})}
function overdue(){var t=tod();return S.tasks.filter(function(x){return !x.done&&x.due&&x.due<t})}
function notifs(){
  var t=tod(),t1=addD(t,1),t7=addD(t,7),L=[];
  overdue().forEach(function(x){L.push({id:'od-'+x.id+x.due,kind:'red',title:x.title,sub:'Atrasada · venció '+fmtD(x.due).toLowerCase(),go:['tareas']})});
  S.tasks.filter(function(x){return !x.done&&x.due===t}).forEach(function(x){L.push({id:'td-'+x.id+x.due,kind:'gold',title:x.title,sub:'Para hoy'+(x.time?' · '+x.time:''),go:['tareas']})});
  S.events.filter(function(e){return e.date===t||e.date===t1}).forEach(function(e){L.push({id:'ev-'+e.id+e.date,kind:e.type==='cobro'?'green':'gold',title:e.title,sub:ETYPE[e.type]+' · '+fmtD(e.date)+(e.time?' '+e.time:''),go:['agenda',e.date]})});
  S.events.filter(function(e){return e.type==='cobro'&&e.date>t1&&e.date<=t7}).forEach(function(e){L.push({id:'cb-'+e.id+e.date,kind:'green',title:e.title,sub:'Cobro · '+fmtD(e.date),go:['agenda',e.date]})});
  real().filter(function(c){return c.status==='activo'&&c.nextPay&&c.nextPay>=t&&c.nextPay<=t7}).forEach(function(c){L.push({id:'np-'+c.id+c.nextPay,kind:'green',title:'Cobro de '+c.name+(c.monthly?' · '+money(c.monthly):''),sub:'Próximo pago · '+fmtD(c.nextPay),go:['clientes',c.id]})});
  return L;
}
function unseen(){return notifs().filter(function(n){return !S.seen[n.id]}).length}
/* ====== Vistas ====== */
function top(t,p,acts){return '<div class="top"><div><h1>'+t+'</h1>'+(p?'<p>'+p+'</p>':'')+'</div><div class="acts">'+(acts||'')+'<button class="ibtn" data-act="go" data-v="ajustes" aria-label="Ajustes">'+ic('gear')+'</button></div></div>'}
function rowT(x,showC){var late=!x.done&&x.due&&x.due<tod();return '<div class="row'+(x.done?' done':'')+'"><button class="ck" data-act="tt" data-id="'+x.id+'" aria-label="Marcar tarea">'+ic('tick')+'</button><div class="tx go" data-act="et" data-id="'+x.id+'"><div class="tt">'+esc(x.title)+'</div><div class="ss">'+(x.due?'<span'+(late?' style="color:var(--red)"':'')+'>'+fmtD(x.due)+(x.time?' · '+x.time:'')+'</span>':'Sin fecha')+(showC&&x.client?' · '+esc(cname(x.client)):'')+(x.rep?' · '+ic('rep').replace('<svg','<svg style="display:inline;width:12px;height:12px;vertical-align:-2px"')+' '+REP[x.rep].toLowerCase():'')+'</div></div>'+(x.pri==='alta'?'<span class="pill red">Alta</span>':'')+'</div>'}
function rowE(e,showD){return '<div class="row"><span class="dot '+e.type+'"></span><div class="tx go" data-act="ee" data-id="'+e.id+'"><div class="tt">'+esc(e.title)+'</div><div class="ss">'+ETYPE[e.type]+(showD?' · '+fmtD(e.date):'')+(e.time?' · '+e.time:'')+(e.client?' · '+esc(cname(e.client)):'')+'</div></div></div>'}
function vInicio(){
  var t=tod(),act=real().filter(function(c){return c.status==='activo'}),mrr=act.reduce(function(a,c){return a+(+c.monthly||0)},0),od=overdue().length;
  var todayT=S.tasks.filter(function(x){return !x.done&&x.due===t}).length,nxt=S.events.filter(function(e){return e.date>=t&&e.date<=addD(t,7)}).length;
  var h=new Date().getHours(),g=h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches',d=new Date();
  var hoy=itemsOn(t),late=overdue();
  var up=[];for(var i=1;i<=14;i++){up=up.concat(itemsOn(addD(t,i)))}
  up=up.slice(0,7);
  var pipe=['prospecto','propuesta','activo','pausado'].map(function(k){var n=real().filter(function(c){return c.status===k}).length;return '<button class="chip" data-act="fil" data-f="'+k+'">'+STAT[k]+' · <b>'+n+'</b></button>'}).join('');
  return top(g,DIA[d.getDay()]+' '+d.getDate()+' de '+MES[d.getMonth()],'<button class="btn gold" data-act="nt">'+ic('plus')+'Tarea</button>')+
  '<div class="grid g4">'+
  kpi('Clientes activos',act.length,'de '+real().length+' en total','clientes')+kpi('Ingreso mensual',money(mrr),'recurrente de activos','clientes',1)+kpi('Para hoy',todayT,od?od+' atrasada'+(od>1?'s':''):'al día','tareas')+kpi('Próximos 7 días',nxt,'eventos en agenda','agenda')+'</div>'+
  '<div class="grid g2" style="margin-top:16px">'+
  '<section class="glass pad tilt"><h2>Hoy <small>'+(hoy.length+late.length)+' pendientes</small></h2>'+
   (late.map(function(x){return rowT(x,1)}).join('')+hoy.map(function(i){return i.k==='t'?rowT(i.o,1):rowE(i.o)}).join('')||'<div class="empty"><b>Día libre</b>No tienes nada programado para hoy.</div>')+'</section>'+
  '<section class="glass pad tilt"><h2>Próximos días <small>14 días</small></h2>'+(up.map(function(i){return i.k==='t'?rowT(i.o,1):rowE(i.o,1)}).join('')||'<div class="empty"><b>Sin agenda próxima</b>Agrega reuniones, entregas o cobros.</div>')+'</section></div>'+
  '<section class="glass pad tilt" style="margin-top:16px"><h2>Pipeline de clientes</h2><div class="chips" style="margin:0">'+pipe+'<button class="btn sm gold" data-act="nc">'+ic('plus')+'Nuevo cliente</button></div></section>';
}
function kpi(l,v,s,go,gold){return '<div class="glass pad kpi tilt cc" data-act="go" data-v="'+go+'"><div class="lb">'+l+'</div><div class="v'+(gold?' gold':'')+'">'+v+'</div><div class="s">'+s+'</div></div>'}
function vClientes(){
  var L=real().filter(function(c){return U.filter==='todos'||c.status===U.filter});
  var chips=['todos'].concat(Object.keys(STAT)).map(function(k){return '<button class="chip" aria-pressed="'+(U.filter===k)+'" data-act="fil" data-f="'+k+'">'+(k==='todos'?'Todos':STAT[k])+'</button>'}).join('');
  var cards=L.map(function(c){
    var svc=Object.keys(c.services||{}).map(function(k){return '<span class="pill '+c.services[k]+'">'+SERV[k]+'</span>'}).join('');
    var nt=S.tasks.filter(function(x){return x.client===c.id&&!x.done}).length;
    return '<article class="glass pad cc tilt" data-act="ec" data-id="'+c.id+'"><div class="meta"><span class="pill '+c.status+'">'+STAT[c.status]+'</span><span class="mut" style="font-size:12px">'+(c.monthly?money(c.monthly)+'/mes':'')+'</span></div><h3>'+esc(c.name)+'</h3><div class="mut" style="font-size:13px">'+esc(c.spec||'Sin especialidad')+(c.domain?' · '+esc(c.domain):'')+'</div><div class="svc">'+(svc||'<span class="mut" style="font-size:12px">Sin servicios asignados</span>')+'</div><div class="bar"><i style="width:'+progress(c)+'%"></i></div><div class="mut" style="font-size:12px;margin-top:8px">'+progress(c)+'% listo · '+nt+' tarea'+(nt===1?'':'s')+' abierta'+(nt===1?'':'s')+'</div></article>';
  }).join('');
  return top('Clientes','Cada cliente es un proyecto con sus servicios, tareas y cobros.','<button class="btn gold" data-act="nc">'+ic('plus')+'Nuevo cliente</button>')+'<div class="chips">'+chips+'</div>'+
  (cards?'<div class="grid gc">'+cards+'</div>':'<div class="glass empty tilt"><b>Aún no hay clientes</b>Agrega el primero con “Nuevo cliente”.</div>')+
  (U.filter==='todos'?'<section class="glass pad" style="margin-top:18px"><h2>Interno <small>tareas del propio negocio</small></h2><div class="row go cc" data-act="ec" data-id="interno"><div class="tx"><div class="tt">ServDigiMed (interno)</div><div class="ss">'+S.tasks.filter(function(x){return x.client==='interno'&&!x.done}).length+' tareas abiertas</div></div>'+ic('chevr')+'</div></section>':'');
}
function vAgenda(){
  var y=+U.cm.slice(0,4),m=+U.cm.slice(5,7)-1,first=new Date(y,m,1),off=(first.getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),t=tod(),cells='';
  ['lun','mar','mié','jue','vie','sáb','dom'].forEach(function(n){cells+='<div class="hd">'+n+'</div>'});
  for(var i=0;i<off+dim;i++){
    if(i<off){cells+='<div></div>';continue}
    var dn=i-off+1,ds=y+'-'+pad(m+1)+'-'+pad(dn),it=itemsOn(ds),ev=it.filter(function(z){return z.k==='e'}).length,tk=it.filter(function(z){return z.k==='t'}).length;
    cells+='<button class="d'+(ds===t?' today':'')+(ds===U.sel?' sel':'')+'" data-act="sd" data-d="'+ds+'">'+dn+'<span class="dots">'+(ev?'<i></i>':'')+(tk?'<i class="t"></i>':'')+'</span></button>';
  }
  var sel=itemsOn(U.sel),sd=pd(U.sel);
  return top('Agenda','Reuniones, entregas, cobros y tareas con fecha.','<button class="btn gold" data-act="ne" data-d="'+U.sel+'">'+ic('plus')+'Evento</button>')+
  '<div class="grid g2"><section class="glass pad tilt"><div class="mhead"><button class="ibtn" data-act="cm" data-n="-1" aria-label="Mes anterior">'+ic('chevl')+'</button><b>'+MES[m]+' '+y+'</b><button class="ibtn" data-act="cm" data-n="1" aria-label="Mes siguiente">'+ic('chevr')+'</button></div><div class="cal">'+cells+'</div><div style="margin-top:12px;display:flex;gap:14px;font-size:12px" class="mut"><span><span class="dot" style="display:inline-block"></span> Evento</span><span><span class="dot entrega" style="display:inline-block"></span> Tarea</span><button class="btn sm" data-act="cm" data-n="0">Hoy</button></div></section>'+
  '<section class="glass pad tilt"><h2>'+DIA[sd.getDay()]+' '+sd.getDate()+' de '+MES[sd.getMonth()]+'<button class="btn sm" data-act="ne" data-d="'+U.sel+'">'+ic('plus')+'Agregar</button></h2>'+
  (sel.map(function(i){return i.k==='t'?rowT(i.o,1):rowE(i.o)}).join('')||'<div class="empty"><b>Nada este día</b>Toca “Agregar” para crear un evento.</div>')+'</section></div>';
}
function vTareas(){
  var t=tod(),all=S.tasks,L;
  if(U.tab==='pend')L=all.filter(function(x){return !x.done});
  else if(U.tab==='hoy')L=all.filter(function(x){return !x.done&&x.due&&x.due<=t});
  else if(U.tab==='prog')L=all.filter(function(x){return !x.done&&(x.rep||(x.due&&x.due>t))});
  else L=all.filter(function(x){return x.done});
  L=L.slice().sort(function(a,b){return (a.due||'9999').localeCompare(b.due||'9999')||(a.time||'').localeCompare(b.time||'')});
  var tabs=[['pend','Pendientes'],['hoy','Hoy y atrasadas'],['prog','Programadas'],['hecho','Hechas']].map(function(k){return '<button class="chip" aria-pressed="'+(U.tab===k[0])+'" data-act="tab" data-t="'+k[0]+'">'+k[1]+'</button>'}).join('');
  return top('Tareas','Con fecha, hora y repetición. Las repetidas se reprograman solas.','<button class="btn gold" data-act="nt">'+ic('plus')+'Nueva tarea</button>')+'<div class="chips">'+tabs+'</div>'+
  '<section class="glass pad tilt">'+(L.map(function(x){return rowT(x,1)}).join('')||'<div class="empty"><b>Sin tareas aquí</b>'+(U.tab==='hecho'?'Aún no has completado ninguna.':'Todo al día.')+'</div>')+'</section>';
}
function vAvisos(){
  var L=notifs();
  var perm=('Notification' in window)?Notification.permission:'unsupported';
  return top('Avisos','Lo que necesita tu atención ahora.',(L.length?'<button class="btn" data-act="seen">Marcar vistos</button>':''))+
  (perm!=='granted'?'<div class="glass pad tilt" style="margin-bottom:16px;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><b>Activa las notificaciones del navegador</b><div class="mut" style="font-size:13px">'+(perm==='unsupported'?'Este navegador no las admite.':perm==='denied'?'Están bloqueadas; habilítalas en los permisos del sitio.':'Te avisaremos de tareas y eventos con hora mientras el panel esté abierto.')+'</div></div>'+(perm==='default'?'<button class="btn gold" data-act="perm">Activar</button>':'')+'</div>':'')+
  '<section class="glass pad tilt">'+(L.map(function(n){var seen=S.seen[n.id];return '<div class="row go" data-act="nav" data-id="'+esc(n.go.join('|'))+'" style="'+(seen?'opacity:.55':'')+'"><span class="dot" style="background:var(--'+(n.kind==='red'?'red':n.kind==='green'?'green':'gold')+')"></span><div class="tx"><div class="tt">'+esc(n.title)+'</div><div class="ss">'+esc(n.sub)+'</div></div>'+ic('chevr')+'</div>'}).join('')||'<div class="empty"><b>Todo en orden</b>No hay avisos pendientes.</div>')+'</section>';
}
function vCalc(){
  return top('Calculadora','Cotizaciones y precios. Es privada: los clientes no la ven.','<a class="btn" href="calc/index.html" target="_blank" rel="noopener">'+ic('ext')+'Abrir aparte</a><a class="btn" href="calc/documentos.html" target="_blank" rel="noopener">Documentos</a>')+'<iframe class="calc glass" src="calc/index.html" title="Calculadora de presupuestos"></iframe>';
}
function vAjustes(){
  var th=S.settings.theme,perm=('Notification' in window)?Notification.permission:'unsupported';
  return top('Ajustes','Apariencia, avisos y respaldo de tus datos.','<button class="btn" data-act="go" data-v="inicio">Volver</button>')+
  '<div class="grid g2"><section class="glass pad tilt"><h2>Apariencia</h2><div class="seg" role="group" aria-label="Tema">'+[['auto','Sistema'],['light','Claro'],['dark','Oscuro']].map(function(k){return '<button aria-pressed="'+(th===k[0])+'" data-act="th" data-t="'+k[0]+'">'+k[1]+'</button>'}).join('')+'</div><p class="mut" style="font-size:13px;margin-top:10px">“Sistema” sigue el modo claro u oscuro de tu teléfono o computador.</p></section>'+
  '<section class="glass pad tilt"><h2>Avisos</h2><label class="f"><span>Recordar con anticipación (si la tarea o evento tiene hora)</span><select id="remind">'+[5,15,30,60,120].map(function(m){return '<option value="'+m+'"'+(+S.settings.remind===m?' selected':'')+'>'+m+' minutos antes</option>'}).join('')+'</select></label><div class="mut" style="font-size:13px">Notificaciones del navegador: <b>'+(perm==='granted'?'activadas':perm==='denied'?'bloqueadas':perm==='unsupported'?'no disponibles':'sin activar')+'</b></div>'+(perm==='default'?'<button class="btn gold" style="margin-top:10px" data-act="perm">Activar</button>':'')+'</section>'+
  '<section class="glass pad tilt"><h2>Respaldo de datos</h2><p class="mut" style="font-size:13px;margin-bottom:12px">Tus datos viven en este navegador y dispositivo. Exporta un respaldo para guardarlo o pasarlo a otro equipo.</p><div class="acts"><button class="btn" data-act="exp">Exportar JSON</button><button class="btn" data-act="imp">Importar JSON</button><input type="file" id="impf" accept="application/json" hidden></div>'+(memOnly?'<p style="color:var(--red);font-size:13px;margin-top:10px">Este navegador no permite guardar datos; se perderán al cerrar.</p>':'')+'</section>'+
  '<section class="glass pad tilt"><h2>Datos</h2><div class="acts"><button class="btn danger" data-act="reset">Borrar todo y empezar de cero</button></div></section></div>';
}
var VIEWS={inicio:vInicio,clientes:vClientes,agenda:vAgenda,tareas:vTareas,avisos:vAvisos,calc:vCalc,ajustes:vAjustes};
/* ====== Render ====== */
function renderDock(){
  var n=unseen();
  $('#dock').innerHTML=NAV.map(function(x){return '<button data-act="go" data-v="'+x[0]+'" aria-label="'+x[1]+'"'+(U.view===x[0]?' aria-current="page"':'')+'>'+ic(x[2])+'<span>'+x[1]+'</span>'+(x[0]==='avisos'&&n?'<b class="bd">'+n+'</b>':'')+'</button>'}).join('');
}
function render(){
  var v=VIEWS[U.view]?U.view:'inicio';
  $('#main').innerHTML=VIEWS[v]();
  renderDock();
  var th=S.settings.theme;if(th==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',th);
  var rm=$('#remind');if(rm)rm.addEventListener('change',function(){S.settings.remind=+rm.value;save();toast('Listo','Recordatorios '+rm.value+' min antes')});
}
function go(v,extra){
  U.view=v;if(extra&&v==='agenda'){U.sel=extra;U.cm=extra.slice(0,7)}
  if(location.hash!=='#'+v)history.pushState(null,'','#'+v);
  render();window.scrollTo(0,0);
  if(extra&&v==='clientes'&&cl(extra))openClient(extra);
}
window.addEventListener('popstate',function(){U.view=(location.hash||'#inicio').slice(1);render()});
/* ====== Hoja (modal) ====== */
function sheet(html){var s=$('#sheet');s.innerHTML='<div class="sh glass" role="dialog" aria-modal="true">'+html+'</div>';s.hidden=false;var f=s.querySelector('input[type=text],input[name=title],input[name=name]');if(f&&!('ontouchstart' in window))f.focus()}
function closeSheet(){var s=$('#sheet');s.hidden=true;s.innerHTML=''}
$('#sheet').addEventListener('click',function(e){if(e.target.id==='sheet')closeSheet()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet()});
function f(label,inner,cls){return '<label class="f'+(cls?' '+cls:'')+'"><span>'+label+'</span>'+inner+'</label>'}
function opt(map,val){return Object.keys(map).map(function(k){return '<option value="'+k+'"'+(k===val?' selected':'')+'>'+map[k]+'</option>'}).join('')}
function clientOpts(val){return '<option value="">Sin cliente</option>'+S.clients.map(function(c){return '<option value="'+c.id+'"'+(c.id===val?' selected':'')+'>'+esc(c.name)+'</option>'}).join('')}
function fd(form){var o={};new FormData(form).forEach(function(v,k){o[k]=v});return o}
/* Cliente */
function openClient(id){
  var c=id?cl(id):{id:'',name:'',spec:'',phone:'',email:'',status:'prospecto',services:{},domain:'',install:'',monthly:'',nextPay:'',notes:''};
  if(!c)return;
  var sv=Object.keys(SERV).map(function(k){var on=c.services&&c.services[k];return '<div class="sv"><input type="checkbox" name="s_'+k+'" id="s_'+k+'"'+(on?' checked':'')+'><label for="s_'+k+'">'+SERV[k]+'</label><select name="st_'+k+'">'+opt(STG,on||'pend')+'</select></div>'}).join('');
  var tk=id?S.tasks.filter(function(x){return x.client===id&&!x.done}):[],ev=id?S.events.filter(function(e){return e.client===id&&e.date>=tod()}).slice(0,4):[];
  sheet('<h3>'+(id?esc(c.name):'Nuevo cliente')+'<button class="ibtn" data-act="cs" aria-label="Cerrar">'+ic('x')+'</button></h3><form id="fc">'+
   (c.interno?'':f('Nombre del cliente / consultorio','<input name="name" required value="'+esc(c.name)+'" placeholder="Dra. Carolina Pérez">')+'<div class="two">'+f('Especialidad','<input name="spec" value="'+esc(c.spec)+'" placeholder="Cardiología">')+f('Estado','<select name="status">'+opt(STAT,c.status)+'</select>')+'</div><div class="two">'+f('Teléfono','<input name="phone" value="'+esc(c.phone||'')+'" inputmode="tel">')+f('Correo','<input name="email" type="email" value="'+esc(c.email||'')+'">')+'</div>'+f('Dominio','<input name="domain" value="'+esc(c.domain||'')+'" placeholder="dracarolina.com">')+
   '<div class="two">'+f('Pago único acordado (USD)','<input name="install" type="number" step="0.01" min="0" value="'+esc(c.install||'')+'">')+f('Mensual acordado (USD)','<input name="monthly" type="number" step="0.01" min="0" value="'+esc(c.monthly||'')+'">')+'</div>'+f('Próximo cobro','<input name="nextPay" type="date" value="'+esc(c.nextPay||'')+'">')+
   '<div class="f"><span>Servicios y avance</span>'+sv+'</div>')+f('Notas','<textarea name="notes">'+esc(c.notes||'')+'</textarea>')+
   '<div class="foot"><div>'+(id&&!c.interno?'<button type="button" class="btn danger" data-act="dc" data-id="'+id+'">'+ic('trash')+'Eliminar</button>':'')+'</div><div class="acts"><button type="button" class="btn" data-act="cs">Cancelar</button><button class="btn gold" type="submit">Guardar</button></div></div></form>'+
   (id?'<h2 style="margin-top:22px">Tareas abiertas <small><button class="btn sm" data-act="nt" data-c="'+id+'">'+ic('plus')+'Tarea</button></small></h2>'+(tk.map(function(x){return rowT(x)}).join('')||'<div class="mut" style="font-size:13px">Sin tareas abiertas.</div>')+'<h2 style="margin-top:18px">Próximos eventos <small><button class="btn sm" data-act="ne" data-c="'+id+'">'+ic('plus')+'Evento</button></small></h2>'+(ev.map(function(e){return rowE(e,1)}).join('')||'<div class="mut" style="font-size:13px">Sin eventos próximos.</div>'):''));
  $('#fc').addEventListener('submit',function(e){
    e.preventDefault();var o=fd(this),n=id?cl(id):{id:uid(),created:tod(),services:{}};
    if(!c.interno){n.name=o.name.trim();n.spec=o.spec;n.status=o.status;n.phone=o.phone;n.email=o.email;n.domain=o.domain;n.install=o.install;n.monthly=o.monthly;n.nextPay=o.nextPay;n.services={};Object.keys(SERV).forEach(function(k){if(o['s_'+k])n.services[k]=o['st_'+k]})}
    n.notes=o.notes;if(!id)S.clients.push(n);save();closeSheet();render();toast('Guardado',n.name)
  });
}
/* Tarea */
function openTask(id,cid,day){
  var x=id?S.tasks.filter(function(z){return z.id===id})[0]:{title:'',client:cid||'',due:day||tod(),time:'',rep:'',pri:'',notes:''};
  sheet('<h3>'+(id?'Editar tarea':'Nueva tarea')+'<button class="ibtn" data-act="cs" aria-label="Cerrar">'+ic('x')+'</button></h3><form id="ft">'+f('Tarea','<input name="title" required value="'+esc(x.title)+'" placeholder="¿Qué hay que hacer?">')+f('Cliente / proyecto','<select name="client">'+clientOpts(x.client)+'</select>')+'<div class="two">'+f('Fecha','<input name="due" type="date" value="'+esc(x.due||'')+'">')+f('Hora (opcional)','<input name="time" type="time" value="'+esc(x.time||'')+'">')+'</div><div class="two">'+f('Repetir','<select name="rep">'+opt(REP,x.rep||'')+'</select>')+f('Prioridad','<select name="pri"><option value="">Normal</option><option value="alta"'+(x.pri==='alta'?' selected':'')+'>Alta</option></select>')+'</div>'+f('Notas','<textarea name="notes">'+esc(x.notes||'')+'</textarea>')+
   '<div class="foot"><div>'+(id?'<button type="button" class="btn danger" data-act="dt" data-id="'+id+'">'+ic('trash')+'Eliminar</button>':'')+'</div><div class="acts"><button type="button" class="btn" data-act="cs">Cancelar</button><button class="btn gold" type="submit">Guardar</button></div></div></form>');
  $('#ft').addEventListener('submit',function(e){
    e.preventDefault();var o=fd(this),n=id?x:{id:uid(),done:false};
    n.title=o.title.trim();n.client=o.client;n.due=o.due;n.time=o.time;n.rep=o.rep;n.pri=o.pri;n.notes=o.notes;
    if(o.rep&&!o.due){n.due=tod()}
    if(!id)S.tasks.push(n);save();closeSheet();render();toast('Tarea guardada',n.title)
  });
}
/* Evento */
function openEvent(id,cid,day){
  var x=id?S.events.filter(function(z){return z.id===id})[0]:{title:'',date:day||U.sel||tod(),time:'',type:'reunion',client:cid||'',notes:''};
  sheet('<h3>'+(id?'Editar evento':'Nuevo evento')+'<button class="ibtn" data-act="cs" aria-label="Cerrar">'+ic('x')+'</button></h3><form id="fe">'+f('Título','<input name="title" required value="'+esc(x.title)+'" placeholder="Reunión con la Dra. Pérez">')+'<div class="two">'+f('Fecha','<input name="date" type="date" required value="'+esc(x.date)+'">')+f('Hora (opcional)','<input name="time" type="time" value="'+esc(x.time||'')+'">')+'</div><div class="two">'+f('Tipo','<select name="type">'+opt(ETYPE,x.type)+'</select>')+f('Cliente / proyecto','<select name="client">'+clientOpts(x.client)+'</select>')+'</div>'+f('Notas','<textarea name="notes">'+esc(x.notes||'')+'</textarea>')+
   '<div class="foot"><div>'+(id?'<button type="button" class="btn danger" data-act="de" data-id="'+id+'">'+ic('trash')+'Eliminar</button>':'')+'</div><div class="acts"><button type="button" class="btn" data-act="cs">Cancelar</button><button class="btn gold" type="submit">Guardar</button></div></div></form>');
  $('#fe').addEventListener('submit',function(e){
    e.preventDefault();var o=fd(this),n=id?x:{id:uid()};
    n.title=o.title.trim();n.date=o.date;n.time=o.time;n.type=o.type;n.client=o.client;n.notes=o.notes;
    if(!id)S.events.push(n);U.sel=n.date;U.cm=n.date.slice(0,7);save();closeSheet();render();toast('Evento guardado',n.title)
  });
}
/* ====== Acciones ====== */
function toggleTask(id){
  var x=S.tasks.filter(function(z){return z.id===id})[0];if(!x)return;
  if(!x.done&&x.rep){
    var base=x.due||tod(),nx=x.rep==='d'?addD(base,1):x.rep==='w'?addD(base,7):addM(base,1),t=tod();
    while(nx<=t&&x.rep){nx=x.rep==='d'?addD(nx,1):x.rep==='w'?addD(nx,7):addM(nx,1)}
    x.due=nx;x.last=t;toast('Reprogramada','Próxima vez: '+fmtD(nx).toLowerCase());
  }else{x.done=!x.done;x.doneAt=x.done?tod():''}
  save();render();
}
function download(name,text,type){var b=new Blob([text],{type:type}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,d=t.dataset;
  if(a==='go'){go(d.v)}
  else if(a==='nav'){var p=d.id.split('|');go(p[0],p[1])}
  else if(a==='fil'){U.filter=d.f;if(U.view!=='clientes')go('clientes');else render()}
  else if(a==='tab'){U.tab=d.t;render()}
  else if(a==='nc'){openClient()}
  else if(a==='ec'){openClient(d.id)}
  else if(a==='nt'){openTask(null,d.c)}
  else if(a==='et'){openTask(d.id)}
  else if(a==='ne'){openEvent(null,d.c,d.d)}
  else if(a==='ee'){openEvent(d.id)}
  else if(a==='cs'){closeSheet()}
  else if(a==='tt'){e.stopPropagation();toggleTask(d.id)}
  else if(a==='dt'){if(confirm('¿Eliminar esta tarea?')){S.tasks=S.tasks.filter(function(x){return x.id!==d.id});save();closeSheet();render()}}
  else if(a==='de'){if(confirm('¿Eliminar este evento?')){S.events=S.events.filter(function(x){return x.id!==d.id});save();closeSheet();render()}}
  else if(a==='dc'){if(confirm('¿Eliminar este cliente y sus tareas y eventos?')){S.clients=S.clients.filter(function(x){return x.id!==d.id});S.tasks=S.tasks.filter(function(x){return x.client!==d.id});S.events=S.events.filter(function(x){return x.client!==d.id});save();closeSheet();render()}}
  else if(a==='sd'){U.sel=d.d;render()}
  else if(a==='cm'){var n=+d.n;if(n===0){U.cm=tod().slice(0,7);U.sel=tod()}else{U.cm=addM(U.cm+'-01',n).slice(0,7)}render()}
  else if(a==='th'){S.settings.theme=d.t;save();render()}
  else if(a==='seen'){notifs().forEach(function(n){S.seen[n.id]=1});save();render()}
  else if(a==='perm'){askPerm()}
  else if(a==='exp'){download('panel-servdigimed-respaldo-'+tod()+'.json',JSON.stringify(S,null,1),'application/json')}
  else if(a==='imp'){$('#impf').click()}
  else if(a==='reset'){if(confirm('Esto borra todos los clientes, tareas y eventos de este navegador. ¿Continuar?')){S=seed();save();go('inicio');toast('Listo','Datos reiniciados')}}
});
document.addEventListener('change',function(e){
  if(e.target.id==='impf'){var fl=e.target.files[0];if(!fl)return;var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);if(!j.clients||!j.tasks)throw 0;if(confirm('Se reemplazarán los datos actuales por el respaldo. ¿Continuar?')){S=j;S.settings=S.settings||{theme:'auto',remind:15};S.fired=S.fired||{};S.seen=S.seen||{};S.events=S.events||[];save();render();toast('Importado','Respaldo cargado')}}catch(x){toast('No se pudo importar','El archivo no es un respaldo válido')}};r.readAsText(fl)}
});
/* ====== Avisos con hora ====== */
function toast(t,s){var el=document.createElement('div');el.className='toast';el.innerHTML='<b>'+esc(t)+'</b>'+(s?esc(s):'');$('#toasts').appendChild(el);setTimeout(function(){el.remove()},5000)}
function askPerm(){if(!('Notification' in window))return;Notification.requestPermission().then(function(p){S.settings.notif=p==='granted';save();render();if(p==='granted')toast('Notificaciones activadas','Te avisaremos mientras el panel esté abierto.')})}
function notify(title,body){
  toast(title,body);
  if('Notification' in window&&Notification.permission==='granted'){
    try{if(navigator.serviceWorker&&navigator.serviceWorker.ready){navigator.serviceWorker.ready.then(function(r){r.showNotification(title,{body:body,icon:'icon-192.png',badge:'icon-192.png'})})}else{new Notification(title,{body:body,icon:'icon-192.png'})}}catch(x){}
  }
}
function tick(){
  var now=Date.now(),rem=(+S.settings.remind||15)*60000,changed=false,t=tod();
  function chk(it,date,time,label){
    if(!date)return;var a=pd(date),h=(time||'08:00').split(':');a.setHours(+h[0],+h[1],0,0);
    var at=a.getTime(),fire=at-(time?rem:0),key=it.id+'@'+date+(time||'');
    if(now>=fire&&now<at+6*3600000&&!S.fired[key]){S.fired[key]=1;changed=true;notify(label+it.title,(time?'A las '+time:'Hoy')+(it.client?' · '+cname(it.client):''))}
  }
  S.events.forEach(function(e){chk(e,e.date,e.time,(ETYPE[e.type]||'Evento')+': ')});
  S.tasks.forEach(function(x){if(!x.done&&x.due&&x.due===t)chk(x,x.due,x.time,'Tarea: ')});
  var ks=Object.keys(S.fired);if(ks.length>600){ks.slice(0,300).forEach(function(k){delete S.fired[k]});changed=true}
  if(changed){save();renderDock()}
}
/* ====== Efecto espacial ====== */
if(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.addEventListener('pointermove',function(e){
    var c=e.target.closest&&e.target.closest('.tilt');if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--rx',((.5-y)*3.2).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*4.2).toFixed(2)+'deg');c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
  });
  document.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
}
/* ====== Inicio ====== */
U.view=(location.hash||'#inicio').slice(1)||'inicio';
render();tick();setInterval(tick,30000);
document.addEventListener('visibilitychange',function(){if(!document.hidden){tick();render()}});
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
