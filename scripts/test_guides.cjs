// Node 20+ smoke checks, without a browser or media dependencies.
const assert=require('node:assert/strict');
const {existsSync}=require('node:fs');
const path=require('node:path');
global.window=global;
for (const name of ['library','stories','frames','diagrams']) require('../site/assets/'+name+'.js');
const unique=new Set();
const articles=new Set();
for(const item of DD_LIBRARY){
  assert(existsSync(path.join(__dirname,'../site',item.url.replace(/\.html$/,'.qmd'))),item.url);
}
for (const story of DD_STORIES){
  assert(DD_LIBRARY.some(t=>t.id===story.id),story.id);
  assert(!unique.has(story.key));
  unique.add(story.key);
  assert(!articles.has(story.id),'Multiple stories linked to '+story.id);
  articles.add(story.id);
  assert.match(story.source,/^https:\/\//);
  assert.equal(story.scenes.length,5);
  for(const scene of story.scenes.slice(1)){
    assert(scene.flow && scene.flow.length===2);
    assert(scene.code ? scene.code.length<=7 : scene.rows && scene.rows.length<=4);
  }
  let start=0;
  for(const [i,scene] of story.scenes.entries()){
    assert(scene.seconds>0&&scene.voice.length>0);
    assert.equal(DD_frames.at(story,start).index,i);
    assert.equal(DD_frames.at(story,start+scene.seconds-1/30).index,i);
    const still=DD_frames.frame(story,i);
    assert.match(still,/width="1080" height="1350"/);
    assert.doesNotMatch(still,/NaN|undefined|Infinity/);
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
