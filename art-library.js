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

const cartoonPalette=['#fff4e7','#f7d7b9','#dda475','#ad704d','#75432f','#402d35','#fffdf7','#f8c9da','#ee8ab5','#cf508b','#a9326b','#bfa4e5','#8e6bc5','#69509e','#d4f1e9','#8bd3c1','#43a89b','#317d76','#fff0a8','#ffd16e','#e7a34b','#e85b65','#ad324b','#cce7ff','#81b7e8','#5476ae','#f4e8f8','#f2b7a1','#a6c67d','#6b9b63','#f8e2f1','#d1a7bd'];
for(const [id,title,category,description] of [
 ['bow-puppy','Bow & Biscuit','Cute & Cuddly','A sweet floppy-eared cartoon puppy with a bow, toys and a cozy cushion.'],
 ['cupcake-party','Sweet Little Cupcakes','Food & Sweet Treats','A cheerful tiered cupcake display with candy, cherries and frosting.'],
 ['gloss-party','Gloss & Glam','Pretty Little Things','A playful cartoon vanity collection of lip gloss, perfume, bows and makeup.']
])defs[id]={title,category,description,difficulty:'Easy',access:'premium',palette:cartoonPalette,minPieces:35,minColors:12};
function cartoonBase(a,wall,floor){add(a,'M0 0H900V1200H0Z',wall,60,60);add(a,'M0 850Q450 810 900 850V1200H0Z',floor,50,1100);add(a,'M0 850Q450 810 900 850V873Q450 838 0 873Z',6,70,858); }
function heart(a,x,y,size,c,shine=6){const t=transform(x,y,0,size/100);add(a,'M0 37 C-17 24 -65 -7 -61 -39 C-58 -70 -21 -75 0 -47 C21 -75 58 -70 61 -39 C65 -7 17 24 0 37Z',c,0,-13,t,19);add(a,'M-42 -44 Q-33 -58 -22 -48 Q-37 -43 -38 -30 Q-48 -30 -42 -44Z',shine,-36,-43,t,8)}
function sparkle(a,x,y,r,c){const t=transform(x,y,0,r/30);add(a,'M0 -30Q4 -4 24 0Q4 4 0 30Q-4 4 -24 0Q-4 -4 0 -30Z',c,0,0,t,12)}
function bow(a,x,y,z,cols=[8,9,7,10]){const t=transform(x,y,0,z);
 add(a,'M-12 8Q-45 29 -74 73L-36 65 -20 93Q-9 43 0 17Z',cols[1],-40,55,t);
 add(a,'M12 8Q45 29 74 73L36 65 20 93Q9 43 0 17Z',cols[0],40,55,t);
 add(a,'M-9 -2Q-65 -68 -101 -38Q-125 0 -95 34Q-62 49 -9 11Z',cols[0],-75,-8,t,17);
 add(a,'M-9 0Q-42 -27 -76 -20Q-54 1 -10 12Z',cols[1],-48,-8,t);
 add(a,'M9 -2Q65 -68 101 -38Q125 0 95 34Q62 49 9 11Z',cols[0],75,-8,t,17);
 add(a,'M9 0Q42 -27 76 -20Q54 1 10 12Z',cols[1],48,-8,t);
 add(a,ellipse(0,3,24,28),cols[2],0,3,t,16);
 add(a,'M-15 -12Q0 -23 15 -12L9 -3Q0 -10 -9 -3Z',cols[3],0,-13,t,8);
}
function daisy(a,x,y,r,cols){for(let i=0;i<5;i++){let ang=i*72,p=at(x,y,ang*Math.PI/180,r*.52);add(a,ellipse(0,0,r*.28,r*.48),cols[i%2],0,0,transform(...p,ang),Math.min(16,r*.25))}add(a,circle(x,y,r*.31),cols[2],x,y,'',Math.min(17,r*.3))}
function bone(a,x,y,z){let t=transform(x,y,-16,z);add(a,'M-64 -15C-104 -48 -111 -4 -90 9C-112 35 -67 53 -52 21H52C67 53 112 35 90 9C111 -4 104 -48 64 -15Z',1,0,2,t,17);add(a,'M-55 8H55L52 21H-52Z',2,0,15,t,10)}
function puppy(){let a=[];cartoonBase(a,23,7);
 // An arched window, with broad color areas and a cheerful garden outside.
 add(a,'M70 435V238A166 166 0 0 1 402 238V435Z',6,84,400);
 add(a,'M93 411V238A143 143 0 0 1 379 238V411Z',24,132,244);
 add(a,circle(158,217,44),18,158,217,'',18);
 add(a,'M93 344Q149 281 216 342Q305 275 379 331V411H93Z',28,128,381);
 add(a,'M93 383Q168 346 237 389Q303 345 379 380V411H93Z',29,315,398);
 add(a,'M228 96H244V411H228Z',6,236,158);add(a,'M93 275H379V290H93Z',6,190,282);
 add(a,'M55 425H417V453H55Z',1,100,439);
 // soft cushion, tail and body
 add(a,ellipse(453,1034,354,118),12,173,1050);add(a,ellipse(453,1004,354,118),11,180,1005);add(a,ellipse(453,1001,293,84),26,210,997);
 add(a,'M651 780Q765 807 774 730Q779 665 817 702Q879 762 807 850Q741 909 651 868Z',3,790,778);
 add(a,'M671 799Q760 828 793 766Q805 739 818 755Q821 824 763 853Q719 867 671 848Z',2,758,840);
 add(a,'M322 668Q264 787 277 905Q286 1004 450 1002Q615 1004 624 905Q637 787 578 668Z',2,450,833);
 add(a,'M382 722Q450 682 518 722Q576 788 552 887Q517 945 450 948Q383 945 348 887Q324 788 382 722Z',0,450,835);
 add(a,'M323 818Q268 844 266 929Q261 987 337 985Q400 985 398 941L385 839Z',1,325,900);
 add(a,'M577 818Q632 844 634 929Q639 987 563 985Q500 985 502 941L515 839Z',1,575,900);
 for(const x of [305,342,379,521,558,595])add(a,ellipse(x,963,10,15),3,x,963,'',10);
 // floppy ears behind face
 add(a,'M273 365Q177 316 121 421Q81 528 153 668Q197 734 259 661Q290 570 303 433Z',3,169,518);
 add(a,'M261 405Q193 365 162 450Q134 538 181 629Q205 658 228 627Q256 536 261 405Z',4,191,515);
 add(a,'M627 365Q723 316 779 421Q819 528 747 668Q703 734 641 661Q610 570 597 433Z',3,731,518);
 add(a,'M639 405Q707 365 738 450Q766 538 719 629Q695 658 672 627Q644 536 639 405Z',4,709,515);
 // face, blaze, muzzle, expressive eyes
 add(a,'M450 284C318 275 229 354 230 490C196 587 263 707 450 726C637 707 704 587 670 490C671 354 582 275 450 284Z',2,445,345);
 add(a,'M450 296Q407 338 413 410Q435 463 408 516Q353 554 356 615Q450 680 544 615Q547 554 492 516Q465 463 487 410Q493 338 450 296Z',1,450,423);
 add(a,ellipse(450,612,157,88),0,450,665);
 add(a,ellipse(340,485,57,76),6,330,456);add(a,ellipse(560,485,57,76),6,550,456);
 for(const x of [340,560]){add(a,ellipse(x,491,39,58),4,x,516);add(a,ellipse(x+4,489,27,42),5,x+8,507);add(a,circle(x-8,471,13),6,x-8,471);add(a,circle(x+13,508,6),6,x+13,508)}
 add(a,'M285 397Q330 366 376 405Q330 388 288 413Z',3,330,394);add(a,'M524 405Q570 366 615 397L612 413Q570 388 524 405Z',3,570,394);
 add(a,ellipse(295,575,32,18),27,295,575);add(a,ellipse(605,575,32,18),27,605,575);
 add(a,'M402 576Q450 555 498 576Q501 609 450 631Q399 609 402 576Z',5,450,596);add(a,ellipse(437,579,19,7),6,437,579);
 add(a,'M450 630Q425 651 397 641Q420 682 450 670Q480 682 503 641Q475 651 450 630Z',4,450,655);
 add(a,'M430 660Q450 649 470 660V682Q450 706 430 682Z',8,450,676);
 bow(a,450,303,1.15,[9,10,7,6]);bow(a,450,741,.76,[16,17,14,6]);
 add(a,circle(450,804,25),19,450,804,'',16);add(a,circle(450,804,13),18,450,804,'',12);
 // toy ball, bone and flowers
 add(a,circle(745,1040,75),16,745,1040);add(a,'M695 983Q764 1012 795 1095Q821 1076 820 1040Q786 973 745 966Z',15,782,1021);
 add(a,'M688 1074Q727 1006 788 982Q808 993 814 1009Q749 1021 707 1095Z',14,740,1051);
 bone(a,155,1085,.9);
 daisy(a,105,688,46,[6,30,19]);daisy(a,790,450,46,[7,8,18]);daisy(a,103,770,35,[14,15,18]);
 for(const q of [[500,122,32,18],[680,165,37,8],[797,250,30,11],[550,205,22,19],[100,555,26,18],[815,595,28,18],[289,1100,24,6],[590,1111,24,6]])sparkle(a,...q);
 heart(a,610,117,48,8);heart(a,790,146,35,9);
 return a;}
