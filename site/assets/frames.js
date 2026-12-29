// Stateless SVG renderer. The same coordinates are used in Quarto and Remotion.
(() => {
  const ink='#191B23', red='#df2029', grey='#545f71', paper='#faf9f6';
  const fit = n=>Math.min(1, Math.max(0,n));
  const ease = t=>1-(1-fit(t))**3;
  const safe = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const num = n=>String(n).padStart(2,'0');
  const text = (x,y,str,size,col=ink,bold=false,mono=false,anchor='start',spacing=0)=>
    '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+col+'" font-weight="'+(bold?700:400)+'" font-family="'+(mono?'DM Mono, monospace':'Inter, sans-serif')+'" text-anchor="'+anchor+'" letter-spacing="'+spacing+'">'+safe(str)+'</text>';
  const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const group=(x,y,body,a=1)=>'<g transform="translate('+x+' '+y+')" opacity="'+fit(a)+'">'+body+'</g>';
  const mark='<g transform="translate(75 62) scale(1.32)"><path fill="#e3242b" d="M24 1 47 9.2v5.3L24 23 1 14.5V9.2zM1 19l23 8.5L47 19v6L24 33.5 1 25zm0 10.5L24 38l23-8.5v6L24 44 1 35.5z"/><path fill="#b80f22" d="m24 17 23-7.8v5.3L24 23zm0 10.5L47 19v6L24 33.5zM24 38l23-8.5v6L24 44z"/><path fill="#ff4a46" d="M24 1 47 9.2 24 17 1 9.2z"/></g>';

  function syntax(line,x,y,size) {
    let content='', offset=0;
    // Position tokens by character index to preserve indentation in SVG and PDF.
    for (const tok of line.split(/("[^"]*"|\b(?:SELECT|SUM|AVG|AS|FROM|WINDOW|BY|PARTITION|OVER|HISTORY|DESCRIBE|print)\b|\b(?:withColumnsRenamed|option|userMetadata|w|saveAsTable)\b| +)/g)) {
      if (tok.trim()) {
        const col=tok.startsWith('"')?'#b7e5d7':/^([A-Z]{2,}|print|w|withColumnsRenamed|option|saveAsTable)$/.test(tok)?'#ff8882':'#faf9f6';
        content+=text(x+offset*size*.6,y,tok,size,col,false,true);
      }
      offset+=tok.length;
    }
    return content;
  }
  function codePanel(scene,sec) {
    const n=scene.code.length, fs=Math.min(43,Math.floor(810/(.60*Math.max(...scene.code.map(x=>x.length)))));
    const h=Math.max(258,148+n*56);
    let body=box(0,-h/2,928,h,ink,20)+box(34,-h/2+50,14,14,'#ff5c56',7)
      + text(67,-h/2+68,scene.label.toUpperCase(),27,'#d2d7df',false,true,'start',1.3)
      +box(34,-h/2+94,860,1,'#535b69');
    const timePerLine=Math.min(1.8,4.6/n);
    scene.code.forEach((line,i)=>{
      const t=fit((sec-.45-timePerLine*i)/(timePerLine*.65));
      const y=-h/2+157+i*56;
      const typed=Math.ceil(t*line.length);
      body+=text(32,y,num(i+1),24,'#9199a6',false,true)
        +syntax(line.slice(0,typed),90,y,fs);
      if(t>0 && t<1) body+=box(92+typed*.6*fs,y-fs*.8,3,fs,'#ff817d');
    });
    return group(76,22*(1-ease(sec*2)),body,ease(sec*3));
  }
  function tablePanel(story,scene,sec,last) {
    const widths={2:[35,544],3:[25,288,563],4:[29,322,563,770]};
    const n=scene.rows[0].length;
    const cols=widths[n];
    let body=text(0,-192,scene.label.toUpperCase(),27,grey,false,true,'start',1.5)+box(0,-155,928,372,'#ffffff',16);
    scene.rows.forEach((row,i)=>{
      let p=i===0?1:ease((sec-.35-(i-1)*1.24)*1.8);
      const y=i*93-155;
      const active=story.key==='history'?i===1:story.key==='window'?i===1||i===2:true;
      const focus=active?ease((sec-3.9)*1.15):0;
      let line=box(0,y,928,92,i===0?ink:'#fff');
      if (i>0) {
        line+=group(0,0,box(0,y,928,92,'#ffe8e3')+box(0,y,7,92,red),focus);
        line+=box(0,y+91,928,2,'#d5d9df');
      }
      row.forEach((v,k)=>{
        const delayed=last&&story.key==='window'&&i&&k>=2?ease((sec-3.4-(k-2)*1.1-.12*i)*2):1;
        line+=group(0,(1-delayed)*20,text(cols[k],y+60,v,Math.min(i===0?32:37,Math.floor(((cols[k+1]||928)-cols[k]-15)/(.6*Math.max(1,String(v).length)))),i===0?'#fff':active&&last&&k===(n===2?0:n-1)?'#c41d24':ink,false,true),delayed);
      });
      body+=group((1-p)*45,0,line,p);
    });
    return group(76,0,body);
  }

  function drawFlow(scene,sec) {
    const [from,to]=scene.flow;
    const t=ease((sec-3.1)*1.2), run=fit((sec-3.85)/1.15), show=ease((sec-4.88)*1.72);
    let body=group(0,14*(1-t),text(90,0,from,35,ink,false,true),t)
      +group(0,0,box(420,-15,205,3,'#c4c9d2'),t)
      +box(420,-15,205*run,3,red);
    if(run>0)body+='<path d="M-13 -13 0 0 -13 13" transform="translate('+(420+205*run)+' -14)" fill="none" stroke="'+red+'" stroke-width="5"/>';
    body+=group(0,14*(1-show),text(980,0,to,35,'#c71e26',false,true,'end'),show);
    return group(0,1370,body);
  }

  function frame(story, index, seconds=100, vertical=false) {
    if(story.style==="review" && window.DD_review) return window.DD_review(story,index,seconds,vertical);
    const h=vertical?1920:1350,s=story.scenes[index],last=index===story.scenes.length-1;
    const y=vertical?164:0;
    const b=ease(seconds*2.2), start=index===0;
    let out=box(0,0,1080,h,paper);
    let header=mark+text(156,106,'Daily Databricks',41,ink,true,false,'start',-2)
      +text(1004,102,story.tag.toUpperCase(),28,grey,false,true,'end',1.2)
      +box(76,162,928,2,'#cdd0d5');
    out+=group(0,vertical?76:0,header);
    let lead=box(76,212,33,6,red)+text(129,225,start?s.label.toUpperCase():last?'RESULT':'STEP '+num(index),30,red,false,true,'start',1.4);
    s.title.forEach((line,i)=>{
      lead+=text(70,345+104*i,line,102,i===1&&start?red:ink,true,false,'start',-5.4);
    });
    out+=group(0,y+(1-b)*30,lead,.25+.75*b);
    const mid=vertical?967:750;
    if(start) {
      let progress=ease((seconds-.1)/2.75);
      if(seconds<10 && seconds>2.85) progress-=.07*Math.sin((seconds-2.85)*Math.PI/3.15)**2;
      const w=vertical?1100:924;
      let pic=window.DD_diagram(story.key,progress).replace('<svg ','<svg width="'+w+'" height="'+w*412/600+'" ');
      out+=group(540-w/2,mid-w*412/1200+12,pic);
    } else {
      out+=group(0,mid, s.code?codePanel(s,seconds):tablePanel(story,s,seconds,last));
    }
    if(vertical && s.flow) out+=drawFlow(s,seconds);
    const caption=s.note.map((line,i)=>text(76,0+i*53,line,42,ink,false,false,'start',-1.25)).join('');
    const fade=ease((seconds-.65)*1.5);
    out+=group(0,(vertical?1490:1099)+22*(1-fade),caption,fade);
    const bottom=vertical?1670:1258;
    out+=text(76,bottom,'dailydatabricks.tips',31,grey,false,true)
      +text(1004,bottom,num(index+1)+' / '+num(story.scenes.length),30,ink,false,true,'end');
    const step=938/story.scenes.length;
    for(let j=0;j<story.scenes.length;j++){
      out+=box(76+step*j,bottom-68,step-10,6,'#dadce0');
      const filled=j<index?1:j===index?(vertical?fit(seconds/s.seconds):1):0;
      out+=box(76+step*j,bottom-68,(step-10)*filled,6,red);
    }
    if(vertical&&!last) out+=box(0,0,1080,1920*ease((seconds-s.seconds+.24)/.24),red);
    if(vertical&&!start) out+=box(0,1920*ease(seconds/.24),1080,1920*(1-ease(seconds/.24)),red);
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+safe(s.title.join(' '))+'" width="1080" height="'+h+'" viewBox="0 0 1080 '+h+'">'+out+'</svg>';
  }
  function at(story,time){
    for (let i=0;i<story.scenes.length;i++) {
      if (time<story.scenes[i].seconds || i===story.scenes.length-1)
        return {index:i,svg:frame(story,i,time,true)};
      time-=story.scenes[i].seconds;
    }
  }
  window.DD_frames={frame,at,duration:s=>s.scenes.reduce((a,b)=>a+b.seconds,0)};
})();
