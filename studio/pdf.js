function pdf(bytes,large,wide=false){
let w=large?841.89:595.28,h=large?1190.55:841.89,parts=[],offset=[0],length=0
if(wide)[w,h]=[h,w]
function put(s){let p=typeof s==='string'?new TextEncoder().encode(s):s;length+=p.length;parts.push(p)}
function obj(n,s){offset[n]=length;put(n+' 0 obj\n'+s+'\nendobj\n')}
put('%PDF-1.4\n')
obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
obj(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>')
obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>')
offset[4]=length;put('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+(wide?3508:2480)+' /Height '+(wide?2480:3508)+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n');put(bytes);put('\nendstream\nendobj\n')
let op='q '+w+' 0 0 '+h+' 0 0 cm /I Do Q\n';obj(5,'<< /Length '+op.length+' >>\nstream\n'+op+'endstream')
let start=length;put('xref\n0 6\n0000000000 65535 f \n'+offset.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n'+start+'\n%%EOF')
return new Blob(parts,{type:'application/pdf'})}