function cupcake(a,x,y,z,icing,wrapper,cherry){const t=transform(x,y,0,z);
 add(a,'M-105 4H105L79 146Q0 164 -79 146Z',wrapper[0],0,125,t,18);
 for(let i=0;i<7;i++){let xx=-83+i*27;add(a,'M'+xx+' 15 L'+(xx+16)+' 15 L'+(xx*.77+12)+' 141 L'+(xx*.77)+' 141Z',wrapper[i%2+1],xx*.88+7,78,t,13)}
 add(a,'M-109 13Q-136 -7 -115 -37Q-110 -55 -78 -57Q-100 -98 -49 -117Q-57 -148 -7 -168Q45 -159 59 -122Q104 -111 99 -67Q135 -53 132 -22Q133 6 106 13Q81 26 52 11Q21 29 -6 13Q-38 29 -66 13Q-91 28 -109 13Z',icing[0],0,-44,t,20);
 add(a,'M-107 -40Q-52 -65 0 -41Q56 -66 111 -44Q124 -35 129 -23Q70 -47 14 -17Q-49 -47 -119 -18Z',icing[1],0,-34,t,13);
 add(a,'M-72 -80Q-41 -95 1 -82Q44 -100 84 -82L98 -67Q48 -82 3 -64Q-38 -84 -78 -65Z',icing[1],0,-79,t,12);
 add(a,'M-43 -127Q-9 -146 24 -135Q48 -127 59 -122Q28 -125 -1 -113Q-22 -123 -49 -117Z',icing[2],0,-130,t,12);
 add(a,circle(0,-174,28),cherry[0],0,-171,t,18);add(a,ellipse(-8,-185,8,6),6,-8,-185,t,8);
 add(a,'M0 -197Q-5 -229 33 -237L37 -229Q10 -224 8 -198Z',29,17,-222,t,9);
 for(let i=0;i<6;i++){const p=[[-83,-12],[-39,-51],[38,-25],[76,-49],[-24,-105],[30,-101]][i];add(a,ellipse(p[0],p[1],9,5),[18,21,11,16,19,6][i],p[0],p[1],t,8)}
}
function sweets(){let a=[];cartoonBase(a,14,1);
 add(a,'M85 100H815V744H85Z',6,101,121);add(a,'M107 122H793V723H107Z',30,124,142);
 for(let i=0;i<8;i++){let x=107+i*86;add(a,'M'+x+' 122H'+(x+40)+'V723H'+x+'Z',7,x+20,210);}
 add(a,'M91 723H809V750H91Z',3,143,737);
 // Two shelves, and cake stand.
 add(a,'M70 483H830V511H70Z',17,150,497);add(a,'M70 511H830V535H70Z',16,150,523);
 add(a,'M65 823H835V854H65Z',17,130,837);
 add(a,'M65 854H835V878H65Z',16,130,866);
 cupcake(a,230,365,.82,[7,8,6],[11,12,26],[21,22]);
 cupcake(a,450,365,.82,[18,19,6],[8,9,7],[21,22]);
 cupcake(a,670,365,.82,[15,16,6],[19,20,18],[21,22]);
 cupcake(a,255,695,.83,[11,12,26],[7,8,30],[21,22]);
 cupcake(a,645,695,.83,[0,27,6],[24,25,23],[21,22]);
 cupcake(a,450,693,.95,[8,9,7],[16,17,14],[21,22]);
 add(a,ellipse(450,1104,296,47),13,450,1112);
 add(a,'M415 975H485Q480 1053 536 1084H364Q420 1053 415 975Z',12,450,1042);
 add(a,ellipse(450,981,306,51),11,450,995);add(a,ellipse(450,958,306,41),26,450,958);
 // front sweet decorations
 for(const [x,y,c] of [[175,947,21],[240,942,8],[660,943,9],[725,948,21]]){heart(a,x,y,35,c);add(a,'M'+(x-3)+' '+(y+11)+'H'+(x+3)+'V'+(y+47)+'H'+(x-3)+'Z',6,x,y+31,'',9)}
 for(let i=0;i<6;i++){let x=100+i*140;add(a,circle(x,1149,23),[8,19,16,11,21,24][i],x,1149,'',16);add(a,ellipse(x-5,1142,7,4),6,x-5,1142,'',8)}
 bow(a,450,130,.9,[9,10,7,6]);
 for(const q of [[130,160,21,18],[760,170,24,18],[177,570,19,6],[720,570,19,6],[90,940,25,18],[809,945,25,18]])sparkle(a,...q);
 return a;}
