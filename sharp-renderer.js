/* Resolution-independent region renderer. The original ID map remains authoritative
   for hit-testing and saved progress. Vector contours follow its exact pixel edges. */
window.CTADSharp=(()=>{
const ns='http://www.w3.org/2000/svg';
function el(tag,attrs={}){let n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n}
function trace(ids,W,H,N){
 const stride=W+1, edges=Array.from({length:N+1},()=>new Map());
 function add(id,x,y,xx,yy){if(id<1||id>N)return;let a=y*stride+x,b=yy*stride+xx,m=edges[id];let v=m.get(a);if(v)v.push(b);else m.set(a,[b])}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let i=y*W+x,id=ids[i];if(!y||ids[i-W]!==id)add(id,x,y,x+1,y);if(x===W-1||ids[i+1]!==id)add(id,x+1,y,x+1,y+1);if(y===H-1||ids[i+W]!==id)add(id,x+1,y+1,x,y+1);if(!x||ids[i-1]!==id)add(id,x,y+1,x,y)}
 const direction=(a,b)=>b===a+1?0:b===a+stride?1:b===a-1?2:3;
 const coord=i=>[i%stride,Math.floor(i/stride)];
 return edges.map(m=>{let out=[];while(m.size){let start=m.keys().next().value,prev=start,cur=start,pts=[coord(start)],steps=0;do{let candidates=m.get(cur);if(!candidates?.length)break;let k=0;if(candidates.length>1&&steps){const d=direction(prev,cur);let best=9;for(let i=0;i<candidates.length;i++){let turn=(direction(cur,candidates[i])-d+4)%4,rank=[1,0,3,2][turn];if(rank<best){best=rank;k=i}}}let next=candidates.splice(k,1)[0];if(!candidates.length)m.delete(cur);prev=cur;cur=next;pts.push(coord(cur));if(++steps>W*H*4)throw Error('Invalid boundary');}while(cur!==start);if(cur!==start||pts.length<4)continue;pts.pop();let keep=pts.filter((p,i)=>{let a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length];return (p[0]-a[0])*(b[1]-p[1])!==(p[1]-a[1])*(b[0]-p[0])});if(keep.length<3)continue;out.push('M'+keep.map(p=>p.join(' ')).join('L')+'Z')}return out.join('')});
}
function mount(canvas,data,ids,solid,source){
 const paths=trace(ids,data.width,data.height,data.regions.length);
 if(data.regions.some(r=>!paths[r[0]]))throw Error('Missing region contour');
 const svg=el('svg',{viewBox:'0 0 '+data.width+' '+data.height,preserveAspectRatio:'none','aria-hidden':'true'});
 Object.assign(svg.style,{position:'absolute',left:'50%',top:'50%',pointerEvents:'none',overflow:'hidden',zIndex:'1',background:'white',shapeRendering:'geometricPrecision'});
 canvas.after(svg);canvas.style.opacity='0';let background=null;
 if(!solid){background=el('image',{x:0,y:0,width:data.width,height:data.height,preserveAspectRatio:'none',href:source});svg.append(background)}
 const shapes=el('g',{'fill-rule':'evenodd','stroke-linejoin':'round','stroke-linecap':'round'}),labels=el('g',{'font-family':'Arial, sans-serif','font-weight':'500','text-anchor':'middle','dominant-baseline':'central',fill:'#51434f'});svg.append(shapes,labels);
 const regions=data.regions.map(r=>{const p=el('path',{d:paths[r[0]],'fill-rule':'evenodd'});const t=el('text',{x:r[2]+.5,y:r[3]+.5,'font-size':Math.min(24,Math.max(8,r[4]*1.48))});t.textContent=r[1]+1;shapes.append(p);labels.append(t);return {r,p,t}});
 const rgb=c=>'rgb('+c.join(',')+')';
 function sync(){for(const k of ['width','height','transform'])svg.style[k]=canvas.style[k];let ratio=parseFloat(canvas.style.width)/data.width||1;for(const {r,t} of regions)t.style.visibility=Math.min(24,Math.max(8,r[4]*1.48))*ratio<5?'hidden':'visible'}
 function render(done,selected,hint,preview=false){
  for(const {r,p,t} of regions){const filled=preview||done[r[0]];p.setAttribute('fill',filled?(solid?rgb(data.palette[r[1]]):'none'):r[0]===hint?'#f4b5da':r[1]===selected?'#ecd2e6':'#fff');p.setAttribute('stroke',filled?(solid?rgb(data.palette[r[1]]):'none'):'#9b9099');p.setAttribute('stroke-width',filled?(solid?'.15':'0'):'.75');p.setAttribute('vector-effect',filled?'none':'non-scaling-stroke');t.style.display=filled?'none':''}
  sync();
 }
 return {sync,render,paths};
}
return{trace,mount};
})();