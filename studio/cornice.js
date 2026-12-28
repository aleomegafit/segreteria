const omegaBlue='#69a6c8',inkBlue='#071e32'
function frame(c,W,H){
 c.fillStyle=omegaBlue;c.fillRect(0,0,W,H)
 c.strokeStyle='#e7f6ff';c.lineWidth=1.6;c.strokeRect(15,15,W-30,H-30)
}
function emblem(c,img,cx,y,w){
 c.save();c.globalCompositeOperation='multiply';c.drawImage(img,205,163,870,1015,cx-w/2,y,w,w*1015/870);c.restore()
}
