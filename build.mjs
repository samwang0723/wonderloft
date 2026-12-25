import {build} from 'esbuild';
import {copyFileSync as copy} from 'node:fs';
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:'dist/room.js',legalComments:'eof'});
for(const name of ['fredoka','nunito']){
 copy('node_modules/@fontsource-variable/'+name+'/files/'+name+'-latin-wght-normal.woff2','dist/'+name+'.woff2');
 copy('node_modules/@fontsource-variable/'+name+'/LICENSE','dist/'+name+'-license.txt');
}
copy('node_modules/three/LICENSE','dist/three-license.txt');
