export function unpack(bytes, part, dest){
 const {mode,stride:s,at}=part;
 if(!s){dest.set(bytes,at);return}
 const count=bytes.byteLength/(s*4), fields=new Uint32Array(dest.buffer,at,bytes.byteLength/4);
 for(let c=0;c<s;++c){
   let prev=0,base=count*4*c;
   for(let i=0; i<count; ++i,++base){
      const z=bytes[base]|(bytes[base+count]<<8)|(bytes[base+2*count]<<16)|(bytes[base+3*count]<<24);
      prev=(prev+((z>>>1)^-(z&1)))>>>0;
      fields[i*s+c]=prev;
   }
 }
 if(mode==='xyz'||mode==='uv'){
   const floats=new Float32Array(dest.buffer,at,fields.length);
   for(let j=0;j<fields.length;j++){
     const v=fields[j]|0;
     floats[j]=v===-2147483648?-0:(mode==='uv'&&j%2?1-Math.fround(v/1e6):v/1e6);
   }
 }
}
