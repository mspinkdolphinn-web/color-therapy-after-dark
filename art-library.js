/* Original, purpose-built digital coloring illustrations. Each region has a hand-defined
   closed path and an assigned color. No image segmentation or arbitrary pixel splits. */
(() => {
'use strict';
const W=900,H=1200;
const defs={
  garden:{title:'Moonlit Peony Garden',category:'Bloom & Butterfly',difficulty:'Detailed',access:'free',description:'An Art Nouveau garden of layered peonies, leaves and moonlit glass.',palette:['#351f48','#523360','#76518a','#9873ad','#b799cc','#d8c2e7','#f7e7f4','#6e284e','#a03c69','#ce5889','#ed83a9','#ffb6ca','#ffdae2','#fff1e9','#7d3f65','#b35b83','#e09db5','#f6c6cc','#6b4539','#ac7544','#d7a05b','#f0cd83','#ffe9b7','#244c48','#356b5b','#4e8b70','#7bad83','#b4cda0','#d8e5b8','#405d70','#5c8299','#94b5c6','#c6e0e5','#f8f3f1','#4b2342','#854963']},
  butterfly:{title:'Celestial Crystal Butterfly',category:'Dreamland',difficulty:'Detailed',access:'video',description:'A jewel-toned butterfly with sculpted glass wings, stars and botanical ornament.',palette:['#171b3b','#30345d','#494d83','#6e6bac','#9b8bcb','#c0b0e8','#eadbfa','#582d71','#853f91','#b45cab','#df8fc9','#f6b6dc','#fce0ee','#8c3059','#b74678','#e1699b','#f5a1be','#ffd3d9','#684d3b','#b0804b','#d4a359','#f0cf83','#fff1be','#184d56','#2f7985','#52a5aa','#8ecfc8','#d0f1df','#285c78','#477ea8','#79a9ce','#a8cde9','#e4eff5','#fff8ee','#342447','#6f5187']}
};
const point=(x,y)=>[+x.toFixed(3),+y.toFixed(3)];
const fmt=p=>p.join(' ');
const add=(a,d,c,x,y,t='',s=13)=>a.push({d,c,x,y,t,s});
const at=(cx,cy,ang,r)=>point(cx+Math.sin(ang)*r,cy-Math.cos(ang)*r);
const transform=(x,y,deg=0,scale=1)=>'translate('+x+' '+y+') rotate('+deg+') scale('+scale+')';
const circle=(x,y,r)=>'M '+(x-r)+' '+y+' a '+r+' '+r+' 0 1 0 '+(2*r)+' 0 a '+r+' '+r+' 0 1 0 '+(-2*r)+' 0 Z';
const ellipse=(x,y,rx,ry)=>'M '+(x-rx)+' '+y+' a '+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0 a '+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0 Z';
function diamond(a,x,y,r,cols,angle=0){const t=transform(x,y,angle);add(a,'M0 '+(-r)+' L'+r+' 0 0 '+r+' '+(-r)+' 0Z',cols[0],0,0,t,Math.max(7,r*.55));add(a,'M0 '+(-r)+' L'+r+' 0 0 0Z',cols[1],r*.29,-r*.32,t,Math.max(6,r*.45));add(a,'M0 0 L0 '+r+' '+(-r)+' 0Z',cols[2],-r*.29,r*.32,t,Math.max(6,r*.45));}
function ring(a,cx,cy,r1,r2,n,cols,phase=0){for(let i=0;i<n;i++){const q=phase+i*2*Math.PI/n,z=q+2*Math.PI/n,mid=(q+z)/2;const A=at(cx,cy,q,r1),B=at(cx,cy,q,r2),C=at(cx,cy,z,r2),D=at(cx,cy,z,r1),label=at(cx,cy,mid,(r1+r2)/2);add(a,'M'+fmt(A)+'L'+fmt(B)+'A'+r2+' '+r2+' 0 0 1 '+fmt(C)+'L'+fmt(D)+'A'+r1+' '+r1+' 0 0 0 '+fmt(A)+'Z',cols[i%cols.length],...label,'',Math.min(16,(r2-r1)*.58));}}
function petal(a,x,y,deg,len,w,cols){
 const t=transform(x,y,deg);
 // Three adjoining curved color zones follow the shape of a petal.
 add(a,'M0 0 C'+(-w*.88)+' '+(-len*.26)+' '+(-w)+' '+(-len*.77)+' '+(-w*.46)+' '+(-len*.91)+' Q'+(-w*.25)+' '+(-len*1.05)+' 0 '+(-len)+' C'+(-w*.38)+' '+(-len*.74)+' '+(-w*.38)+' '+(-len*.28)+' 0 0Z',cols[0],-w*.46,-len*.58,t,Math.min(14,w*.47));
 add(a,'M0 0 C'+(-w*.38)+' '+(-len*.28)+' '+(-w*.38)+' '+(-len*.74)+' 0 '+(-len)+' C'+(w*.36)+' '+(-len*.76)+' '+(w*.36)+' '+(-len*.26)+' 0 0Z',cols[1],0,-len*.56,t,Math.min(14,w*.54));
 add(a,'M0 0 C'+(w*.36)+' '+(-len*.26)+' '+(w*.36)+' '+(-len*.76)+' 0 '+(-len)+' Q'+(w*.25)+' '+(-len*1.05)+' '+(w*.46)+' '+(-len*.91)+' C'+w+' '+(-len*.77)+' '+(w*.88)+' '+(-len*.26)+' 0 0Z',cols[2],w*.46,-len*.58,t,Math.min(14,w*.47));
}
function flower(a,x,y,r,phase,mode=0){
 const shades=mode===0?[[7,9,8],[8,10,9],[9,11,10],[10,12,11],[14,16,15],[15,17,16]]: [[14,16,15],[15,17,16],[8,10,9],[9,11,10],[10,12,11],[11,13,12]];
 // Outer petals, middle petals and ruffled inner crown are purpose-built.
 for(let tier=0;tier<3;tier++){
   const n=[11,9,6][tier],rad=[r*.23,r*.15,r*.09][tier],len=[r*.77,r*.56,r*.39][tier],wid=[r*.285,r*.215,r*.16][tier];
   for(let i=0;i<n;i++){const ang=phase+i*360/n+tier*20,theta=ang*Math.PI/180;petal(a,x+Math.sin(theta)*rad,y-Math.cos(theta)*rad,ang,len*(.92+.08*Math.cos(i*2.7+tier)),wid,shades[(i+tier+mode)%shades.length]);}
 }
 add(a,circle(x,y,r*.145),19,x,y,'',14);
 for(let i=0;i<9;i++){let p=at(x,y,i*2*Math.PI/9,r*.092);add(a,circle(p[0],p[1],r*.035),[20,21,22][i%3],...p,'',Math.min(11,r*.07));}
 add(a,circle(x,y,r*.047),22,x,y,'',8);
}
function leaf(a,x,y,len,w,deg,cols=[23,25,27,26]){
 const t=transform(x,y,deg);
 // Leaf halves split into veins with continuous curves.
 const n=4;
 for(let i=0;i<n;i++){let y0=-len*i/n,y1=-len*(i+1)/n;let w0=Math.sin(Math.PI*i/n)*w,w1=Math.sin(Math.PI*(i+1)/n)*w,ym=(y0+y1)/2,wm=Math.sin(Math.PI*(i+.5)/n)*w;
   add(a,'M0 '+y0+' Q'+(-w0)+' '+(y0-3)+' '+(-w0)+' '+y0+' Q'+(-wm*1.1)+' '+ym+' '+(-w1)+' '+y1+' Q'+(-w1*.32)+' '+(y1+len*.06)+' 0 '+y1+'Z',cols[i%cols.length],-wm*.47,ym,t,Math.min(12,w*.42));
   add(a,'M0 '+y0+' Q'+w0+' '+(y0-3)+' '+w0+' '+y0+' Q'+(wm*1.1)+' '+ym+' '+w1+' '+y1+' Q'+(w1*.32)+' '+(y1+len*.06)+' 0 '+y1+'Z',cols[(i+2)%cols.length],wm*.47,ym,t,Math.min(12,w*.42));
 }
}
function scroll(a,x,y,r,ang,cols){const t=transform(x,y,ang,r/100);add(a,'M0 80 C-16 35 -77 7 -67 -36 C-62 -70 -15 -78 6 -56 C27 -34 3 -7 -18 -18 C-34 -28 -24 -47 -11 -42 C-3 -39 -4 -29 -12 -29 C11 -28 15 -53 -7 -63 C-39 -76 -61 -48 -53 -20 C-43 13 -3 31 0 80Z',cols[0],-51,-47,t,12);add(a,'M0 80 C16 35 77 7 67 -36 C62 -70 15 -78 -6 -56 C-27 -34 -3 -7 18 -18 C34 -28 24 -47 11 -42 C3 -39 4 -29 12 -29 C-11 -28 -15 -53 7 -63 C39 -76 61 -48 53 -20 C43 13 3 31 0 80Z',cols[1],51,-47,t,12);}
function garden(){
 const a=[];
 add(a,'M0 0H900V1200H0Z',0,22,20,'',13);
 add(a,'M28 24H872V1176H28Z',19,45,43);
 add(a,'M46 42H854V1158H46Z',1,62,58);
 add(a,'M72 68H828V1132H72Z',2,89,83);
 add(a,'M100 110 Q450 -18 800 110 V1090 Q450 1218 100 1090Z',3,122,138);
 add(a,'M122 146 Q450 28 778 146V1054 Q450 1172 122 1054Z',4,145,169);
 add(a,'M146 178 Q450 55 754 178V1022 Q450 1145 146 1022Z',5,170,194);
 // Moon, horizon and stained-glass cloud ribbons.
 add(a,'M146 178 Q450 55 754 178 V420 Q615 352 450 430 Q292 350 146 416Z',29,450,180);
 add(a,'M146 304 Q260 270 360 312 T580 300 T754 312 V420 Q615 352 450 430 Q292 350 146 416Z',30,260,327);
 add(a,'M146 379 Q250 344 360 388 T580 377 T754 379V457 Q616 420 450 473 Q276 418 146 458Z',31,675,407);
 add(a,'M146 456Q290 418 450 473Q616 420 754 457V525Q600 485 450 545Q283 490 146 530Z',32,450,500);
 add(a,circle(450,231,104),6,450,182,'',18);
 add(a,'M450 127 A104 104 0 0 1 450 335 A88 88 0 0 0 450 127Z',21,535,232,'',14);
 add(a,'M450 127A104 104 0 0 0 450 335A88 88 0 0 1 450 127Z',33,365,232,'',14);
 for(let i=0;i<9;i++){let x=180+(i%3)*245+(i%2)*16,y=176+Math.floor(i/3)*70; if(Math.abs(x-450)<115)continue;diamond(a,x,y,12+(i%3)*4,[22,20,6],i*8)}
 // Deliberate ornamental foliage frames the major flowers.
 for(const q of [[172,730,300,53,-35],[260,800,245,46,-62],[740,730,300,53,35],[650,800,245,46,62],[230,990,255,49,-35],[670,990,255,49,35],[420,1100,270,53,-25],[480,1100,270,53,25],[365,650,225,43,-32],[535,650,225,43,32],[150,1010,210,35,-9],[750,1010,210,35,9]])leaf(a,...q);
 for(const q of [[238,525,164,18,0],[653,542,163,35,1],[450,731,208,9,0],[241,930,120,24,1],[659,927,120,8,0]])flower(a,...q);
 scroll(a,130,480,76,-18,[20,21]);scroll(a,770,480,76,18,[20,21]);
 for(let i=0;i<8;i++){const y=140+i*125;diamond(a,58,y,13,[20,21,22],0);diamond(a,842,y,13,[20,21,22],0)}
 // Bottom signature ornament, all colorable.
 ring(a,450,1094,25,48,12,[18,19,20,21,22,35],0);add(a,circle(450,1094,25),34,450,1094,'',14);
 return a;
}
function sector(a,origin,A,B,outerControl,c1,c2,c3,index){
 // Curved bands follow the butterfly wing's anatomy. Adjacent bands share boundaries.
 const O=origin;const v=(p,t)=>point(O[0]+(p[0]-O[0])*t,O[1]+(p[1]-O[1])*t);
 const mid=(p,q)=>point((p[0]+q[0])/2,(p[1]+q[1])/2);
 const bands=[.12,.44,.75,1];const cs=[c1,c2,c3];
 for(let j=0;j<3;j++){let t=bands[j],u=bands[j+1],I=v(A,t),J=v(A,u),K=v(B,u),L=v(B,t),cu=v(outerControl,u),cl=v(outerControl,t),cen=v(mid(mid(A,B),outerControl),(t+u)/2);
 add(a,'M'+fmt(I)+'L'+fmt(J)+'Q'+fmt(cu)+' '+fmt(K)+'L'+fmt(L)+'Q'+fmt(cl)+' '+fmt(I)+'Z',cs[j],...cen,'',14);}
}
function wing(a,side,lower=false){
 const O=[450,lower?641:574];let coords=lower?[[440,658],[397,747],[345,895],[250,1000],[157,962],[110,856],[138,741],[238,654],[354,620],[450,620]]:[[448,573],[354,500],[222,483],[115,393],[90,260],[137,139],[232,98],[348,191],[415,344],[450,520]];
 const cols=lower?[[23,24,25],[24,25,26],[25,26,27],[28,29,30],[29,30,31],[7,8,9],[8,9,10],[9,10,11],[13,14,15]]:[[1,2,3],[2,3,4],[3,4,5],[7,8,9],[8,9,10],[9,10,11],[13,14,15],[14,15,16],[15,16,17]];
 const mirror=p=>[side===1?p[0]:900-p[0],p[1]];coords=coords.map(mirror);
 for(let i=0;i<coords.length-1;i++){let A=coords[i],B=coords[i+1],cx=(A[0]+B[0])/2,cy=(A[1]+B[1])/2;let dx=cx-O[0],dy=cy-O[1];const C=point(cx+dx*.09,cy+dy*.09);sector(a,O,A,B,C,...cols[i],i)}
 // Gem eyespots follow the contours of the wing.
 for(const q of (lower?[[219,841,35,58],[310,746,24,43]]:[[171,269,33,58],[278,313,26,46],[332,432,19,31]])){
   let [x,y,rx,ry]=q; x=mirror([x,y])[0];add(a,ellipse(x,y,rx,ry),18,x,y-ry*.73,'',11);add(a,ellipse(x,y,rx*.76,ry*.78),21,x,y-ry*.47,'',10);add(a,ellipse(x,y,rx*.49,ry*.51),lower?32:12,x,y,'',12);add(a,ellipse(x,y,rx*.22,ry*.23),33,x,y,'',8);
 }
}
function butterfly(){
 const a=[];
 add(a,'M0 0H900V1200H0Z',0,25,25);
 add(a,'M23 23H877V1177H23Z',18,39,39);
 add(a,'M43 43H857V1157H43Z',19,57,57);
 add(a,'M65 65H835V1135H65Z',1,80,80);
 add(a,'M86 112Q450 12 814 112V1088Q450 1188 86 1088Z',2,105,130);
 add(a,'M112 145Q450 45 788 145V1055Q450 1155 112 1055Z',3,130,162);
 add(a,circle(450,570,326),4,450,248,'',16);
 ring(a,450,570,300,326,28,[19,20,21,22,35,34],Math.PI/28);
 add(a,circle(450,570,299),5,450,290,'',14);
 add(a,circle(450,570,270),6,450,312,'',13);
 for(let i=0;i<9;i++){const theta=(i*40+20)*Math.PI/180;let q=at(450,570,theta,350);diamond(a,q[0],q[1],18,[20,21,22],i*40)}
 for(let i=0;i<8;i++){let y=130+i*130;diamond(a,77,y,12,[20,21,22]);diamond(a,823,y,12,[20,21,22])}
 wing(a,1,false);wing(a,-1,false);wing(a,1,true);wing(a,-1,true);
 add(a,'M450 513 Q407 559 429 645 Q436 714 450 758 Q464 714 471 645 Q493 559 450 513Z',34,450,675,'',13);
 for(let i=0;i<7;i++){let y=554+i*24;add(a,ellipse(450,y,22-i*.9,11),[18,19,20,21,22,20,19][i],450,y,'',12)}
 add(a,circle(450,520,26),7,450,520,'',14);add(a,circle(440,512,6),33,440,512,'',7);add(a,circle(460,512,6),33,460,512,'',7);
 add(a,'M443 499 Q397 416 370 441 Q365 450 374 453 Q391 432 449 501Z',22,408,454,'',9);add(a,'M457 499 Q503 416 530 441 Q535 450 526 453 Q509 432 451 501Z',22,492,454,'',9);
 for(const q of [[185,1115,130,24,-35],[715,1115,130,24,35],[270,1150,153,28,-35],[630,1150,153,28,35]])leaf(a,...q,[23,24,25,27]);
 for(const q of [[159,1051,77,15,0],[741,1051,77,25,1]])flower(a,...q);
 ring(a,450,1066,24,49,12,[19,20,21,22,28,29],.2);add(a,circle(450,1066,24),33,450,1066,'',12);
 return a;
}
const escape=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const cache={};
function get(id){if(!defs[id])return null;if(cache[id])return cache[id];const regions=(id==='garden'?garden:butterfly)();const used=[...new Set(regions.map(r=>r.c))].sort((a,b)=>a-b);const palette=used.map(i=>defs[id].palette[i]);const mapped=regions.map((r,i)=>({...r,c:used.indexOf(r.c),id:i}));return cache[id]={...defs[id],id,width:W,height:H,palette,regions:mapped}}
function svg(id,{colored=true,done=null,selected=-1,labels=false}={}){
 const d=get(id);if(!d)return '';
 let paths=d.regions.map(r=>'<g'+(r.t?' transform="'+escape(r.t)+'"':'')+'><path data-piece="'+r.id+'" d="'+r.d+'" fill="'+(colored||done?.[r.id]?d.palette[r.c]:r.c===selected?'#f0d9e8':'#fff')+'" stroke="'+(colored||done?.[r.id]?'#39283d':'#aaa1aa')+'" stroke-width="'+(colored?1.25:.8)+'" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'+(labels&&!done?.[r.id]?'<text class="number" x="'+r.x+'" y="'+r.y+'" font-size="'+r.s+'" pointer-events="none" text-anchor="middle" dominant-baseline="central" fill="#685768">'+(r.c+1)+'</text>':'')+'</g>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+escape(d.title)+'">'+paths+'</svg>';
}
window.CTAD={get,svg,ids:Object.keys(defs)};
})();