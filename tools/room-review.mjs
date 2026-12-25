import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {unpack} from '../src/unpack.js';
import {prepareAtlas} from '../src/atlas.js';
import {littleBoard} from '../src/little-board.js';
import {interior} from '../src/interior.js';
import {outdoor} from '../src/outside.js';
import {checkRoom} from '../src/health.js';
import {blackFrame} from '../src/frame-check.js';
import {sky} from '../src/sky.js';
import {software} from '../src/software.js';
import meta from '../src/assets.json' with {type:'json'};
globalThis.self=globalThis;
globalThis.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()));
globalThis.document={createElement:()=>createCanvas(1,1)};
globalThis.devicePixelRatio=2;
const raw=new Uint8Array(meta.length);
for(const p of meta.parts){
 const b=readFileSync('dist/art/'+p.name);unpack(p.mode==='raw'?b:gunzipSync(b),p,raw)
}
const loaded=await new GLTFLoader().parseAsync(raw.buffer,'');
const room=loaded.scene.getObjectByProperty('isMesh',true);
for(const slot of ['map','normalMap','roughnessMap'])await prepareAtlas(room.material,loaded.parser,slot);
const scene=new T.Scene(),rig=interior(room,scene);littleBoard(scene);
const [dir='review',names='all',lighting='Day-Clear']=process.argv.slice(2);
mkdirSync(dir,{recursive:true});
const views={
 stairs:[-.663,-.132,-.085,.86,.32,.704],
 landing:[-.74,-.04,-.175,.85,1.1,.512],
 gallery:[-.815,.14,-.166,1.39,.12,.596],
 beams:[-.587,.24,-.443,.92,.33,1.04],
 plaster:[-.39,.09,-.423,1.05,.32,1.38],
 room:[0,-.03,0,.68,.49,2.9],
 floor:[.04,-.32,.08,.55,1.37,1.67],
 loft:[-.559,.06,-.485,.93,.37,.97],
 slide:[-.58,-.155,-.272,1.147,.354,.731],
 bed:[-.642,-.164,-.516,1.273,.165,.612],
 wall:[-.29,.12,-.75,.245,.41,1.30],
 desk:[.162,-.037,-.624,.25,.354,.777],
 cabinets:[.61,-.053,-.677,.203,.334,.835],
 window:[-.792,.008,.39,1.359,.213,.972],
 play:[-.38,-.198,.44,1.10,.432,.844],
 tent:[.676,-.192,.255,.235,.361,.708],
 railway:[.606,-.274,.569,.46,.635,.704],
 table:[.05,-.256,.40,.55,.67,.59],
 front:[.165,-.185,.668,.25,.36,.743],
 easel:[.817,-.195,-.035,.92,.24,.5],
 arts:[.810,-.235,-.217,1.555,.339,.742],
 guitar:[.803,-.233,-.241,.96,.25,.329],
 cutaway:[.792,-.234,-.215,1.555,.10,.715],
 headboard:[-.568,-.191,-.63,.86,.265,.43],
 climbing:[-.28,0,-.63,.16,.18,.76],
 rug:[-.089,-.315,-.15,.78,.82,.784],
};
// Fixed camera, time and precipitation phase allow repeatable comparisons.
const [canvas,out,backdrop,base,fx]=Array.from({length:5},()=>createCanvas(1,1));
const renderer=software(canvas,rig.lighting,null),drawSky=outdoor(backdrop),skies=sky(base,fx);
const W=Number(process.env.WIDTH||1200),H=Math.round(W*.72);
if(!Number.isInteger(W)||W<320||W>1850)throw Error('Choose WIDTH from 320 to 1850.');
globalThis.innerWidth=W/2;globalThis.innerHeight=H/2;
const selected=names==='all'?Object.keys(views):names.split(',');
const report=[];
function inspect(name,time,weather){
 const pixels=canvas.getContext('2d').getImageData(0,0,W,H).data;
 let count=0,clipped=0,total=0,total2=0;
 for(let i=0;i<pixels.length;i+=4){
  if(pixels[i+3]<225)continue;
  const l=pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722;
  if(l>=253)clipped++;
  total+=l;total2+=l*l;count++;
 }
 const mean=total/count,sd=Math.sqrt(Math.max(0,total2/count-mean*mean));
 const failed=blackFrame(pixels,time==='Night')||count<W*H*.02||clipped>count*.22||!(sd>3);
 report.push({name,time,weather,pixels:count,brightness:+mean.toFixed(2),contrast:+sd.toFixed(2),clipped:+(clipped/count).toFixed(4),failed});
 if(failed)process.exitCode=1;
}
let version=1;
for(const preset of lighting.split(',')){
 if(!/^(Day|Sunset|Night)-(Clear|Cloudy|Rain|Snow)(-(on|off))?$/.test(preset))throw Error('Unknown preset '+preset);
 const [time,weather,mode]=preset.split('-'),lamp=mode?mode==='on':time!=='Day';
 const state={time,weather,lamp,bed:lamp,tent:lamp,laptop:lamp};
 const cols=Math.min(3,selected.length),sheet=createCanvas(cols*436,Math.ceil(selected.length/cols)*344);
 const key=sheet.getContext('2d');
 key.fillStyle='#f8f4ed';key.fillRect(0,0,sheet.width,sheet.height);key.fillStyle='#382c27';key.font='16px sans-serif';
 rig.sync(state);skies.draw(state);skies.tick(2500,true);
 for(const [index,name] of selected.entries()){
  const shot=Object.hasOwn(views,name)?views[name]:name.split(':').map(Number);
  if(shot.length!==6||!shot.every(Number.isFinite)||shot[5]<=0||name.includes('/'))throw Error('Unknown view '+name);
  const [x,y,z,az,el,width]=shot,height=width*H/W;
  const camera=new T.OrthographicCamera(-width/2,width/2,height/2,-height/2,.1,10);
  camera.position.set(Math.sin(az)*Math.cos(el)*4+x,Math.sin(el)*4+y,Math.cos(az)*Math.cos(el)*4+z);
  camera.lookAt(x,y,z);camera.updateMatrixWorld();
  drawSky(camera,state);renderer.render(scene,camera,version++);
  checkRoom(scene,room,null,canvas);inspect(name,time,weather);
  out.width=canvas.width;out.height=canvas.height;
  const ctx=out.getContext('2d');
  for(const layer of [base,backdrop,fx,canvas])ctx.drawImage(layer,0,0,out.width,out.height);
  const left=(index%cols)*436+8,top=Math.floor(index/cols)*344+8;
  key.drawImage(out,left,top,420,302);key.fillText(name+'   /   '+preset,left+4,top+326);
  const file=dir+'/'+name+'-'+preset+'.png';
  writeFileSync(file,out.toBuffer('image/png'));console.log(file,report.at(-1).failed?'Review required':'OK');
 }
 writeFileSync(dir+'/overview-'+preset+'.jpg',sheet.toBuffer('image/jpeg',91));
}
writeFileSync(dir+'/review.json',JSON.stringify(report,null,2)+'\n');
