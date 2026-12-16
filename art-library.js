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

for(const [id,title,category,description] of [
 ['ocean-postcard','Sunny Beach Day','Luxury & Travel','A striped beach umbrella, surfboard, sunglasses and seashells.'],
 ['cozy-reading','Cozy Reading Corner','Cozy Girl Era','A stack of colorful books, warm tea, a plant and a soft cushion.'],
 ['space-adventure','Little Space Explorer','Dreamland','A colorful rocket, ringed planets, stars and a smiling moon.'],
 ['retro-music','Retro Music Club','Retro & Hobbies','A bright retro cassette player, headphones, records and musical notes.']
])defs[id]={title,category,description,difficulty:'Easy',access:'premium',palette:cartoonPalette,minPieces:35,minColors:12};
function easyRect(a,x,y,w,h,r,c){add(a,'M'+(x+r)+' '+y+'H'+(x+w-r)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+r)+'V'+(y+h-r)+'Q'+(x+w)+' '+(y+h)+' '+(x+w-r)+' '+(y+h)+'H'+(x+r)+'Q'+x+' '+(y+h)+' '+x+' '+(y+h-r)+'V'+(y+r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Z',c,x+w/2,y+h/2)}
function beachScene(){let a=[];
add(a,'M0 0H900V1200H0Z',23,80,100);
add(a,circle(736,180,103),18,736,180);
for(let i=0;i<8;i++){let p=at(736,180,i*Math.PI/4,138);add(a,circle(...p,12),19,...p)}
for(const [x,y] of [[170,145],[440,230]]){add(a,'M'+(x-112)+' '+y+'Q'+(x-132)+' '+(y-48)+' '+(x-72)+' '+(y-63)+'Q'+(x-45)+' '+(y-122)+' '+(x+12)+' '+(y-80)+'Q'+(x+77)+' '+(y-109)+' '+(x+84)+' '+(y-49)+'Q'+(x+134)+' '+(y-43)+' '+(x+119)+' '+y+'Z',6,x,y-35)}
add(a,'M0 470Q230 440 450 480T900 470V825H0Z',24,100,570);
add(a,'M0 630Q220 590 440 630T900 626V850H0Z',16,490,705);
add(a,'M0 745Q240 690 460 750T900 745V1200H0Z',1,120,1130);
add(a,'M0 740Q240 685 460 745T900 740V770Q680 715 460 775T0 770Z',6,550,753);
add(a,'M0 806Q245 755 440 814T900 802V832Q700 785 440 842T0 836Z',0,620,811);
easyRect(a,382,338,24,610,11,3);
add(a,'M68 500Q142 237 394 218Q646 237 720 500Q653 452 592 500Q522 453 460 500Q394 455 328 500Q263 453 198 500Q132 454 68 500Z',9,110,450);
for(const [d,c,x,y] of [
['M198 500Q250 286 394 218Q307 351 328 500Q263 453 198 500Z',7,282,388],
['M328 500Q307 351 394 218Q481 351 460 500Q394 455 328 500Z',21,394,380],
['M460 500Q481 351 394 218Q538 286 592 500Q522 453 460 500Z',18,505,388],
['M592 500Q538 286 394 218Q646 237 720 500Q653 452 592 500Z',11,627,432]])add(a,d,c,x,y);
add(a,circle(394,218,20),19,394,218);
let t=transform(690,830,19,.85);
add(a,'M0 -310C132 -225 113 150 0 306C-113 150 -132 -225 0 -310Z',17,0,-200,t);
add(a,'M0 -282C87 -193 83 133 0 270C-83 133 -87 -193 0 -282Z',15,0,120,t);
add(a,'M-68 -72Q0 -115 68 -72V-25Q0 -68 -68 -25Z',18,0,-62,t);
add(a,'M-75 -4Q0 -47 75 -4V42Q0 -1 -75 42Z',21,0,10,t);
add(a,'M-60 76Q0 33 60 76V118Q0 75 -60 118Z',11,0,89,t);
add(a,'M0 215Q-20 160 0 138Q20 160 0 215Z',6,0,173,t);
add(a,'M78 924Q280 872 470 925L450 1114Q260 1150 110 1105Z',12,155,1055);
add(a,'M106 943Q270 907 445 944L427 1085Q267 1121 130 1080Z',11,267,1010);
for(let i=0;i<4;i++){let x=145+i*70;add(a,'M'+x+' 950L'+(x+30)+' 946L'+(x+45)+' 1089L'+(x+15)+' 1089Z',26,x+20,1000)}
add(a,'M176 936Q165 827 264 824Q362 827 350 936H326Q333 850 264 850Q195 850 200 936Z',4,264,837);
heart(a,270,1032,75,9);
for(const [x,y,r,c] of [[95,790,22,8],[510,1115,29,21],[803,1090,33,19],[75,1160,25,12],[535,910,23,15]]){daisy(a,x,y,r,[c,6,20])}
return a}
function readingScene(){let a=[];cartoonBase(a,26,1);
easyRect(a,75,74,365,395,35,3);easyRect(a,95,94,325,355,20,23);
add(a,circle(190,180,55),18,190,180);
add(a,'M95 321Q190 220 270 325Q340 256 420 319V449H95Z',28,169,360);
add(a,'M95 400Q198 330 276 400Q340 349 420 394V449H95Z',29,300,421);
easyRect(a,249,94,18,355,4,6);easyRect(a,95,264,325,17,3,6);
easyRect(a,65,449,385,24,8,2);
for(const [x,y,c] of [[575,142,9],[745,170,12],[550,320,16],[752,353,20]]){heart(a,x,y,85,c);sparkle(a,x+51,y-45,24,18)}
add(a,'M30 867Q450 825 870 867L850 942H50Z',3,450,910);
add(a,'M50 942H850V1155H50Z',2,450,1125);
easyRect(a,70,960,760,170,20,1);
for(const [x,y,w,c] of [[111,758,420,16],[148,653,370,12],[100,550,400,9]]){easyRect(a,x,y,w,92,13,c);easyRect(a,x+40,y+12,w-49,68,8,6);for(let i=0;i<3;i++)easyRect(a,x+48,y+20+i*18,w-75,5,2,1);easyRect(a,x+3,y+4,43,84,9,c===16?17:c===12?13:10);easyRect(a,x+12,y+20,23,13,3,19)}
add(a,'M378 559H414V669L396 651 378 669Z',21,396,618);
add(a,ellipse(684,827,150,33),13,684,827);
add(a,ellipse(684,813,150,28),11,684,813);
add(a,'M760 665C872 639 880 793 770 785L772 760C844 768 844 670 765 689Z',12,839,719);
add(a,'M571 644H782L766 779Q674 837 587 779Z',11,675,746);
add(a,ellipse(676,644,106,30),6,676,644);
add(a,ellipse(676,648,86,20),4,676,648);
heart(a,675,737,88,9);
for(const [x,y,c] of [[640,588,6],[706,556,0],[666,505,6]]){add(a,'M'+x+' '+y+'q-30 -30 -8 -58q26 -32 6 -65q48 30 12 72q-20 22 -10 51Z',c,x,y-40)}
add(a,'M640 360Q568 282 615 213Q687 246 674 347Z',16,630,290);
add(a,'M679 360Q679 223 746 205Q784 293 709 360Z',29,726,280);
add(a,'M686 360Q773 299 816 343Q787 402 714 391Z',28,769,355);
add(a,'M613 356H775L755 475Q693 501 633 475Z',21,694,447);
easyRect(a,602,345,184,35,10,19);
for(const [x,y] of [[640,406],[695,416],[750,406]])heart(a,x,y,38,7);
for(const [x,y,r,c] of [[73,1034,28,9],[806,1059,30,16],[492,1058,26,12]])sparkle(a,x,y,r,c);
return a}
function spaceScene(){let a=[];add(a,'M0 0H900V1200H0Z',25,70,80);
for(const [x,y,r,c] of [[100,100,35,18],[335,95,30,19],[812,110,31,6],[760,335,43,18],[100,495,37,6],[815,770,36,19],[75,985,32,18],[390,1100,45,6],[780,1140,32,18],[150,370,20,19],[540,85,26,11]])sparkle(a,x,y,r,c);
add(a,circle(197,235,112),18,197,235);
add(a,'M197 123A112 112 0 0 0 197 347Q145 295 151 236Q149 176 197 123Z',19,132,231);
for(const [x,y,r] of [[210,181,20],[244,269,29],[168,297,15]])add(a,circle(x,y,r),20,x,y);
add(a,ellipse(183,228,9,14),5,183,228);add(a,ellipse(231,228,9,14),5,231,228);
add(a,'M186 252Q207 267 228 252Q207 287 186 252Z',9,207,261);
let t=transform(704,505,-20,1);
add(a,ellipse(0,0,156,49),11,0,0,t);
add(a,circle(0,0,100),16,0,-35,t);
add(a,'M-96 -24Q0 12 96 -24V11Q0 49 -96 11Z',15,0,4,t);
add(a,'M-77 53Q0 79 77 53Q48 99 0 100Q-48 99 -77 53Z',17,0,75,t);
add(a,'M-156 0Q0 60 156 0Q144 66 0 68Q-144 66 -156 0Z',18,0,55,t);
t=transform(444,630,12,1);
add(a,'M-89 23Q-172 29 -199 182L-92 139Z',21,-144,109,t);
add(a,'M89 23Q172 29 199 182L92 139Z',21,144,109,t);
add(a,'M0 -310Q-151 -194 -132 30L-91 153H91L132 30Q151 -194 0 -310Z',6,0,-145,t);
add(a,'M0 -310Q-77 -252 -110 -163Q0 -132 110 -163Q77 -252 0 -310Z',9,0,-217,t);
add(a,'M-130 13Q0 48 130 13L116 67Q0 98 -116 67Z',12,0,53,t);
add(a,circle(0,-70,72),17,0,-70,t);add(a,circle(0,-70,57),23,0,-70,t);
add(a,'M-40 -96Q-14 -124 15 -117L-24 -79Z',6,-21,-104,t);
add(a,'M-90 153H90L72 201H-72Z',5,0,180,t);
add(a,'M-64 201Q-99 304 0 420Q99 304 64 201Z',21,0,319,t);
add(a,'M-38 201Q-59 281 0 349Q59 281 38 201Z',20,0,270,t);
add(a,'M-17 201Q-30 245 0 292Q30 245 17 201Z',18,0,240,t);
for(const x of [-92,92])add(a,circle(x,-5,13),19,x,-5,t);
add(a,'M0 104L23 125 0 146 -23 125Z',19,0,125,t);
add(a,'M0 1050Q125 954 245 1050Q360 950 500 1050Q660 967 900 1060V1200H0Z',13,150,1155);
for(const [x,y,rx,ry] of [[180,1110,77,26],[565,1140,93,34],[835,1090,42,17]]){add(a,ellipse(x,y,rx,ry),12,x,y);add(a,ellipse(x,y+5,rx*.65,ry*.5),11,x,y+5)}
return a}
function musicScene(){let a=[];cartoonBase(a,14,26);
add(a,circle(450,450,345),5,450,450);
add(a,circle(450,450,306),13,450,450);
add(a,circle(450,450,270),5,450,450);
add(a,circle(450,450,230),13,450,450);
add(a,circle(450,450,192),5,450,450);
add(a,circle(450,450,132),21,450,450);
add(a,circle(450,450,88),18,450,450);
add(a,circle(450,450,20),6,450,450);
add(a,'M137 478V351A313 313 0 0 1 763 351V478H708V351A258 258 0 0 0 192 351V478Z',12,450,75);
add(a,'M192 351A258 258 0 0 1 708 351V390H681V351A231 231 0 0 0 219 351V390H192Z',7,450,110);
for(const x of [116,700]){easyRect(a,x,350,84,215,34,17);easyRect(a,x+11,371,62,173,22,16);easyRect(a,x+18,409,48,91,15,15)}
easyRect(a,116,653,668,380,35,9);easyRect(a,137,672,626,337,22,7);
easyRect(a,165,695,570,190,20,4);easyRect(a,190,716,520,148,16,1);
for(const x of [330,570]){add(a,circle(x,790,65),5,x,790);add(a,circle(x,790,48),19,x,790);add(a,circle(x,790,24),6,x,790);for(let j=0;j<5;j++){let p=at(x,790,j*Math.PI*2/5,37);add(a,circle(...p,7),5,...p)}}
easyRect(a,396,757,108,66,8,3);
add(a,'M304 909H596L644 987H256Z',12,450,950);
easyRect(a,335,933,230,31,8,6);
for(const x of [178,722])add(a,circle(x,963,15),20,x,963);
for(const [x,y,c] of [[100,184,9],[786,220,21],[108,610,12],[784,600,19],[190,1120,16],[690,1120,21]]){let t=transform(x,y,0,.8);add(a,'M-12 -65H8V6Q-10 35 -32 21Q-57 3 -34 -14Q-21 -23 -12 -16Z',c,-15,0,t);add(a,'M-12 -65H51V-42H8Z',c,27,-54,t)}
for(const [x,y,c] of [[62,280,19],[840,300,11],[74,1070,18],[824,1060,16],[445,1130,9]])sparkle(a,x,y,31,c);
return a}


const afterGardenPalette=['#182c39','#28546a','#51889a','#a0d9d7','#f6ecc0','#e6ab55','#c67a40','#795245','#254d46','#387b58','#63ab62','#a7d27f','#dcebb0','#492b66','#754d98','#ae83c8','#e9b4e5','#bf476f','#e9789d','#f6b8ae','#f1c673','#ffefda','#62424b','#a56d78','#dd8f68','#f5d9a2','#6379b2','#a3b7e7','#203d34','#94c0b2','#d8f2df','#7e355d'];
for(const [id,title,description] of [
 ['cannabis-secret-garden','Cannabis Secret Garden','Moonlit botanical courtyard, serrated cannabis leaves, jewel-like lanterns and winding garden path.'],
 ['magic-mushroom-forest','Magic Mushroom Forest','Surreal woodland of oversized mushrooms, patterned caps, fireflies and violet skies.']
])defs[id]={title,category:'420 After Dark',description,difficulty:'Medium',access:'adult',palette:afterGardenPalette,minPieces:50,minColors:15};
function nightSky(a,forest=false){
 add(a,'M0 0H900V1200H0Z',forest?13:0,65,65);
 add(a,'M0 0H900V250Q690 190 450 270Q210 350 0 260Z',forest?14:1,60,100);
 add(a,'M0 260Q210 350 450 270Q690 190 900 250V490Q690 430 450 510Q220 555 0 480Z',forest?15:2,430,390);
 add(a,circle(450,190,117),forest?16:3,450,190);
 add(a,circle(450,190,91),4,450,190);
 add(a,'M450 99A91 91 0 0 0 450 281Q390 235 390 190Q390 145 450 99Z',20,379,190);
 for(const [x,y,z,c] of [[78,91,22,4],[235,118,18,21],[705,100,25,20],[811,260,31,4],[99,343,24,16],[622,320,15,4],[291,305,13,21],[790,405,19,3],[120,224,12,20],[558,56,12,21]])sparkle(a,x,y,z,c);
 add(a,'M0 530Q150 390 310 500Q450 390 580 500Q760 375 900 530V1200H0Z',forest?26:8,88,580);
 add(a,'M0 680Q205 505 405 640Q650 495 900 645V1200H0Z',forest?14:9,760,675);
 add(a,'M0 825Q220 650 450 790Q710 660 900 810V1200H0Z',forest?23:28,40,1000);
}
function serratedFan(a,x,y,z,rot=0){
 const root=transform(x,y,rot,z);
 add(a,'M-8 78Q-3 40 -4 -4L5 -4Q8 38 8 78Z',9,0,50,root,12);
 const angles=[-76,-49,-25,0,25,49,76],lengths=[75,119,157,181,157,119,75],widths=[14,20,23,25,23,20,14];
 for(let i=0;i<angles.length;i++){
  const L=lengths[i],w=widths[i],t=root+' rotate('+angles[i]+')';
  let left='M0 0',right='M0 0';
  for(let j=1;j<=7;j++){let f=j/8,edge=w*Math.sin(Math.PI*f);left+='L'+(-edge*.66).toFixed(1)+' '+(-L*(f-.045)).toFixed(1)+'L'+(-edge).toFixed(1)+' '+(-L*f).toFixed(1);right+='L'+(edge*.66).toFixed(1)+' '+(-L*(f-.045)).toFixed(1)+'L'+edge.toFixed(1)+' '+(-L*f).toFixed(1)}
  add(a,left+'L0 '+(-L)+'Z',[9,10,11][i%3],-w*.38,-L*.53,t,10);
  add(a,right+'L0 '+(-L)+'Z',[10,11,12][i%3],w*.38,-L*.53,t,10);
 }
}
function gardenLantern(a,x,y,z){const t=transform(x,y,0,z);
 add(a,'M-8 -114H8V-61H-8Z',6,0,-85,t);
 add(a,'M-65 -49L0 -89 65 -49Z',5,0,-62,t);
 add(a,'M-58 -49H58L45 75H-45Z',6,0,12,t);
 add(a,'M-42 -35H42L32 59H-32Z',20,0,16,t);
 add(a,'M-42 -35H-13L-10 59H-32Z',4,-26,14,t);
 add(a,'M13 -35H42L32 59H10Z',21,26,14,t);
 add(a,'M-46 75H46L29 88H-29Z',5,0,81,t);
 add(a,circle(0,99,8),5,0,99,t);
}
function cannabisGarden(){let a=[];nightSky(a);
 // The stone courtyard arch frames the moon, with colorable masonry.
 add(a,'M91 775V350A359 359 0 0 1 809 350V775H740V350A290 290 0 0 0 160 350V775Z',7,123,500);
 for(let i=0;i<12;i++){let q=i*Math.PI/12,z=(i+1)*Math.PI/12,A=at(450,350,q-Math.PI/2,359),B=at(450,350,z-Math.PI/2,359),C=at(450,350,z-Math.PI/2,290),D=at(450,350,q-Math.PI/2,290);add(a,'M'+fmt(A)+'A359 359 0 0 1 '+fmt(B)+'L'+fmt(C)+'A290 290 0 0 0 '+fmt(D)+'Z',[6,7,23,24][i%4],0,0)}
 for(const x of [91,740])for(let i=0;i<5;i++)easyRect(a,x+3,355+i*82,63,77,6,[6,7,23,24,7][i]);
 add(a,'M404 618Q505 623 531 681Q523 732 449 772Q365 835 475 910Q575 962 668 1200H209Q280 1010 370 932Q430 878 366 823Q292 755 413 688Q470 659 404 618Z',25,420,1090);
 for(const [x,y,rx,ry,c] of [[473,696,45,12,6],[411,761,59,14,7],[409,837,64,15,24],[472,919,83,20,6],[413,1003,105,23,7],[452,1100,140,28,24]]){add(a,ellipse(x,y,rx,ry),c,x,y);add(a,ellipse(x,y-4,rx*.85,ry*.57),25,x,y-4)}
 gardenLantern(a,230,392,.92);gardenLantern(a,670,392,.92);
 for(const [x,y,z,rot] of [[112,708,.87,-12],[204,800,.96,23],[317,695,.67,15],[770,720,.97,15],[674,830,1.02,-20],[584,728,.63,-15],[110,1055,1.12,-10],[268,1150,1.1,20],[786,1090,1.13,15],[640,1182,1.0,-19]])serratedFan(a,x,y,z,rot);
 for(const [x,y,r] of [[70,842,36],[306,1015,35],[809,875,35],[560,1120,31],[75,1170,28],[820,1170,27]])daisy(a,x,y,r,[18,16,20]);
 for(const [x,y,r,c] of [[340,445,23,20],[560,525,22,3],[276,560,18,21],[635,591,16,4],[190,900,19,20],[716,948,18,16]])sparkle(a,x,y,r,c);
 return a}
function giantMushroom(a,x,y,z,rot,cols){const t=transform(x,y,rot,z);
 add(a,'M-45 -40Q-20 45 -70 142Q-58 171 0 171Q58 171 70 142Q20 45 45 -40Z',cols[0],0,95,t);
 add(a,'M-45 -40Q-20 45 -70 142Q-65 153 -43 159Q-4 56 -14 -40Z',cols[1],-29,72,t);
 add(a,'M-170 -38Q0 -104 170 -38Q151 9 0 12Q-151 9 -170 -38Z',cols[2],0,-15,t);
 for(let i=0;i<7;i++){let q=-138+i*46;add(a,'M'+q+' -31Q'+(q*.62)+' -4 '+(q*.3)+' 4L'+(q*.3+8)+' 4Q'+(q*.62+10)+' -5 '+(q+9)+' -31Z',cols[1],q*.6,-12,t)}
 add(a,'M-177 -43Q-163 -118 -85 -181Q-22 -229 0 -227Q32 -228 88 -181Q165 -117 177 -43Q102 -18 0 -33Q-97 -17 -177 -43Z',cols[3],0,-120,t);
 add(a,'M-164 -68Q-105 -36 0 -52Q105 -36 164 -68L177 -43Q102 -18 0 -33Q-97 -17 -177 -43Z',cols[4],0,-44,t);
 for(const [px,py,rx,ry,c] of [[-76,-135,31,24,cols[5]],[44,-158,34,30,cols[5]],[101,-99,22,18,cols[0]],[-112,-86,23,18,cols[0]],[0,-92,20,18,cols[5]],[2,-193,16,14,cols[0]]]){add(a,ellipse(px,py,rx,ry),c,px,py,t);add(a,ellipse(px-5,py-5,rx*.36,ry*.32),21,px-5,py-5,t)}
}
function mushroomForest(){let a=[];nightSky(a,true);
 // Curving tree silhouettes and a luminous stream.
 for(const [x,c] of [[0,22],[900,13]]){let t=transform(x,0,x?0:0);let m=x?-1:1;t+=' scale('+m+' 1)';add(a,'M0 0H122Q89 172 151 319Q203 380 297 398L270 430Q166 399 115 348Q105 584 212 744L0 822Z',c,50,400,t);add(a,'M0 0H55Q36 208 91 345Q74 630 144 759L0 790Z',7,25,500,t)}
 add(a,'M428 510Q572 581 483 667Q388 752 497 812Q648 894 652 1200H233Q301 1058 380 959Q425 890 354 829Q290 742 397 671Q481 605 428 510Z',26,459,1090);
 add(a,'M451 568Q518 611 439 675Q351 748 432 815Q565 908 568 1200H379Q423 1050 462 973Q500 885 399 815Q341 751 425 687Q505 618 451 568Z',3,465,1100);
 for(const [x,y,rx,ry] of [[461,714,26,6],[437,843,45,9],[483,957,69,12],[490,1111,72,16]])add(a,ellipse(x,y,rx,ry),30,x,y);
 for(const [x,y,z,rot,cols] of [[210,580,.70,-15,[25,24,22,14,13,16]],[687,570,.72,18,[21,23,22,26,14,27]],[285,812,.89,-8,[25,24,22,17,31,19]],[663,821,1.02,10,[21,25,22,14,13,16]],[150,1035,.90,-17,[25,24,22,18,17,19]],[775,1095,.85,17,[21,24,22,10,9,12]],[324,1089,.55,-10,[25,24,22,20,6,4]]])giantMushroom(a,x,y,z,rot,cols);
 for(const [x,y,r,c] of [[330,391,23,20],[560,370,20,21],[450,482,19,4],[130,407,16,3],[792,411,21,16],[422,894,17,21],[585,1081,27,4],[100,1153,23,16],[704,970,20,3]])sparkle(a,x,y,r,c);
 for(const [x,y,r] of [[72,886,29],[823,930,25],[192,1170,27],[655,1155,29]])daisy(a,x,y,r,[16,18,20]);
 return a}


const vintageVIP=[
['felix-groovy-lounge','Felix’s Groovy Lounge','An early silent-film black cat in a cobalt and lime retro lounge, with a cocktail and curling smoke.', ['#17233f','#2444a0','#366ee0','#9be338','#c9f18a','#f48b28','#ffd46a','#f9edce','#161b24','#454850','#eeeee1','#106b71','#36a99c','#7e3982','#bd6c38','#f6ae65','#a93337','#e0bfa5','#7450ae','#ffffff']],
['cheshire-neon-night','Cheshire Cat’s Wonderland','A mischievous literary Cheshire Cat with teal and orange stripes, a moonlit branch and curling neon mist.', ['#121a37','#25245d','#49408a','#246c8b','#13b9cb','#87ebdd','#ff8d2b','#edb244','#ffeec6','#b45e2b','#653b49','#35263a','#b1d976','#425a46','#243f38','#d4b1ec','#fce0b3','#a3a9e6','#ef5d59','#fffaf0']],
['oswald-edible-bakery','Oswald’s Groovy Bakery','A vintage black-and-white rabbit behind a turquoise and cherry-red adult-themed bakery counter.', ['#e9dfc8','#1b777d','#55c5c2','#d4f5df','#b63339','#f0684e','#f8cc63','#fff2c8','#26252b','#56535b','#fffdf4','#996744','#c78c59','#f3bf87','#7d9340','#c4d886','#356f64','#a4c5dc','#d0a66a','#704344']]
];
for(const [id,title,description,palette] of vintageVIP)defs[id]={title,description,category:'420 After Dark',access:'adult',difficulty:'Medium',palette,minPieces:40,minColors:13};
function vipDot(a,x,y,r,c){add(a,circle(x,y,r),c,x,y)}
function vipSmoke(a,x,y,z,c1,c2){const t=transform(x,y,0,z);add(a,'M-14 105C-59 73 -69 23 -20 -15C30 -54 22 -86 -12 -105C55 -96 72 -35 26 3C-12 33 -30 54 4 84Q20 96 36 91Q10 116 -14 105Z',c1,-8,0,t);add(a,'M-14 105C-59 73 -69 23 -20 -15Q-40 44 -4 72Q8 88 36 91Q10 116 -14 105Z',c2,-23,63,t)}
function vipDrink(a,x,y,z,liquid){const t=transform(x,y,0,z);add(a,'M-85 -98H85L12 3V76H58V88H-58V76H-12V3Z',7,0,78,t);add(a,'M-66 -77H66L0 6Z',liquid,0,-51,t);add(a,'M-72 -89H72V-77H-72Z',10,0,-84,t);add(a,'M17 -95L55 -147L62 -142L24 -90Z',6,44,-123,t);add(a,circle(60,-143,15),3,60,-143,t);add(a,circle(60,-143,6),16,60,-143,t)}
function felixLounge(){let a=[];
add(a,'M0 0H900V1200H0Z',0,70,70);
for(let i=0;i<7;i++){let x=i*150-70;add(a,'M'+x+' 0H'+(x+90)+'L'+(x+320)+' 780H'+(x+230)+'Z',i%2?1:11,x+150,300)}
add(a,circle(450,355,290),5,450,75);add(a,circle(450,355,260),3,450,100);add(a,circle(450,355,220),1,450,150);add(a,circle(450,355,188),2,450,170);
for(const [x,y,c] of [[100,130,6],[790,120,4],[100,420,5],[790,430,12],[280,60,10],[610,60,6]])sparkle(a,x,y,30,c);
add(a,'M0 876H900V1200H0Z',8,50,1150);
for(let i=0;i<8;i++){let x=i*125-25;add(a,'M'+x+' 880H'+(x+63)+'L'+(x+220)+' 1200H'+(x+85)+'Z',1,x+60,1100)}
add(a,ellipse(450,1080,370,70),13,450,1100);add(a,ellipse(450,1070,310,45),18,450,1070);
easyRect(a,100,615,700,355,95,11);easyRect(a,137,635,626,211,65,12);
for(let i=0;i<5;i++){let x=202+i*123;vipDot(a,x,702,13,4)}
easyRect(a,121,799,659,148,50,1);easyRect(a,85,756,152,220,55,2);easyRect(a,666,756,152,220,55,2);
easyRect(a,165,949,55,73,8,14);easyRect(a,678,949,55,73,8,14);
 // The original silent-era cat silhouette, rounded black body, pointed ears and white muzzle.
add(a,'M610 796C730 786 739 623 682 574Q653 549 652 580Q714 673 593 730Z',8,689,676);
add(a,'M340 540Q260 626 302 780Q317 858 437 869Q573 875 618 778Q648 679 550 542Z',8,450,720);
add(a,ellipse(464,714,96,120),9,465,737);
add(a,'M354 757Q264 761 230 858Q230 901 287 907L431 895Q462 864 423 820Z',8,340,850);
add(a,'M538 762Q626 775 677 864Q677 908 622 909L478 891Q449 860 488 816Z',8,567,850);
add(a,'M270 882Q320 850 374 877Q386 907 340 916H271Q245 904 270 882Z',9,320,895);
add(a,'M522 879Q577 851 635 884Q656 913 615 916H544Q502 909 522 879Z',9,579,897);
add(a,'M331 569Q275 594 229 696Q215 730 247 740Q282 748 307 701L375 624Z',8,280,653);
add(a,'M550 573Q628 579 654 660Q681 702 650 713Q621 721 598 674L526 627Z',8,612,633);
add(a,'M233 698Q220 714 233 737Q251 752 271 730L282 707Z',9,249,721);
add(a,'M642 666Q677 663 686 687Q678 714 648 711L627 688Z',9,658,690);
add(a,'M292 323L303 181L396 252Q450 232 504 252L597 181L612 324Q662 379 636 463Q613 552 450 565Q287 552 264 463Q238 379 292 323Z',8,277,419);
add(a,'M310 230L323 312L373 270Z',9,333,273);add(a,'M590 230L577 312L527 270Z',9,567,273);
add(a,'M329 355Q350 312 392 334Q424 347 450 394Q476 347 508 334Q550 312 571 355Q600 396 568 457Q539 505 450 521Q361 505 332 457Q300 396 329 355Z',7,450,474);
for(const x of [386,514]){add(a,ellipse(x,390,38,57),10,x,372);add(a,ellipse(x+7,403,20,38),8,x+7,403);vipDot(a,x+1,384,8,19)}
add(a,ellipse(450,446,29,17),8,450,446);
add(a,'M378 469Q450 506 522 469Q509 519 450 526Q391 519 378 469Z',8,450,506);
add(a,'M391 477Q450 500 509 477Q499 495 450 500Q401 495 391 477Z',10,450,488);
add(a,'M424 516Q450 502 476 516Q452 532 424 516Z',16,450,516);
 // A side table, glass and ornamental smoke curl, no instructional material.
add(a,ellipse(733,793,120,34),14,733,807);add(a,ellipse(733,779,120,34),15,733,779);
easyRect(a,719,809,28,182,9,14);add(a,ellipse(733,992,86,19),14,733,992);
vipDrink(a,734,689,.7,5);vipSmoke(a,763,477,.82,4,12);
for(const [x,y,c] of [[95,1050,5],[810,1054,6],[70,610,3],[840,610,6]])sparkle(a,x,y,25,c);
return a}
function cheshireNight(){let a=[];
add(a,'M0 0H900V1200H0Z',0,55,60);add(a,'M0 0H900V400Q600 285 450 375Q200 460 0 350Z',1,140,110);add(a,'M0 350Q200 460 450 375Q600 285 900 400V670H0Z',2,200,510);
add(a,circle(450,235,170),3,450,70);add(a,circle(450,235,132),4,450,235);add(a,'M450 103A132 132 0 0 0 450 367Q359 270 450 103Z',5,380,232);
for(const [x,y,c] of [[110,140,7],[770,180,5],[160,345,17],[715,365,6],[300,55,8],[620,75,5],[45,500,6],[850,550,8]])sparkle(a,x,y,25,c);
for(const [x,m] of [[0,1],[900,-1]]){let t='translate('+x+' 0) scale('+m+' 1)';add(a,'M0 0H104Q65 160 131 285Q180 350 250 360L246 389Q151 375 100 319Q65 567 180 789L0 923Z',14,37,550,t);add(a,'M0 0H49Q37 197 77 311Q40 578 133 825L0 897Z',13,22,480,t)}
add(a,'M0 916Q229 815 390 890Q650 800 900 920V1200H0Z',14,100,1100);
add(a,'M0 1020Q230 925 455 1045Q670 925 900 1020V1200H0Z',13,640,1160);
add(a,'M28 861Q270 807 492 849Q714 900 883 740L900 803Q740 1004 490 930Q233 868 28 927Z',9,410,893);
add(a,'M28 861Q270 807 492 849Q714 900 883 740L890 768Q712 936 490 882Q230 840 28 896Z',7,380,868);
 // Curling tail, long reclining body, striped fur; literary cat rather than the Disney design.
add(a,'M626 798Q823 747 819 585Q816 480 721 484Q653 495 672 563Q690 597 718 568Q699 527 739 529Q798 571 734 664Q704 709 606 728Z',3,784,626);
for(const [d,c] of [['M727 701Q748 681 759 660L804 668Q798 690 780 712Z',6],['M763 618Q773 597 771 576L815 566Q822 592 816 618Z',7],['M680 508Q701 485 731 484L741 530Q714 520 706 540Z',5]])add(a,d,c,0,0);
add(a,'M290 650Q392 568 570 615Q684 647 695 755Q687 856 567 873L295 867Q220 831 233 749Z',3,475,770);
for(const [d,c] of [['M367 623Q406 605 437 609Q399 677 432 736Q389 727 365 696Q352 666 367 623Z',4],['M476 610Q508 611 538 618Q494 694 539 760Q491 746 469 704Z',6],['M569 625Q612 636 633 664Q593 730 637 787Q595 779 577 740Z',5],['M655 694Q685 726 690 759Q654 778 625 761Q643 730 655 694Z',7]])add(a,d,c,0,0);
add(a,'M285 728Q390 787 437 851Q445 881 403 891L228 883Q177 858 223 819Z',4,305,855);
add(a,'M480 774Q584 779 624 842Q641 879 592 890L444 890Q415 873 442 841Z',3,534,856);
for(let i=0;i<3;i++){vipDot(a,251+i*36,871,11,8);vipDot(a,480+i*38,877,11,8)}
add(a,'M208 514L184 351Q273 372 324 428Q401 403 477 435Q538 370 614 353L591 523Q641 585 604 673Q551 754 403 752Q255 752 199 669Q162 591 208 514Z',3,207,597);
add(a,'M207 390L225 496L290 444Z',6,236,447);add(a,'M592 390L575 497L509 444Z',7,564,447);
for(const [d,c] of [['M294 435Q320 425 345 424L321 505Q290 490 294 435Z',6],['M389 421Q419 419 448 429L420 500Q392 489 389 421Z',4],['M489 445Q516 424 544 413L509 503Q481 493 489 445Z',5],['M189 551Q218 528 247 551L220 597Q191 583 189 551Z',6],['M610 551Q580 528 552 551L579 597Q608 583 610 551Z',7]])add(a,d,c,0,0);
add(a,'M239 598Q279 558 342 595Q399 564 456 595Q519 558 559 598Q576 677 496 710Q399 744 302 710Q222 677 239 598Z',8,399,693);
for(const x of [305,494]){add(a,'M'+(x-67)+' 530Q'+x+' 479 '+(x+67)+' 530Q'+x+' 596 '+(x-67)+' 530Z',7,x,533);add(a,ellipse(x,533,24,35),12,x,533);add(a,ellipse(x,533,9,31),11,x,533);vipDot(a,x-8,519,7,19)}
add(a,'M369 581Q399 565 429 581L399 606Z',10,399,585);
add(a,'M266 620Q399 676 532 620Q508 712 399 721Q290 712 266 620Z',11,399,693);
add(a,'M280 632Q399 676 518 632Q509 659 489 669Q399 697 309 669Q290 659 280 632Z',19,399,657);
for(let i=0;i<8;i++){let x=313+i*25;add(a,'M'+x+' 655l6 1v22l-6 -1Z',8,x+3,666)}
for(const [x,y,z,c1,c2] of [[125,740,1.3,4,5],[777,391,1.05,6,7],[725,940,1.05,15,4],[165,1030,.8,4,17]])vipSmoke(a,x,y,z,c1,c2);
for(const [x,y,r,c] of [[80,1110,21,6],[840,1080,25,4],[560,1085,28,7],[260,1050,19,5],[330,350,16,8]])sparkle(a,x,y,r,c);
return a}
function oswaldBakery(){let a=[];
add(a,'M0 0H900V1200H0Z',0,60,80);
for(let i=0;i<9;i++)easyRect(a,i*100,0,50,760,0,i%2?3:17);
easyRect(a,95,100,710,365,30,1);easyRect(a,117,120,666,327,20,2);
for(let j=0;j<3;j++){let x=140+j*218;easyRect(a,x,140,190,270,15,3);for(let i=0;i<3;i++){let y=205+i*82;easyRect(a,x+8,y,174,12,3,11)}}
for(const [x,y,c] of [[185,186,5],[283,186,6],[404,186,14],[500,186,5],[620,186,6],[721,186,12],[190,267,15],[285,267,12],[410,267,5],[510,267,6],[625,267,14],[725,267,5]]){easyRect(a,x-27,y-21,54,46,9,c);easyRect(a,x-30,y-27,60,12,4,8);easyRect(a,x-17,y-4,34,18,3,10)}
 // Early long-eared rubber-hose rabbit, without modern gloves or branding.
add(a,'M340 450Q263 338 274 167Q282 105 324 114Q380 132 393 292L399 432Z',8,325,245);add(a,'M352 412Q303 297 309 186Q330 165 344 216L374 415Z',9,335,270);
add(a,'M475 438Q464 266 527 139Q555 90 585 118Q628 166 565 318L533 453Z',8,553,245);add(a,'M503 416Q503 270 555 168Q584 148 577 206L527 419Z',9,547,280);
add(a,'M312 548Q265 627 317 780H590Q637 627 586 548Z',8,453,700);
add(a,'M335 628Q450 685 567 628L583 776H319Z',4,450,730);easyRect(a,320,663,262,30,6,5);
for(const x of [393,510])vipDot(a,x,678,13,6);
add(a,'M306 564Q233 595 181 701L215 735Q278 663 340 647Z',8,260,645);
add(a,'M586 564Q665 584 717 691L682 729Q625 661 557 643Z',8,647,645);
add(a,'M181 701Q155 719 175 745Q207 761 230 732L215 708Z',8,196,732);
add(a,'M717 691Q751 707 732 736Q708 755 682 729L686 710Z',8,716,721);
add(a,'M302 426Q328 359 450 367Q572 359 598 426Q658 510 598 586Q549 648 450 648Q351 648 302 586Q242 510 302 426Z',8,290,518);
add(a,'M320 468Q349 402 396 427Q426 438 450 480Q474 438 504 427Q551 402 580 468Q624 526 573 579Q526 624 450 625Q374 624 327 579Q276 526 320 468Z',10,450,595);
for(const x of [388,512]){add(a,ellipse(x,488,32,48),10,x,470);add(a,ellipse(x+6,499,19,31),8,x+6,499);vipDot(a,x,488,5,10)}
add(a,ellipse(450,541,24,15),8,450,541);
add(a,'M381 561Q450 594 519 561Q506 612 450 615Q394 612 381 561Z',8,450,600);
add(a,'M396 570Q450 590 504 570Q489 587 450 588Q411 587 396 570Z',10,450,580);
 // Counter display, decorative cookies and adult-only leaf motif.
add(a,'M0 783H900V856H0Z',1,50,820);add(a,'M0 856H900V1200H0Z',4,50,1150);
for(let i=0;i<4;i++){let x=24+i*221;easyRect(a,x,889,190,282,15,5);easyRect(a,x+14,904,162,252,12,6);easyRect(a,x+37,925,116,35,8,11)}
for(const [x,y,c] of [[140,773,12],[261,766,18],[640,768,13],[760,773,12]]){add(a,ellipse(x,y,59,19),11,x,y);add(a,ellipse(x,y-11,57,26),c,x,y-11);for(let i=0;i<4;i++){let p=at(x,y-10,i*Math.PI/2,19);vipDot(a,...p,6,19)}}
easyRect(a,346,725,208,58,15,2);easyRect(a,366,704,168,32,10,3);
for(let i=0;i<3;i++){let x=397+i*53;add(a,ellipse(x,716,20,10),14,x,716)}
for(const [x,y,c] of [[80,530,6],[820,530,4],[112,640,14],[788,640,6],[450,90,5]])sparkle(a,x,y,26,c);
return a}


for(const [id,title,description,palette] of [
['popeye-chill-cruise','Popeye’s Chill Cruise','Vintage sailor on a moonlit boat, pipe smoke, sea and nautical details.',['#142d45','#245369','#348f91','#8fcbc4','#f7e8c5','#b85e38','#e49b5f','#593a34','#20262d','#f6f1e4','#b97b54','#e2b892','#74838d','#c6cfd0','#e6c15b','#a9363a','#597550','#fae4a0','#d5a67e','#8a4f32']],
['mouse-cocktail-party','Mickey & Minnie’s Jazz Lounge','Two silent-era mice in an emerald and gold Art Deco cocktail lounge.',['#142821','#175940','#298364','#79b399','#171b1b','#414747','#f4e7cd','#fff8ed','#b48a42','#e1bf69','#8a6534','#b94240','#dd7850','#a9c4b5','#364f48','#633947','#e6d7a9','#edb978','#8c382c','#e5cda0']],
['pooh-honey-lounge','Pooh’s Honey Hideaway','A vintage storybook bear, amber honey jars and adult-themed treats in a woodland lounge.',['#263e2a','#395c39','#68864c','#a0b46c','#deddb0','#e6af44','#f3d47f','#a46c32','#66442c','#392e2a','#fff0c9','#e5c4a1','#b27d47','#d07848','#a54831','#728e78','#d6b76d','#fff7e1','#b7c8a1','#775234']],
['alice-electric-garden','Alice’s Electric Wonderland','An adult literary Alice in an electric blue and jade dream garden with a surreal tea party.',['#112a63','#234dd0','#4c92e9','#8fd7f2','#006c66','#17b29a','#8adea1','#f5dd77','#ff8564','#d84e50','#f1d5a9','#bb8651','#8f5135','#50382e','#fdf4dc','#e6b6aa','#a182d9','#55469a','#f9f5eb','#246850']]
])defs[id]={title,description,category:'420 After Dark',access:'adult',difficulty:'Medium',palette,minPieces:40,minColors:13};
function cruiseScene(){let a=[];
add(a,'M0 0H900V1200H0Z',0,50,50);add(a,'M0 0H900V380Q450 310 0 380Z',1,70,110);
vipDot(a,704,170,109,14);vipDot(a,704,170,84,4);
for(const [x,y,c] of [[90,90,17],[310,100,9],[825,360,14],[120,290,4],[490,62,13],[560,340,17]])sparkle(a,x,y,26,c);
for(let i=0;i<5;i++){let y=420+i*102;add(a,'M0 '+y+'Q112 '+(y-45)+' 225 '+y+'T450 '+y+'T675 '+y+'T900 '+y+'V'+(y+113)+'H0Z',[2,3,1,2,0][i],70,y+45)}
add(a,'M65 793Q450 859 835 793L755 1058Q450 1190 145 1058Z',5,450,1030);
add(a,'M92 837Q450 908 808 837L789 902Q450 977 111 902Z',4,450,931);
add(a,'M65 793Q450 720 835 793Q450 884 65 793Z',7,450,797);
for(let i=0;i<5;i++){let x=185+i*132;vipDot(a,x,1000,39,8);vipDot(a,x,1000,28,13);vipDot(a,x,1000,20,1)}
easyRect(a,107,537,23,278,5,10);add(a,'M130 545L130 744 310 744Z',4,174,694);add(a,'M130 545L130 744 195 744Z',13,150,700);
add(a,'M345 540Q257 617 285 798H640Q678 663 589 548Z',0,450,741);
add(a,'M347 552L452 650 557 552 597 604 452 724 304 606Z',4,452,684);
add(a,'M422 630L452 659 483 630 467 717 485 753 452 770 419 753 437 717Z',15,452,732);
for(const x of [405,495])vipDot(a,x,785,13,14);
add(a,'M333 602Q237 573 197 660Q163 720 222 750Q285 767 350 698Z',10,258,681);
add(a,'M333 602Q302 563 265 583L241 623 303 655Z',4,281,613);
add(a,'M584 587Q667 537 710 601Q752 687 682 742Q632 779 590 716Z',10,667,674);
add(a,'M588 583Q629 550 659 571L684 615 624 640Z',4,633,600);
add(a,'M227 695Q244 681 260 695L274 718 253 737 226 725Z',18,249,715);
add(a,'M672 670Q706 650 723 676Q734 700 708 723L676 715Z',18,703,689);
add(a,'M631 667Q660 642 683 664L696 689 665 700Z',18,661,681);
add(a,'M356 264Q411 206 521 242Q604 278 595 373L559 425Q569 501 506 553Q396 579 337 516Q303 474 331 429L302 395Q286 353 356 344Z',11,423,368);
add(a,'M302 395Q345 372 379 398Q366 437 317 434Z',10,342,408);
add(a,'M506 400Q573 382 607 409Q637 441 588 462L546 455Z',11,584,432);
add(a,'M381 433Q441 410 494 433Q514 467 493 502Q446 543 374 504Q342 474 381 433Z',18,430,482);
add(a,'M383 493Q437 512 487 486Q481 520 436 531Q400 525 383 493Z',19,432,516);
add(a,'M371 347Q406 321 443 342L436 359Q401 349 373 367Z',8,402,347);
add(a,'M484 345Q521 316 552 343Q518 339 484 361Z',8,520,342);
add(a,ellipse(408,381,22,29),9,408,381);add(a,ellipse(415,387,11,21),8,415,387);
add(a,'M485 381Q520 363 551 381Q520 395 485 381Z',8,520,381);
add(a,'M331 315Q322 234 389 198Q450 165 548 204Q608 225 611 300L577 323Z',4,451,245);
add(a,'M331 315Q457 276 611 300L590 341Q445 318 333 351Z',8,457,320);
add(a,'M480 486L555 475 584 493 573 507 488 502Z',7,542,491);
add(a,'M571 484Q600 473 618 488L611 520Q592 537 577 516Z',19,594,505);
vipSmoke(a,640,343,.94,13,3);
add(a,'M0 1118Q225 1063 450 1120T900 1118V1200H0Z',2,100,1170);
for(const [x,y,c] of [[120,1130,9],[430,1160,3],[810,1140,13]])sparkle(a,x,y,20,c);
return a}
function oldMouse(a,x,y,z,minnie){const t=transform(x,y,0,z),p=(d,c,px,py)=>add(a,d,c,px,py,t);
p('M65 100Q179 144 162 231Q148 264 121 244Q166 222 130 176L54 130Z',4,142,188);
p('M-83 50Q-128 95 -93 200H92Q127 95 83 50Z',4,0,131);
p('M-93 153H93L118 224H-118Z',minnie?11:8,0,187);
p('M-59 213L-78 286Q-104 308 -137 295L-147 322H-36L-25 220Z',4,-59,267);
p('M59 213L78 286Q104 308 137 295L147 322H36L25 220Z',4,59,267);
p('M-147 294Q-110 270 -76 292L-31 313V330H-152Z',10,-97,316);
p('M147 294Q110 270 76 292L31 313V330H152Z',10,97,316);
p('M-75 65Q-138 70 -172 140L-144 160Q-108 111 -61 104Z',4,-121,114);
p('M75 65Q138 70 172 140L144 160Q108 111 61 104Z',4,121,114);
p('M-172 140Q-190 149 -179 170Q-164 185 -144 160Z',5,-164,160);
p('M172 140Q190 149 179 170Q164 185 144 160Z',5,164,160);
add(a,circle(-92,-123,63),4,-92,-123,t);add(a,circle(92,-123,63),4,92,-123,t);
add(a,circle(0,-36,117),4,0,-36,t);
p('M-82 -61Q-72 -114 -31 -97Q-10 -86 0 -53Q10 -86 31 -97Q72 -114 82 -61Q116 -32 87 22Q49 68 0 76Q-49 68 -87 22Q-116 -32 -82 -61Z',6,0,33);
for(const ex of [-33,33]){add(a,ellipse(ex,-44,18,37),7,ex,-44,t);add(a,ellipse(ex+4,-37,10,28),4,ex+4,-37,t)}
add(a,ellipse(0,4,26,17),4,0,4,t);
p('M-53 24Q0 58 53 24Q40 68 0 67Q-40 68 -53 24Z',4,0,54);
p('M-36 32Q0 49 36 32Q27 46 0 49Q-27 46 -36 32Z',7,0,40);
if(minnie){p('M-82 -173L-47 -212 -6 -179 39 -214 81 -174 12 -153Z',11,0,-178);add(a,circle(0,-176,16),8,0,-176,t);for(let i=0;i<5;i++)add(a,circle(-64+i*32,183,8),7,-64+i*32,183,t)}
else {for(const ex of [-36,36])add(a,circle(ex,181,13),6,ex,181,t)}
}
function jazzParty(){let a=[];add(a,'M0 0H900V1200H0Z',0,70,75);
for(const x of [70,450,830]){add(a,'M'+(x-100)+' 760V260A100 100 0 0 1 '+(x+100)+' 260V760Z',8,x,300);add(a,'M'+(x-83)+' 760V260A83 83 0 0 1 '+(x+83)+' 260V760Z',1,x,330)}
for(let i=0;i<11;i++){let x=50+i*80;easyRect(a,x,55,12,670,2,9)}
add(a,'M0 800H900V1200H0Z',4,50,1130);
for(let j=0;j<4;j++)for(let i=0;i<7;i++){let x=i*155-75+j*40,y=820+j*95;add(a,'M'+x+' '+y+'l77 0 78 95h-77Z',(i+j)%2?5:14,x+70,y+46)}
add(a,ellipse(450,112,155,30),10,450,112);for(let i=0;i<7;i++){let x=300+i*50;easyRect(a,x,114,5,85+i%3*23,1,8);vipDot(a,x+2,205+i%3*23,12,9)}
oldMouse(a,250,610,1.15,false);oldMouse(a,645,610,1.15,true);
add(a,ellipse(450,915,189,45),10,450,930);add(a,ellipse(450,900,189,45),8,450,900);
easyRect(a,432,937,36,165,10,10);add(a,ellipse(450,1101,122,22),8,450,1101);
for(const [x,y,l] of [[365,823,12],[525,823,2]]){let t=transform(x,y,0,.66);add(a,'M-85 -98H85L12 3V76H58V88H-58V76H-12V3Z',7,0,78,t);add(a,'M-66 -77H66L0 6Z',l,0,-51,t);add(a,circle(38,-83,15),9,38,-83,t)}
for(const [x,y,c] of [[80,300,9],[825,325,6],[450,350,17],[100,650,12],[800,630,9],[450,670,13]])sparkle(a,x,y,28,c);
return a}
function honeyHideaway(){let a=[];add(a,'M0 0H900V1200H0Z',4,80,80);add(a,circle(692,176,106),6,692,176);
for(let i=0;i<4;i++){let y=300+i*125;add(a,'M0 '+y+'Q170 '+(y-120)+' 320 '+y+'Q550 '+(y-145)+' 900 '+y+'V1200H0Z',[3,2,1,0][i],80,y+80)}
for(const [x,y,z] of [[120,500,1.1],[800,555,1.25],[210,430,.65],[660,425,.65]]){let t=transform(x,y,0,z);add(a,'M-31 -210H31L52 201H-52Z',8,0,170,t);for(let i=0;i<3;i++){let yy=-150-i*80;add(a,ellipse(0,yy,125-i*18,92),[2,1,3][i],0,yy,t)}}
add(a,'M0 923Q450 865 900 923V1200H0Z',7,70,1140);
add(a,ellipse(465,1114,354,55),8,465,1114);add(a,ellipse(465,1088,354,55),12,465,1088);
for(let i=0;i<7;i++){let x=166+i*96;add(a,ellipse(x,1088,30,9),19,x,1088)}
// Unclothed early book-style teddy bear, no later red shirt.
add(a,'M323 594Q249 694 286 861Q317 970 455 980Q594 970 624 861Q660 694 587 594Z',5,450,823);
add(a,ellipse(455,803,126,140),6,455,810);
add(a,'M322 740Q239 765 199 881Q190 938 245 952Q304 958 369 884Z',12,275,864);
add(a,'M588 740Q671 765 711 881Q720 938 665 952Q606 958 541 884Z',12,635,864);
for(const x of [266,644])add(a,ellipse(x,921,49,26),7,x,921);
add(a,'M324 619Q248 646 219 746Q208 783 244 795Q287 811 317 756L366 677Z',5,275,718);
add(a,'M586 619Q662 646 691 746Q702 783 666 795Q623 811 593 756L544 677Z',5,635,718);
for(const x of [321,589]){vipDot(a,x,423,68,7);vipDot(a,x,423,45,12)}
add(a,'M455 395Q334 388 301 495Q270 582 341 649Q398 690 455 684Q512 690 569 649Q640 582 609 495Q576 388 455 395Z',5,455,458);
add(a,ellipse(455,600,111,65),6,455,620);
for(const x of [402,508]){vipDot(a,x,527,13,9);vipDot(a,x-4,523,4,17)}
add(a,'M427 568Q455 551 483 568Q480 591 455 597Q430 591 427 568Z',9,455,579);
add(a,'M412 616Q455 635 498 616Q476 656 455 653Q434 656 412 616Z',8,455,641);
function jar(x,y,z){let t=transform(x,y,0,z);add(a,'M-78 -90Q-100 -64 -95 65Q-90 105 0 105Q90 105 95 65Q100 -64 78 -90Z',13,0,75,t);add(a,'M-78 -50Q0 -64 78 -50V65Q0 98 -78 65Z',5,0,63,t);add(a,'M-87 -95H87V-61H-87Z',7,0,-78,t);add(a,'M-67 -17Q0 -32 67 -17V39Q0 54 -67 39Z',10,0,12,t);add(a,'M0 -9L19 2 19 23 0 34 -19 23 -19 2Z',16,0,12,t);add(a,ellipse(-64,0,8,28),17,-64,0,t)}
jar(150,990,.85);jar(740,1000,1);jar(455,990,.8);
for(const [x,y,c] of [[340,1035,11],[565,1050,16],[90,1100,16],[820,1100,11]]){add(a,ellipse(x,y,37,17),c,x,y);for(let i=0;i<3;i++)vipDot(a,x-16+i*16,y-3,4,8)}
for(const [x,y,c] of [[70,240,14],[420,160,17],[790,340,6],[110,795,15],[800,785,18]])daisy(a,x,y,34,[c,10,5]);
return a}
function electricAlice(){let a=[];add(a,'M0 0H900V1200H0Z',0,50,60);add(a,circle(690,190,125),2,690,190);add(a,circle(690,190,88),3,690,190);
for(const [x,y,c] of [[90,90,7],[380,100,8],[820,330,3],[122,360,6],[488,62,14]])sparkle(a,x,y,27,c);
for(let i=0;i<3;i++){let y=440+i*160;add(a,'M0 '+y+'Q200 '+(y-120)+' 450 '+y+'Q700 '+(y-140)+' 900 '+y+'V1200H0Z',[1,4,19][i],65,y+80)}
add(a,'M385 734Q515 757 536 862Q591 1003 746 1200H176Q283 1023 323 875Q347 790 385 734Z',10,465,1140);
for(let i=0;i<5;i++){let y=866+i*62;add(a,ellipse(420+i*14,y,45+i*15,11),11,420+i*14,y)}
function cap(x,y,z,c){let t=transform(x,y,0,z);add(a,'M-34 -32Q-13 33 -50 120Q0 147 50 120Q13 33 34 -32Z',14,0,75,t);add(a,'M-128 -33Q0 -90 128 -33Q0 5 -128 -33Z',12,0,-24,t);add(a,'M-128 -33Q-112 -127 0 -164Q112 -127 128 -33Q0 -3 -128 -33Z',c,0,-92,t);for(const [xx,yy,rr] of [[-60,-69,18],[27,-107,22],[70,-55,15],[-12,-52,13]])add(a,circle(xx,yy,rr),7,xx,yy,t)}
for(const q of [[125,565,.92,8],[760,575,1.03,16],[150,1000,1.08,9],[785,1045,.95,2]])cap(...q);
 // Adult Alice, Victorian silhouette and blue dress, not the later animated appearance.
add(a,'M347 353Q274 384 289 505Q265 583 319 650L584 650Q639 574 610 505Q632 384 553 353Z',12,306,521);
add(a,'M354 353Q330 286 450 275Q570 286 546 353L570 468Q567 563 450 584Q333 563 330 468Z',10,450,464);
add(a,'M325 419Q310 297 450 273Q585 276 578 411Q512 367 467 322Q410 388 325 419Z',11,445,315);
add(a,'M331 405Q349 365 385 352Q349 433 356 535L327 553Z',12,344,475);
add(a,'M569 405Q551 365 515 352Q551 433 544 535L573 553Z',12,556,475);
for(const x of [402,498]){add(a,ellipse(x,449,29,17),18,x,449);vipDot(a,x,449,12,4);vipDot(a,x,449,6,13)}
add(a,'M440 468Q435 484 450 490L462 484Z',15,450,482);
add(a,'M418 512Q450 500 482 512Q450 541 418 512Z',9,450,517);
add(a,'M418 564H482V618H418Z',10,450,590);
add(a,'M367 594Q450 563 533 594L566 750Q450 796 334 750Z',2,450,690);
add(a,'M384 603L450 645 516 603 488 731H412Z',14,450,689);
add(a,'M334 737Q263 830 216 1010Q450 1094 684 1010Q637 830 566 737Z',1,285,936);
add(a,'M376 755Q351 862 340 1010Q450 1040 560 1010Q549 862 524 755Z',3,450,883);
add(a,'M412 774H488L522 1002Q450 1024 378 1002Z',14,450,930);
for(const [x,side] of [[334,-1],[566,1]]){let t=transform(x,625,side*24,1);add(a,ellipse(0,0,54,52),2,0,0,t);add(a,'M-30 36H30L39 153Q17 182 -5 162L-30 36Z',10,0,110,t);add(a,'M-5 153Q15 140 40 151Q55 165 36 183L10 184Z',10,24,168,t)}
add(a,'M216 1010Q450 1094 684 1010L690 1046Q450 1132 210 1046Z',14,450,1085);
add(a,ellipse(730,860,116,28),12,730,860);easyRect(a,717,881,26,185,5,12);add(a,ellipse(730,1066,68,18),11,730,1066);
let t=transform(730,819,0,.6);add(a,'M-85 -98H85L12 3V76H58V88H-58V76H-12V3Z',18,0,78,t);add(a,'M-66 -77H66L0 6Z',8,0,-51,t);
for(const [x,y,c] of [[89,747,7],[815,730,3],[277,1080,6],[610,1130,8],[530,205,7]])sparkle(a,x,y,29,c);
return a}

const cartoonBuilders={'bow-puppy':puppy,'cupcake-party':sweets,'gloss-party':makeup,'ocean-postcard':beachScene,'cozy-reading':readingScene,'space-adventure':spaceScene,'retro-music':musicScene,'cannabis-secret-garden':cannabisGarden,'magic-mushroom-forest':mushroomForest,'felix-groovy-lounge':felixLounge,'cheshire-neon-night':cheshireNight,'oswald-edible-bakery':oswaldBakery,'popeye-chill-cruise':cruiseScene,'mouse-cocktail-party':jazzParty,'pooh-honey-lounge':honeyHideaway,'alice-electric-garden':electricAlice};

// General premium classification: these scenes lack explicit 420 imagery.
for(const [id,[category,description]] of Object.entries({"felix-groovy-lounge":["Retro & Hobbies","Vintage silent-film black cat in a cobalt and lime retro lounge with a cocktail."],"cheshire-neon-night":["Dreamland","A mischievous literary cat with teal and orange stripes, moonlit branches and neon mist."],"oswald-edible-bakery":["Food & Sweet Treats","Vintage black-and-white rabbit behind a turquoise and cherry-red bakery counter."],"popeye-chill-cruise":["Retro & Hobbies","Vintage sailor on a moonlit boat with a pipe and nautical scenery."],"mouse-cocktail-party":["Retro & Hobbies","Two silent-era mice in an emerald and gold Art Deco jazz lounge."],"pooh-honey-lounge":["Cute & Cuddly","Vintage storybook bear with amber honey jars in a woodland setting."],"alice-electric-garden":["Dreamland","An adult literary Alice in an electric blue and jade fantasy garden with a surreal tea party."]})){Object.assign(defs[id],{access:'premium',category,description})}

// Original illustrated cosmic vinyl storefront, built from closed coloring paths.
defs['cosmic-record-shop']={"title":"Cosmic Record Shop","category":"420 After Dark","description":"Art Deco vinyl storefront under a cosmic sky, jewel-toned album sleeves, retro turntable and cannabis botanical planters.","difficulty":"Advanced","access":"adult","palette":["#1d1537","#403265","#695098","#151925","#343044","#514963","#302c45","#72536b","#b1849b","#59374e","#a35b79","#d991a2","#225d45","#3d9261","#76ba6c","#b4d68b","#4d246e","#8250ad","#f6cd76","#dc965b","#ffe8ad","#fff8e7","#ed6d92","#207e86","#60c9bc","#e6a6f0","#b74572","#ff946b","#729cdb"],"minPieces":140,"minColors":22};
function cosmicRecordShop(){
 const a=[];
 const P=(d,c,x,y,s=13)=>a.push({d,c,x,y,t:'',s});
 const R=(x,y,w,h,c)=>P(`M${x} ${y}h${w}v${h}h${-w}Z`,c,x+w/2,y+h/2);
 const E=(x,y,rx,ry,c)=>P(`M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${rx*2} 0a${rx} ${ry} 0 1 0 ${-rx*2} 0Z`,c,x,y);
 const C=(x,y,r,c)=>E(x,y,r,r,c);
 const star=(x,y,r,c)=>P(`M${x} ${y-r}Q${x+r*.2} ${y-r*.2} ${x+r} ${y}Q${x+r*.2} ${y+r*.2} ${x} ${y+r}Q${x-r*.2} ${y+r*.2} ${x-r} ${y}Q${x-r*.2} ${y-r*.2} ${x} ${y-r}Z`,c,x,y,10);
 const leaf=(x,y,angle,len,c)=>{
  const p=(u,v)=>[x+Math.cos(angle)*u-Math.sin(angle)*v,y+Math.sin(angle)*u+Math.cos(angle)*v].map(n=>n.toFixed(2)).join(' ');
  const d=`M${p(0,0)} L${p(len*.22,-len*.10)} ${p(len*.3,-len*.05)} ${p(len*.41,-len*.15)} ${p(len*.48,-len*.07)} ${p(len*.63,-len*.13)} ${p(len*.7,-len*.05)} ${p(len,0)} ${p(len*.7,len*.05)} ${p(len*.63,len*.13)} ${p(len*.48,len*.07)} ${p(len*.41,len*.15)} ${p(len*.3,len*.05)} ${p(len*.22,len*.10)}Z`;
  P(d,c,x+Math.cos(angle)*len*.46,y+Math.sin(angle)*len*.46,8);
 };
 const fan=(x,y,len)=>{for(let j=0;j<7;j++)leaf(x,y,(-155+j*21.7)*Math.PI/180,len*(1-.12*Math.abs(j-3)),[12,13,14,15,14,13,12][j]);};
 const record=(x,y,r,k)=>{C(x,y,r,3);C(x,y,r*.84,4);C(x,y,r*.72,3);C(x,y,r*.58,5);C(x,y,r*.41,k);C(x,y,r*.28,20);C(x,y,r*.095,3);};
 // Art Deco storefront under a cosmic violet sky.
 R(0,0,900,1200,0);R(0,780,900,420,6);
 for(let i=0;i<7;i++){let y=880+i*49;for(let j=0;j<8;j++){let x=j*130-(i%2)*65;P(`M${x} ${y}h130l-20 42h-130Z`,[6,7,8,9][(i+j)%4],x+45,y+20,10)}}
 for(let i=0;i<24;i++){let x=18+(i*137)%864,y=12+(i*73)%235;star(x,y,7+i%3*3,[18,20,21,25][i%4]);}
 C(748,88,67,19);C(731,78,53,20);E(718,56,13,7,18);E(753,100,19,9,21);
 // layered building architecture, brass frame and decorative facade.
 R(44,211,812,656,9);R(59,231,782,615,10);R(71,255,758,583,11);
 for(const x of [45,804]){R(x,244,51,605,7);R(x+7,252,37,581,8);for(let y=270;y<818;y+=56){R(x+9,y,32,7,20);}}
 P('M44 240V170Q450 34 856 170V240Z',16,450,129);
 P('M66 224V184Q450 65 834 184V224Z',17,450,151);
 P('M97 210V186Q450 91 803 186V210Z',2,450,177);
 // Letterforms built as closed regions, not text overlay: COSMIC.
 const glyphs={C:['M0 0H47V11H12V47H47V58H0Z'],O:['M0 0H47V58H0Z M12 11V47H35V11Z'],S:['M0 0H47V11H12V23H47V58H0V47H35V35H0Z'],M:['M0 58V0H12L24 25 36 0H48V58H36V21L24 45 12 21V58Z'],I:['M0 0H40V11H26V47H40V58H0V47H14V11H0Z']};
 const letters='COSMIC';for(let i=0;i<letters.length;i++){let x=270+i*61,y=132;for(let d of glyphs[letters[i]]){a.push({d,c:20+i%2,x:22,y:4,t:`translate(${x} ${y})`,s:8});}}
 for(const x of [131,758]){C(x,192,27,4);C(x,192,20,5);C(x,192,12,22);C(x,192,4,20);}
 // Window left, centered door, window right. Interiors differ.
 for(const [x,w] of [[101,243],[362,176],[556,243]]){
 R(x,269,w,474,7);R(x+11,280,w-22,450,2);
 P(`M${x+13} 400Q${x+w/2} 274 ${x+w-13} 400V290H${x+13}Z`,1,x+w/2,310);
 for(let j=0;j<5;j++)star(x+25+j*(w-50)/4,329+(j%2)*36,9,[18,20,22][j%3]);
 R(x+10,415,w-20,11,20);R(x+10,606,w-20,11,20);
 R(x+w/2-4,280,8,448,7);
 }
 // Left display: vinyl sleeves with individual graphics and record grooves.
 for(let row=0;row<2;row++){for(let col=0;col<3;col++){let x=117+col*72,y=447+row*76;R(x,y,65,65,[17,23,24,26,27,28][(row*3+col)%6]);R(x+5,y+5,55,55,[1,2,10,11,16,25][(row*3+col)%6]);if((row+col)%2===0){record(x+32,y+32,23,[21,22,25][col]);}else{star(x+32,y+32,22,20);C(x+32,y+32,7,22);}}}
 for(let i=0;i<3;i++){R(117+i*72,626,65,88,[10,17,24][i]);fan(149+i*72,693,43);}
 // Door: brass handle, narrow glass, decorative etched moon and leaves.
 R(373,617,154,111,16);R(384,627,132,90,17);P('M395 705Q450 625 505 705Z',23,450,691);C(450,670,18,20);
 E(507,539,7,19,20);E(507,539,3,10,21);
 C(450,482,53,3);C(450,482,46,4);C(450,482,36,5);C(450,482,21,26);C(450,482,8,20);
 for(let i=0;i<4;i++)star(393+i*38,573,11,20);
 // Right display: turntable, speaker pair and botanical prints.
 for(let i=0;i<2;i++){let x=571+i*111;R(x,441,98,151,16);R(x+7,448,84,137,4);C(x+49,482,22,5);C(x+49,482,13,3);C(x+49,544,30,5);C(x+49,544,20,3);C(x+49,544,7,22);}
 R(577,625,197,83,17);R(585,632,181,67,25);record(638,665,29,23);R(686,640,59,9,20);P('M737 647L746 651 720 684 713 680Z',3,731,666);C(747,648,7,21);
 // awning and sidewalk display crates
 for(let i=0;i<12;i++){let x=72+i*63;P(`M${x} 237H${x+63}L${x+69} 269Q${x+36} 288 ${x-6} 269Z`,[22,17,25,16][i%4],x+31,254);}
 for(const [x,y] of [[92,800],[594,800]]){R(x,y,214,137,9);R(x+10,y+13,194,109,7);for(let i=0;i<5;i++){let xx=x+17+i*36;R(xx,y-41-i%2*12,34,112+i%2*12,[23,25,26,27,28][i]);C(xx+17,y-19-i%2*12,12,20);C(xx+17,y-19-i%2*12,5,3);}R(x,y+39,214,88,10);for(let i=0;i<4;i++)R(x+7,y+47+i*18,200,7,8);}
 // Two lush cannabis botanical planters; leaves are illustrative only.
 for(const [x,y] of [[55,1030],[841,1030]]){for(let i=0;i<3;i++){let xx=x+(i-1)*22,yy=y-115-(i%2)*45;P(`M${x-4} ${y-32}L${xx-3} ${yy}H${xx+3}L${x+4} ${y-32}Z`,12,x,yy+65);fan(xx,yy,59);}P(`M${x-43} ${y-40}H${x+43}L${x+32} ${y+44}H${x-32}Z`,23,x,y);R(x-48,y-47,96,14,24);for(let j=0;j<3;j++)P(`M${x-29+j*23} ${y-25}l10 0 -5 57h-5Z`,26,x-24+j*23,y+2);}
 // Center foreground mosaic with large cosmic vinyl emblem and radiating brass stars.
 E(450,1036,155,104,8);E(450,1036,141,92,7);E(450,1036,122,77,16);E(450,1036,101,64,17);E(450,1036,78,50,3);E(450,1036,59,38,4);E(450,1036,39,24,22);E(450,1036,11,7,20);
 for(let j=0;j<8;j++){let t=j*Math.PI/4;star(450+128*Math.cos(t),1036+83*Math.sin(t),10,20);}
 return a;
}
cartoonBuilders['cosmic-record-shop']=cosmicRecordShop;

// Original 420 collection expansion, batch one.
function ctadBatchScene(){
 const a=[];
 const p=(d,c,x=450,y=600,s=12)=>a.push({d,c,x,y,t:'',s});
 const r=(x,y,w,h,c)=>p(`M${x} ${y}h${w}v${h}h${-w}Z`,c,x+w/2,y+h/2);
 const rr=(x,y,w,h,q,c)=>p(`M${x+q} ${y}H${x+w-q}Q${x+w} ${y} ${x+w} ${y+q}V${y+h-q}Q${x+w} ${y+h} ${x+w-q} ${y+h}H${x+q}Q${x} ${y+h} ${x} ${y+h-q}V${y+q}Q${x} ${y} ${x+q} ${y}Z`,c,x+w/2,y+h/2);
 const e=(x,y,rx,ry,c)=>p(`M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${rx*2} 0a${rx} ${ry} 0 1 0 ${-rx*2} 0Z`,c,x,y);
 const o=(x,y,z,c)=>e(x,y,z,z,c);
 const poly=(v,c)=>p('M'+v.map(q=>q.join(' ')).join('L')+'Z',c,v.reduce((s,q)=>s+q[0],0)/v.length,v.reduce((s,q)=>s+q[1],0)/v.length);
 const star=(x,y,z,c)=>p(`M${x} ${y-z}Q${x+z*.18} ${y-z*.18} ${x+z} ${y}Q${x+z*.18} ${y+z*.18} ${x} ${y+z}Q${x-z*.18} ${y+z*.18} ${x-z} ${y}Q${x-z*.18} ${y-z*.18} ${x} ${y-z}Z`,c,x,y,9);
 const beam=(x,y,X,Y,w,c)=>{let l=Math.hypot(X-x,Y-y)||1,dx=(Y-y)*w/l/2,dy=-(X-x)*w/l/2;poly([[x+dx,y+dy],[X+dx,Y+dy],[X-dx,Y-dy],[x-dx,y-dy]],c)};
 const leaf=(x,y,ang,l,c)=>{let t=ang*Math.PI/180;const q=(u,v)=>[+(x+u*Math.cos(t)-v*Math.sin(t)).toFixed(2),+(y+u*Math.sin(t)+v*Math.cos(t)).toFixed(2)];poly([q(0,0),q(l*.22,-l*.1),q(l*.3,-l*.055),q(l*.4,-l*.15),q(l*.48,-l*.065),q(l*.62,-l*.13),q(l*.72,-l*.05),q(l,0),q(l*.72,l*.05),q(l*.62,l*.13),q(l*.48,l*.065),q(l*.4,l*.15),q(l*.3,l*.055),q(l*.22,l*.1)],c)};
 const fan=(x,y,l)=>{for(let j=0;j<7;j++)leaf(x,y,-160+j*23.333,l*(1-.13*Math.abs(j-3)),[12,13,14,15,14,13,12][j]);};
 const moon=(x,y,z)=>{o(x,y,z,19);o(x-z*.16,y-z*.11,z*.82,20);e(x-z*.31,y-z*.29,z*.12,z*.07,21);e(x+z*.24,y+z*.24,z*.17,z*.09,18)};
 const sky=(n=20,limit=340)=>{for(let j=0;j<n;j++)star(24+(j*137)%852,24+(j*79)%limit,6+j%4*3,[18,20,21,25][j%4])};
 const tile=(y,rows,cols,cs)=>{let h=(1200-y)/rows,w=900/cols;for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)poly([[j*w,y+i*h],[(j+1)*w-2,y+i*h],[(j+1)*w-2,y+(i+1)*h-2],[j*w,y+(i+1)*h-2]],cs[(i+j)%cs.length])};
 const mushroom=(x,y,w,h,c1,c2)=>{p(`M${x-w*.12} ${y-h*.55}Q${x-w*.05} ${y-h*.3} ${x-w*.22} ${y}Q${x} ${y+h*.06} ${x+w*.22} ${y}Q${x+w*.05} ${y-h*.3} ${x+w*.12} ${y-h*.55}Z`,21,x,y-h*.2);e(x,y-h*.53,w*.5,h*.12,c2);p(`M${x-w*.5} ${y-h*.53}Q${x-w*.47} ${y-h*1.12} ${x} ${y-h}Q${x+w*.47} ${y-h*1.12} ${x+w*.5} ${y-h*.53}Q${x} ${y-h*.42} ${x-w*.5} ${y-h*.53}Z`,c1,x,y-h*.78);for(let j=0;j<5;j++)e(x+(j-2)*w*.145,y-h*(.73+.13*(1-Math.abs(j-2)/2)),w*.055,h*.04,20);};
 const flower=(x,y,z,c)=>{for(let j=0;j<8;j++){let t=j*Math.PI/4;e(x+Math.cos(t)*z*.64,y+Math.sin(t)*z*.64,z*.34,z*.34,c)}o(x,y,z*.34,18);o(x,y,z*.14,20)};
 const planet=(x,y,z,c)=>{e(x,y,z*1.65,z*.33,18);o(x,y,z,c);p(`M${x-z*.85} ${y-z*.39}Q${x} ${y-z*.03} ${x+z*.83} ${y-z*.4}L${x+z*.94} ${y-z*.11}Q${x} ${y+z*.29} ${x-z*.94} ${y-z*.1}Z`,25,x,y-z*.1);p(`M${x-z*1.65} ${y}Q${x} ${y+z*.51} ${x+z*1.65} ${y}L${x+z*1.52} ${y+z*.15}Q${x} ${y+z*.69} ${x-z*1.52} ${y+z*.15}Z`,19,x,y+z*.44)};
 const car=(x,y,s,c)=>{let w=220*s,h=130*s; e(x,y+h*.42,w*.53,h*.12,3);for(let k of [-1,1]){o(x+k*w*.29,y+h*.25,h*.24,3);o(x+k*w*.29,y+h*.25,h*.145,8);o(x+k*w*.29,y+h*.25,h*.07,20)}p(`M${x-w*.49} ${y+h*.16}V${y-h*.08}Q${x-w*.4} ${y-h*.2} ${x-w*.3} ${y-h*.25}L${x-w*.17} ${y-h*.48}Q${x} ${y-h*.57} ${x+w*.19} ${y-h*.46}L${x+w*.34} ${y-h*.23}Q${x+w*.51} ${y-h*.14} ${x+w*.51} ${y+h*.19}Q${x} ${y+h*.3} ${x-w*.49} ${y+h*.16}Z`,c,x,y+h*.1);poly([[x-w*.25,y-h*.23],[x-w*.13,y-h*.43],[x-w*.025,y-h*.43],[x-w*.025,y-h*.23]],23);poly([[x+w*.015,y-h*.43],[x+w*.15,y-h*.41],[x+w*.29,y-h*.23],[x+w*.015,y-h*.23]],24);r(x-w*.35,y+h*.03,w*.7,h*.07,20);rr(x-w*.44,y-h*.04,w*.14,h*.12,h*.025,22);rr(x+w*.3,y-h*.04,w*.14,h*.12,h*.025,22);rr(x-w*.17,y+h*.12,w*.34,h*.1,h*.02,8);};
 const pot=(x,y,s)=>{for(let i=0;i<3;i++){let X=x+(i-1)*s*.32,Y=y-s*(.92+.28*(i%2));beam(x,y,X,Y,s*.035,12);fan(X,Y,s*.48)}poly([[x-s*.38,y-s*.12],[x+s*.38,y-s*.12],[x+s*.26,y+s*.48],[x-s*.26,y+s*.48]],26);rr(x-s*.42,y-s*.17,s*.84,s*.13,s*.035,19);for(let j=0;j<3;j++)beam(x-s*.22+j*s*.22,y,x-s*.17+j*s*.17,y+s*.39,s*.045,25)};
 return {a,p,r,rr,e,o,poly,star,beam,leaf,fan,moon,sky,tile,mushroom,flower,planet,car,pot};
}
defs['retro-drive-in']={"title":"Retro Drive-In Movie Theater","description":"Retro space film, neon marquee, vintage cars and botanical accents under a starry sky.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#1d1937","#403268","#7562a5","#171d2b","#3b3c51","#6b657b","#2c3346","#634c67","#9a829d","#674654","#b16b7c","#e8a897","#225844","#3c8a65","#79b978","#b9db9a","#572c7b","#9258b6","#f2bb65","#bc854c","#ffe5a3","#fff7e3","#e96891","#207d91","#6ac9c3","#d8a5ea","#b64571","#ff946b","#7b9ed9","#e6c0ae","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadDriveIn(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,tile,planet,car,pot}=ctadBatchScene();
 r(0,0,900,1200,0);r(0,350,900,850,6);sky(30,290);moon(770,103,66);
 p('M0 376L92 271 160 332 269 242 384 349 491 270 627 352 730 259 900 376Z',1,120,343);
 p('M0 440L133 336 225 401 374 320 508 417 665 341 900 430V490H0Z',2,65,424);
 for(let i=0;i<8;i++){let x=20+i*120;beam(x,465,x+32,690,8,8);o(x,463,13,19)}
 // Giant illuminated cinema screen; retro space film within the frame.
 for(let x of [168,710]){r(x,490,22,244,3);r(x+5,500,8,219,8)}
 rr(101,178,698,416,19,9);rr(117,193,666,385,12,19);rr(130,207,640,357,8,3);r(142,219,616,333,1);
 planet(475,352,83,16);moon(224,303,44);
 for(let i=0;i<21;i++)star(160+(i*97)%570,235+(i*47)%290,6+i%3*4,20);
 e(410,472,133,26,8);p('M289 447Q410 388 531 447L570 475Q410 526 250 475Z',23,400,482);e(410,449,111,33,24);e(410,433,55,32,25);e(396,423,18,9,21);
 for(let i=0;i<7;i++)o(300+i*36,477,8,[19,22,27][i%3]);fan(677,523,59);
 // Rows of parked cars on perspective lane.
 p('M314 586H586L900 1200H0Z',7,450,883);
 for(let y=650;y<1170;y+=93){let w=(y-570)*.065;r(450-w/2,y,w,34,20)}
 for(const [x,y,s,c] of [[115,698,.66,22],[328,700,.72,25],[572,702,.74,23],[786,698,.66,26],[130,870,1.04,27],[390,879,1.15,16],[710,873,1.1,24],[220,1092,1.42,29],[680,1092,1.42,22]])car(x,y,s,c);
 // Entrance marquee and border light bulbs.
 rr(26,45,286,116,20,9);rr(38,57,262,92,14,17);rr(50,69,238,68,9,2);
 for(let i=0;i<10;i++){o(51+i*24,55,6,20);o(51+i*24,151,6,20)}
 for(let i=0;i<4;i++)star(82+i*56,103,15,[20,22,25,18][i]);
 pot(53,1158,93);pot(847,1158,93);
 return a;
}
cartoonBuilders['retro-drive-in']=ctadDriveIn;
defs['psychedelic-aquarium']={"title":"Psychedelic Aquarium","description":"Jewel-colored tropical fish, surreal jellyfish, coral and a brass aquarium frame.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#1d1937","#403268","#7562a5","#171d2b","#3b3c51","#6b657b","#2c3346","#634c67","#9a829d","#674654","#b16b7c","#e8a897","#225844","#3c8a65","#79b978","#b9db9a","#572c7b","#9258b6","#f2bb65","#bc854c","#ffe5a3","#fff7e3","#e96891","#207d91","#6ac9c3","#d8a5ea","#b64571","#ff946b","#7b9ed9","#e6c0ae","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadAquarium(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,planet,mushroom,flower}=ctadBatchScene();
 r(0,0,900,1200,0);r(0,68,900,996,23);
 for(let i=0;i<6;i++){let y=92+i*151;p(`M0 ${y}Q210 ${y+64} 450 ${y}T900 ${y}V${y+85}Q670 ${y+132} 450 ${y+85}T0 ${y+85}Z`,[1,2,23,24,28,30][i],450,y+45);}
 for(let i=0;i<7;i++)poly([[100+i*110,69],[145+i*110,69],[400+i*90,835],[325+i*90,835]], [24,28,30][i%3]);
 // Organic rock bed and coral branches.
 p('M0 996Q130 913 250 990T500 961T900 986V1200H0Z',10,450,1120);
 p('M0 1082Q180 1020 355 1093T680 1060T900 1090V1200H0Z',11,450,1160);
 for(let i=0;i<20;i++){let x=22+(i*107)%856,y=1080+(i*53)%107;e(x,y,15+i%4*8,7+i%3*3,[8,18,19,25,26,27][i%6]);}
 for(let i=0;i<6;i++){let x=40+i*164,y=1035+(i%2)*54;for(let j=0;j<5;j++){let X=x+(j-2)*22,Y=y-90-(j%3)*38;beam(x,y,X,Y,12,[12,13,14][j%3]);fan(X,Y,53)}}
 for(let i=0;i<6;i++){let x=70+i*151,y=1050;for(let j=0;j<5;j++){let X=x+(j-2)*15,Y=y-120-(j%3)*30;beam(x,y,X,Y,9,[22,26,27][i%3]);o(X,Y,13,[22,25,27][(j+i)%3]);o(X,Y,5,21)}}
 function fish(x,y,z,c,dir=1){let s=z/100;let q=(u,v)=>[x+u*s*dir,y+v*s];poly([q(-48,0),q(-99,-47),q(-99,47)],c);poly([q(-52,0),q(-88,-23),q(-88,23)],25);p(`M${q(-57,0).join(' ')}Q${q(-10,-63).join(' ')} ${q(48,-37).join(' ')}Q${q(85,0).join(' ')} ${q(48,37).join(' ')}Q${q(-10,63).join(' ')} ${q(-57,0).join(' ')}Z`,c,x,y);for(let j=0;j<4;j++){let X=-35+j*19;poly([q(X,-34+Math.abs(j-1)*5),q(X+8,-35+Math.abs(j-1)*5),q(X+16,28),q(X+8,37)], [19,21,24,26][j]);}o(...q(44,-6),10*s,21);o(...q(47,-6),5*s,3);poly([q(-2,13),q(23,18),q(5,39)],22)}
 for(const v of [[220,280,132,27,1],[670,361,113,25,-1],[351,590,157,22,-1],[737,730,122,19,1],[132,787,99,26,1],[468,865,75,14,1]])fish(...v);
 // Central ornamental jellyfish, tiered bell and long curved tentacles.
 for(let i=0;i<10;i++){let x=314+i*30;let y=516+(i%3)*15;p(`M${x} ${y}Q${x-40} 620 ${x+4} 700T${x-7} 834L${x+4} 838Q${x+46} 755 ${x+15} 699T${x+14} ${y}Z`,[16,17,22,25,28][i%5],x+5,714)}
 p('M284 519Q272 310 450 319Q628 310 616 519Q450 586 284 519Z',17,450,397);
 p('M302 505Q307 350 450 340Q593 350 598 505Q450 554 302 505Z',25,450,389);
 for(let i=0;i<7;i++){let x=326+i*41;e(x,487-(i%2)*19,14,22,[22,27,21,28][i%4]);}
 e(450,520,166,19,19);
 for(let i=0;i<38;i++){let x=45+(i*151)%810,y=115+(i*91)%865;let z=5+i%4*3;o(x,y,z,30);o(x-1,y-1,z*.45,21);}
 // Curved brass viewing frame and porthole corners.
 r(0,0,900,65,7);r(0,1139,900,61,7);for(let x of [0,862])r(x,0,38,1200,8);
 for(let i=0;i<18;i++){o(25+i*50,31,9,19);o(25+i*50,1171,9,19)}
 return a;
}
cartoonBuilders['psychedelic-aquarium']=ctadAquarium;
defs['desert-festival']={"title":"Desert Music Festival","description":"Moonlit desert concert stage, striped tents, festival lanterns and cacti.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#1d1937","#403268","#7562a5","#171d2b","#3b3c51","#6b657b","#2c3346","#634c67","#9a829d","#674654","#b16b7c","#e8a897","#225844","#3c8a65","#79b978","#b9db9a","#572c7b","#9258b6","#f2bb65","#bc854c","#ffe5a3","#fff7e3","#e96891","#207d91","#6ac9c3","#d8a5ea","#b64571","#ff946b","#7b9ed9","#e6c0ae","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadDesertFestival(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,flower,car,pot}=ctadBatchScene();
 r(0,0,900,1200,1);sky(35,270);moon(728,133,93);
 p('M0 397L85 333 157 362 231 248 328 366 420 308 522 386 640 260 754 351 900 277V650H0Z',16,100,420);
 p('M0 503Q190 395 390 494T900 465V1200H0Z',9,450,1000);
 p('M0 663Q200 555 455 651T900 603V1200H0Z',10,450,800);
 p('M0 876Q215 767 430 876T900 823V1200H0Z',11,450,1120);
 // Festival main stage with scalloped shade fabric and speaker towers.
 for(const x of [190,696]){beam(x,426,x,759,17,3);r(x-13,565,42,181,4);for(let j=0;j<3;j++){o(x+8,594+j*49,17,5);o(x+8,594+j*49,7,3)}}
 p('M152 437Q450 268 748 437L704 499Q450 386 196 499Z',26,450,409);
 for(let i=0;i<8;i++){let x=177+i*70;poly([[x,435],[x+36,413],[x+70,435],[x+48,470],[x+20,470]],[22,25,27,18][i%4]);}
 rr(258,502,384,226,14,3);rr(271,515,358,200,8,2);
 for(let i=0;i<7;i++){let x=292+i*52;poly([[x,530],[x+10,530],[x+57,700],[x+26,700]],[23,24,25,16,22][i%5]);}
 o(450,614,79,16);o(450,614,65,25);fan(450,652,65);
 r(232,728,436,35,7);for(let i=0;i<12;i++)o(249+i*36,746,9,[18,20,22,25][i%4]);
 // tents in foreground with separate fabric panels.
 function tent(x,y,w,h,c){e(x,y,w*.58,h*.12,8);poly([[x-w*.5,y],[x,y-h],[x+w*.5,y]],c);poly([[x,y-h],[x+w*.5,y],[x+w*.19,y]],25);poly([[x,y-h*.67],[x-w*.19,y],[x+w*.19,y]],3);poly([[x,y-h*.67],[x-w*.19,y],[x,y]],7);beam(x-w*.55,y,x,y-h,5,20);beam(x+w*.55,y,x,y-h,5,20);for(let i=0;i<5;i++)star(x-w*.26+i*w*.13,y-h*.15,7,20);}
 tent(150,870,210,190,22);tent(757,894,230,208,23);tent(358,1103,274,239,16);tent(630,1157,255,219,27);
 // String lights from tall poles.
 for(const x of [42,860])beam(x,425,x,950,9,7);
 p('M42 430Q450 640 860 430V437Q450 649 42 437Z',3,450,535);
 for(let i=0;i<20;i++){let x=55+i*41,t=(x-42)/818,y=430+420*t*(1-t);beam(x,y,x,y+16,4,8);o(x,y+21,9,[18,20,22,24,25,27][i%6]);}
 // Cacti, decorative planters and scattered festival lanterns.
 for(const [x,y] of [[50,1046],[847,1080],[85,1180],[819,1180]]){rr(x-12,y-132,24,132,12,13);rr(x-42,y-97,31,18,8,14);rr(x-44,y-126,19,48,9,14);rr(x+10,y-68,32,17,8,12);rr(x+24,y-108,20,56,10,12);flower(x,y-139,19,22)}
 for(let i=0;i<11;i++){let x=30+(i*137)%835,y=791+(i*71)%365;if(x>120&&x<780&&y>930)continue;rr(x,y,22,34,6,19);rr(x+4,y+7,14,18,3,20);o(x+11,y-2,5,18)}
 pot(450,1175,72);
 return a;
}
cartoonBuilders['desert-festival']=ctadDesertFestival;
defs['mushroom-night-market']={"title":"Mushroom Village Night Market","description":"Whimsical mushroom-roofed shops, glowing lanterns, flowers and patterned winding paths.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#1d1937","#403268","#7562a5","#171d2b","#3b3c51","#6b657b","#2c3346","#634c67","#9a829d","#674654","#b16b7c","#e8a897","#225844","#3c8a65","#79b978","#b9db9a","#572c7b","#9258b6","#f2bb65","#bc854c","#ffe5a3","#fff7e3","#e96891","#207d91","#6ac9c3","#d8a5ea","#b64571","#ff946b","#7b9ed9","#e6c0ae","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadMushroomMarket(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,tile,mushroom,flower,pot}=ctadBatchScene();
 r(0,0,900,1200,0);sky(32,320);moon(453,128,78);
 p('M0 446Q140 243 290 403T570 385T900 345V1200H0Z',12,140,480);
 p('M0 575Q180 400 370 555T730 498T900 562V1200H0Z',13,450,700);
 p('M350 479H550Q622 840 900 1200H0Q278 840 350 479Z',9,450,1010);
 for(let i=0;i<11;i++){let y=600+i*54,w=(y-430)*.59;for(let j=0;j<5;j++){let x=450-w+j*2*w/5;poly([[x,y],[x+2*w/5-3,y],[x+2*w/5+6,y+46],[x-6,y+46]],[7,8,10,11][(i+j)%4]);}}
 function stall(x,y,w,h,c){let X=x-w/2,Y=y-h;rr(X,Y,w,h,12,19);rr(X+8,Y+8,w-16,h-16,8,8);rr(X+14,Y+40,w-28,h*.48,7,3);for(let j=0;j<3;j++){let xx=X+18+j*(w-36)/3;rr(xx,Y+62,(w-45)/3,48,4,[24,25,26,27][j]);o(xx+(w-45)/6,Y+84,9,20);}
 for(let j=0;j<5;j++){let xx=X+j*w/5;poly([[xx,Y-9],[xx+w/5,Y-9],[xx+w/5+3,Y+30],[xx-3,Y+30]],[c,21][j%2]);}
 r(X-8,Y+h*.57,w+16,14,19);for(let j=0;j<4;j++){let xx=X+12+j*(w-24)/4;rr(xx,Y+h*.68,(w-37)/4,h*.22,4,10);o(xx+(w-37)/8,Y+h*.78,7,20);}
 mushroom(x,Y+1,w*1.17,h*.74,c,18);for(let k=0;k<2;k++){let xx=x+(k?1:-1)*w*.4;rr(xx-8,Y+36,16,27,4,20);o(xx,Y+36,6,19);}
 }
 stall(154,688,252,244,22);stall(745,676,250,232,16);stall(148,987,273,265,27);stall(752,989,269,269,25);
 // Distant tiny mushroom dwellings.
 for(const [x,y,w,h,c] of [[105,445,135,166,25],[260,478,100,122,22],[648,473,105,128,27],[804,432,125,164,16]]){mushroom(x,y,w,h,c,19);rr(x-13,y-h*.31,26,h*.3,9,7);o(x,y-h*.4,12,20)}
 // Hanging lanterns on curved garland.
 p('M40 332Q450 555 860 332V342Q450 567 40 342Z',7,450,449);
 for(let i=0;i<13;i++){let x=55+i*65,t=(x-40)/820,y=335+446*t*(1-t);beam(x,y,x,y+28,4,19);rr(x-13,y+25,26,43,9,[18,22,25,27][i%4]);rr(x-6,y+31,12,30,4,20);}
 for(const [x,y,w,h,c] of [[56,1164,95,110,22],[145,1185,112,135,16],[800,1164,107,126,25],[875,1193,84,102,27]])mushroom(x,y,w,h,c,18);
 for(let i=0;i<10;i++){let x=240+(i*57)%420,y=906+(i*79)%275;flower(x,y,16+i%3*4,[22,25,27][i%3]);}
 pot(450,1140,100);
 return a;
}
cartoonBuilders['mushroom-night-market']=ctadMushroomMarket;
defs['vintage-pinball']={"title":"Vintage Pinball Arcade","description":"Cosmic pinball cabinet with illustrated backglass, neon bumpers and colorful retro details.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#1d1937","#403268","#7562a5","#171d2b","#3b3c51","#6b657b","#2c3346","#634c67","#9a829d","#674654","#b16b7c","#e8a897","#225844","#3c8a65","#79b978","#b9db9a","#572c7b","#9258b6","#f2bb65","#bc854c","#ffe5a3","#fff7e3","#e96891","#207d91","#6ac9c3","#d8a5ea","#b64571","#ff946b","#7b9ed9","#e6c0ae","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadPinball(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,planet,moon,sky,tile}=ctadBatchScene();
 r(0,0,900,1200,0);r(0,740,900,460,7);tile(900,6,8,[3,7,8,10]);
 for(let i=0;i<8;i++){let x=20+i*112;r(x,80,8,770,17);r(x+3,90,3,740,25);star(x+49,96,15,20)}
 // Cabinet at three-quarter perspective, illuminated backglass and classic playfield.
 poly([[128,155],[712,155],[778,205],[778,473],[712,513],[128,513]],3);
 rr(112,133,604,371,24,9);rr(127,148,574,340,18,19);rr(139,160,550,317,10,1);
 planet(290,290,76,16);planet(542,341,55,23);moon(575,222,43);
 for(let i=0;i<25;i++)star(154+(i*107)%519,174+(i*53)%275,6+i%4*3,[18,20,22,25][i%4]);
 fan(410,455,85);rr(232,175,351,43,8,3);for(let i=0;i<7;i++){rr(246+i*45,183,36,27,3,22);o(264+i*45,196,6,20)}
 poly([[164,500],[678,500],[833,974],[60,974]],9);
 poly([[181,514],[660,514],[805,950],[88,950]],19);
 poly([[196,531],[644,531],[782,931],[112,931]],2);
 // richly patterned lanes and bumpers.
 for(let i=0;i<5;i++){let x=244+i*86;poly([[x,538],[x+12,538],[x+28,625],[x-6,625]],[22,25,27,23,24][i]);o(x+9,556,7,20);}
 for(const [x,y,z,c] of [[295,650,47,22],[528,650,47,25],[413,738,55,23],[226,792,36,27],[606,792,36,16]]){o(x,y,z,3);o(x,y,z*.85,19);o(x,y,z*.68,c);o(x,y,z*.43,20);star(x,y,z*.3,22)}
 for(const [x,y] of [[212,591],[613,591],[165,870],[677,870]]){rr(x-11,y-38,22,76,11,17);rr(x-6,y-30,12,60,6,25)}
 for(let i=0;i<9;i++){let x=240+(i*63)%380,y=840+(i%3)*22;star(x,y,13,[18,20,25][i%3]);}
 poly([[245,890],[265,875],[376,923],[371,940],[348,944]],22);poly([[590,890],[570,875],[459,923],[464,940],[487,944]],25);o(259,889,10,19);o(577,889,10,19);
 for(let i=0;i<12;i++){let t=i/11,x=166+t*510,y=580+Math.sin(t*Math.PI)*23; o(x,y,7,[18,20,22,25][i%4]);}
 // cabinet side trim, legs, coin door, buttons.
 poly([[60,974],[833,974],[796,1092],[93,1092]],4);poly([[93,992],[800,992],[773,1078],[121,1078]],16);
 for(let i=0;i<9;i++){let x=144+i*75;star(x,1033,19,[19,22,25,27][i%4]);}
 rr(374,1000,139,76,10,3);rr(392,1015,41,45,4,8);rr(454,1015,41,45,4,8);r(409,1020,7,26,20);r(471,1020,7,26,20);
 for(const x of [117,735]){poly([[x,1085],[x+48,1085],[x+27,1190],[x-8,1190]],3);poly([[x+8,1094],[x+23,1094],[x+4,1184],[x-2,1184]],8);o(x+10,1145,6,19)}
 o(770,1029,20,22);o(770,1029,11,27);o(126,1029,20,23);o(126,1029,11,24);
 // brass pinball and launching track.
 o(709,918,18,21);o(703,912,6,30);beam(724,723,765,922,11,20);
 return a;
}
cartoonBuilders['vintage-pinball']=ctadPinball;

// Original 420 collection expansion, final batch.
function ctadFinalScene(){
 const a=[],p=(d,c,x=450,y=600,s=12)=>a.push({d,c,x,y,t:'',s});
 const r=(x,y,w,h,c)=>p(`M${x} ${y}h${w}v${h}h${-w}Z`,c,x+w/2,y+h/2);
 const rr=(x,y,w,h,q,c)=>p(`M${x+q} ${y}H${x+w-q}Q${x+w} ${y} ${x+w} ${y+q}V${y+h-q}Q${x+w} ${y+h} ${x+w-q} ${y+h}H${x+q}Q${x} ${y+h} ${x} ${y+h-q}V${y+q}Q${x} ${y} ${x+q} ${y}Z`,c,x+w/2,y+h/2);
 const e=(x,y,rx,ry,c)=>p(`M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${rx*2} 0a${rx} ${ry} 0 1 0 ${-rx*2} 0Z`,c,x,y);
 const o=(x,y,z,c)=>e(x,y,z,z,c);
 const poly=(v,c)=>p('M'+v.map(q=>q.join(' ')).join('L')+'Z',c,v.reduce((s,q)=>s+q[0],0)/v.length,v.reduce((s,q)=>s+q[1],0)/v.length);
 const star=(x,y,z,c)=>p(`M${x} ${y-z}Q${x+z*.18} ${y-z*.18} ${x+z} ${y}Q${x+z*.18} ${y+z*.18} ${x} ${y+z}Q${x-z*.18} ${y+z*.18} ${x-z} ${y}Q${x-z*.18} ${y-z*.18} ${x} ${y-z}Z`,c,x,y,9);
 const beam=(x,y,X,Y,w,c)=>{let l=Math.hypot(X-x,Y-y)||1,dx=(Y-y)*w/l/2,dy=-(X-x)*w/l/2;poly([[x+dx,y+dy],[X+dx,Y+dy],[X-dx,Y-dy],[x-dx,y-dy]],c)};
 const leaf=(x,y,ang,l,c,serrated=false)=>{let t=ang*Math.PI/180;const q=(u,v)=>[+(x+u*Math.cos(t)-v*Math.sin(t)).toFixed(2),+(y+u*Math.sin(t)+v*Math.cos(t)).toFixed(2)];if(serrated){poly([q(0,0),q(l*.22,-l*.1),q(l*.3,-l*.055),q(l*.4,-l*.15),q(l*.48,-l*.065),q(l*.62,-l*.13),q(l*.72,-l*.05),q(l,0),q(l*.72,l*.05),q(l*.62,l*.13),q(l*.48,l*.065),q(l*.4,l*.15),q(l*.3,l*.055),q(l*.22,l*.1)],c)}else{p(`M${q(0,0).join(' ')}Q${q(l*.4,-l*.35).join(' ')} ${q(l,0).join(' ')}Q${q(l*.4,l*.35).join(' ')} ${q(0,0).join(' ')}Z`,c,...q(l*.43,0));beam(x,y,...q(l*.82,0),2,15)}};
 const fan=(x,y,l)=>{for(let j=0;j<7;j++)leaf(x,y,-160+j*23.333,l*(1-.13*Math.abs(j-3)),[12,13,14,15,14,13,12][j],true)};
 const moon=(x,y,z)=>{o(x,y,z,19);o(x-z*.16,y-z*.11,z*.82,20);e(x-z*.31,y-z*.29,z*.12,z*.07,21);e(x+z*.24,y+z*.24,z*.17,z*.09,18)};
 const sky=(n=20,limit=340)=>{for(let j=0;j<n;j++)star(24+(j*137)%852,24+(j*79)%limit,6+j%4*3,[18,20,21,25][j%4])};
 const flower=(x,y,z,c)=>{for(let j=0;j<8;j++){let t=j*Math.PI/4;e(x+Math.cos(t)*z*.64,y+Math.sin(t)*z*.64,z*.34,z*.34,c)}o(x,y,z*.34,18);o(x,y,z*.14,20)};
 const pot=(x,y,s,kind=0)=>{for(let i=0;i<3;i++){let X=x+(i-1)*s*.32,Y=y-s*(.92+.28*(i%2));beam(x,y,X,Y,s*.035,12);if(kind===0)fan(X,Y,s*.48);else for(let j=0;j<5;j++)leaf(X,Y,-150+j*30,s*.52,[12,13,14,15,14][j])}poly([[x-s*.38,y-s*.12],[x+s*.38,y-s*.12],[x+s*.26,y+s*.48],[x-s*.26,y+s*.48]],26);rr(x-s*.42,y-s*.17,s*.84,s*.13,s*.035,19);for(let j=0;j<3;j++)beam(x-s*.22+j*s*.22,y,x-s*.17+j*s*.17,y+s*.39,s*.045,25)};
 const arch=(x,y,w,h,c)=>p(`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z`,c,x+w/2,y+h*.7);
 return {a,p,r,rr,e,o,poly,star,beam,leaf,fan,moon,sky,flower,pot,arch};
}
defs['botanical-greenhouse']={"title":"Botanical Greenhouse","description":"Victorian glass conservatory with leafy botanical specimens, ornate hanging baskets and patterned tiles.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#191b38","#3e326b","#7562aa","#171c28","#3a4154","#676378","#30354c","#634d65","#a088a0","#6c4757","#ac6b7d","#edb4a0","#225b46","#409368","#78c07b","#c0e1a2","#562878","#9a61b7","#f1bc65","#b98347","#ffe5a1","#fff7e6","#ec6c96","#207f92","#6bc9c1","#d9a6ec","#b44870","#ff986d","#7fa2db","#ead0b8","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadGreenhouse(){
 const {a,p,r,rr,e,o,poly,star,beam,leaf,fan,moon,sky,flower,pot,arch}=ctadFinalScene();
 r(0,0,900,1200,1);sky(28,340);moon(730,105,68);
 // Victorian conservatory, vaulted glass, masonry foundation and brick-lined path.
 arch(53,75,794,1030,19);arch(70,93,760,1000,23);
 for(let i=0;i<8;i++){let x=79+i*96;r(x,465,91,560,[23,24,30,28][i%4]);beam(x,465,x,1025,9,7);}
 for(let i=0;i<8;i++){let t=-Math.PI+i*Math.PI/7;beam(450,473,450+Math.cos(t)*375,473+Math.sin(t)*375,8,19)}
 for(let y=473;y<1050;y+=134)r(77,y,746,10,7);
 arch(337,306,226,664,7);arch(352,321,196,636,1);
 p('M367 950V419A83 83 0 0 1 533 419V950Z',24,450,600);
 for(let y=470;y<920;y+=100)r(366,y,168,7,19);
 r(445,418,10,531,19);o(469,694,9,20);o(429,694,9,20);
 r(0,1025,900,175,9);
 for(let i=0;i<8;i++){let y=995+i*29,w=(y-790)*1.35;for(let j=0;j<7;j++){let x=450-w+j*2*w/7;poly([[x,y],[x+2*w/7-2,y],[x+2*w/7+4,y+27],[x-4,y+27]],[8,10,11,19][(i+j)%4]);}}
 // layered specimen shelves and individual pots.
 for(const [x,y,w] of [[82,660,242],[576,660,242],[68,914,282],[550,914,282]]){
  r(x,y,w,22,9);r(x+6,y+4,w-12,7,19);beam(x+14,y+22,x+14,y+111,10,7);beam(x+w-14,y+22,x+w-14,y+111,10,7);
  for(let j=0;j<3;j++)pot(x+w*(j+.5)/3,y-31,65+j%2*12,(j+Math.round(x))%2);
 }
 // Hanging baskets, trailing foliage.
 for(const x of [205,695]){beam(x-70,206,x,379,5,7);beam(x+70,206,x,379,5,7);e(x,382,61,20,13);p(`M${x-61} 382Q${x-40} 447 ${x} 448Q${x+40} 447 ${x+61} 382Z`,9,x,413);for(let j=0;j<8;j++){let X=x-55+j*15,Y=390+(j%3)*27;beam(X,380,X-13,Y+66,3,12);leaf(X,Y+22,140,38,14);leaf(X-10,Y+46,40,33,15);flower(X,Y+50,10,[22,25,27][j%3]);}}
 // Decorative botanical specimen in floor planters.
 pot(130,1134,126,0);pot(770,1134,126,0);
 for(let i=0;i<6;i++){let x=258+i*77;flower(x,1190,19,[22,25,27][i%3]);}
 // brass window border details.
 for(let i=0;i<10;i++){o(61,470+i*62,7,20);o(839,470+i*62,7,20)}
 return a;
}
cartoonBuilders['botanical-greenhouse']=ctadGreenhouse;
defs['neon-bowling-alley']={"title":"Neon Bowling Alley","description":"Glowing retro bowling lanes, jewel-toned pin decks and patterned bowling balls.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#191b38","#3e326b","#7562aa","#171c28","#3a4154","#676378","#30354c","#634d65","#a088a0","#6c4757","#ac6b7d","#edb4a0","#225b46","#409368","#78c07b","#c0e1a2","#562878","#9a61b7","#f1bc65","#b98347","#ffe5a1","#fff7e6","#ec6c96","#207f92","#6bc9c1","#d9a6ec","#b44870","#ff986d","#7fa2db","#ead0b8","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadBowling(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,flower,pot}=ctadFinalScene();
 r(0,0,900,1200,0);r(0,430,900,770,7);
 // Ceiling panels and illuminated trusses.
 for(let i=0;i<6;i++){let x=i*150;poly([[x,0],[x+135,0],[450+(x+135-450)*.36,423],[450+(x-450)*.36,423]],[1,2,16][i%3]);beam(x+64,0,450+(x+64-450)*.36,420,5,25)}
 rr(63,68,774,162,18,9);rr(77,82,746,134,12,19);rr(89,94,722,110,8,3);
 for(let i=0;i<11;i++){let x=113+i*67;star(x,149,24,[22,25,24,27][i%4]);o(x,149,5,20)}
 // Three pin decks, lane boards and perspective gutters.
 for(let k=0;k<3;k++){let X=105+k*235;rr(X,283,219,187,12,16);rr(X+10,294,199,165,8,3);rr(X+20,305,179,148,8,1);fan(X+109,383,43);r(X+21,427,177,26,8);
  let l=17+k*297,rrx=l+280;
  poly([[X+13,470],[X+206,470],[rrx,1200],[l,1200]],19);
  for(let j=0;j<11;j++){let t=j/11,u=(j+1)/11;poly([[X+13+t*193,470],[X+13+u*193-1,470],[l+u*280-2,1200],[l+t*280,1200]],[10,11,18,29][j%4]);}
  for(let j=0;j<7;j++){let x=X+30+j*26,y=484+(j%3)*12;let h=47+(j%2)*7;p(`M${x-7} ${y+h}Q${x-14} ${y+h*.65} ${x-5} ${y+h*.33}Q${x-13} ${y} ${x} ${y}Q${x+13} ${y} ${x+5} ${y+h*.33}Q${x+14} ${y+h*.65} ${x+7} ${y+h}Z`,21,x,y+h*.73);r(x-5,y+h*.32,10,6,22);}
  for(let i=0;i<5;i++){let x=l+30+i*55,y=867-Math.abs(i-2)*21;poly([[x,y],[x+8,y+19],[x-8,y+19]],7);}
 }
 // ball return in foreground with a stack of luminous bowling balls.
 rr(308,958,284,222,40,3);rr(323,976,254,185,32,16);rr(337,989,226,157,24,7);
 for(const [x,y,z,c] of [[386,1037,51,22],[510,1037,51,23],[450,1110,55,25]]){o(x,y,z,c);e(x-z*.28,y-z*.35,z*.24,z*.12,21);for(const [dx,dy] of [[-10,-12],[10,-12],[0,10]])o(x+dx,y+dy,6,3);}
 for(let i=0;i<8;i++){let x=30+i*120;star(x,250+(i%2)*8,16,[18,20,22,25][i%4]);}
 pot(60,1144,80,0);pot(840,1144,80,0);
 return a;
}
cartoonBuilders['neon-bowling-alley']=ctadBowling;
defs['rooftop-observatory']={"title":"Rooftop Observatory","description":"A brass telescope, art deco rooftop, city skyline and celestial constellations.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#191b38","#3e326b","#7562aa","#171c28","#3a4154","#676378","#30354c","#634d65","#a088a0","#6c4757","#ac6b7d","#edb4a0","#225b46","#409368","#78c07b","#c0e1a2","#562878","#9a61b7","#f1bc65","#b98347","#ffe5a1","#fff7e6","#ec6c96","#207f92","#6bc9c1","#d9a6ec","#b44870","#ff986d","#7fa2db","#ead0b8","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadObservatory(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,flower,pot}=ctadFinalScene();
 r(0,0,900,1200,0);
 // Layered nebula ribbons, planets, constellations and city silhouette.
 p('M0 135Q180 20 365 164T900 102V241Q620 372 365 246T0 249Z',1,450,205);
 p('M0 180Q180 66 365 204T900 151V195Q620 308 365 227T0 221Z',16,450,207);
 sky(65,600);moon(707,132,84);
 o(190,193,56,23);e(190,193,88,17,19);o(190,193,48,24);p('M102 193Q190 228 278 193L267 207Q190 247 113 207Z',18,190,220);
 const con=[[94,328],[187,285],[241,360],[359,315],[425,415]];for(let i=1;i<con.length;i++)beam(...con[i-1],...con[i],3,28);for(const q of con)star(...q,12,20);
 r(0,674,900,526,7);
 for(let i=0;i<15;i++){let x=i*61,h=55+(i*43)%183;r(x,680-h,53,h,[3,4,6,1][i%4]);for(let j=0;j<3;j++)for(let k=0;k<Math.floor(h/33);k++)r(x+7+j*15,692-h+k*30,7,12,[18,20,25][(i+j+k)%3]);}
 // Rooftop parapet and terrace patterned stone.
 r(0,688,900,36,19);r(0,724,900,136,9);for(let i=0;i<9;i++){rr(9+i*100,737,82,104,9,10);star(50+i*100,789,20,18);}
 r(0,861,900,339,8);for(let i=0;i<6;i++)for(let j=0;j<8;j++)poly([[j*113,i*57+861],[j*113+111,i*57+861],[j*113+111,i*57+916],[j*113,i*57+916]],[6,7,8,9][(i+j)%4]);
 // Oversize brass observatory telescope on ornate tripod, angled up at the night sky.
 for(const [x,y] of [[225,1157],[480,1170],[695,1136]]){beam(470,728,x,y,28,3);beam(470,728,x,y,13,19);rr(x-28,y-10,56,23,7,8);}
 o(470,728,58,9);o(470,728,46,19);o(470,728,27,3);o(470,728,12,20);
 let t=-40*Math.PI/180;let q=(u,v)=>[470+u*Math.cos(t)-v*Math.sin(t),618+u*Math.sin(t)+v*Math.cos(t)];
 const body=(u,U,w,c)=>poly([q(u,-w),q(U,-w),q(U,w),q(u,w)],c);
 body(-275,263,66,16);body(-262,251,52,19);body(-243,229,40,23);body(-243,229,12,24);
 for(const u of [-222,-140,-45,45,140,225])body(u,u+13,59,20);
 body(242,286,77,7);body(250,284,63,19);
 const end=q(286,0);e(end[0],end[1],26,68,3);e(end[0],end[1],18,49,28);
 body(-315,-269,33,3);body(-324,-311,39,19);
 // Side instrument, star chart and decorative cannabis-leaf medallion.
 rr(68,890,157,186,13,9);rr(78,900,137,166,9,1);o(146,969,53,19);o(146,969,47,2);fan(146,1006,50);
 for(let i=0;i<8;i++)star(84+(i*37)%118,912+(i*29)%143,6,20);
 pot(790,1077,116,0);pot(80,1172,78,1);
 return a;
}
cartoonBuilders['rooftop-observatory']=ctadObservatory;
defs['surreal-carnival']={"title":"Surreal Carnival","description":"Illuminated Ferris wheel, striped circus tents, lanterns and a whimsical ticket booth.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#191b38","#3e326b","#7562aa","#171c28","#3a4154","#676378","#30354c","#634d65","#a088a0","#6c4757","#ac6b7d","#edb4a0","#225b46","#409368","#78c07b","#c0e1a2","#562878","#9a61b7","#f1bc65","#b98347","#ffe5a1","#fff7e6","#ec6c96","#207f92","#6bc9c1","#d9a6ec","#b44870","#ff986d","#7fa2db","#ead0b8","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadCarnival(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,flower,pot,arch}=ctadFinalScene();
 r(0,0,900,1200,1);sky(42,500);moon(750,118,71);
 p('M0 636Q170 564 330 655T660 631T900 604V1200H0Z',9,450,1000);
 p('M0 831Q220 742 450 830T900 785V1200H0Z',10,450,1120);
 // Giant ferris wheel with two nested rings, spokes and individual gondolas.
 const cx=450,cy=430,R=300;
 for(const [x,y] of [[285,855],[615,855]]){beam(cx,cy,x,y,27,7);beam(cx,cy,x,y,13,19);}
 o(cx,cy,R,19);o(cx,cy,R-12,3);o(cx,cy,R-23,17);o(cx,cy,R-34,1);
 for(let i=0;i<12;i++){let t=i*Math.PI/6,x=cx+Math.sin(t)*(R-22),y=cy+Math.cos(t)*(R-22);beam(cx,cy,x,y,7,[19,20,25][i%3]);for(let j=0;j<2;j++)o(cx+Math.sin(t)*(R-6-j*19),cy+Math.cos(t)*(R-6-j*19),6,20);}
 for(let i=0;i<12;i++){let t=i*Math.PI/6,x=cx+Math.sin(t)*R,y=cy+Math.cos(t)*R;beam(x,y,x,y+18,5,19);rr(x-28,y+17,56,49,10,[22,23,25,27][i%4]);rr(x-19,y+23,38,24,4,24);r(x-28,y+50,56,8,19);}
 o(cx,cy,64,7);o(cx,cy,54,19);o(cx,cy,43,16);fan(cx,cy+33,46);o(cx,cy,6,20);
 // Striped circus tents frame the midway, with scalloped trim and doorway.
 function tent(x,y,w,h,c){poly([[x-w*.53,y-h*.48],[x,y-h],[x+w*.53,y-h*.48]],c);for(let i=0;i<6;i++){let X=x-w*.53+i*w*1.06/6;poly([[x,y-h],[X,y-h*.48],[X+w*1.06/6,y-h*.48]],[c,21][i%2]);}
 r(x-w*.48,y-h*.48,w*.96,h*.48,c);for(let i=0;i<6;i++)r(x-w*.48+i*w*.16,y-h*.48,w*.16,h*.48,[c,25][i%2]);
 arch(x-w*.17,y-h*.38,w*.34,h*.38,3);for(let i=0;i<7;i++)e(x-w*.45+i*w*.15,y-h*.48,w*.075,h*.04,19);beam(x,y-h,x,y-h-34,4,19);poly([[x,y-h-34],[x+38,y-h-24],[x,y-h-12]],22);}
 tent(163,1030,295,354,22);tent(732,1045,300,360,23);
 // Ticket booth, decorative lamps, cobblestone path.
 rr(351,887,198,184,12,19);rr(363,901,174,158,8,9);rr(377,913,146,73,7,3);r(380,949,140,10,18);for(let i=0;i<4;i++)star(394+i*37,930,8,20);
 r(380,1005,140,40,16);fan(450,1037,36);
 for(let i=0;i<4;i++){let x=282+i*112;beam(x,804,x,1100,6,7);rr(x-13,791,26,42,9,19);rr(x-7,798,14,28,4,20);}
 for(let i=0;i<20;i++){let x=17+(i*107)%866,y=1092+(i*47)%105;e(x,y,12+i%4*5,7+i%3*3,[8,11,18,27][i%4]);}
 pot(70,1170,86,0);pot(830,1170,86,1);
 return a;
}
cartoonBuilders['surreal-carnival']=ctadCarnival;
defs['moonlit-train']={"title":"Moonlit Train Carriage","description":"Art deco sleeper carriage with velvet seats, night landscapes, tea service and decorative luggage.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#191b38","#3e326b","#7562aa","#171c28","#3a4154","#676378","#30354c","#634d65","#a088a0","#6c4757","#ac6b7d","#edb4a0","#225b46","#409368","#78c07b","#c0e1a2","#562878","#9a61b7","#f1bc65","#b98347","#ffe5a1","#fff7e6","#ec6c96","#207f92","#6bc9c1","#d9a6ec","#b44870","#ff986d","#7fa2db","#ead0b8","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadTrain(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,flower,pot,arch}=ctadFinalScene();
 r(0,0,900,1200,7);
 // Restored art deco sleeper carriage, polished ceiling and panoramic night windows.
 p('M0 0H900L740 291H160Z',9,450,76);
 for(let i=0;i<7;i++){let x=i*150;poly([[x,0],[x+136,0],[450+(x+136-450)*.65,275],[450+(x-450)*.65,275]],[9,10,16][i%3]);}
 rr(260,32,380,99,30,19);rr(273,45,354,73,23,20);for(let i=0;i<6;i++)o(305+i*58,82,11,21);
 r(0,281,900,463,8);
 for(let k=0;k<3;k++){let x=39+k*278;rr(x,240,266,443,29,19);rr(x+12,252,242,419,21,3);rr(x+22,262,222,399,15,1);
  let cx=x+133;for(let j=0;j<14;j++)star(x+30+(j*47)%206,279+(j*71)%230,5+j%3*3,[18,20,25][j%3]);if(k===1)moon(cx,348,51);else{o(cx+29,335,33,23);e(cx+29,335,49,11,19);}
  p(`M${x+22} 540L${x+68} 465 ${x+100} 513 ${x+152} 436 ${x+244} 531V661H${x+22}Z`,2,cx,540);
  p(`M${x+22} 592Q${x+88} 519 ${x+144} 590T${x+244} 567V661H${x+22}Z`,12,cx,615);
  for(let j=0;j<5;j++){let X=x+30+j*43,Y=605-(j%2)*16;poly([[X,Y-42],[X-14,Y+12],[X+14,Y+12]],13);r(X-2,Y+12,4,15,9)}
  r(x+22,584,222,7,19);
  // Velvet curtains and tassels.
  p(`M${x+10} 254H${x+67}Q${x+63} 425 ${x+33} 523L${x+56} 659H${x+10}Z`,26,x+25,438);
  p(`M${x+256} 254H${x+199}Q${x+203} 425 ${x+233} 523L${x+210} 659H${x+256}Z`,16,x+242,438);
  beam(x+15,520,x+41,520,9,19);beam(x+225,520,x+251,520,9,19);
 }
 r(0,700,900,500,6);
 // Opposing upholstered seats, side armrests, tufted panels.
 for(const [x,c] of [[28,22],[573,16]]){rr(x,674,299,366,32,7);rr(x+13,687,273,330,24,c);for(let j=0;j<4;j++){rr(x+25+j*62,701,55,208,12,[c,25,26,17][j]);for(let k=0;k<3;k++)o(x+52+j*62,738+k*60,6,19);}
  rr(x+12,899,275,117,24,9);rr(x+22,909,255,75,15,c);rr(x-5,860,38,161,14,19);rr(x+266,860,38,161,14,19);r(x+31,1016,238,32,3);}
 // central table with tea service, record-style coaster and cannabis print on luggage.
 e(450,922,161,48,3);e(450,911,157,43,19);e(450,905,145,34,10);r(438,932,24,205,7);e(450,1140,80,18,3);
 for(const x of [397,503]){e(x,904,30,12,21);rr(x-22,861,44,43,10,25);e(x,861,22,8,19);e(x,861,15,4,9);e(x+25,880,10,13,19);e(x+25,880,5,7,10);}
 rr(328,1041,245,119,14,9);rr(340,1053,221,95,8,26);r(357,1053,15,95,19);r(529,1053,15,95,19);fan(450,1127,61);
 for(let i=0;i<8;i++){let x=15+i*125;star(x,1180,13,20)}
 return a;
}
cartoonBuilders['moonlit-train']=ctadTrain;
defs['underwater-submarine']={"title":"Underwater Submarine Party","description":"Retro jewel-toned submarine with alien friends, brass portholes, colorful fish and underwater botanicals.","category":"420 After Dark","access":"adult","difficulty":"Advanced","palette":["#191b38","#3e326b","#7562aa","#171c28","#3a4154","#676378","#30354c","#634d65","#a088a0","#6c4757","#ac6b7d","#edb4a0","#225b46","#409368","#78c07b","#c0e1a2","#562878","#9a61b7","#f1bc65","#b98347","#ffe5a1","#fff7e6","#ec6c96","#207f92","#6bc9c1","#d9a6ec","#b44870","#ff986d","#7fa2db","#ead0b8","#b8e6e9","#a0a5c7"],"minPieces":75,"minColors":15};
function ctadSubmarine(){
 const {a,p,r,rr,e,o,poly,star,beam,fan,moon,sky,flower,pot}=ctadFinalScene();
 r(0,0,900,1200,23);
 // Deep sea, drifting currents and sea bed.
 for(let i=0;i<7;i++){let y=45+i*131;p(`M0 ${y}Q220 ${y+60} 450 ${y}T900 ${y}V${y+77}Q670 ${y+128} 450 ${y+77}T0 ${y+77}Z`,[0,1,2,23,24,28,30][i],450,y+40);}
 p('M0 1018Q155 938 300 1007T650 992T900 1016V1200H0Z',9,450,1120);
 for(let i=0;i<17;i++){let x=20+(i*113)%856,y=1090+(i*51)%105;e(x,y,12+i%4*7,7+i%3*4,[8,10,11,18,27][i%5]);}
 for(const x of [43,145,751,858]){for(let j=0;j<5;j++){let X=x+(j-2)*17,Y=1000-j%3*41;beam(x,1150,X,Y,7,12);fan(X,Y,52)}}
 // Colorful party submarine: hull with brass bands, tail and periscope.
 e(450,777,382,72,3);
 poly([[150,492],[37,395],[37,549],[124,599],[37,650],[37,800],[155,700]],16);
 poly([[126,530],[57,440],[57,535],[143,586]],25);poly([[126,668],[57,761],[57,670],[143,620]],22);
 rr(83,475,738,312,150,19);rr(96,488,712,286,140,18);
 p('M100 639Q111 775 244 774H676Q785 766 803 639Z',27,450,735);
 p('M113 575Q156 501 248 501H658Q756 507 789 575Z',20,450,520);
 for(const x of [223,674]){r(x,500,17,260,19);for(let j=0;j<8;j++)o(x+8,510+j*33,5,21)}
 // Top conning tower and periscope, separate ornamental panels.
 rr(332,364,236,128,22,19);rr(344,376,212,106,15,16);rr(357,387,186,71,13,25);
 for(let i=0;i<4;i++){rr(369+i*45,397,36,46,9,23);star(387+i*45,420,9,20);}
 rr(423,255,41,111,9,19);rr(423,255,111,37,9,18);rr(512,245,43,58,10,7);rr(522,256,24,35,6,24);
 // Three portholes with dancing alien silhouettes and festive interior.
 for(let k=0;k<3;k++){let x=268+k*180,y=624;o(x,y,77,7);o(x,y,66,19);o(x,y,55,23);o(x,y,49,1);for(let j=0;j<8;j++){let t=j*Math.PI/4;o(x+Math.cos(t)*61,y+Math.sin(t)*61,4,21);}
  let c=[14,25,24][k];e(x,y+18,25,28,c);e(x,y-13,32,24,c);e(x-13,y-17,9,11,3);e(x+13,y-17,9,11,3);o(x-15,y-20,2,21);o(x+11,y-20,2,21);beam(x-19,y+9,x-35,y-3,7,c);beam(x+19,y+9,x+35,y-9,7,c);star(x,y-38,7,20);}
 // Hull decorations, propeller and underwater music bubbles.
 for(let i=0;i<8;i++){let x=195+i*72;star(x,736,11,[20,22,25,16][i%4]);}
 o(450,536,23,16);fan(450,552,25);
 for(let i=0;i<33;i++){let x=31+(i*139)%838,y=54+(i*67)%959;if(x>100&&x<820&&y>450&&y<799)continue;let z=6+i%4*4;o(x,y,z,30);o(x-2,y-2,z*.43,21);}
 for(const [x,y,z,c] of [[157,205,54,22],[716,339,62,25],[645,922,49,27],[281,946,57,16]]){poly([[x-z*.65,y],[x-z*1.3,y-z*.6],[x-z*1.3,y+z*.6]],c);e(x,y,z,z*.56,c);for(let j=0;j<3;j++)e(x-z*.33+j*z*.27,y,z*.07,z*.42,19);o(x+z*.65,y-z*.08,z*.11,3);o(x+z*.67,y-z*.1,z*.035,21);}
 for(let i=0;i<5;i++)flower(215+i*117,1175,20,[22,25,27][i%3]);
 return a;
}
cartoonBuilders['underwater-submarine']=ctadSubmarine;

/* Scene-specific 21+ embellishments. Append regions so the original region IDs remain stable. */
function ctadAfterDarkDetails(a,kind,x,y,s=1,rot=0){
 const t='translate('+x+' '+y+') rotate('+rot+') scale('+s+')';
 const p=(d,c,X=0,Y=0,z=12)=>a.push({d,c,x:X,y:Y,t,s:z});
 const e=(X,Y,rx,ry,c)=>p('M'+(X-rx)+' '+Y+'a'+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0a'+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0Z',c,X,Y);
 const box=(X,Y,w,h,c)=>p('M'+X+' '+Y+'h'+w+'v'+h+'h'+(-w)+'Z',c,X+w/2,Y+h/2);
 const leaf=()=>{for(let i=0;i<7;i++){let angle=(-165+i*25)*Math.PI/180,L=51-5*Math.abs(i-3),q=(u,v)=>[(Math.cos(angle)*u-Math.sin(angle)*v).toFixed(2),(Math.sin(angle)*u+Math.cos(angle)*v).toFixed(2)].join(' ');p('M0 0L'+q(L*.25,-5)+'L'+q(L*.36,-2)+'L'+q(L*.5,-8)+'L'+q(L*.62,-3)+'L'+q(L*.76,-5)+'L'+q(L,0)+'L'+q(L*.76,5)+'L'+q(L*.62,3)+'L'+q(L*.5,8)+'L'+q(L*.36,2)+'L'+q(L*.25,5)+'Z',12+i%4,0,-20)}box(-2,0,4,10,12)};
 const eyes=()=>{for(const X of [-21,21]){e(X,-7,18,13,21);p('M'+(X-18)+' -8Q'+X+' -24 '+(X+18)+' -8Z',22,X,-12);e(X+3,-2,7,7,3);e(X+5,-4,2,2,21)}};
 const smoke=()=>{p('M0 0C-35 -18 -26 -42 1 -55C30 -70 29 -94 -4 -107C47 -110 57 -76 32 -52C6 -32 29 -12 0 0Z',25,15,-66);p('M0 0C-35 -18 -26 -42 1 -55C-4 -31 -6 -15 0 0Z',30,-9,-25)};
 if(kind==='leaf'){leaf();return}
 if(kind==='smoke'){smoke();return}
 if(kind==='sun'){for(let i=0;i<12;i++){let q=i*Math.PI/6,pt=(u,v)=>[(u*Math.cos(q)-v*Math.sin(q)).toFixed(2),(u*Math.sin(q)+v*Math.cos(q)).toFixed(2)].join(' ');p('M'+pt(47,-12)+'Q'+pt(74,-25)+' '+pt(92,-5)+'Q'+pt(70,3)+' '+pt(48,12)+'Z',[18,22,27,25][i%4],0,0)}e(0,0,49,49,18);e(0,0,43,43,20);eyes();p('M-24 18Q0 44 24 16Q0 29 -24 18Z',3,0,24);e(-34,12,6,4,27);e(34,12,6,4,27);return}
 if(kind==='alien'){p('M0 -61C-66 -65 -62 0 -37 32Q0 83 37 32C62 0 66 -65 0 -61Z',14,0,-35);p('M-48 -8Q-20 -37 -6 5Q-24 20 -48 -8Z',3,-27,-7);p('M48 -8Q20 -37 6 5Q24 20 48 -8Z',3,27,-7);e(-28,-10,7,4,25);e(28,-10,7,4,25);p('M-20 27Q0 43 20 25L11 36Q0 44 -11 36Z',3,0,34);box(12,27,35,7,21);box(42,27,5,7,27);return}
 if(kind==='jar'){p('M-34 -62H34V-39Q47 -28 47 -9V62Q47 76 30 76H-30Q-47 76 -47 62V-9Q-47 -28 -34 -39Z',30,0,0);box(-36,-65,72,18,19);box(-40,-44,80,7,18);for(let i=0;i<12;i++){let X=-26+(i%3)*26,Y=-23+Math.floor(i/3)*21;e(X,Y,13,11,[12,13,14][i%3]);e(X-5,Y-3,6,5,15);e(X+5,Y+2,5,5,13)}box(-38,49,76,19,25);return}
 if(kind==='bong'){p('M-16 -74H16V-5Q39 12 47 43Q52 68 29 73H-29Q-52 68 -47 43Q-39 12 -16 -5Z',24,0,45);box(-18,-80,36,11,30);p('M-37 45Q0 28 37 45L38 61Q0 69 -38 61Z',23,0,54);p('M23 26L48 -5L57 1L34 36Z',30,40,13);e(53,-7,15,8,19);e(53,-8,10,4,12);p('M-10 -65H-5V-8H-10Z',21,-7,-32);return}
 if(kind==='shroom'){p('M-13 -7Q-4 22 -16 64Q0 75 16 64Q4 22 13 -7Z',29,0,47);e(0,-8,52,14,19);p('M-54 -12Q-52 -71 0 -72Q52 -71 54 -12Q0 5 -54 -12Z',22,0,-36);for(const [X,Y,R] of [[-26,-32,9],[0,-52,11],[26,-31,10],[-5,-17,7]])e(X,Y,R,R*.8,21);return}
 if(kind==='pizza'){p('M0 -54L-54 50Q0 69 54 50Z',20,0,20);p('M0 -38L-43 44Q0 54 43 44Z',18,0,10);for(const [X,Y] of [[0,-17],[-13,11],[17,18],[0,36]])e(X,Y,7,7,22);return}
 if(kind==='smiley'){e(0,0,53,53,18);p('M-47 22Q-35 65 -24 40Q-18 83 -5 44Q9 78 18 44Q36 65 48 22Z',27,0,42);eyes();p('M-27 18Q0 51 27 18Q0 33 -27 18Z',3,0,27);return}
}
const afterDarkSceneUpdates={
 'retro-drive-in':{description:'Retro drive-in under a trippy alien movie sky, with cannabis planters, a smoky alien and late-night pizza.',items:[['alien',629,357,1.0],['pizza',106,1100,.68,-14],['smoke',247,1016,.58,-18]]},
 'psychedelic-aquarium':{description:'Trippy underwater aquarium with cannabis-leaf coral, a sleepy psychedelic jellyfish and surreal mushroom decorations.',items:[['smiley',450,430,1.06],['shroom',100,1055,.78],['shroom',797,1061,.8],['leaf',655,990,1.1]]},
 'desert-festival':{description:'Desert 420 festival with a psychedelic sun, giant stage leaf, glowing tents and a stash jar.',items:[['sun',728,133,.96],['leaf',450,652,1.45],['jar',194,1070,.79],['smoke',795,882,.8,-13]]},
 'mushroom-night-market':{description:'Psychedelic mushroom village with a trippy moon, cannabis planters and colorful stash-shop displays.',items:[['sun',453,128,.79],['jar',153,590,.62],['bong',746,581,.66],['shroom',450,1051,.95]]},
 'vintage-pinball':{description:'Retro 420 pinball cabinet with a melting smiley backglass, cannabis-leaf bumpers and neon mushroom artwork.',items:[['smiley',448,305,1.05],['leaf',413,757,.68],['shroom',295,653,.48],['shroom',528,653,.48]]},
 'botanical-greenhouse':{description:'A lush 420 greenhouse with cannabis plants, decorative stash jars, smoke curls and ornate stained glass.',items:[['leaf',450,576,2.0],['jar',280,1025,.84],['jar',620,1025,.84],['smoke',450,948,.8]]},
 'neon-bowling-alley':{description:'420 neon bowling lanes with a trippy smiley marquee, cannabis emblems, pizza and smoky decor.',items:[['smiley',450,148,.82],['leaf',213,383,.74],['leaf',683,383,.74],['pizza',165,1075,.85],['smoke',740,1116,.8]]},
 'rooftop-observatory':{description:'Cosmic 420 rooftop with a psychedelic moon, alien planet, cannabis accents and a glass water pipe.',items:[['sun',707,132,.91],['alien',190,193,.65],['bong',718,1020,.94],['smoke',745,929,.57,-15]]},
 'surreal-carnival':{description:'A trippy 420 carnival with a melting Ferris-wheel smiley, psychedelic mushroom tents and a glowing night sky.',items:[['smiley',450,430,.97],['shroom',154,1057,.72],['shroom',747,1067,.72],['leaf',450,1044,.63]]},
 'moonlit-train':{description:'A late-night 420 sleeper train with a cannabis luggage emblem, trippy window moon, stash jar and smoke curls.',items:[['sun',450,406,.79],['jar',450,850,.61],['smoke',700,862,.72],['leaf',450,1127,.96]]},
 'underwater-submarine':{description:'A psychedelic 420 submarine party with stoned-looking aliens, cannabis sea plants and trippy sunken mushrooms.',items:[['alien',268,611,.65],['alien',448,611,.65],['alien',628,611,.65],['shroom',96,1060,.74],['shroom',800,1060,.74],['leaf',450,745,.73]]}
};
for(const [id,config] of Object.entries(afterDarkSceneUpdates)){const original=cartoonBuilders[id];defs[id].description=config.description;cartoonBuilders[id]=()=>{const a=original();for(const spec of config.items)ctadAfterDarkDetails(a,...spec);return a}}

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