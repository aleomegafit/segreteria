const courses=[{"Be Strong":"Tonificazione","Circuit Training":"Cardio","GAG":"Tonificazione","Gym Music":"Tonificazione","Liberamente":"Mind","Pilates":"Antalgico","Postura Perfetta":"Antalgico","Power Tone":"Tonificazione","React":"Cardio","Reformer Flex":"Antalgico","Reformer Rithmic":"Antalgico","Reformer Tone":"Antalgico","Stamina":"Cardio","Taekwondo":"Cardio","Tai Chi":"Mind","Tone Circuit":"Cardio","Start":"Tonificazione","Stretching":"Mind"},{"ACL":"Tonificazione","GAG":"Tonificazione","Gym Music":"Cardio","Kick":"Tonificazione","Liberamente":"Mind","Mat Pilates":"Antalgico","Postura Perfetta":"Antalgico","React":"Cardio","Reformer":"Antalgico","Stamina":"Cardio","Stretching":"Mind","Stretching 30'":"Mind","Tonificazione":"Tonificazione","Total Body":"Tonificazione","Yomega":"Mind"}]
const ink='#1E3C4C',steel='#31719C',night='#1C244B',ice='#8FC0DE',paper='#ffffff'
const colors={Cardio:'#E53935',Tonificazione:'#49A822',Mind:'#1DA1D2',Antalgico:'#F59E0B',Omega:steel}
const designs=['Classica','Neve','Equilibrio','Galà','Performance']
const clean=s=>s.toLowerCase().trim().replace(/\s+/g,' ')
function category(d){
 if(colors[d.category])return d.category
 let k=d.club==='Largo Argentina'?1:0
 for(let group of [courses[k],courses[1-k]]){
 let key=Object.keys(group).sort((a,b)=>b.length-a.length).find(t=>clean(d.title)===clean(t)||clean(d.title).startsWith(clean(t)+' '))
 if(key)return group[key]}
 return /^reformer\b/i.test(d.title)?'Antalgico':'Omega'
}
function courseOptions(){
 let names=Object.keys(courses[$('club').selectedIndex]).sort()
 $('courses').replaceChildren(...names.map(t=>new Option(t,t)))
}
function renderBase(d,edition,month,season,accent,box,line,block){
 const style=d.layout==='Auto'||!designs.includes(d.layout)?designs[edition]:d.layout
 const idx=designs.indexOf(style),cat=category(d),color=colors[cat],title=(d.title||'Titolo').toUpperCase(),coach='con '+(d.coach||'…')
 const when=d.date?dateText(d.date):'Scegli una data',club=d.club
 const tag=['', 'NATALE','PREVENZIONE','ANNIVERSARIO','ESTATE'][edition]
 const tint=[accent,'#BAE5FA','#F8B5CB','#F4CF88','#FFCF58'][edition]
 $('theme').textContent=style+'  ·  '+(tag||month+' · '+season)
 $('chip').textContent=cat==='Omega'&&!colors[d.category]?'Scegli la categoria per questo titolo':cat
 $('chip').style.borderColor=color
 function center(t,x,y,size,w,col=ink,font='Bold'){line(t,x,y,size,w,col,font,'center')}
 function brand(x,y,w){box(x,y,w,w*1.14,paper);if(logo.naturalWidth)c.drawImage(logo,205,163,870,1015,x,y,w,w*1.14)}
 function label(x,y,dark=false){
 let fg=dark?paper:ink
 box(x,y,5,21,color);box(x,y+20,31,3,color)
 line(cat==='Omega'?'OMEGA FITNESS CLUB':cat.toUpperCase(),x+11,y+14,11,139,fg)
 }
 function photoArea(points,focus,top,bottom,zoom=1){
 c.save();c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip()
 const left=Math.min(...points.map(p=>p[0])),right=Math.max(...points.map(p=>p[0]))
 box(left,top,right-left,bottom-top,'#dbe9f0')
 if(pic?.naturalWidth){
 const anchor=[.5,.46,.47,.54,.49,.51,.51,.48,.49,.49,.52,.57,.46,.35,.47,.46,.51,.45,.47,.49,.45,.47,.55,.49,.47,.49,.42,.51,.52][paths.indexOf(photo)]??.5
 const scale=Math.max((right-left)/pic.width,(bottom-top)/pic.height)*Math.max(1,d.zoom/100)*zoom
 const w=pic.width*scale,h=pic.height*scale
 const x=Math.max(right-w,Math.min(left,focus-w*anchor+Number(d.x))),y=Math.max(bottom-h,Math.min(top,top+(bottom-top-h)*.09+Number(d.y)))
 c.drawImage(pic,x,y,w,h)
 }else center('Ω',focus,(top+bottom)/2+30,78,100,steel)
 c.restore()
 }
 function heading(x,y,w,sz,col){let lines=title.split(' '),half=1
 for(let j=2;j<lines.length;j++)if(Math.abs(lines.slice(0,j).join(' ').length-title.length/2)<Math.abs(lines.slice(0,half).join(' ').length-title.length/2))half=j
 let out=lines.length===1?[title]:[lines.slice(0,half).join(' '),lines.slice(half).join(' ')]
 out.forEach((s,j)=>line(s,x,y+j*sz,sz,w,col,'Title'));return y+(out.length-1)*sz}
 function info(x,y,w,h,dark=false){
 let end=block(d.sub,x,y,w,Math.min(h*.42,56),19,'Bold',3,dark?paper:ink)
 block(d.desc,x,end+9,w,h-(end-y)-9,14,'Regular',10,dark?paper:ink)}
 function footer(base,fg){
 box(0,465,400,64,base)
 let [day,...rest]=when.toUpperCase().split(' ')
 for(let [x,w,u,v] of [[76,136,day,rest.join(' ')],[198,76,'ORE',d.time],[324,136,'CLUB',club.toUpperCase()]]){center(u,x,491,12,w,fg);center(v,x,513,17,w,fg)}
 box(153,481,2,34,color);box(242,481,2,34,color)
 box(0,529,400,37,fg);center(bookingLabel(d),200,554,19,260,base)
 }
 function special(x,y,w,dark){if(tag){box(x,y,w,19,tint);center(tag,x+w/2,y+13,10,w-10,night)}else{box(x,y+7,w,4,tint)}}
 function snow(x,y,r){c.save();c.translate(x,y);c.strokeStyle=tint;c.lineWidth=1.3;for(let j=0;j<6;j++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,r);c.moveTo(-r*.22,r*.65);c.lineTo(0,r*.44);c.lineTo(r*.22,r*.65);c.stroke()}c.restore()}
 box(0,0,400,566,paper)
 if(idx===0){
 box(0,278,400,187,ink);photoArea([[235,0],[400,0],[400,465],[166,465]],305,0,465)
 brand(17,14,48);special(86,19,110);label(86,45)
 line('MASTERCLASS',17,111,19,178,steel);let end=heading(16,163,175,48,ink)
 box(17,end+11,74,4,color);line(coach,17,end+43,20,164,ink)
 info(17,295,143,156,true);footer(paper,ink)
 }else if(idx===1){
 box(0,0,400,465,night);brand(17,14,46);line('MASTERCLASS',80,35,20,202,paper);special(80,46,116)
 snow(355,42,29);snow(301,21,10);snow(272,60,14)
 box(0,85,400,4,color)
 photoArea([[0,89],[201,89],[178,465],[0,465]],95,89,465)
 label(210,107,true);let end=heading(210,177,177,43,paper);line(coach,208,end+35,28,178,tint,'Hand')
 info(208,end+54,174,394-end,true);footer(paper,night)
 }else if(idx===2){
 box(0,0,400,465,'#F1F6F8');box(0,0,400,80,paper);brand(17,11,49)
 line('MASTERCLASS',83,35,19,172,ink);label(83,43);special(268,30,116)
 photoArea([[186,80],[400,80],[400,380],[186,380]],295,80,380)
 box(0,80,186,300,steel);box(0,80,186,6,color)
 let end=heading(15,154,158,43,paper);line(coach,15,end+35,20,157,paper)
 box(16,255,37,3,tint);block(d.sub,15,273,158,89,21,'Bold',4,paper)
 box(16,396,4,50,color);block(d.desc,31,396,350,55,15,'Regular',4,ink);footer(ink,paper)
 }else if(idx===3){
 box(0,0,400,465,ink);brand(16,15,45);line('MASTERCLASS',76,35,16,148,paper);special(76,46,116)
 photoArea([[218,0],[400,0],[400,330],[218,330]],310,0,330)
 box(209,0,3,330,tint);label(17,101,true)
 let end=heading(16,183,181,48,paper);line(coach,14,end+49,34,182,tint,'Hand')
 box(0,330,400,135,paper);box(0,330,400,5,color)
 center(d.sub,200,371,22,360,ink);let words=d.desc.split(' '),arr=[''];c.font='15px Regular'
 for(let w of words){let j=arr.length-1,t=(arr[j]+' '+w).trim();if(arr[j]&&c.measureText(t).width>350)arr.push(w);else arr[j]=t}
 arr.forEach((s,i)=>center(s,200,397+i*18,15,355,ink,'Regular'));footer(night,paper)
 }else{
 box(0,0,400,465,night);photoArea([[254,0],[400,0],[400,465],[141,465]],309,0,465)
 brand(16,12,42);line('MASTERCLASS',71,31,17,158,paper);special(71,41,113)
 c.save();c.transform(1,-.06,-.13,1,29,79);let end=heading(0,49,185,51,paper);line(coach,0,end+36,31,174,tint,'Hand');c.restore()
 label(17,231,true);info(17,268,129,175,true)
 box(0,465,400,64,ink);center(when,200,491,22,370,paper);center(d.time+'   ·   '+club,200,516,17,363,paper)
 box(0,529,400,37,tint);center(bookingLabel(d),200,554,19,300,night)
 }
}
