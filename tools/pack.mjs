import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const file=fs.readFileSync(process.argv[2]), hash=b=>createHash('sha256').update(b).digest("hex");
const offset=28+file.readUInt32LE(12);
const m=JSON.parse(file.subarray(20,offset-8));
const boy=process.argv[3]==='boy';
const info={sha:hash(file),length:file.length,parts:[],triangles:m.accessors[3].count/3};
function part(raw,at,mode,stride=0){
  let a=raw;
  if(stride){
    // Lossless delta by component, with separate byte planes.
    const f=new Uint32Array(raw.buffer, raw.byteOffset, raw.length/4);
    // Meshy's position and UV arrays were exported from millionths. Decode
    // the exact source grid only if it round-trips each original float.
    if(mode==='xyz'||mode==='uv'){
      const floats=new Float32Array(f.buffer,f.byteOffset,f.length);
      for(let i=0;i<f.length;i++){
        const invert=mode==='uv'&&i%2===1;
        const x=floats[i],v=Math.round((invert?1-x:x)*1e6);
        const copy=invert?Math.fround(1-Math.fround(v/1e6)):Math.fround(v/1e6);
        if(!Object.is(copy,x))throw Error('Cannot represent source coordinate without loss');
        f[i]=Object.is(x,-0)?0x80000000:v;
      }
    }
    a=Buffer.alloc(raw.length);
    const n=f.length/stride;
    for(let c=0;c<stride;c++){
      let v=0;
      for(let i=0;i<n;++i){
        let next=f[i*stride+c],d=(next-v)|0;v=next;
        let z=(d<<1)^(d>>31);
        for(let k=0;k<4;k++)a[(c*4+k)*n+i]=z>>>(k*8);
      }
    }
  }
  if(mode!=='raw')a=gzipSync(a,{level:5});
  const name=(boy?'boy-':'loft-')+info.parts.length+'-'+hash(a).slice(0,10)+'.bin';
  fs.writeFileSync('dist/art/'+name,a);
  info.parts.push({name,at,mode,stride,length:a.length});
  console.log(name,at,mode,raw.length,'->',a.length);
}
part(file.subarray(0,offset),0,'gzip');
for(let i=0;i<m.bufferViews.length;i++){
  let at=m.bufferViews[i].byteOffset+offset,end=m.bufferViews[i+1]?offset+m.bufferViews[i+1].byteOffset:file.length;
  const stride=[1,3,2,3][i]||0, max=stride?Math.floor(7e6/(stride*4))*4*stride:7000000;
  for(;at<end;at+=max)part(file.subarray(at,Math.min(end,at+max)),at,boy?(stride?'planes':'raw'):(['planes','xyz','uv','planes'][i]||'raw'),stride);
}
fs.writeFileSync(boy?'src/boy-assets.json':'src/assets.json',JSON.stringify(info,null,2));
