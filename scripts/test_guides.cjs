// Node 20+ smoke checks, without a browser or media dependencies.
const assert=require('node:assert/strict');
const {existsSync}=require('node:fs');
const path=require('node:path');
global.window=global;
for (const name of ['library','stories','review','frames','diagrams']) require('../site/assets/'+name+'.js');
const unique=new Set();
const articles=new Set();
const bespoke=new Set(['bucket','window','tests']);
const rewinds=new Set();
const visibleText=svg=>Array.from(svg.matchAll(/<text [^>]*>([^<]+)<\/text>/g),m=>m[1])
  .join(' ').replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')
  .replace(/\s+/g,' ');
function validateTarget(scene,[row,target]) {
  const lines=scene.rows||scene.hook||scene.code;
  assert(Number.isInteger(row)&&row>=0&&row<lines.length);
  if(scene.rows){
    assert(row>0 && Number.isInteger(target) && target>=0 && target<lines[row].length);
  } else {
    assert(typeof target==='string' && target.trim() && lines[row].includes(target),target);
  }
}
for(const item of DD_LIBRARY){
  assert(existsSync(path.join(__dirname,'../site',item.url.replace(/\.html$/,'.qmd'))),item.url);
}
for (const story of DD_STORIES){
  assert(DD_LIBRARY.some(t=>t.id===story.id),story.id);
  assert(!unique.has(story.key));
  unique.add(story.key);
  assert(!articles.has(story.id),'Multiple stories linked to '+story.id);
  articles.add(story.id);
  assert.equal(story.style,'review');
  assert.match(story.source,/^https:\/\//);
  assert.equal(story.scenes.length,5);
  for(const scene of story.scenes.slice(1)){
    assert(scene.flow && scene.flow.length===2);
    assert(scene.code ? scene.code.length<=7 : scene.rows && scene.rows.length<=4);
  }
  let start=0;
  for(const [i,scene] of story.scenes.entries()){
    assert(scene.seconds>0&&scene.voice.length>0);
    assert(scene.pen?.trim());
    assert(scene.title.length<=2 && scene.note.length<=2);
    if(scene.rows && !bespoke.has(story.key)){
      assert(scene.rows[0].length>=2);
      assert(scene.rows.every(row=>row.length===scene.rows[0].length));
    }
    if(!bespoke.has(story.key)){
      if(!i)assert(scene.hook?.length && scene.hook.length<=3);
      validateTarget(scene,scene.focus);
      if(scene.compare){
        validateTarget(scene,scene.compare);
        assert(!scene.rows && scene.compare[0]!==scene.focus[0]);
      }
      if(scene.rewind){
        assert(scene.before?.length && scene.before.length<=2);
        const first=DD_frames.at(story,start+.3).svg;
        const erasing=DD_frames.at(story,start+1.52).svg;
        const after=DD_frames.at(story,start+scene.seconds-.2).svg;
        assert.match(first,/REWIND/);
        const previous=scene.before.join(' ').replace(/\s+/g,' ');
        assert(visibleText(first).includes(previous),previous);
        assert(!visibleText(erasing).includes(previous),previous);
        assert(!visibleText(after).includes(previous),previous);
        assert(visibleText(after).includes(scene.pen));
        assert.equal(DD_frames.at(story,start+.3).svg,first);
        rewinds.add(story.key);
      }
    }
    assert.equal(DD_frames.at(story,start).index,i);
    assert.equal(DD_frames.at(story,start+scene.seconds-1/30).index,i);
    const still=DD_frames.frame(story,i);
    assert.match(still,/width="1080" height="1350"/);
    assert.doesNotMatch(still,/NaN|undefined|Infinity/);
    assert.match(still,/CODE REVIEW/);
    assert.match(still,/Caveat/);
    assert.equal(still,DD_frames.frame(story,i,scene.seconds));
    for(let ms=0;ms<scene.seconds*1000;ms+=200){
      const {svg}=DD_frames.at(story,start+ms/1000);
      assert.match(svg,/width="1080" height="1920"/);
      assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
    }
    start+=scene.seconds;
  }
  assert.equal(DD_frames.duration(story),start);
  console.log(story.key,story.scenes.length,'slides,',start,'seconds');
}

assert.equal(articles.size,DD_LIBRARY.length,'Every published article needs a storyboard');
assert.deepEqual([...rewinds].sort(),['bindings','catalog','columns','context','tellr','timeout','timing','transform']);
for(const s of DD_STORIES) {
  const frameAt=t=>DD_frames.at(s,t).svg;
  const final=frameAt(DD_frames.duration(s));
  assert.match(final,/Fraunces/);
  assert.match(final,/Caveat/);
  assert.match(final,/#f8f5eb/);
  assert.doesNotMatch(final,/stroke-dasharray="0 /);
  const mid=frameAt(9.5);
  frameAt(1);
  assert.equal(frameAt(9.5),mid,'Seeking must reproduce the same frame');
  assert.notEqual(mid,frameAt(10.5));
  if(s.key==='window') {
    assert.match(frameAt(9),/REWIND/);
    assert.equal((frameAt(13).match(/PARTITION BY product/g)||[]).length,2);
    assert.equal((frameAt(18).match(/>w</g)||[]).length,3);
    assert.equal((final.match(/>£40</g)||[]).length,2);
  } else if(s.key==='bucket') {
    assert.equal((final.match(/>09:05</g)||[]).length,2);
    assert.match(final,/>09:20</);
  } else if(s.key==='tests') {
    assert.match(frameAt(16),/worldworldworld/);
    assert.match(final,/result.testsRun == 0/);
    assert.match(final,/not result.wasSuccessful/);
  }
}