function gloss(a,x,y,z,cols){const t=transform(x,y,0,z);
 add(a,'M-36 -70H36L43 125Q43 154 0 154Q-43 154 -43 125Z',cols[0],0,93,t,16);
 add(a,'M-25 -56H-10L-13 125Q-13 133 -25 129Z',cols[1],-18,50,t,11);
 add(a,'M-39 -130Q0 -141 39 -130V-60H-39Z',cols[2],0,-93,t,16);
 add(a,'M-39 -73H39V-59H-39Z',19,0,-66,t,10);
 add(a,'M-33 -123H-22V-79H-33Z',18,-27,-99,t,9);
 add(a,ellipse(0,36,25,38),cols[3],0,36,t,17);
 add(a,'M-12 35Q-5 22 0 32Q5 22 12 35Q7 45 0 47Q-7 45 -12 35Z',9,0,38,t,10);
}
function perfume(a,x,y,z){const t=transform(x,y,0,z);
 add(a,'M-105 -42Q-132 -15 -132 99Q-132 139 -92 148H92Q132 139 132 99Q132 -15 105 -42L43 -71H-43Z',11,89,98,t,18);
 add(a,'M-103 -24Q-114 14 -112 95Q-111 122 -83 129H83Q111 122 112 95Q114 14 103 -24L42 -49H-42Z',26,80,108,t,18);
 add(a,'M-106 59Q-48 44 0 66Q48 44 106 59V95Q106 116 83 119H-83Q-106 116 -106 95Z',8,65,98,t,16);
 add(a,'M-93 -5L-81 -9V43L-93 49Z',6,-86,20,t,10);
 add(a,'M-43 -86H43V-50H-43Z',19,0,-68,t,14);
 add(a,'M-54 -136Q0 -160 54 -136L45 -86H-45Z',20,0,-113,t,16);
 add(a,'M-39 -129H-23V-95H-39Z',18,-31,-113,t,10);
 add(a,ellipse(0,45,53,50),0,0,45,t,18);add(a,ellipse(0,45,39,37),7,0,45,t,16);heart(a,x,y+45*z,37*z,9);
}
function makeup(){let a=[];cartoonBase(a,26,7);
 // curved vanity mirror and frame
 add(a,'M205 646V326A245 245 0 0 1 695 326V646Z',20,229,600);
 add(a,'M229 623V326A221 221 0 0 1 671 326V623Z',18,251,585);
 add(a,'M248 607V326A202 202 0 0 1 652 326V607Z',23,450,335);
 add(a,'M248 482L619 161Q644 199 650 244L248 587Z',6,400,400);
 add(a,'M281 607L652 286V335L334 607Z',24,511,473);
 for(let i=0;i<11;i++){let p=at(450,325,(-90+i*18)*Math.PI/180,235);add(a,circle(...p,11),6,...p,'',10)}
 bow(a,450,100,1,[8,9,7,10]);
 // Vanity tabletop and drawers.
 add(a,'M0 810H900V854H0Z',20,70,832);add(a,'M0 854H900V1200H0Z',30,50,1170);
 for(let i=0;i<3;i++){let x=28+i*291;add(a,'M'+x+' 884H'+(x+262)+'V1022H'+x+'Z',7,x+131,925);add(a,'M'+x+' 1046H'+(x+262)+'V1184H'+x+'Z',8,x+131,1090);add(a,ellipse(x+131,963,44,13),19,x+131,963,'',13);add(a,ellipse(x+131,1124,44,13),19,x+131,1124,'',13)}
 perfume(a,450,650,1.22);
 gloss(a,165,643,1.05,[9,7,4,0]);gloss(a,267,670,.86,[11,26,12,6]);gloss(a,720,658,1,[21,27,5,0]);
 // Compact powder and lipstick
 add(a,ellipse(590,772,91,37),20,590,786);
 add(a,ellipse(590,757,91,37),19,590,757);
 add(a,ellipse(590,755,69,26),27,590,755);
 add(a,'M760 760H842V816H760Z',5,801,790);
 add(a,'M754 742H848V767H754Z',19,801,754);
 add(a,'M772 675Q772 645 828 619V742H772Z',22,800,696);
 add(a,'M772 675Q772 645 828 619Q831 645 772 685Z',21,801,656);
 // Decorative tray, butterflies of light, flowers and hearts.
 add(a,ellipse(105,780,78,22),12,105,780);
 add(a,'M60 740H150L139 780H71Z',15,105,755);
 for(const [x,y,r] of [[60,703,28],[104,682,33],[149,708,28]])daisy(a,x,y,r,[7,8,19]);
 for(const q of [[110,180,30,19],[764,195,32,19],[115,358,24,11],[785,380,30,19],[95,515,24,19],[805,505,24,19]])sparkle(a,...q);
 heart(a,109,268,42,9);heart(a,791,274,42,8);heart(a,700,470,30,11);
 return a;}
