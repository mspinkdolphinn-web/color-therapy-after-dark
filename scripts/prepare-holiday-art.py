"""Build the existing CTAD color-by-number data from approved original illustrations.
Usage: python scripts/prepare-holiday-art.py approved-specs.json
Specifications contain id, title, description, file and optional category, difficulty.
Keep the source images in generated_images/ and leave approved cover compositions unchanged.
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageDraw
import numpy as np
from scipy import ndimage as ndi
import contourpy, json, base64, zlib, math, sys
from concurrent.futures import ThreadPoolExecutor

BASE=Path('generated_images')
OUT=Path('newyear-assets')
K=42
W=900
STRUCT=ndi.generate_binary_structure(2,1)
def ring_area(p):
    return abs(float(np.dot(p[:,0],np.roll(p[:,1],-1))-np.dot(p[:,1],np.roll(p[:,0],-1))))*.5

def simplify_ring(p,eps=.62):
    if len(p)<=5:return p
    if np.allclose(p[0],p[-1]):p=p[:-1]
    if len(p)<4:return np.vstack([p,p[0]])
    k=int(np.argmax(np.sum((p-p[0])**2,axis=1)))
    def rdp(a):
        keep=np.zeros(len(a),bool);keep[[0,-1]]=True;stack=[(0,len(a)-1)]
        while stack:
            i,j=stack.pop()
            if j<=i+1:continue
            v=a[j]-a[i];q=a[i+1:j]-a[i];norm=float(v@v)
            if norm==0:ds=np.sum(q*q,axis=1)
            else:
                t=np.clip(q@v/norm,0,1);ds=np.sum((q-t[:,None]*v)**2,axis=1)
            b=int(np.argmax(ds))
            if ds[b]>eps*eps:
                m=i+1+b;keep[m]=True;stack.extend([(i,m),(m,j)])
        return a[keep]
    first=rdp(p[:k+1]);second=rdp(np.vstack([p[k:],p[0]]))
    out=np.vstack([first,second[1:]])
    return out if len(out)>=4 else np.vstack([p,p[0]])

def fmt(x):
    z=round(float(x)*2)/2
    return str(int(z)) if z.is_integer() else f'{z:.1f}'
def path_ring(p):return 'M'+' '.join(fmt(x)+','+fmt(y) for x,y in p[:-1])+'Z'
def pack(s):
    comp=zlib.compressobj(9,zlib.DEFLATED,-15,8,zlib.Z_FIXED)
    return base64.b64encode(comp.compress(s.encode('ascii'))+comp.flush()).decode('ascii')

def create(spec):
    id,title,desc,file=(spec[k] for k in ('id','title','description','file'))
    category=spec.get('category',"New Year's")
    original=Image.open(BASE/file).convert('RGB')
    H=round(original.height*W/original.width)
    cover=OUT/(id+'.webp')
    original.save(cover,'WEBP',quality=86,method=6)
    raster=original.resize((W,H),Image.Resampling.LANCZOS).filter(ImageFilter.MedianFilter(3))
    q=raster.quantize(colors=K,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
    labels=np.asarray(q).copy()
    colors=np.array(q.getpalette(),dtype=np.uint8).reshape(-1,3)[:K]
    good=np.zeros(labels.shape,bool)
    for c in range(K):
        cc,n=ndi.label(labels==c,structure=STRUCT)
        counts=np.bincount(cc.ravel());counts[0]=0
        good|=(counts[cc]>=24)
    if not good.all():
        nearest=ndi.distance_transform_edt(~good,return_distances=False,return_indices=True)
        labels[~good]=labels[nearest[0][~good],nearest[1][~good]]
    coords=[]
    xs=np.arange(-1,W+1,dtype=float)+.5
    ys=np.arange(-1,H+1,dtype=float)+.5
    for c in range(K):
        mask=np.pad(labels==c,1,constant_values=False).astype(np.uint8)
        cg=contourpy.contour_generator(x=xs,y=ys,z=mask,fill_type='OuterOffset')
        allp,offsets=cg.filled(.5,1.5)
        for pts,off in zip(allp,offsets):
            rings=[pts[off[k]:off[k+1]] for k in range(len(off)-1)]
            area=ring_area(rings[0])-sum(ring_area(r) for r in rings[1:])
            if area<22:continue
            rings=[simplify_ring(r) for r in rings if ring_area(r)>=1.5]
            if not rings:continue
            outer=rings[0]
            x0=max(0,int(outer[:,0].min())-1); x1=min(W,int(math.ceil(outer[:,0].max()))+1)
            y0=max(0,int(outer[:,1].min())-1); y1=min(H,int(math.ceil(outer[:,1].max()))+1)
            if x1<=x0 or y1<=y0:continue
            test=Image.new('1',(x1-x0,y1-y0));dr=ImageDraw.Draw(test)
            for i,r in enumerate(rings):dr.polygon([(float(x-x0),float(y-y0)) for x,y in r],fill=(i==0))
            arr=np.asarray(test,dtype=bool)
            dist=ndi.distance_transform_edt(np.pad(arr,1))[1:-1,1:-1]
            ty,tx=np.unravel_index(int(np.argmax(dist)),dist.shape)
            if int(arr.sum())<22 or dist[ty,tx]<1.9:continue
            coords.append((c,area,{'c':c,'x':int(x0+tx),'y':int(y0+ty),'d':''.join(path_ring(r) for r in rings)}))
    if len(coords)>2400:coords=sorted(coords,key=lambda x:x[1],reverse=True)[:2400]
    used=sorted(set(c for c,_,_ in coords),key=lambda c:float(colors[c]@[.299,.587,.114]))
    mapping={c:i for i,c in enumerate(used)}
    palette=['#%02x%02x%02x'%tuple(colors[c]) for c in used]
    coords.sort(key=lambda row:(mapping[row[0]],row[2]['y'],row[2]['x']))
    regions=[]
    for i,(c,area,r) in enumerate(coords):
        r['c']=mapping[c];r['id']=i;regions.append(r)
    assert len(regions)>=100 and len(palette)>=30,(id,len(regions),len(palette))
    cover_path=str(cover)
    data={'id':id,'title':title,'category':category,'description':desc,'access':'premium','difficulty':spec.get('difficulty','Advanced'),'width':W,'height':H,'palette':palette,'regions':regions,'cover':cover_path,'minPieces':100,'minColors':30}
    encoded=pack(json.dumps(data,separators=(',',':'),ensure_ascii=True))
    js=OUT/(id+'.js')
    js.write_text('window.CTAD_REDRAWN=window.CTAD_REDRAWN||{};window.CTAD_REDRAWN['+json.dumps(id)+']=window.CTADUnpack('+json.dumps(encoded)+');\n')
    summary={k:data[k] for k in ('id','title','category','description','access','difficulty')}
    summary.update({'coverImage':cover_path,'dataFile':str(js),'colors':len(palette),'pieces':len(regions)})
    print(title,len(palette),len(regions),flush=True)
    return summary

if __name__=='__main__':
    specs=json.loads(Path(sys.argv[1]).read_text())
    catalog=Path('holiday-catalog.js')
    existing=json.loads(catalog.read_text().split('window.CTAD_HOLIDAY_ART=',1)[1].strip().rstrip(';'))
    assert len({r['id'] for r in specs})==len(specs) and not set(r['id'] for r in existing)&set(r['id'] for r in specs),'duplicate art ID'
    with ThreadPoolExecutor(max_workers=3) as pool: results=list(pool.map(create,specs))
    catalog.write_text('window.CTAD_REDRAWN=window.CTAD_REDRAWN||{};\nwindow.CTAD_HOLIDAY_ART='+json.dumps(existing+results,separators=(',',':'),ensure_ascii=True)+';\n')
