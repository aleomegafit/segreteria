const $=id=>document.getElementById(id),art=$('art'),logo=new Image,navy='#18384c',white='#fff'
const models=[
 ['Cambio di sala','Oggi la lezione si tiene in un’altra sala.','Chiedi in segreteria prima di iniziare.'],
 ['Bagno fuori servizio','Puoi usare il bagno al piano superiore.','Grazie per la pazienza!'],
 ['Prima di andare via','Svuota l’armadietto e lascia lo sportello aperto. Controlla di aver preso tutto, anche il lucchetto.','Grazie per la cura che hai del club.'],
 ['Benvenuto in Omega','È il tuo primo allenamento? Passa in segreteria. Ti presentiamo la tua assistente personale e ti facciamo conoscere il club.','Buon allenamento!'],
 ['Orari delle feste','24 e 31 dicembre | Fino alle 15:00\n25, 26 e 27 dicembre | Chiusi\n1 e 6 gennaio | Chiusi','Ti accreditiamo i giorni di chiusura sul tuo abbonamento. Buone feste!'],
 ['Omega sul tuo telefono','Inquadra il codice con la fotocamera e visita il sito del club.','Ti serve una mano? Passa in segreteria.','https://www.omegafitnessclub.it/']]
const palettes=[['Primavera','#d9efe3','#14745d','#f6fbf7'],['Estate','#a2e8f4','#086693','#f3fbff'],['Autunno','#ffe3bd','#a34024','#fff9f1'],['Inverno','#cee9fa','#295a88','#f4f9fe'],['Istituzionale',omegaBlue,inkBlue,omegaBlue]]
let season=4,format=0,ready=false,issue='',saved=[],fields=['kind','club','headline','body','foot','url']
try{saved=JSON.parse(localStorage.omegaNotices||'[]')}catch{}
function scenery(c,s){
 if(s===4){frame(c,500,165);return}
 let [,sky,accent]=palettes[s]
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)},disk=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()},path=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))},stroke=(d,col,w)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(d))}
 function leaf(x,y,a,k,color){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);path('M0 0 Q-32 -28 0 -66 Q32 -28 0 0',color);stroke('M0 0 L0 -53 M0 -22 l11 -12 M0 -30 l-10 -12','#ffffff99',1.2);c.restore()}
 c.save();c.beginPath();c.rect(0,0,500,165);c.clip();rect(0,0,500,165,sky)
 if(s===3){
 disk(358,52,29,'#fff7dd')
 path('M0 143L87 92 126 116 238 35 304 91 333 72 377 102 443 42 500 99V165H0','#88bbdb')
 path('M167 87L238 35 286 76 251 62 244 73 226 55 215 72 204 68 M396 85 L443 42 474 73 446 60 440 72 430 61',white)
 path('M0 120Q108 72 267 132Q394 85 500 102V165H0','#518db7')
 path('M0 111Q126 94 280 150Q390 116 500 115V165H0','#edf9ff')
 for(let [x,h,col] of [[420,85,accent],[457,124,navy],[495,77,accent],[370,52,accent],[42,85,navy],[3,110,accent],[89,65,accent],[119,40,navy]]){
 c.save();c.translate(x,159-h);c.scale(h/100,h/100);rect(-2,73,4,26,col);for(let i=0;i<3;i++){let y=i*21,w=15+i*6;path('M0 '+y+'l'+w+' 43h-'+2*w+'Z',col)}c.restore()}
 for(let i=0;i<47;i++)disk((i*167)%500,(i*i*31)%142,1+i%3*.55,white)
 }else if(s===1){
 disk(324,100,72,'#ffb83c');disk(324,100,53,'#ffda68')
 for(let i=0;i<11;i++){let a=3.25+i*.29;stroke('M'+(324+80*Math.cos(a))+' '+(100+80*Math.sin(a))+'l'+(18*Math.cos(a))+' '+(18*Math.sin(a)),'#fff6bd',3)}
 rect(0,100,500,65,'#35b5cb')
 for(let i=0;i<6;i++)rect(277+i*5,103+i*7,92-i*10,3,'#ffefab')
 path('M0 108Q110 146 245 126T500 130V165H0','#117fa8')
 path('M0 139Q130 116 249 149T500 131V165H0','#165477')
 for(let x of [100,145,176])stroke('M'+x+' 57q10 -4 17 6q6 -10 17 -8',navy,2)
 }else if(s===0){
 for(let i=0;i<14;i++)leaf(20+i*38,185,Math.sin(i*9)*.8,1+Math.cos(i)*.45,i%2?accent:'#67b786')
 for(let [x,y,r,col] of [[405,62,47,'#fa9489'],[337,113,28,white],[110,74,40,white],[19,120,33,'#f87c73'],[493,119,38,white],[220,130,21,'#ffd072']]){
 for(let i=0;i<8;i++)disk(x+Math.cos(i*Math.PI/4)*r*.64,y+Math.sin(i*Math.PI/4)*r*.64,r*.36,col);disk(x,y,r*.33,'#edaa32')}
 }else{
 disk(257,102,69,'#ffba58')
 path('M0 80Q137 55 305 125T500 100V165H0','#df8751');path('M0 140Q105 171 266 118T500 94V165H0','#b65332')
 for(let i=0;i<11;i++)leaf((i*141)%535,155-(i%4)*22,Math.cos(i*3)*1.1,1.1+i%3*.48,[navy,'#faac36','#903721','#fa8050'][i%4])
 }
 c.restore()
}
const buttons=[...$('formats').children],sizes=[[2480,3508],[1080,1350],[1080,1920],[1920,1080]]
function render(canvas,f,full=false){
 let [w,h]=sizes[f],tv=f===3,W=tv?960:500,H=W*h/w,scale=full?w/W:2
 canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale)
 let c=canvas.getContext('2d');c.scale(scale,scale)
 let [,,accent,bg]=palettes[season],margin=tv?45:32,x=tv?362:margin,width=W-x-margin
 let title=$('headline').value.trim(),body=$('body').value.trim(),foot=$('foot').value.trim(),url=$('url').value.trim(),q=null
 issue=title?'':'Inserisci il titolo.'
 if(url)try{let u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw Error();q=new QR(0,0);q.addData(u.href);q.make()}catch{issue='Inserisci un link valido con https:// oppure svuota il campo.';q=null}
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)},font=(size,name)=>c.font=size+'px '+name
 function text(t,x,y,size,name,color,max,align='left'){font(size,name);c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y,max)}
 function wrap(t,size,name,max){
 font(size,name);let lines=[]
 for(let para of t.split('\n')){
 let line=''
 for(let word of para.split(/\s+/)){
 if(c.measureText(line+' '+word).width>max&&line){lines.push(line);line=''}
 if(c.measureText(word).width>max){for(let ch of word){if(c.measureText(line+ch).width>max){lines.push(line);line=''}line+=ch}}
 else line+=(line?' ':'')+word
 }lines.push(line)}
 return lines}
 const plain=season===4,fg=plain?inkBlue:navy
 let y,bottom,mark
 if(plain){
 frame(c,W,H)
 if(tv&&!q){x=55;width=W-110}
 const mid=x+width/2,sz=tv?78:99
 let ly=f===2?83:34
 emblem(c,logo,mid,ly,sz)
 y=ly+sz*1.17+20
 text($('club').selectedIndex?$('club').value.toUpperCase():'LARGO ARGENTINA   /   SAN PIETRO',mid,y,13,'Bold',fg,width,'center')
 y+=26;bottom=H-(f===2?95:40);mark='#851b29'

 }else{
 rect(0,0,W,H,bg)
 let top=f===2?76:0,end=f===2?86:0,band=tv?0:f===2?191:Math.min(165,H*.218)
 if(tv){c.save();c.beginPath();c.rect(0,0,318,H);c.clip();rect(0,0,318,H,navy);c.translate(-95,H-167);c.scale(1.02,1.02);scenery(c,season);c.restore()}
 else{c.save();c.translate(0,top+99);c.scale(1,band/165);scenery(c,season);c.restore()}
 rect(0,0,tv?318:W,top+99,white)
 if(logo.naturalWidth)c.drawImage(logo,205,163,870,1015,margin,top+14,60,70)
 text('OMEGA FITNESS CLUB',margin+76,top+39,16,'Bold',navy,tv?183:315)
 text($('club').selectedIndex?$('club').value:'Largo Argentina  /  San Pietro',margin+76,top+62,14,'Regular',accent,tv?181:315)
 let label=$('kind').value.toUpperCase();y=tv?44:top+99+band+24
 mark=$('kind').selectedIndex===1?'#ba3826':accent
 rect(x,y,27,4,mark);text(label,x+36,y+1,13,'Bold',mark,width-36);y+=20
 bottom=H-end-21
 if(!tv){rect(0,H-end-7,W,end+7,navy)}
 }
 let qrsize=tv?170:Math.min(143,Math.max(108,H*.18)),footWidth=width-(q&&!tv?qrsize+18:0)
 function layout(k){
 let ts=Math.round((tv?83:68)*k),bs=Math.round((tv?31:24)*k),fs=Math.round((tv?21:17)*k)
 let headline=wrap(title.toUpperCase(),ts,'Title',width),rows=body?body.split('\n').map(t=>{let [a,...b]=t.split('|');return b.length?[a.trim(),b.join('|').trim()]:[...wrap(a,bs,plain?'Bold':'Regular',width),null]}):[]
 let notes=foot?wrap(foot,fs,'Regular',footWidth):[],fh=Math.max(notes.length*fs*1.35,q&&!tv?qrsize:0)
 let th=headline.length*ts*1.05,rh=rows.reduce((n,r)=>n+(r.at(-1)===null?(r.length-1)*bs*1.32:bs*2.08),0)
 return {ts,bs,fs,headline,rows,notes,fh,th,rh,total:th+rh+(fh?fh+28:0)+(rh?13:0)}}
 let k=f===2?1.18:1,L=layout(k)
 while(L.total>bottom-y&&k>.56){k-=.02;L=layout(k)}
 if(L.total>bottom-y)issue='Testo troppo lungo per questo formato. Riduci il messaggio o la nota.'
 let {ts,bs,fs,headline,rows,notes,fh}=L
 if(!fh||plain)y+=Math.max(0,(bottom-y-L.total)*.33)
 for(let t of headline){text(t,plain?x+width/2:x,y+ts*.55,ts,'Title',plain&&$('kind').selectedIndex===1?mark:fg,width,plain?'center':'left');y+=ts*1.05}y+=13
 for(let r of rows){
 if(r.at(-1)===null){for(let t of r.slice(0,-1)){text(t,plain?x+width/2:x,y+bs*.64,bs,plain?'Bold':'Regular',fg,width,plain?'center':'left');y+=bs*1.32}}
 else{
 let h=bs*2.08;rect(x,y,width,1,'#bed1da')
 let a=r[0],b=r[1],size=bs*.9
 font(size,'Bold');let rw=Math.min(width*.51,c.measureText(b).width+2)
 while(size>12&&(c.measureText(b).width>rw||c.measureText(a).width>width-rw-12)){size--;font(size,'Bold')}
 if(c.measureText(b).width>rw||c.measureText(a).width>width-rw-12)issue='Accorcia il testo nella riga con il separatore |.'
 text(a,x,y+h/2,size,'Bold',fg,width-rw-12);text(b,x+width,y+h/2,size,'Bold',mark,rw,'right');y+=h}
 }
 let fy=bottom-fh
 if(notes.length){rect(x,fy-12,width,1,'#bed1da');let ny=fy+(fh-notes.length*fs*1.35)/2;for(let t of notes){text(t,plain?x+footWidth/2:x,ny+fs*.65,fs,'Regular',fg,footWidth,plain?'center':'left');ny+=fs*1.35}}
 if(q){let n=q.moduleCount+8,unit=Math.floor(qrsize*scale/n),size=unit*n,left=Math.round(((tv?159:x+width-qrsize/2)*scale)-size/2),up=Math.round((tv?230:fy+qrsize/2)*scale-size/2)
 c.resetTransform();rect(left,up,size,size,white);q.modules.forEach((row,i)=>row.forEach((v,j)=>{if(v)rect(left+(4+j)*unit,up+(4+i)*unit,unit,unit,'#081d30')}))}
 else if(tv&&!plain){text('Ω',159,236,163,'Bold',palettes[season][1],250,'center')}
}
function draw(){
 if(!ready)return
 render(art,format);$('note').textContent=issue
 for(let b of $('downloads').children)b.disabled=!!issue
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',format===i))
 Array.from($('seasons').children).forEach((b,i)=>b.setAttribute('aria-pressed',season===i))
}
function change(i){
 format=i;$('downloads').replaceChildren()
 for(let kind of i?[['JPEG 4:5','JPEG 9:16','JPEG Full HD'][i-1]]:['PDF A4','PDF A3']){
 let b=document.createElement('button');b.textContent='↓ '+kind;b.className='primary';b.onclick=async()=>{
 let tmp=document.createElement('canvas');render(tmp,i,true);if(issue)return draw()
 let blob=await new Promise(r=>tmp.toBlob(r,'image/jpeg',.97))
 if(!i)blob=pdf(new Uint8Array(await blob.arrayBuffer()),kind.endsWith('3'))
 let a=document.createElement('a');a.download=['Omega',$('headline').value,$('club').value,palettes[season][0],buttons[i].textContent,kind].join('-').replace(/[^a-z0-9àèìòùé]+/gi,'-')+(i?'.jpg':'.pdf')
 a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
 $('downloads').append(b)}
 draw()}
buttons.forEach((b,i)=>b.onclick=()=>change(i))
palettes.forEach(([name],i)=>{let b=document.createElement('button'),v=document.createElement('canvas');v.width=500;v.height=165;scenery(v.getContext('2d'),i);b.append(v,name);b.onclick=()=>{season=i;draw()};$('seasons').append(b)})
function preset(){fields.slice(2).forEach((id,i)=>$(id).value=models[$('kind').selectedIndex][i]||'');draw()}
$('kind').onchange=preset
$('fresh').onclick=()=>{fields.slice(2).forEach(id=>$(id).value='');$('kind').selectedIndex=0;$('headline').focus();draw()}
fields.forEach(id=>$(id).oninput=()=>{$('result').textContent='';draw()})
function archive(){
 $('count').textContent='Archivio locale ('+saved.length+')';$('historyList').replaceChildren()
 saved.forEach((d,i)=>{let div=document.createElement('div'),b=document.createElement('button'),remove=document.createElement('button');div.className='archive';b.textContent=d.headline+' · '+d.club+' · '+palettes[d.season][0];b.onclick=()=>{fields.forEach(id=>$(id).value=d[id]);season=d.season;change(d.format);$('result').textContent='Copia aperta.'};remove.textContent='Elimina';remove.onclick=()=>{if(confirm('Eliminare questa copia?'))persist(saved.filter((_,j)=>i!==j))};div.append(b,remove);$('historyList').append(div)})
}
function persist(list){try{localStorage.omegaNotices=JSON.stringify(list);saved=list;archive();return true}catch{$('result').textContent='Archivio non disponibile su questo browser.'}}
$('save').onclick=()=>{if(!$('headline').value.trim())return $('headline').focus();if(persist([{season,format,...Object.fromEntries(fields.map(id=>[id,$(id).value]))},...saved]))$('result').textContent='Copia salvata su questo browser.'}
$('copy').onclick=async()=>{let t=['Omega Fitness Club · '+$('club').value,...fields.slice(2).map(id=>$(id).value.replace(/\s*\|\s*/g,' — '))].filter(Boolean).join('\n\n');try{await navigator.clipboard.writeText(t);$('result').textContent='Testo copiato.'}catch{let box=document.createElement('textarea');$('result').replaceChildren(box);box.value=t;box.select()}}
preset();archive();logo.src="logo.png";Promise.all([logo.decode(),...['Title','Regular','Bold'].map(n=>document.fonts.load('20px '+n))]).then(()=>{ready=true;change(0)}).catch(()=>$('note').textContent='Errore di caricamento. Ricarica la pagina.')
