import {test} from 'node:test';
import assert from 'node:assert/strict';
import {patterns} from '../dist/curriculum.mjs';
import {illustrations,patternIllustration} from '../dist/illustrations.mjs';
test('all 18 patterns have a distinct accessible, explicitly synthetic OHLCV illustration',()=>{
 assert.equal(Object.keys(illustrations).length,18);
 const shapes=new Set();
 for(const p of patterns){
  const d=illustrations[p.id];assert.ok(d,p.name);assert.ok(d.note.length>10);assert.ok(d.signal>=0&&d.signal<d.bars.length);
  for(const [o,h,l,c,v] of d.bars){assert.ok(h>=Math.max(o,c));assert.ok(l<=Math.min(o,c));assert.ok(v>=0);}
  const svg=patternIllustration(p.id);assert.match(svg,/role="img"/);assert.ok(svg.includes(p.name));assert.match(svg,/ภาพอธิบายจำลอง/);assert.match(svg,/Volume/);
  assert.ok(!svg.includes('<script'));shapes.add(JSON.stringify(d.bars));
 }
 assert.equal(shapes.size,18);
});
test('failure/success diagrams identify response only after the test',()=>{
 for(const id of ['successful-test','failed-test']){const d=illustrations[id];assert.ok(d.test<d.signal);}
});
