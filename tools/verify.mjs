import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import boy from "../src/boy-assets.json" with {type:"json"};
import room from '../src/assets.json' with {type:'json'};
import {unpack} from '../src/unpack.js';
for(const [info,total] of [[room,2054742],[boy,684232]]){
const data=new Uint8Array(info.length);
for (const p of info.parts) {
 const b=fs.readFileSync('dist/art/'+p.name);
 assert.equal(p.length,b.byteLength);
 unpack(p.mode==='raw'?b:gunzipSync(b),p,data)
}
assert.equal(createHash('sha256').update(data).digest('hex'),info.sha);
assert.equal(info.triangles,total);
console.log(info.length,'bytes verified,',info.triangles,'triangles',info.sha);
}