const cartoonBuilders={'bow-puppy':puppy,'cupcake-party':sweets,'gloss-party':makeup};

const escape=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const cache={};
function get(id){if(!defs[id])return null;if(cache[id])return cache[id];const regions=(cartoonBuilders[id]||(id==='garden'?garden:butterfly))();const used=[...new Set(regions.map(r=>r.c))].sort((a,b)=>a-b);const palette=used.map(i=>defs[id].palette[i]);const mapped=regions.map((r,i)=>({...r,c:used.indexOf(r.c),id:i}));return cache[id]={...defs[id],id,width:W,height:H,palette,regions:mapped}}
function svg(id,{colored=true,done=null,selected=-1,labels=false}={}){
 const d=get(id);if(!d)return '';
 let paths=d.regions.map(r=>'<g'+(r.t?' transform="'+escape(r.t)+'"':'')+'><path data-piece="'+r.id+'" d="'+r.d+'" fill="'+(colored||done?.[r.id]?d.palette[r.c]:r.c===selected?'#f0d9e8':'#fff')+'" stroke="'+(colored||done?.[r.id]?'#39283d':'#aaa1aa')+'" stroke-width="'+(colored?1.25:.8)+'" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'+(labels&&!done?.[r.id]?'<text class="number" x="'+r.x+'" y="'+r.y+'" font-size="'+r.s+'" pointer-events="none" text-anchor="middle" dominant-baseline="central" fill="#685768">'+(r.c+1)+'</text>':'')+'</g>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+escape(d.title)+'">'+paths+'</svg>';
}
window.CTAD={get,svg,ids:Object.keys(defs)};
})();