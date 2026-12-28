#!/usr/bin/env node
// node scripts/render_guides.cjs output/guides [--video] [--pdf] [--only=rename]
const fs = require('node:fs');
const path = require('node:path');
const {spawn, execFileSync} = require('node:child_process');
const {once} = require('node:events');
const root=path.resolve(__dirname,'..');
global.window=global;
for (const moduleName of ['stories','diagrams','review','frames']) require(path.join(root,'site/assets',moduleName+'.js'));
const args=process.argv.slice(2);
const only=args.find(x=>x.startsWith('--only='))?.slice(7);
const dest=path.resolve(args.find(a=>!a.startsWith('--'))||path.join(root,'output/guides'));
const fps=30;
const pad = n=>String(n).padStart(2,'0');
function clock(ms,subs=true){
  const s=Math.floor(ms/1000);
  return (subs?'00:':'')+pad(Math.floor(s/60))+':'+pad(s%60)+(subs?','+String(ms%1000).padStart(3,'0'):'');
}
function script(s,dir) {
  let cursor=0, script='# '+s.name+'\n\n'+DD_frames.duration(s)+' seconds · 30 fps · silent master\n\n';
  let plain='', captions=[], cues=[];
  for(const scene of s.scenes) {
    const end=cursor+scene.seconds*1000;
    script+='## '+clock(cursor,false)+' – '+clock(end,false)+'  '+scene.title.join(' ')+'\n\n'+scene.voice+'\n\n';
    plain+=scene.voice+'\n\n';
    cues.push({startMs:cursor,endMs:end,text:scene.voice});
    let lines=[''];
    for(const word of scene.voice.split(' ')){
      if(lines.at(-1).length+word.length>=38)lines.push('');
      lines[lines.length-1]=(lines.at(-1)+' '+word).trim();
    }
    let start=cursor+220;
    for(let i=0;i<lines.length;i+=2) {
      const finish=cursor+220+Math.round((end-cursor-480)*Math.min(i+2,lines.length)/lines.length);
      captions.push([captions.length+1,clock(start)+' --> '+clock(finish),...lines.slice(i,i+2)].join('\n'));
      start=finish;
    }
    cursor=end;
  }
  fs.writeFileSync(dir+'/Voiceover.md',script+'[Technical reference]('+s.source+')\n');
  fs.writeFileSync(dir+'/Narration.txt',plain.trim()+'\n');
  fs.writeFileSync(dir+'/Cues.json', JSON.stringify(cues,null,2)+'\n');
  fs.writeFileSync(dir+'/'+s.key+'.srt',captions.join('\n\n')+'\n');
}
async function renderVideo(s,dir) {
  const sharp=require('sharp');
  const proc=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',String(fps),'-i','-','-an','-c:v','libx264','-threads','3','-pix_fmt','yuv420p','-preset','veryfast','-crf','16','-movflags','+faststart',dir+'/'+s.key+'.mp4'],{stdio:['pipe','ignore','inherit']});
  const done=once(proc,'close');
  const total=DD_frames.duration(s)*fps;
  for(let f=0;f<total;f++) {
    const {svg}=DD_frames.at(s,f/fps);
    const bytes=await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer();
    if(bytes.length!==1080*1920*3) throw new Error('Unexpected frame size');
    if(!proc.stdin.write(bytes)) await once(proc.stdin,'drain');
  }
  proc.stdin.end();
  if((await done)[0]!==0) throw new Error('FFmpeg failed');
}

(async()=>{
  if (only && !DD_STORIES.some(x=>x.key===only)) throw new Error('Unknown guide '+only);
  for (const s of DD_STORIES) {
    if (only && only!==s.key) continue;
    const dir=path.join(dest,s.key);
    fs.mkdirSync(dir+'/slides',{recursive:true});
    script(s,dir);
    const pages=[];
    s.scenes.forEach((_,i)=>{
      const name=dir+'/slides/'+pad(i+1);
      const svg=DD_frames.frame(s,i);
      fs.writeFileSync(name+'.svg',svg);
      if(args.includes('--pdf')) {
        execFileSync('inkscape',[name+'.svg','--export-type=pdf','--export-filename='+name+'.pdf'],{stdio:'pipe'});
        pages.push(name+'.pdf');
      }
    });
    if(pages.length) {
      const out=dir+'/'+s.key+'.pdf';
      if(fs.existsSync(out))fs.unlinkSync(out);
      execFileSync('pdfunite',[...pages,out]);
      for(const page of pages) fs.unlinkSync(page);
    }
    if(args.includes('--video'))await renderVideo(s,dir);
    console.log('Rendered',s.key);
  }
})().catch(error=>{console.error(error);process.exit(1);});
