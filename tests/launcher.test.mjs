import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
test('local launcher can identify the app and a duplicate server fails cleanly',async()=>{
 const child=spawn(process.execPath,['server.mjs'],{cwd:new URL('..',import.meta.url),windowsHide:true});
 try {
  let health;
  for(let i=0;i<40;i++){try{health=await fetch('http://127.0.0.1:4173/health').then(r=>r.json());break;}catch{await delay(100);}}
  assert.deepEqual(health,{app:'vsa-training-lab'});
  const duplicate=spawn(process.execPath,['server.mjs'],{cwd:new URL('..',import.meta.url),windowsHide:true});
  let stderr='';duplicate.stderr.on('data',data=>stderr+=data);
  const exit=await new Promise(resolve=>duplicate.on('exit',resolve));
  assert.equal(exit,1);assert.match(stderr,/4173.*already in use/);assert.ok(!stderr.includes('node:events'));
 } finally {child.kill();}
});
