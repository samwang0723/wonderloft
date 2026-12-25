// Create a static Pages commit directly from the committed dist tree.
// Leave the checked-out branch and working files alone. Avoid force pushes.
import {execFileSync} from 'node:child_process';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const local=process.argv.includes('--local');
if(!local){
 const remote=git('ls-remote','origin','refs/heads/gh-pages');
 if(remote)git('fetch','origin','refs/heads/gh-pages:refs/remotes/origin/gh-pages');
}
if(git('status','--porcelain','--','dist','src','build.mjs','package.json','package-lock.json')){
 throw Error('Commit the source and build output before publishing.');
}
const branch=local?'refs/heads/gh-pages':'refs/remotes/origin/gh-pages';
const parent=git('for-each-ref','--format=%(objectname)',branch);
const tree=git('rev-parse','HEAD:dist');
const files=git('ls-tree','--name-only',tree).split('\n');
if(!['index.html','room.js','art','.nojekyll'].every(name=>files.includes(name)))throw Error('The build is incomplete.');
if(parent&&git('rev-parse',parent+'^{tree}')===tree){
 console.log('Pages already matches '+git('rev-parse','--short','HEAD'));
}else{
 const message='Publish Wonderloft from '+git('rev-parse','--short=12','HEAD');
 const commit=git('commit-tree',tree,...(parent?['-p',parent]:[]),'-m',message);
 if(local)git('update-ref',branch,commit,parent||'');
 else git('push','origin',commit+':refs/heads/gh-pages');
 console.log('Pages commit '+commit);
}
