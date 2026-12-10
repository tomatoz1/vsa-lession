import {access,readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
for(const f of ['index.html','style.css','app.mjs','engine.mjs','curriculum.mjs','illustrations.mjs'])await access(new URL('./dist/'+f,import.meta.url));
const html=await readFile(new URL('./dist/index.html',import.meta.url),'utf8');
if(!html.includes('lang="th"')||!html.includes('Noto+Sans+Thai'))throw Error('Thai locale/font missing');
for(const f of ['app.mjs','engine.mjs','curriculum.mjs','illustrations.mjs'])execFileSync(process.execPath,['--check',fileURLToPath(new URL('./dist/'+f,import.meta.url))]);
console.log('Static application ready in dist/ (no bundler required)');
