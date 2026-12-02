const $=s=>document.querySelector(s);
const d=n=>{const x=new Date(Date.now()+n*864e5);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const today=()=>d(0);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let DB,me,mem,tab;

const U=[
 {u:'admin',h:'a5d584c94d64e1e218702802b829c75a871d3ba44d41c87262fe7d3d99328652',rol:'admin',n:'Administrador'},
 {u:'vet',h:'948c291ad7ac0a7643e97106957df4fac88adf5e09ea57f073d42f82421e1d2a',rol:'vet',n:'Dra. Orueta'},
 {u:'recepcion',h:'6810bd229115717623f623caa91f3b1e25db8828546502e577077514dae0c99e',rol:'recepcion',n:'Recepción'}
];
const R={
 admin:['panel','agenda','clientes','mascotas','citas','vacunas','consultas','productos','ventas'],
 vet:['panel','agenda','mascotas','citas','vacunas','consultas'],
 recepcion:['panel','agenda','clientes','mascotas','citas','productos','ventas'],
 cliente:['inicio','asistente','mascotas','agendar','citas','vacunas','historial','servicios']
};
const ico=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICN={
home:ico('<path d="M3 11l9-8 9 8"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>'),
calplus:ico('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.500 15.500h5"/>'),
cal:ico('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.500h.01M12 17.500h.01"/>'),
chart:ico('<path d="M5 20v-7M12 20V5M19 20v-10"/><path d="M3 20h18"/>'),
users:ico('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6"/><path d="M16 4.600a3.500 3.500 0 0 1 0 6.800M18 14.300c2.200.7 3.500 2.600 3.500 5.700"/>'),
paw:`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><ellipse cx="5" cy="11" rx="2" ry="2.600"/><ellipse cx="9.500" cy="6" rx="2" ry="2.600"/><ellipse cx="14.500" cy="6" rx="2" ry="2.600"/><ellipse cx="19" cy="11" rx="2" ry="2.600"/><path d="M12 11c-3 0-6 3.500-6 6 0 2 2 2.500 3.500 2 1-.4 1.500-.6 2.500-.6s1.500.2 2.500.6c1.500.5 3.500 0 3.500-2 0-2.500-3-6-6-6z"/></svg>`,
clock:ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
syr:ico('<path d="M18 2l4 4M20 4l-3 3M14 6l4 4"/><path d="M15.500 8.500L7 17l-1.500.5L5 19l-2 2M12 5l7 7-8.500 8.500a2 2 0 0 1-1.400.6H6.500v-2.600c0-.5.200-1 .6-1.400L12 5z"/><path d="M9.500 12.500l2 2"/>'),
clip:ico('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 12h6M9 16h4"/>'),
box:ico('<path d="M3 7.500L12 3l9 4.500v9L12 21l-9-4.500z"/><path d="M3 7.500l9 4.500 9-4.500M12 12v9"/>'),
coin:ico('<circle cx="12" cy="12" r="9"/><path d="M15 9.500c-.6-1-1.700-1.500-3-1.500-1.700 0-3 .9-3 2.200 0 3.100 6 1.600 6 4.600 0 1.300-1.300 2.200-3 2.200-1.300 0-2.500-.5-3.100-1.500M12 6v2M12 16v2"/>'),
tag:ico('<path d="M20.500 12.500l-8 8a2 2 0 0 1-2.800 0L3 13.800V4h9.800l7.700 7.700a1 1 0 0 1 0 .8z"/><circle cx="7.500" cy="8.500" r="1.200"/>'),
steth:ico('<path d="M5 3H4a1 1 0 0 0-1 1v5a5 5 0 0 0 10 0V4a1 1 0 0 0-1-1h-1"/><path d="M8 14v1a5.500 5.500 0 0 0 11 0v-3"/><circle cx="19" cy="10" r="2"/>'),
cut:ico('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 8l11 9M8.500 16l11-9"/>'),
plus:ico('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>'),
tooth:ico('<path d="M7 3C4.500 3 3 5 3 7.500c0 2.500 1.500 3.500 1.500 6S5.500 21 7.500 21c1.800 0 1.500-4 4.500-4s2.700 4 4.500 4c2 0 3-4 3-7.500s1.500-3.500 1.500-6C21 5 19.500 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>'),
flask:ico('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3"/><path d="M7.500 15h9"/>'),
x:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`};
const L={inicio:ICN.home+' Inicio',agendar:ICN.calplus+' Agendar cita',panel:ICN.chart+' Panel',agenda:ICN.cal+' Agenda',clientes:ICN.users+' Clientes',mascotas:ICN.paw+' Mascotas',citas:ICN.clock+' Citas',vacunas:ICN.syr+' Carnet de vacunas',consultas:ICN.clip+' Consultas',productos:ICN.box+' Inventario',ventas:ICN.coin+' Ventas',historial:ICN.clip+' Historial clínico',servicios:ICN.tag+' Servicios',asistente:ICN.steth+' Asistente de salud'};
const EST='sel:Pendiente,Confirmada,Atendida,Cancelada';
const M={
 clientes:{t:'Clientes',f:[['nombre','Nombre'],['telefono','Teléfono','tel'],['correo','Correo','email']]},
 mascotas:{t:'Mascotas',f:[['clienteId','Dueño','rel:clientes'],['nombre','Nombre'],['especie','Especie','sel:Perro,Gato,Ave,Conejo,Otro'],['raza','Raza'],['edad','Edad (años)','number']]},
 citas:{t:'Citas',f:[['mascotaId','Mascota','rel:mascotas'],['fecha','Fecha','date'],['hora','Hora','time'],['motivo','Motivo','sel:Consulta,Vacuna,Estética,Cirugía'],['estado','Estado',EST]]},
 vacunas:{t:'Carnet de vacunación',f:[['mascotaId','Mascota','rel:mascotas'],['nombre','Vacuna'],['fecha','Aplicada','date'],['proxima','Próxima dosis','date']]},
 productos:{t:'Inventario',f:[['nombre','Producto'],['precio','Precio','number'],['stock','Stock','number'],['min','Stock mínimo','number']]},
 consultas:{t:'Historial clínico',f:[['mascotaId','Mascota','rel:mascotas'],['fecha','Fecha','date'],['diagnostico','Diagnóstico'],['tratamiento','Tratamiento'],['peso','Peso (kg)','number']]}
};

function seed(){return{n:13,
 clientes:[],
 mascotas:[],
 citas:[],
 vacunas:[],
 productos:[{id:10,nombre:'Croquetas 5 kg',precio:450,stock:12,min:5},{id:11,nombre:'Antipulgas',precio:180,stock:3,min:5},{id:12,nombre:'Shampoo medicado',precio:120,stock:8,min:3}],
 ventas:[]}}
const sha=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('hv:'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return'p:'+s}};
/* ===== Base de datos en línea (Supabase) ===== */
const SB={url:'https://exalahlzgdyxmpkkkyvw.supabase.co',key:'sb_publishable_z766dhF1kFlcl916sFGc_Q_P3Ccn1i4'};
const COLS=['clientes','mascotas','citas','vacunas','consultas','productos','ventas','users'];
const nid=()=>Date.now()*1000+Math.floor(Math.random()*1000);
const uid=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return 4294967296*(2097151&b)+(a>>>0)};
let okdb=false,wr=false,again=false,dirty=false,first=true,snap={};
function load(){try{const x=localStorage.getItem('huellaviva');if(x)return JSON.parse(x)}catch(e){}return mem||seed()}
function sync(t){const e=document.querySelector('.sync');if(e)e.textContent=t}
async function sb(path,o={}){const r=await fetch(SB.url+'/rest/v1/'+path,{...o,headers:{apikey:SB.key,'Content-Type':'application/json',...(o.headers||{})}});
 if(!r.ok)throw new Error(r.status+' '+await r.text());const t=await r.text();return t?JSON.parse(t):null}
const fix=d=>{COLS.forEach(c=>{if(!Array.isArray(d[c]))d[c]=[]});d.users.forEach(u=>{if(!u.id)u.id=uid(u.u)});return d};
const cs=x=>JSON.stringify(x,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((o,q)=>(o[q]=v[q],o),{}):v);
const flat=d=>{const m={};COLS.forEach(c=>(d[c]||[]).forEach(x=>{m[c+':'+x.id]=cs(x)}));return m};
const same=(a,b)=>{const k=Object.keys(a);return k.length==Object.keys(b).length&&k.every(x=>a[x]===b[x])};
async function bajar(){let out=[],off=0;for(;;){const ch=await sb('registros?select=coleccion,id,data&order=coleccion,id&limit=1000&offset='+off);out=out.concat(ch||[]);if(!ch||ch.length<1000)break;off+=1000}return out}
async function push(){if(wr){again=true;return}wr=true;dirty=true;
 try{const cur=flat(DB),nuevos=[],cambios=[],borrar={};
  for(const k in cur){const[c,id]=k.split(':');if(!(k in snap))nuevos.push({coleccion:c,id:+id,data:JSON.parse(cur[k])});else if(snap[k]!==cur[k])cambios.push([c,id,JSON.parse(cur[k])])}
  for(const k in snap)if(!(k in cur)){const[c,id]=k.split(':');(borrar[c]=borrar[c]||[]).push(id)}
  for(let i=0;i<nuevos.length;i+=200)await sb('registros?on_conflict=coleccion,id',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify(nuevos.slice(i,i+200))});
  for(const[c,id,data]of cambios)await sb('registros?coleccion=eq.'+c+'&id=eq.'+id,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({data,actualizado:new Date().toISOString()})});
  for(const c in borrar)await sb('registros?coleccion=eq.'+c+'&id=in.('+borrar[c].join(',')+')',{method:'DELETE',headers:{Prefer:'return=minimal'}});
  snap=cur;dirty=false;okdb=true;sync('Datos sincronizados en línea');setTimeout(pull,500)}
 catch(e){console.warn('Supabase push:',e.message);okdb=false;sync('Modo local en este dispositivo');setTimeout(()=>{if(dirty)push()},8000)}
 wr=false;if(again){again=false;push()}}
function save(){mem=DB;try{localStorage.setItem('huellaviva',JSON.stringify(DB))}catch(e){}push();xsave()}
async function pull(){if(wr||dirty)return;
 try{const rows=await bajar();
  if(!rows.length&&first){first=false;await push();return}
  first=false;
  const d={};COLS.forEach(c=>d[c]=[]);rows.forEach(r=>{if(d[r.coleccion])d[r.coleccion].push(r.data)});fix(d);
  const rm=flat(d);snap=rm;okdb=true;
  if(!same(rm,flat(DB))){d.n=DB.n;DB=d;mem=DB;try{localStorage.setItem('huellaviva',JSON.stringify(DB))}catch(e){}xsave();if(me&&['panel','agenda','inicio'].includes(tab))go(tab)}
  sync('Datos sincronizados en línea')}
 catch(e){console.warn('Supabase pull:',e.message);okdb=false;sync('Modo local en este dispositivo')}}
async function initDb(){await pull();setInterval(()=>{if(!document.hidden)pull()},5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull()})}
DB=fix(load());


/* ===== Excel automático ===== */
const crcT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc=b=>{let c=-1;for(let i=0;i<b.length;i++)c=crcT[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0};
function zip(files){const E=new TextEncoder(),P=[],C=[];let off=0;
 for(const[n,s]of files){const nb=E.encode(n),db=E.encode(s),c=crc(db);
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,c,true);h.setUint32(18,db.length,true);h.setUint32(22,db.length,true);h.setUint16(26,nb.length,true);
  const g=new DataView(new ArrayBuffer(46));g.setUint32(0,0x02014b50,true);g.setUint16(4,20,true);g.setUint16(6,20,true);g.setUint16(8,0x0800,true);g.setUint16(14,0x21,true);g.setUint32(16,c,true);g.setUint32(20,db.length,true);g.setUint32(24,db.length,true);g.setUint16(28,nb.length,true);g.setUint32(42,off,true);
  P.push(h,nb,db);C.push(g,nb);off+=30+nb.length+db.length}
 let cs=0;C.forEach(x=>cs+=x.byteLength);
 const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...P,...C,e],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const xe=v=>String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hojas(){const nm=(t,id)=>find(t,id).nombre||'',own=id=>nm('clientes',find('mascotas',id).clienteId);
 return[
 ['Clientes',['ID','Nombre','Teléfono','Correo'],DB.clientes.map(x=>[x.id,x.nombre,x.telefono,x.correo])],
 ['Mascotas',['ID','Dueño','Nombre','Especie','Raza','Edad (años)'],DB.mascotas.map(x=>[x.id,nm('clientes',x.clienteId),x.nombre,x.especie,x.raza,x.edad])],
 ['Citas',['ID','Mascota','Dueño','Fecha','Hora','Motivo','Estado'],DB.citas.map(x=>[x.id,nm('mascotas',x.mascotaId),own(x.mascotaId),x.fecha,x.hora,x.motivo,x.estado])],
 ['Vacunas',['ID','Mascota','Dueño','Vacuna','Aplicada','Próxima dosis'],DB.vacunas.map(x=>[x.id,nm('mascotas',x.mascotaId),own(x.mascotaId),x.nombre,x.fecha,x.proxima||''])],
 ['Consultas',['ID','Mascota','Dueño','Fecha','Diagnóstico','Tratamiento','Peso (kg)'],DB.consultas.map(x=>[x.id,nm('mascotas',x.mascotaId),own(x.mascotaId),x.fecha,x.diagnostico,x.tratamiento,x.peso])],
 ['Inventario',['ID','Producto','Precio','Stock','Stock mínimo'],DB.productos.map(x=>[x.id,x.nombre,x.precio,x.stock,x.min])],
 ['Ventas',['ID','Fecha','Producto','Cantidad','Total'],DB.ventas.map(x=>[x.id,x.fecha,x.producto,x.cant,x.total])]]}
function xlsx(){const H=hojas(),col=i=>String.fromCharCode(65+i),
 cell=(v,i,r,st)=>typeof v=='number'&&isFinite(v)?`<c r="${col(i)}${r}"${st}><v>${v}</v></c>`:`<c r="${col(i)}${r}" t="inlineStr"${st}><is><t xml:space="preserve">${xe(v==null?'':v)}</t></is></c>`,
 sh=([n,h,r])=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="${h.length}" width="22" customWidth="1"/></cols><sheetData>`+[h,...r].map((w,j)=>`<row r="${j+1}">${w.map((v,i)=>cell(v,i,j+1,j?'':' s="1"')).join('')}</row>`).join('')+`</sheetData></worksheet>`;
 const F=[['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${H.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
 ['_rels/.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
 ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${H.map(([n],i)=>`<sheet name="${n}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
 ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${H.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${H.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
 ['xl/styles.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1A9461"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs></styleSheet>`],
 ...H.map((x,i)=>[`xl/worksheets/sheet${i+1}.xml`,sh(x)])];
 return zip(F)}
let xh=null,xok=false,xw=false,xa=false,xmsg='';
const xtxt=()=>xmsg||(xh?(xok?'Excel vinculado: '+xh.name:'Excel pausado, toca Reconectar'):'Excel sin vincular');
function xs(t){xmsg=t;const e=document.querySelector('.xs');if(e)e.textContent=t}
function xui(){return me.rol!='admin'?'':`<div class="xl"><small class="xs">${xtxt()}</small>${xh&&!xok?'<button onclick="xre()">Reconectar Excel</button>':'<button onclick="xlink()">'+(xh?'Cambiar archivo Excel':'Vincular Excel')+'</button>'}<button onclick="xdown()">Descargar Excel</button></div>`}
function xdown(){const a=document.createElement('a');a.href=URL.createObjectURL(xlsx());a.download='Huella_Viva_Registros.xlsx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const idb=(m,v)=>new Promise(r=>{try{const q=indexedDB.open('hv',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>{const s=q.result.transaction('k',m=='get'?'readonly':'readwrite').objectStore('k'),o=m=='get'?s.get('xh'):s.put(v,'xh');o.onsuccess=()=>r(o.result);o.onerror=()=>r()};q.onerror=()=>r()}catch(e){r()}});
async function xsave(){if(!xh||!xok)return;if(xw){xa=true;return}xw=true;
 try{const w=await xh.createWritable();await w.write(xlsx());await w.close();xs('Excel guardado '+new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}))}
 catch(e){xok=false;xs('Excel pausado, toca Reconectar');if(me)go(tab)}
 xw=false;if(xa){xa=false;xsave()}}
async function xlink(){
 if(!window.showSaveFilePicker){xdown();alert('Tu navegador no permite guardar directo en un archivo. Usa Chrome o Edge en la computadora. Por ahora se descargó el Excel.');return}
 try{xh=await showSaveFilePicker({suggestedName:'Huella_Viva_Registros.xlsx',types:[{description:'Excel',accept:{'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':['.xlsx']}}]});xok=true;await idb('put',xh);await xsave();go(tab)}
 catch(e){if(e&&e.name!='AbortError'){xdown();alert('Aquí no se puede vincular el archivo directo (abre el HTML en Chrome o Edge). Se descargó el Excel.')}}}
async function xre(){try{xok=(await xh.requestPermission({mode:'readwrite'}))=='granted'}catch(e){xok=false}if(xok)await xsave();go(tab)}
async function xinit(){xh=await idb('get');if(xh){try{xok=(await xh.queryPermission({mode:'readwrite'}))=='granted'}catch(e){xok=false}}if(me)go(tab)}

const find=(t,id)=>DB[t].find(x=>x.id==id)||{};
function rows(m){const r=DB[m];if(me.rol!='cliente')return r;
 if(m=='mascotas')return r.filter(x=>x.clienteId==me.cid);
 if(m=='citas'||m=='vacunas')return r.filter(x=>find('mascotas',x.mascotaId).clienteId==me.cid);
 return r}
function opts(t){let r=DB[t];if(me.rol=='cliente'){
 if(t=='clientes')r=r.filter(x=>x.id==me.cid);
 if(t=='mascotas')r=r.filter(x=>x.clienteId==me.cid)}return r}

function inp(k,t=''){
 if(t.startsWith('rel:')){const L2=opts(t.slice(4));return `<select name="${k}" required>${L2.length?L2.map(o=>`<option value="${o.id}">${esc(o.nombre)}</option>`).join(''):`<option value="">${t=='rel:clientes'?'Aún no hay clientes. Registra uno primero.':'Aún no hay mascotas. Registra una primero en Mascotas.'}</option>`}</select>`}
 if(t.startsWith('sel:'))return `<select name="${k}">${t.slice(4).split(',').map(o=>`<option>${o}</option>`).join('')}</select>`;
 return `<input name="${k}" type="${t||'text'}" ${t=='number'?'min="0" step="any"':''} ${k=='proxima'?'':'required'}>`}
function show(r,k,t=''){const v=r[k];
 if(t.startsWith('rel:'))return esc(find(t.slice(4),v).nombre);
 if(k=='estado'&&me.rol!='cliente')return `<select onchange="upd(${r.id},this.value)">${t.slice(4).split(',').map(o=>`<option${o==v?' selected':''}>${o}</option>`).join('')}</select>`;
 if(k=='precio')return '$'+v;
 if(k=='stock'&&v<=r.min)return `<span class="al">${v} (bajo)</span>`;
 return esc(v)}
function upd(id,v){find('citas',id).estado=v;save()}

function view(m){const c=M[m],f=c.f,rs=rows(m);
 return `<h2>${c.t}</h2>
 <form class="card" onsubmit="add(event,'${m}')">${f.map(([k,l,t])=>`<label>${l}${inp(k,t)}</label>`).join('')}<button class="go">Guardar ${c.t.split(' ')[0].toLowerCase()}</button></form>
 <div class="wrap"><table><tr>${f.map(x=>`<th>${x[1]}</th>`).join('')}<th></th></tr>
 ${rs.map(r=>`<tr>${f.map(([k,,t])=>`<td>${show(r,k,t)}</td>`).join('')}<td>${me.rol=='cliente'?'':`<button class="x" onclick="del('${m}',${r.id})" title="Eliminar">${ICN.x}</button>`}</td></tr>`).join('')||'<tr><td>Aún no hay registros. Agrega el primero arriba.</td></tr>'}</table></div>`}
function add(e,m){e.preventDefault();const o={id:nid()};
 M[m].f.forEach(([k,,t=''])=>{let v=e.target.elements[k].value;if(t=='number'||t.startsWith('rel:'))v=+v;o[k]=v});
 DB[m].push(o);save();go(tab)}
function del(m,id){DB[m]=DB[m].filter(x=>x.id!=id);save();go(tab)}

function ventas(){const v=DB.ventas;
 return `<h2>Ventas</h2>
 <form class="card" onsubmit="vender(event)"><label>Producto<select name="p">${DB.productos.map(p=>`<option value="${p.id}">${esc(p.nombre)} ($${p.precio}, stock ${p.stock})</option>`).join('')}</select></label>
 <label>Cantidad<input name="c" type="number" min="1" value="1"></label><button class="go">Registrar venta</button></form>
 <p class="al" id="er"></p>
 <div class="wrap"><table><tr><th>Fecha</th><th>Producto</th><th>Cant.</th><th>Total</th></tr>
 ${v.map(x=>`<tr><td>${x.fecha}</td><td>${esc(x.producto)}</td><td>${x.cant}</td><td>$${x.total}</td></tr>`).join('')||'<tr><td>Aún no hay ventas.</td></tr>'}</table></div>
 <p><b>Total vendido: $${v.reduce((s,x)=>s+x.total,0)}</b></p>`}
function vender(e){e.preventDefault();const p=find('productos',e.target.p.value),c=+e.target.c.value;
 if(!p.id||c>p.stock){go('ventas');$('#er').textContent='No hay stock suficiente para esa cantidad.';return}
 p.stock-=c;DB.ventas.push({id:nid(),fecha:today(),producto:p.nombre,cant:c,total:c*p.precio});save();go('ventas')}

function bars(o){const mx=Math.max(1,...Object.values(o));
 return Object.entries(o).map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><i style="width:${v/mx*60}%"></i><span>${v}</span></div>`).join('')||'<div>Sin datos todavía.</div>'}
function panel(){
 const pend=DB.citas.filter(c=>c.estado=='Pendiente').length,tot=DB.ventas.reduce((s,x)=>s+x.total,0);
 const low=DB.productos.filter(p=>p.stock<=p.min);
 const vac=DB.vacunas.filter(v=>v.proxima&&v.proxima<=d(30)).sort((a,b)=>a.proxima<b.proxima?-1:1);
 const byM={},byP={};
 DB.citas.forEach(c=>byM[c.motivo]=(byM[c.motivo]||0)+1);
 DB.ventas.forEach(v=>byP[v.producto]=(byP[v.producto]||0)+v.total);
 return `<div class="ban"><div><h2>Bienvenido, ${esc(me.n)}</h2><p>${new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})}. Resumen de la clínica.</p></div>${LOGO}</div><b>Acceso rápido</b>
 <div class="acc">${R[me.rol].filter(k=>k!='panel').map(k=>`<button onclick="go('${k}')">${L[k]}</button>`).join('')}</div>
 <div class="grid">${[['Clientes',DB.clientes.length],['Mascotas',DB.mascotas.length],['Citas hoy',DB.citas.filter(c=>c.fecha==today()&&c.estado!='Cancelada').length],['Citas pendientes',pend],['Ventas','$'+tot]].map(([l,n])=>`<div class="card"><div class="n">${n}</div>${l}</div>`).join('')}</div>
 <div class="card"><b>Stock bajo</b>${low.map(p=>`<div class="al">${esc(p.nombre)}: quedan ${p.stock} (mínimo ${p.min})</div>`).join('')||'<div>Todo el inventario está en orden.</div>'}</div>
 <div class="card"><b>Vacunas por aplicar en los próximos 30 días</b>${vac.map(v=>`<div>${esc(find('mascotas',v.mascotaId).nombre)}, ${esc(v.nombre)}: ${v.proxima}${v.proxima<today()?' <span class="al">(vencida)</span>':''}</div>`).join('')||'<div>No hay vacunas pendientes.</div>'}</div>
 <div class="card"><b>Citas por motivo</b>${bars(byM)}</div>
 <div class="card"><b>Ingresos por producto ($)</b>${bars(byP)}</div>`}

function go(t){tab=t;
 $('#app').innerHTML=`<div class="app"><aside class="side"><div class="brand">${LOGO} Huella Viva</div><small class="sync">${okdb?'Datos sincronizados en línea':'Modo local en este dispositivo'}</small>
 <nav>${R[me.rol].map(k=>`<button class="${k==t?'on':''}" onclick="go('${k}')">${L[k]}</button>`).join('')}</nav>${xui()}<div class="usr"><span class="av">${esc(me.n[0])}</span><span><b>${esc(me.n)}</b><small>${{admin:'Administrador',vet:'Veterinario',recepcion:'Recepción',cliente:'Cliente'}[me.rol]}</small></span><button class="x" onclick="out()">Salir</button></div></aside>
 <div class="mc"><main>${me.rol=='cliente'?cl(t):t=='panel'?panel():t=='agenda'?agenda():t=='ventas'?ventas():view(t)}</main></div></div>`;if($('#cal'))initCal();const nv=document.querySelector('nav'),on=nv&&nv.querySelector('.on');if(on&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=on.offsetLeft-(nv.clientWidth-on.offsetWidth)/2}
const ic=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const LOGO=`<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><ellipse cx="5" cy="11" rx="2" ry="2.6"/><ellipse cx="9.5" cy="6" rx="2" ry="2.6"/><ellipse cx="14.5" cy="6" rx="2" ry="2.6"/><ellipse cx="19" cy="11" rx="2" ry="2.6"/><path d="M12 11c-3 0-6 3.5-6 6 0 2 2 2.5 3.5 2 1-.4 1.5-.6 2.5-.6s1.5.2 2.5.6c1.5.5 3.5 0 3.5-2 0-2.5-3-6-6-6z"/></svg>`;
const IC={u:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/>'),l:ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),p:ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),c:ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')};
const fld=(l,i,a,x='')=>`<label>${l}<span class="bar2"><i>${i}</i><input ${a}>${x}</span></label>`;
function vp(b){const i=b.previousElementSibling;i.type=i.type=='password'?'text':'password'}
function login(m='in'){const r=m=='reg';
 $('#app').innerHTML=`<section class="hero"><div class="hl"><b class="logo">${LOGO} Huella Viva</b><h1>Cuidamos a tu mejor amigo como parte de la familia</h1><p>Registra a tu mascota, agenda su consulta en minutos y lleva su carnet de vacunación siempre contigo.</p>
 <div class="tiles">${[[ic('<path d="M12 5v14M5 12h14"/>'),'Consulta general','Revisión y diagnóstico'],[ic('<path d="M12 3c3 4 6 7 6 10a6 6 0 0 1-12 0c0-3 3-6 6-10z"/>'),'Vacunación','Carnet digital con fechas'],[ic('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8l11 9M8.5 16l11-9"/>'),'Estética','Baño y corte'],[ic('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'),'Cirugía','Atención especializada']].map(([i,t,s])=>`<div><span>${i}</span><b>${t}</b><small>${s}</small></div>`).join('')}</div></div>
 <div class="rt"><form class="card box" onsubmit="${r?'reg':'ent'}(event)"><div class="tabs"><button type="button" class="${r?'':'on'}" onclick="login()">Entrar</button><button type="button" class="${r?'on':''}" onclick="login('reg')">Crear cuenta</button></div>
 <div><h2>${r?'Crea tu cuenta':'Bienvenido de nuevo'}</h2><small>${r?'Registra a tu mascota y agenda tu primera cita en minutos.':'Ingresa para ver tus citas y el carnet de tu mascota.'}</small></div>
 ${r?fld('Nombre completo',IC.u,'name="n" required')+fld('Teléfono',IC.p,'name="t" type="tel" required'):''}
 ${fld(r?'Correo electrónico':'Usuario o correo',IC.u,'name="u" '+(r?'type="email" ':'')+'required')}${fld('Contraseña',IC.l,'name="p" type="password" minlength="4" required','<button type="button" class="eye" onclick="vp(this)">Ver</button>')}
 <button class="go">${r?'Crear mi cuenta':'Entrar'}</button><small class="al" id="er"></small>
 ${r?'':'<button type="button" class="lk" onclick="olvide()">¿Olvidaste tu contraseña?</button>'}
 </form></div></section>`}
async function ent(e){e.preventDefault();const a=e.target.u.value.trim().toLowerCase(),p=e.target.p.value,h=await sha(p);await pull();
 const u=U.concat(DB.users).find(x=>x.u==a&&(x.p==p||x.h==h));
 if(!u){$('#er').textContent='Usuario o contraseña incorrectos.';return}
 me=u;go(R[u.rol][0]);xsave()}
async function reg(e){e.preventDefault();const f=e.target,c=f.u.value.trim().toLowerCase(),h=await sha(f.p.value);await pull();
 if(U.concat(DB.users).some(x=>x.u==c)){$('#er').textContent='Ese correo ya tiene cuenta. Entra con tu contraseña.';return}
 const id=nid(),nm=f.n.value.trim();DB.clientes.push({id,nombre:nm,telefono:f.t.value,correo:c});
 const u={id:uid(c),u:c,h,rol:'cliente',n:nm,cid:id};DB.users.push(u);save();me=u;go('mascotas')}

const EM={Perro:ICN.paw,Gato:ICN.paw,Ave:ICN.paw,Conejo:ICN.paw,Otro:ICN.paw};
const SUG={Perro:'rabia, parvovirus y múltiple, con refuerzo anual',Gato:'triple felina y rabia, con refuerzo anual',Ave:'revisión anual',Conejo:'revisión anual y vacunas según la zona',Otro:'revisión anual'};
const HRS=[];for(let h=9;h<19;h++)['00','30'].forEach(m=>HRS.push((h<10?'0':'')+h+':'+m));
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
let cal={y:0,m:0};
function slots(f){const tk=DB.citas.filter(c=>c.fecha==f&&c.estado!='Cancelada').map(c=>c.hora),now=new Date().toTimeString().slice(0,5),ok=h=>!tk.includes(h)&&!(f==today()&&h<=now),n=HRS.filter(ok).length;
 document.querySelector('[name=h]').value='';
 $('#hs').innerHTML=`<label>Hora de la cita<span class="bar2"><i>${IC.c}</i><select id="hsel" onchange="hora(this.value)"><option value="">Elige una hora (${n} disponibles)</option>${HRS.map(h=>`<option value="${h}" ${ok(h)?'':'disabled'}>${h} – ${ok(h)?'Disponible':'No disponible'}</option>`).join('')}</select></span></label>
 <div class="strip">${HRS.map(h=>`<button type="button" class="sg${ok(h)?'':' no'}" ${ok(h)?'':'disabled'} title="${h}" onclick="hora('${h}')"></button>`).join('')}</div>
 <div class="lg"><span>9:00</span><span>14:00</span><span>19:00</span></div><small><b class="dot"></b>Disponible<b class="dot no"></b>Ocupada</small>`}
function hora(h){document.querySelector('[name=h]').value=h;$('#hsel').value=h;document.querySelectorAll('.sg').forEach(x=>x.classList.toggle('on',x.title==h))}
function drawCal(){const f=$('[name=f]').value,hoy=today(),n=new Date(cal.y,cal.m+1,0).getDate(),off=(new Date(cal.y,cal.m,1).getDay()+6)%7,tarde=new Date().toTimeString().slice(0,5)>='18:30';
 let h=`<div class="ch"><button type="button" onclick="mv(-1)">‹</button><b>${MES[cal.m]} ${cal.y}</b><button type="button" onclick="mv(1)">›</button></div><div class="dw">${['L','M','M','J','V','S','D'].map(x=>`<span>${x}</span>`).join('')}</div><div class="dg">`+'<span></span>'.repeat(off);
 for(let i=1;i<=n;i++){const k=cal.y+'-'+String(cal.m+1).padStart(2,'0')+'-'+String(i).padStart(2,'0'),no=k<hoy||new Date(cal.y,cal.m,i).getDay()==0||(k==hoy&&tarde);
  h+=`<button type="button" class="dy${k==f?' on':''}${k==hoy?' hoy':''}" ${no?'disabled':''} onclick="pick('${k}')">${i}</button>`}
 $('#cal').innerHTML=h+'</div>'}
function mv(n){const x=new Date(cal.y,cal.m+n,1),a=new Date();if(x<new Date(a.getFullYear(),a.getMonth(),1))return;cal={y:x.getFullYear(),m:x.getMonth()};drawCal()}
function pick(k){document.querySelector('[name=f]').value=k;$('#sel').textContent=new Date(k+'T12:00:00').toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});slots(k);drawCal()}
function initCal(){const t=new Date().toTimeString().slice(0,5)>='18:30';
 for(let i=t?1:0;i<9;i++){const x=new Date(Date.now()+i*864e5);if(x.getDay()){cal={y:x.getFullYear(),m:x.getMonth()};pick(d(i));return}}}
function agendar(e){e.preventDefault();const f=e.target;
 if(!f.h.value){$('#er').textContent='Elige un día en el calendario y una hora disponible.';return}
 if(DB.citas.some(c=>c.fecha==f.f.value&&c.hora==f.h.value&&c.estado!='Cancelada')){slots(f.f.value);$('#er').textContent='Ese horario ya se ocupó. Elige otro.';return}
 DB.citas.push({id:nid(),mascotaId:+f.m.value,fecha:f.f.value,hora:f.h.value,motivo:f.mo.value,estado:'Pendiente'});save();go('citas')}
function est(id,v){find('citas',id).estado=v;save();go('agenda')}
function agenda(){const hoy=today(),cs=DB.citas.filter(c=>c.fecha>=hoy&&c.fecha<=d(7)&&c.estado!='Cancelada').sort((a,b)=>(a.fecha+a.hora)<(b.fecha+b.hora)?-1:1),g={};
 cs.forEach(c=>(g[c.fecha]=g[c.fecha]||[]).push(c));
 return `<h2>Agenda de la semana</h2>${Object.entries(g).map(([f,l])=>`<div class="card"><b>${f==hoy?'Hoy':f}</b> <small>${l.length} cita(s)</small>${l.map(c=>{const m=find('mascotas',c.mascotaId);return `<div class="row ag"><span><b>${c.hora}</b> ${esc(m.nombre)} (${esc(m.especie)}), dueño: ${esc(find('clientes',m.clienteId).nombre)}<br><small>${c.motivo}</small></span><span><span class="chip ${c.estado}">${c.estado}</span> ${c.estado=='Pendiente'?`<button class="go" onclick="est(${c.id},'Confirmada')">Confirmar</button>`:c.estado=='Confirmada'?`<button class="go" onclick="est(${c.id},'Atendida')">Marcar atendida</button>`:''}</span></div>`}).join('')}</div>`).join('')||'<p>No hay citas en los próximos 7 días.</p>'}`}
const SY=[
[3,'Dificultad para respirar','problemas del corazón o de los pulmones, asma (frecuente en gatos), golpe de calor, algo atorado en la garganta, reacción alérgica fuerte o líquido en el pecho','Mantenlo tranquilo en un lugar fresco y ventilado, sin cargarlo ni estresarlo. No le des medicamentos ni lo mojes con agua helada. Llévalo ya mismo; si las encías se ven azuladas o moradas, es una emergencia inmediata.'],
[3,'Convulsiones o desmayo','epilepsia, intoxicación, golpe en la cabeza, azúcar muy baja (sobre todo en cachorros y razas pequeñas), problemas del corazón o infecciones como el moquillo','No metas la mano en su boca. Aleja objetos con los que pueda golpearse, baja la luz y el ruido, y cronometra cuánto dura. Al terminar, llévalo de inmediato; si dura más de 5 minutos o se repite, es una emergencia.'],
[3,'Sangrado que no se detiene','herida profunda, mordedura, uña o cola lastimada, problemas de coagulación (por ejemplo por veneno para ratas) o un golpe con lesión interna','Presiona con gasa o tela limpia durante varios minutos sin levantarla para revisar. Si se empapa, pon otra encima. No uses algodón ni cremas y llévalo a la clínica con la presión puesta.'],
[3,'Posible intoxicación (veneno, chocolate, medicamento)','chocolate, uvas o pasas, cebolla y ajo, xilitol (endulzante), medicamentos humanos, veneno para ratas o plaguicidas, plantas tóxicas o productos de limpieza','No le provoques el vómito ni le des leche o remedios caseros, salvo que un veterinario te lo indique. Guarda el empaque o muestra de lo que pudo ingerir y anota cuánto y a qué hora. Avisa a la clínica mientras te trasladas.'],
[3,'No puede orinar o tiene el abdomen hinchado y duro','obstrucción urinaria (muy peligrosa en gatos machos), piedras en la vejiga, torsión de estómago (perros grandes de pecho profundo) o acumulación de líquido o gas','No le des de comer ni de beber y no le presiones la panza. Si intenta orinar sin lograrlo, tiene arcadas sin vomitar o está muy inquieto, es una emergencia de horas. Llévalo de inmediato.'],
[3,'Atropellamiento o golpe fuerte','fracturas, hemorragias internas, golpe en pulmones o cabeza; aunque se vea bien, las lesiones internas pueden notarse horas después','Muévelo lo menos posible y con cuidado, sobre una tabla o cobija usada como camilla. Si tiene dolor puede morder, así que protégete. No le des agua ni comida y llévalo de inmediato aunque parezca estar bien.'],
[2,'Vómito repetido (más de 2 veces)','gastroenteritis, haber comido algo en mal estado o un objeto, parásitos, cambio brusco de alimento, pancreatitis o problemas de hígado o riñón','Retira la comida unas horas y ofrece agua en cantidades pequeñas y frecuentes. Cachorros, gatitos y mascotas pequeñas se deshidratan rápido, así que no esperes mucho. No le des medicamentos para personas.'],
[2,'Diarrea con sangre o de más de 24 horas','parásitos intestinales, infección bacteriana o viral (como parvovirus en cachorros sin vacunar), alimento en mal estado, cambio de dieta o colitis por estrés','Procura que tome agua para evitar la deshidratación y no le des medicamentos humanos. Lleva una muestra reciente de heces en un recipiente limpio, porque ayuda mucho al diagnóstico. Si es un cachorro sin vacunas, acude cuanto antes.'],
[2,'No come desde hace más de 24 horas','dolor, problemas de la boca o los dientes, infección, malestar digestivo, estrés o enfermedades de hígado o riñón; en gatos, pasar uno o dos días sin comer puede dañar el hígado','Ofrece su comida habitual o una más apetitosa y tibia, sin forzarlo. Revisa que beba agua y vigila si hay vómito, diarrea o decaimiento. En gatos conviene ir antes.'],
[2,'Cojea o no apoya la pata','golpe o esguince, espina o herida en la almohadilla, uña rota, problemas de articulaciones (como displasia o artritis), fractura o luxación','Limita su movimiento y revisa la almohadilla y las uñas buscando heridas o cuerpos extraños. No le des antiinflamatorios de personas ni le muevas la pata a la fuerza.'],
[2,'Ojos rojos o con secreción','conjuntivitis, alergias, algo dentro del ojo, úlcera en la córnea, infección respiratoria u ojo seco','Limpia con suero fisiológico y gasa limpia, de adentro hacia afuera. No uses gotas ni pomadas de personas y evita que se rasque (puede servir un collar isabelino). Si mantiene el ojo cerrado o con dolor, no esperes.'],
[2,'Fiebre o temblores','infección, dolor, inflamación, miedo o frío, intoxicación o enfermedades como moquillo o parvovirus','No le des paracetamol, ibuprofeno ni otros medicamentos humanos, son tóxicos para perros y gatos. Déjalo en un lugar tranquilo, a temperatura agradable y con agua disponible, y consulta pronto.'],
[1,'Rascado frecuente o piel irritada','pulgas o garrapatas, alergias (alimentarias o ambientales), sarna, hongos o piel seca','Revisa si hay pulgas, enrojecimiento o costras. Báñalo solo con shampoo para mascotas y confirma que su desparasitante externo esté al día. Si hay heridas, caída de pelo o no se calma, agenda revisión.'],
[1,'Tos o estornudos leves','irritación por polvo o humo, alergias, resfriado, tos de las perreras en perros o infecciones respiratorias en gatos','Evita humo, polvo y aromatizantes, y mantenlo abrigado y con agua fresca. Si convive con otras mascotas, sepáralo porque algunas causas se contagian. Si aparece fiebre, secreción espesa o dificultad para respirar, consulta.'],
[1,'Decaimiento leve','cambio de clima, estrés, cansancio, dolor o el inicio de una enfermedad','Déjalo descansar en un lugar tranquilo y observa si come, bebe, orina y evacua normal. Si en 24 a 48 horas no mejora o aparece otro síntoma, agenda cita.'],
[1,'Mal aliento o sarro','acumulación de sarro, gingivitis o enfermedad de las encías, dientes dañados o, menos frecuente, problemas de riñón o hígado','Revisa si las encías están rojas o hay dientes flojos. Puedes empezar con cepillado con pasta para mascotas. Una limpieza dental profesional es lo que realmente lo resuelve.'],
[1,'Un solo episodio de vómito o diarrea','comió algo distinto o demasiado rápido, cambio de alimento, estrés o una molestia pasajera','Ofrece agua en poca cantidad y comida suave en porciones pequeñas. Vigila que no se repita. Si vuelve a pasar o se ve decaído, agenda revisión.']];
const CB=[[[6,7],'Un cuadro gastrointestinal (gastroenteritis, parásitos y, en cachorros sin vacunar, parvovirus)'],[[10,13],'Una infección respiratoria (como la tos de las perreras en perros o la rinotraqueítis en gatos)'],[[11,13],'Una infección respiratoria con fiebre'],[[8,11,14],'Una infección general que está afectando todo su cuerpo'],[[8,15],'Un problema en la boca o los dientes que le duele al comer'],[[10,12],'Una alergia (ambiental o alimentaria)'],[[6,8,14],'Una molestia digestiva con posible deshidratación']];
const eh=x=>{const a=+x.edad,k=x.especie=='Perro'?5:x.especie=='Gato'?4:0;return k?Math.round(a<1?a*15:a<2?15+(a-1)*9:24+(a-2)*k):''};
function evalSy(){const v=[...document.querySelectorAll('.sy input:checked')].map(x=>+x.value),S=v.map(i=>SY[i]);
 if(!v.length){$('#res').innerHTML='<div class="card">Marca al menos un síntoma para ver la recomendación.</div>';return}
 const mx=Math.max(...S.map(x=>x[0])),tot=S.reduce((q,x)=>q+x[0],0),op=$('#am').selectedOptions[0],nm=esc(op.text),sp=op.dataset.e||'';
 const lv=mx==3?['u','Atención urgente',`Lleva a ${nm} a la clínica hoy mismo o llama de inmediato. No esperes a que se le pase.`]:(mx==2||tot>=3)?['m','Agenda una cita pronto',`${nm} debería ser revisado en las próximas 24 a 48 horas.`]:['l','Vigila en casa',`Observa a ${nm}, mantenlo hidratado y tranquilo. Si empeora o sigue después de 48 horas, agenda una revisión.`];
 const cb=CB.filter(c=>c[0].every(i=>v.includes(i))).map(c=>c[1]);
 const ex=sp&&sp!='Perro'&&sp!='Gato'?'<p><small>En aves, conejos y otras especies los síntomas suelen ocultarse hasta que la enfermedad está avanzada, así que conviene que lo revise un veterinario pronto.</small></p>':'';
 const det=S.slice().sort((a,b)=>b[0]-a[0]).map(x=>`<div class="rs"><b>${esc(x[1])}</b><br><small><b>Posibles causas:</b> ${esc(x[2])}.</small><br><small><b>Qué puedes hacer:</b> ${esc(x[3])}</small></div>`).join('');
 $('#res').innerHTML=`<div class="card res ${lv[0]}"><h2>${lv[1]}</h2><p>${lv[2]}</p>${cb.length?`<p><b>Combinando lo que marcaste, podría tratarse de:</b></p><ul>${cb.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<h3>Qué podría tener ${nm} y qué hacer</h3>${det}${ex}${lv[0]=='u'?'':`<button class="go" onclick="go('agendar')">Agendar cita</button>`}<p><small>Esto es solo orientativo y no es un diagnóstico. Solo un veterinario puede decir con certeza qué tiene tu mascota, y nunca le des medicamentos para personas.</small></p></div>`;
 $('#res').scrollIntoView({behavior:'smooth'})}
function addPet(e){e.preventDefault();const f=e.target;
 DB.mascotas.push({id:nid(),clienteId:me.cid,nombre:f.nombre.value.trim(),especie:f.especie.value,raza:f.raza.value.trim(),edad:+f.edad.value});save();go('mascotas')}
function canc(id){find('citas',id).estado='Cancelada';save();go('citas')}
function cl(t){
 const ms=DB.mascotas.filter(x=>x.clienteId==me.cid),cs=rows('citas').sort((a,b)=>(a.fecha+a.hora)<(b.fecha+b.hora)?-1:1),nom=id=>esc(find('mascotas',id).nombre);
 if(t=='mascotas')return `<h2>Mis mascotas</h2><form class="card" onsubmit="addPet(event)"><label>Nombre<input name="nombre" required></label><label>Tipo de mascota<select name="especie">${Object.keys(EM).map(k=>`<option>${k}</option>`).join('')}</select></label><label>Raza<input name="raza"></label><label>Edad (años)<input name="edad" type="number" min="0" step="any" required></label><button class="go">Registrar mascota</button></form>
 <div class="grid">${ms.map(x=>`<div class="card pet"><span class="em">${EM[x.especie]||ICN.paw}</span><b>${esc(x.nombre)}</b><small>${esc(x.especie)}${x.raza?', '+esc(x.raza):''}, ${x.edad} años</small>${eh(x)?`<small>Equivale a unos ${eh(x)} años humanos</small>`:''}<button class="go" onclick="go('agendar')">Agendar cita</button></div>`).join('')||'<p>Registra a tu primera mascota para poder agendar una cita.</p>'}</div>`;
 if(t=='agendar')return ms.length?`<h2>Agendar cita</h2><form class="card" onsubmit="agendar(event)"><label>Mascota<select name="m">${ms.map(x=>`<option value="${x.id}">${esc(x.nombre)}</option>`).join('')}</select></label><label>Motivo<select name="mo"><option>Consulta</option><option>Vacuna</option><option>Estética</option><option>Cirugía</option></select></label><div class="calwrap"><div class="cal" id="cal"></div><div><b id="sel">Elige un día</b><div id="hs"></div></div></div><input type="hidden" name="f"><input type="hidden" name="h"><button class="go">Confirmar cita</button></form><p class="al" id="er"></p><small>Horario: lunes a sábado, de 9:00 a 19:00. Cada consulta dura 30 minutos.</small>`:`<h2>Agendar cita</h2><p>Primero registra a tu mascota.</p><button class="go" onclick="go('mascotas')">Registrar mascota</button>`;
 if(t=='citas')return `<h2>Mis citas</h2>${cs.map(c=>`<div class="card row"><div><b>${c.fecha} a las ${c.hora}</b><br>${nom(c.mascotaId)}: ${c.motivo}</div><span class="chip ${c.estado}">${c.estado}</span>${c.estado=='Pendiente'||c.estado=='Confirmada'?`<button class="x" onclick="canc(${c.id})">Cancelar</button>`:''}</div>`).join('')||'<p>Aún no tienes citas.</p>'}<button class="go" onclick="go('agendar')">Agendar nueva cita</button>`;
 if(t=='vacunas')return `<h2>Carnet de vacunación</h2>${ms.map(x=>{const v=DB.vacunas.filter(y=>y.mascotaId==x.id);return `<div class="card"><div class="row" style="justify-content:flex-start"><span class="em">${EM[x.especie]||ICN.paw}</span><b>${esc(x.nombre)}</b><small>${esc(x.especie)}</small></div><div class="wrap"><table><tr><th>Vacuna</th><th>Aplicada</th><th>Próxima dosis</th></tr>${v.map(y=>`<tr><td>${esc(y.nombre)}</td><td>${y.fecha}</td><td>${y.proxima?(y.proxima<today()?`<span class="al">${y.proxima} (vencida)</span>`:y.proxima):'-'}</td></tr>`).join('')||'<tr><td colspan="3">Sin vacunas registradas. Agenda una cita de vacunación.</td></tr>'}</table></div><small>Esquema general sugerido: ${SUG[x.especie]||'revisión anual'}. Tu veterinario confirmará las fechas.</small></div>`}).join('')||'<p>Registra a tu mascota para ver su carnet.</p>'}`;
 if(t=='asistente')return `<div class="ban"><div><h2>Asistente de salud</h2><p>Marca lo que notas en tu mascota y te orientamos sobre qué podría tener y qué tan pronto debe verla un veterinario.</p></div>${LOGO}</div><div class="card"><label>¿De qué mascota se trata?<select id="am">${ms.map(x=>`<option data-e="${esc(x.especie)}">${esc(x.nombre)}</option>`).join('')||'<option>tu mascota</option>'}</select></label><p><b>¿Qué síntomas notas?</b></p><div class="sys">${SY.map(([w,s],i)=>`<label class="sy"><input type="checkbox" value="${i}"><span>${s}</span></label>`).join('')}</div><button class="go" onclick="evalSy()">Ver recomendación</button></div><div id="res"></div>`;
 if(t=='historial')return `<h2>Historial clínico</h2>${DB.consultas.filter(c=>ms.some(m=>m.id==c.mascotaId)).sort((a,b)=>a.fecha<b.fecha?1:-1).map(c=>`<div class="card"><b>${nom(c.mascotaId)}</b> <small>${c.fecha}, ${c.peso} kg</small><br>Diagnóstico: ${esc(c.diagnostico)}<br>Tratamiento: ${esc(c.tratamiento)}</div>`).join('')||'<p>Aún no hay consultas registradas.</p>'}`;
 if(t=='servicios')return `<h2>Servicios y precios</h2><div class="grid">${[[ICN.steth,'Consulta general',250],[ICN.syr,'Vacunación',200],[ICN.cut,'Baño y corte',300],[ICN.plus,'Cirugía menor',1500],[ICN.tooth,'Limpieza dental',600],[ICN.flask,'Análisis de laboratorio',450]].map(([i,n,p])=>`<div class="card pet"><span class="em">${i}</span><b>${n}</b><small>Desde $${p} MXN</small><button class="go" onclick="go('agendar')">Agendar</button></div>`).join('')}</div>`;
 const pr=cs.filter(c=>c.fecha>=today()&&(c.estado=='Pendiente'||c.estado=='Confirmada')),vv=DB.vacunas.filter(v=>ms.some(m=>m.id==v.mascotaId)&&v.proxima&&v.proxima<=d(30));
 return `<div class="ban"><div><h2>¡Hola, ${esc(me.n.split(' ')[0])}!</h2><p>${new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})}. Este es el resumen de tus mascotas.</p></div>${LOGO}</div><div class="grid"><div class="card"><span class="em">${ICN.paw}</span><div class="n">${ms.length}</div>Mascotas</div><div class="card"><span class="em">${ICN.cal}</span><div class="n">${pr.length}</div>Citas próximas</div><div class="card"><span class="em">${ICN.syr}</span><div class="n">${vv.length}</div>Vacunas por aplicar</div></div>
 <div class="card cta"><div><b>¿Tu mascota no se ve bien?</b><br><small>Usa el asistente de salud para saber qué tan urgente es.</small></div><button class="go" onclick="go('asistente')">Abrir asistente</button></div>
 <div class="card"><b>Próxima cita</b><br>${pr[0]?`${pr[0].fecha} a las ${pr[0].hora}: ${nom(pr[0].mascotaId)}, ${pr[0].motivo}`:'No tienes citas programadas.'}<br><button class="go" onclick="go('agendar')">Agendar cita</button></div>
 <div class="card"><b>Vacunas por aplicar en 30 días</b>${vv.map(v=>`<div>${nom(v.mascotaId)}, ${esc(v.nombre)}: ${v.proxima}</div>`).join('')||'<div>Todo al día.</div>'}</div>`}

/* ===== Recuperar contraseña por correo (EmailJS) ===== */
const MAIL={service:'service_d5wu6kq',template:'template_hakp8fm',key:'nk-7EMCgOgVAJEqb8'};
let rc='';
const rsGet=()=>{try{return JSON.parse(localStorage.getItem('hvreset')||'null')}catch(e){return window.RSM||null}};
const rsSet=v=>{window.RSM=v;try{v?localStorage.setItem('hvreset',JSON.stringify(v)):localStorage.removeItem('hvreset')}catch(e){}};
function olvide(p=1,c=''){rc=c;
 $('.rt').innerHTML=`<form class="card box" onsubmit="${p==1?'envCod':'cambiarPw'}(event)"><div><h2>Recuperar contraseña</h2><small>${p==1?'Escribe el correo con el que te registraste y te enviamos un código de 6 dígitos.':'Revisa tu correo ('+esc(c)+'). Si está registrado, ahí llegó el código. Vence en 10 minutos.'}</small></div>
 ${p==1?fld('Correo electrónico',IC.u,'name="u" type="email" required'):fld('Código de 6 dígitos',IC.l,'name="k" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required')+fld('Nueva contraseña',IC.l,'name="p" type="password" minlength="4" required','<button type="button" class="eye" onclick="vp(this)">Ver</button>')}
 <button class="go">${p==1?'Enviar código':'Cambiar contraseña'}</button><small class="al" id="er"></small><button type="button" class="lk" onclick="login()">Volver a entrar</button></form>`}
async function envCod(e){e.preventDefault();const c=e.target.u.value.trim().toLowerCase(),er=$('#er');er.style.color='';
 if(!MAIL.service||!MAIL.template||!MAIL.key){er.textContent='El envío de correos aún no está configurado en esta página.';return}
 const old=rsGet();
 if(old&&old.c==c&&Date.now()-old.t<60000){er.textContent='Espera un minuto antes de pedir otro código.';return}
 await pull();const u=DB.users.find(x=>x.u==c);
 if(!u){er.textContent=U.some(x=>x.u==c)?'Las cuentas del personal no tienen correo.':'Ese correo no tiene cuenta. Crea la cuenta primero con "Crear cuenta".';return}
 const k=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0');
 er.textContent='Enviando código...';
 try{const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:MAIL.service,template_id:MAIL.template,user_id:MAIL.key,template_params:{to_email:c,nombre:u.n,codigo:k}})});
  if(!r.ok){const t=await r.text();er.textContent='EmailJS respondió '+r.status+': '+t;return}
  rsSet({c,h:await sha('k:'+k),exp:Date.now()+6e5,t:Date.now(),n:0})}
 catch(x){er.textContent='No se pudo conectar con EmailJS ('+(x&&x.message||'sin internet')+').';return}
 olvide(2,c)}
async function cambiarPw(e){e.preventDefault();const f=e.target,er=$('#er'),s=rsGet();
 if(!s||s.c!=rc||Date.now()>s.exp||s.n>=5){er.textContent='El código venció o se agotaron los intentos. Pide uno nuevo.';return}
 if(!s.h||(await sha('k:'+f.k.value.trim()))!=s.h){s.n++;rsSet(s);er.textContent='Código incorrecto.';return}
 await pull();const u=DB.users.find(x=>x.u==s.c);if(!u){er.textContent='No se encontró la cuenta.';return}
 u.h=await sha(f.p.value);delete u.p;save();rsSet(null);login();
 const m=$('#er');m.style.color='var(--a)';m.textContent='Contraseña cambiada. Ya puedes entrar.'}

function out(){me=null;login()}
login();initDb();xinit();
