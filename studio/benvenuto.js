const $=id=>document.getElementById(id),logo=new Image
let trial=false,wide=true,ready=false
function choose(id,set){
 Array.from($(id).children).forEach((b,i)=>b.onclick=()=>{set(!!i);update()})
}
choose('visit',v=>trial=v);choose('direction',v=>wide=v)
function dimensions(){
 let [w,h]=[[3508,2480],[1440,1080],[1920,1080]][$('size').selectedIndex]
 return wide?[w,h]:[h,w]
}
function paint(canvas,full=false){
 let [w,h]=dimensions(),H=wide?500:500*h/w,W=wide?500*w/h:500,scale=full?w/W:2
 canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale)
 const c=canvas.getContext('2d');c.scale(scale,scale);frame(c,W,H)
 const mid=W/2,sz=wide?106:134
 emblem(c,logo,mid,wide?34:H*.09,sz)
 c.textAlign='center';c.textBaseline='middle'
 function centered(t,y,size,font,col,width=W-66){
 c.font=size+'px '+font;c.fillStyle=col
 if(c.measureText(t).width>width)c.font=size*width/c.measureText(t).width+'px '+font
 c.fillText(t,mid,y,width)
 }
 const salute=$('greeting').value.toUpperCase(),name=$('guest').value.trim().replace(/\s+/g,' ').toUpperCase()
 let sy=H*(wide?(trial?.424:.46):(trial?.402:.455)),fontSize=wide?83:69
 c.font=fontSize+'px Title';c.fillStyle=inkBlue
 let letters=Array.from(salute),lengths=letters.map(l=>c.measureText(l).width+2),total=lengths.reduce((a,b)=>a+b),pos=-total/2
 letters.forEach((l,i)=>{let x=pos+lengths[i]/2;c.save();c.translate(mid+x,sy+19*(2*x/total)**2);c.rotate(Math.atan(152*x/total**2));c.fillText(l,0,0);c.restore();pos+=lengths[i]})
 let ns=wide?85:73,ny=sy+(wide?95:104)
 c.font=ns+'px Bold';let words=name.split(' '),lines=[name]
 if(words.length>1&&c.measureText(name).width>1.45*(W-75)){
 let best=Infinity
 for(let i=1;i<words.length;i++){let pair=[words.slice(0,i).join(' '),words.slice(i).join(' ')],mx=Math.max(...pair.map(t=>c.measureText(t).width));if(mx<best){best=mx;lines=pair}}
 }
 let limit=wide?(trial?82:108):H*.19
 ns=Math.min(ns,limit/lines.length,...lines.map(t=>ns*(W-78)/Math.max(1,c.measureText(t).width)))
 lines.forEach((l,i)=>centered(l,ny+(i-(lines.length-1)/2)*ns*1.04,ns,'Bold','#a82030'))
 if(trial)centered('Buon allenamento!',H*(wide?.748:.772),wide?50:49,'Hand',inkBlue)
 centered('Omega Fitness Club',H*(wide?.858:.868),wide?36:39,'Hand',inkBlue)
 centered($('site').value.toUpperCase(),H*(wide?.918:.92),wide?14:15,'Bold',inkBlue)
 return ns
}
function update(){
 for(let [id,value] of [['visit',trial],['direction',wide]])Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',!!i===value))
 $('hint').textContent=trial?'La grafica include «Buon allenamento!».':'Solo saluto e nome, senza augurio di allenamento.'
 $('size').options[1].text=wide?'Schermo 4:3':'Schermo 3:4'
 $('size').options[2].text=wide?'Schermo 16:9':'Schermo 9:16'
 $('caption').textContent=(wide?'Orizzontale':'Verticale')+' · '+dimensions().join(' × ')+' px'
 if(!ready)return
 let n=paint($('preview')),empty=!$('guest').value.trim()
 $('note').textContent=empty?'Inserisci il nome per scaricare.':n<28?'Per una migliore leggibilità usa solo il nome.':''
 $('exports').replaceChildren()
 for(let kind of $('size').selectedIndex?['JPEG']:['JPEG','PDF A4','PDF A3']){
 let b=document.createElement('button');b.textContent='↓ '+kind;b.className='primary';b.disabled=empty
 b.onclick=async()=>{
 let out=document.createElement('canvas'),landscape=wide,filename=[$('greeting').value,$('guest').value,$('site').value,trial?'prova':'visita',wide?'orizzontale':'verticale',kind].join('-').replace(/[^\p{L}\d]+/gu,'-')
 paint(out,true)
 let blob=await new Promise(r=>out.toBlob(r,'image/jpeg',.98))
 if(kind!=='JPEG')blob=pdf(new Uint8Array(await blob.arrayBuffer()),kind==='PDF A3',landscape)
 let a=document.createElement('a');a.download=filename+(kind==='JPEG'?'.jpg':'.pdf');a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
 $('exports').append(b)}
}
$('clear').onclick=()=>{$('guest').value='';trial=false;$('guest').focus();update()}
$('site').onchange=()=>{wide=!$('site').selectedIndex;update()}
$('guest').oninput=$('greeting').onchange=$('size').onchange=update
logo.src="logo.png";Promise.all([logo.decode(),...['Hand','Title','Bold'].map(n=>document.fonts.load('24px '+n))]).then(()=>{ready=true;update()}).catch(()=>$('note').textContent='Ricarica la pagina per caricare il logo e i caratteri.')
