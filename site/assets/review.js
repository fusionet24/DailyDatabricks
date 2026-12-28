// Red-pen guides. All positions are derived from the scene clock, including the rewind.
// Artwork is shared by the Quarto reader, vertical shorts and 4:5 swipe decks.
(() => {
  const paper='#f8f5eb',ink='#192129',pen='#d7292c',wash='#f8db77',blue='#22468e',grey='#555c61';
  const sans='Inter',mono='DM Mono',display='Fraunces',hand='Caveat';
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const clamp=p=>Math.max(0,Math.min(1,p));
  const ramp=(s,t,d=.55)=>clamp((s-t)/d);
  const ease=(s,t,d=.55)=>{let p=ramp(s,t,d);return p*p*(3-2*p)};
  const mix=(a,b,p)=>a+(b-a)*p;
  const pad=i=>String(i).padStart(2,'0');
  const box=(x,y,w,h,f=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
  const group=(body,attr)=>'<g '+attr+'>'+body+'</g>';
  const move=(body,x,y,a=1)=>a<=0?'':group(body,'transform="translate('+x+' '+y+')" opacity="'+clamp(a)+'"');
  const str=(x,y,s,z,font=mono,col=ink,anchor='start',gap=0,weight=(font===mono?400:700))=>
    '<text '+(font===mono?'textLength="'+(String(s).length*z*.6)+'" lengthAdjust="spacingAndGlyphs" ':'')+'text-rendering="geometricPrecision" xml:space="preserve" x="'+x+'" y="'+y+'" font-family="'+font+', '+(font===mono?'monospace':font===display?'serif':'sans-serif')+'" font-size="'+z+'" fill="'+col+'" font-weight="'+weight+'" text-anchor="'+anchor+'" letter-spacing="'+gap+'">'+esc(s)+'</text>';
  const draw=(d,p,w=6,col=pen,len=1800)=>p<=0?'':'<path d="'+d+'" stroke="'+col+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'" fill="none"'+(p>=1?'':' stroke-dasharray="'+(p*len)+' 4000"')+'/>';
  function circle(x,y,rx,ry,p){
    const body=draw('M'+(-rx*.5)+' '+(-ry*.89)+' C'+(-rx*1.2)+' '+(-ry*.7)+' '+(-rx*1.18)+' '+ry+' 0 '+ry+
      ' C'+(rx*1.35)+' '+(ry*1.03)+' '+(rx*1.27)+' '+(-ry)+' 7 '+(-ry)+
      ' Q'+(-rx*.54)+' '+(-ry*1.07)+' '+(-rx*.84)+' '+(-ry*.51),p,5.8,pen,3.65*(rx+ry));
    return group(body,'transform="translate('+x+' '+y+') rotate(-4)"');
  }
  const underline=(x,y,w,p)=>move(draw('M0 0 Q'+w*.38+' -8 '+w+' -4 Q'+w*.64+' 0 '+w*.36+' 7',p,5,pen,w*1.7),x,y);
  const bracket=(x,y,h,p)=>move(draw('M0 0 C42 -5 7 '+h*.48+' 53 '+h*.5+' C5 '+h*.52+' 45 '+h+' 0 '+h,p,6,pen,h*1.47),x,y);
  const logo='<path transform="translate(56 0) scale(1.11)" fill="#e3242b" d="M24 1 47 9.2v5.3L24 23 1 14.5V9.2zM1 19l23 8.5L47 19v6L24 33.5 1 25zm0 10.5L24 38l23-8.5v6L24 44 1 35.5z"/><path transform="translate(56 0) scale(1.11)" fill="#b80f22" d="M24 17 47 9.2v5.3L24 23zm0 10.5L47 19v6L24 33.5zM24 38l23-8.5v6L24 44z"/><path transform="translate(56 0) scale(1.11)" fill="#ff4a46" d="M24 1 47 9.2 24 17 1 9.2z"/>';
  const rewind='<path d="M0 24 38 0V48ZM38 24 76 0V48Z" fill="'+pen+'"/>';
  // Widths at one em make the type fit deterministically in Node and the browser.
  const measure=(s,font,spacing=0)=>Array.from(s).reduce((n,c)=>n+(widths[font]?.[c]||.61)+spacing,0);
  function note(scene,t,key){
    const label=scene.pen;
    const fs=Math.min(76,818/measure(label,hand)), w=measure(label,hand)*fs;
    const a=ramp(t,scene.seconds*.57,1.02);
    if(!a)return '';
    let txt=group(str(0,0,label,fs,hand,pen),'transform="rotate(-3)"');
    const id='ink-'+key;
    if(a<1)txt='<defs><clipPath id="'+id+'">'+box(-10,-130,(w+42)*a,180)+'</clipPath></defs>'+group(txt,'clip-path="url(#'+id+')"');
    return move(txt,(964-w)/2,711);
  }
  // A single uneven marker stroke follows the expression under review.
  function marker(x,y,w,h,p=1){
    if(p<=0)return '';
    return move('<path fill="'+wash+'" d="M0 2 L'+(w*p)+' -2 l4 '+(h-2)+' L4 '+h+' Z"/>',x,y);
  }
  function tableHead(labels,cols){
    return labels.map((s,i)=>str(cols[i],167,s,39,mono,grey,i?'end':'start')).join('')+box(52,190,858,2,'#b6b4aa')
  }
  function saleRows(story,i,t){
    const grouped=i===1||i===2;
    const squeeze=i===1?ease(t,.28,.93):i===2?1-ease(t,.26,.85):0;
    const reveal=i===4?ease(t,0,.47):squeeze;
    const cols=[64,442,690,878],yy=[299+72*squeeze,443-72*squeeze,587-72*squeeze];
    const source=story.scenes[0].rows.slice(1),end=story.scenes[4].rows;
    let out=tableHead(['Product'],cols)+move(str(cols[1],167,'Sale',39,mono,grey,'end'),0,0,1-squeeze);
    [2,3].forEach(k=>{out+=move(str(cols[k],167,end[0][k],39,mono,grey,'end'),0,0,reveal)});
    [2,1,0].forEach(j=>{
      const y=yy[j],a=j===1?1-ease(squeeze,.16,.55):1;
      const marked=j<2&&(i===2||i===4);
      let row=box(52,-90,858,120,paper)+(marked?marker(57,-54,109,61,ease(t,.45+j*.15,.54)):'')+box(52,39,858,2,'#d8d6cb');
      row+=str(64,0,source[j][0],60,sans,ink,'start',-2.4);
      row+=move(str(cols[1],0,'£'+source[j][1],64,mono,ink,'end'),0,0,1-ease(squeeze,.0,.5));
      if(grouped||i===4)for(let k=2;k<=3;k++){
        const fill=i===4?ease(t,.28+(k-2)*.52+j*.13,.5):ease(squeeze,.71,.28);
        if(j!==1||i===4)row+=move(str(cols[k],0,'£'+end[j+1][k],62,mono,j<2?blue:ink,'end'),0,28*(1-fill),fill);
      }
      out+=move(row,0,y,a)
    });
    if(i===0||i===4){
      out+=circle(387,276,76,53,ramp(t,i===0?.45:1.35,.69));
      if(i===0)out+=draw('M522 617 Q650 400 477 295 L513 301 M477 295 L493 329',ramp(t,1.19,.78),5,pen,480);
      else out+=underline(562,316,313,ramp(t,1.67,.55));
    }
    if(i===1)out+=circle(631,346,87,56,ramp(t,1.33,.66));
    if(i===2)out+=bracket(495,234,222,ramp(t,1.16,.7));
    return out;
  }
  function buckets(story,i,t){
    const rows=story.scenes[i].rows, cols=[69,856],n=rows.length-1;
    let out=tableHead(rows[0],cols);
    rows.slice(1).forEach((r,j)=>{
      const y=(n===2?330:298)+(n===2?182:142)*j;
      const hi=(i===4&&j<2)||(i===1&&j===1);
      const show= i===4?ease(t,.2+.2*j,.63):ease(t,.06+.22*j,.46);
      if(hi)out+=marker(640,y-57,222,65,show);
      out+=box(52,y+35,856,2,'#d8d6cb')+str(69,y,r[0],67,mono);
      out+=move(str(856,y,r[1],67,mono,hi?blue:ink,'end'),0,-22*(1-show),show);
    });
    if(i===0)out+=bracket(433,267,255,ramp(t,.85,.8));
    if(i===1)out+=circle(231,415,191,63,ramp(t,1.28,.72));
    if(i===4)out+=bracket(531,226,231,ramp(t,1.26,.61));
    return out;
  }
  // The two timestamps never move. The origin slides five minutes along the scale.
  function grid(t){
    const shift=ease(t,.59,1.77),x=77+135*shift;
    const xx=77+405;
    let out=str(54,196,'09:14:59',53)+str(909,196,'09:15:00',53,mono,ink,'end');
    out+=draw('M302 209 L'+(xx-6)+' 288 V366 M682 209 L'+(xx+6)+' 288 V366',1,4,ink);
    out+=box(77,351,810,12,ink)+box(x,351,405,12,blue);
    for(let j=0;j<=30;j++)out+=box(76+j*27,364,3,j%5?14:35,ink);
    out+=box(x,322,7,82,pen)+box(x+402,322,7,82,pen);
    const min=Math.round(5*shift);
    out+=str(Math.max(93,x+2),470,'09:'+pad(min),48,mono,blue,'middle')+str(x+405,470,'09:'+pad(min+15),48,mono,blue,'middle');
    out+=move(draw('M0 0 V27 H405 V0',1,4),x,508);
    out+=move('<circle cx="0" cy="0" r="10" fill="'+ink+'"/>',xx-6,302);
    out+=move('<circle cx="0" cy="0" r="10" fill="'+ink+'"/>',xx+6,302);
    return out;
  }
  function runOrder(t){
    let out='';
    const labels=['Define the test class','Build a fresh suite','Run the suite'];
    const p=ease(t,.63,1.14);
    const y=[mix(556,247,p),mix(247,401,p),mix(401,556,p)];
    [1,2,0].forEach(j=>{
      const s=labels[j];
      let row=box(50,-90,861,129,paper)+box(50,39,861,2,'#d8d6cb')+(j===0?marker(185,-48,523,58,ease(t,1.19,.66)):'');
      row+=str(80,0,pad(j+1),49,mono,j===0?blue:grey)+str(193,0,s,54,sans,ink,'start',-2);
      out+=move(row,0,y[j],j?1-.89*Math.sin(p*Math.PI):1)
    });
    return out+circle(110,226,57,57,ramp(t,1.92,.69));
  }
  function code(scene,key,i,t){
    const lines=scene.code,n=lines.length;
    const z=Math.min(58,849/(.6*Math.max(...lines.map(line=>line.length))));
    const x=55,y=n===7?179:201,dy=n===7?68:97;
    const at=(j,start,len,p,style='line')=>{
      const xx=x+start*z*.6,yy=y+dy*j,w=len*z*.6;
      if(style==='loop')return circle(xx+w/2,yy-.32*z,w*.5+17,z*.57+12,p);
      if(style==='wash')return marker(xx-5,yy-.9*z,w+8,z*1.08,p);
      return underline(xx,yy+14,w,p);
    };
    let out='';
    for(let j=0;j<n;j++)out+=box(44,y+j*dy+21,878,1.55,'#d8d6cb');
    // Start with the two inline clauses. Leave the definition in place as the calls fold up.
    if(key==='window'&&t<2.75) {
      const p=ease(t,1.66,.88);
      const original=[lines[0],'  SUM(amount) OVER','    (PARTITION BY product),','  AVG(amount) OVER','    (PARTITION BY product)','FROM sales;'];
      let begin=original.map((v,j)=>{
        const indent=v.length-v.trimStart().length;
        const a=(j===2||j===4)?1-ease(t,1.60,.32):1;
        const target=[0,1,2,2,4,3][j];
        let token=str(x+indent*z*.6,y+dy*mix(j,target,p),j===5&&p>.4?'FROM sales':v.trimStart(),z);
        if((j===1||j===3)&&t>2.3) token+=move(str(x+z*.6*18,y+dy*target,lines[target].slice(18),z),0,0,ease(t,2.3,.4));
        if(j===2||j===4){
          const start=j===2?.13:.63;
          token=at(j,4,22,ease(t,start,.39),'wash')+token+at(j,4,22,ramp(t,start+.26,.50));
        }
        return move(token,0,0,a);
      }).join('');
      return out+begin+move(str(484,655,'Why write it twice?',74,hand,pen,'middle'),0,0,ease(t,.75,.42)-ease(t,1.65,.39));
    }
    if(key==='window')t-=2.75;
    const win=key==='window',bucket=key==='bucket';
    if(win)out+=at(5,2,20,ease(t,.4,.53),'wash');
    if(bucket)out+=at(4,16,8,ease(t,1.04,.55),'wash');
    if(key==='tests'&&i===4)out+=at(0,3,20,ease(t,.21,.46),'wash')+at(4,3,26,ease(t,1.83,.46),'wash');
    lines.forEach((v,j)=>{
      let start=-1;
      if(key==='tests'&&i<=1&&j===n-1)start=.88;
      if(key==='tests'&&i===3&&j===4)start=1.8;
      if(bucket&&j>=3&&j<=4)start=.77;
      if(win&&j>=4)start=0;
      const show=ease(t,start,.39);
      const indent=v.length-v.trimStart().length;
      const color=v.startsWith('#')?grey:((key==='tests'&&(v==='0'||v.startsWith('"'))||bucket&&(j===3||j===4))?blue:ink);
      if(!v.trim())return;
      let text=str(x+indent*z*.6,y+j*dy,v.trimStart(),z,mono,color);
      if(win && [1,2,4].includes(j)){
        const w=v.indexOf('w'),step=z*.6;
        text=str(x+indent*step,y+j*dy,v.slice(indent,w).trimEnd(),z)+str(x+w*step,y+j*dy,'w',z,mono,blue)+str(x+(w+2)*step,y+j*dy,v.slice(w+1).trimStart(),z);
      }
      out+=move(text,0,14*(1-show),show);
    });
    if(win){
      out+=at(4,7,1,ramp(t,.91,.52),'loop');
      [1,2].forEach(j=>out+=at(j,19,1,ramp(t,1.12+j*.47,.47),'loop'));
      out+=at(5,2,20,ramp(t,2.39,.66));
    } else if(bucket){
      out+=at(4,16,8,ramp(t,1.28,.63),'loop');
      out+=draw('M616 619 Q809 606 789 491 L771 524 M789 491 L810 517',ramp(t,1.91,.49),5,pen,322);
    } else if(i===0)out+=at(3,0,4,ramp(t,1.41,.53),'loop');
    else if(i===1)out+=at(4,0,1,ramp(t,1.37,.6),'loop')+at(3,7,8,ramp(t,.43,.64));
    else if(i===3)out+=at(0,9,10,ramp(t,.26,.69))+at(4,1,15,ramp(t,2.29,.75));
    else if(i===4)out+=at(0,3,20,ramp(t,.67,.57))+at(4,3,26,ramp(t,2.42,.59));
    return out;
  }
  // Pin the pen stroke to an actual substring or table cell, even when the
  // same value appears elsewhere. Short tokens get a loop, long ones a line.
  function mark(x,y,w,z,p) {
    return w<=z*5.5 ? circle(x+w/2,y-.34*z,w/2+14,z*.59+5,p) : underline(x,y+z*.32,w,p);
  }
  function excerpt(lines,focus,t,compare){
    const n=lines.length, step=Math.min(142,480/n);
    const z=Math.min(74,step*.64,828/(.6*Math.max(...lines.map(line=>line.length))));
    const unit=z*.6,x=67,y=362-step*(n-1)/2+z*.34;
    let out='';
    lines.forEach((line,j)=>{
      const baseline=y+j*step;
      out+=box(50,baseline+step*.29,864,1.6,'#d8d6cb');
      // Indents and columns retain the same positions in SVG and PDF.
      const color=/^\s*(#|--)/.test(line)?grey:ink;
      let text='';
      for(const part of line.matchAll(/\S+(?: \S+)*/g)){
        text+=str(x+part.index*unit,baseline,part[0],z,mono,color);
      }
      if(!focus) {
        out+=text;
        return;
      }
      const reveal=ease(t,.1*j,.37);
      const target=j===focus[0]?focus:compare&&j===compare[0]?compare:null;
      const left=target?x+line.indexOf(target[1])*unit:0;
      const width=target?target[1].length*unit:0;
      if(target)out+=marker(left-5,baseline-z*.87,width+9,z*1.05,ease(t,target===compare?.58:1.05,.68));
      out+=move(text,0,(1-reveal)*13,reveal);
      if(target)out+=mark(left,baseline,width,z,ramp(t,target===compare?1.1:1.84,.74));
    });
    return out;
  }
  function resultTable(rows,focus,t){
    const widths=rows[0].map((_,c)=>Math.max(...rows.map(row=>row[c].length)));
    const cols=widths.length, chars=widths.reduce((a,b)=>a+b);
    const z=Math.min(66,(822-60*(cols-1))/(chars*.6));
    const gap=(822-chars*z*.6)/(cols-1);
    const step=422/(rows.length-1);
    let x=71,out=box(51,190,862,2,'#b6b4aa');
    for(let r=1;r<rows.length;r++)out+=box(51,190+r*step,862,2,'#d8d6cb');
    widths.forEach((width,c)=>{
      const cellWidth=width*z*.6;
      rows.forEach((row,r)=>{
        const value=row[c],size=r?z:Math.min(39,z),w=size*.6*value.length;
        const y=r?190+step*(r-.5)+z*.34:165;
        const xx=c===cols-1?x+cellWidth-w:x;
        const selected=r===focus[0]&&c===focus[1];
        const show=r?ease(t,.12*r+.14*c,.45):1;
        if(selected)out+=marker(xx-6,y-z*.89,w+10,z*1.08,ease(t,1.03,.74));
        out+=move(str(xx,y,value,size,mono,!r?grey:selected?blue:ink),0,(1-show)*18,show);
        if(selected)out+=mark(xx,y,w,z,ramp(t,1.87,.76));
      });
      x+=cellWidth+gap;
    });
    return out;
  }
  function reviewScene(scene,t){
    // Unwrite the previous example from the bottom right, then replay
    // the correction. Seeking is independent of the preceding frame.
    if(scene.rewind){
      const length=scene.before.join('').length;
      let keep=Math.ceil(length*(1-ease(t,1,.72)));
      if(keep){
        const lines=scene.before.map(line=>{
          const visible=line.slice(0,Math.max(0,keep));
          keep-=line.length;
          return visible.padEnd(line.length);
        });
        return excerpt(lines,null,t);
      }
      t-=1.72;
    }
    return scene.rows ? resultTable(scene.rows,scene.focus,t) :
      excerpt(scene.hook||scene.code,scene.focus,t,scene.compare);
  }
  function frame(story,i,sec=100,vertical=false){
    const s=story.scenes[i],key=story.key,t=Math.min(s.seconds,sec);
    const h=vertical?1920:1350,rew=!!s.rewind||(key==='window'&&i===2);
    const heading=vertical?s.title:[s.title.join(' ')];
    const titleSize=Math.min(vertical?134:101,...heading.map(v=>955/measure(v,display,-.044)));
    let art=box(0,0,1080,h,paper);
    const brand=logo+str(125,40,'Daily Databricks',39,sans,ink,'start',-1.8)
      +str(1018,39,pad(i+1)+'   CODE REVIEW',29,mono,ink,'end',.7);
    art+=move(brand,0,vertical?75:40)+box(59,vertical?167:122,962,2.4);
    const base=vertical?445:273;
    heading.forEach((line,j)=>{
      const p=ease(t,.09*j,.31);
      const y=base-(heading.length-j-1)*titleSize*.99;
      art+=move(str(52,y,line,titleSize,display,ink,'start',-titleSize*.044),0,8*(1-p),.72+.28*p);
      if(j===heading.length-1 && (i===0 || i===1)){
        const word=line.split(' ').pop();
        const end=measure(line,display,-.044)*titleSize;
        const width=measure(word,display,-.044)*titleSize;
        const x=52+end-width;
        const drop=/[gjpqy]/.test(word) ? .255 : .15;
        art+=underline(x,y+drop*titleSize,width*.98,ramp(t,.19,.56));
      }
    });
    const label=rew?'REWIND':s.label;
    let content=str(rew?150:52,74,label,34,mono,rew?pen:grey);
    if(rew)content+=move(rewind,51,31);
    const tag=s.rewind || (s.label.toLowerCase().includes(story.tag.toLowerCase())?'':story.tag);
    if(tag)content+=str(910,74,tag,31,mono,grey,'end');
    content+=box(51,104,860,2.3,'#b6b4aa');
    if(s.focus)content+=reviewScene(s,t);
    else if(s.code)content+=code(s,key,i,t);
    else if(key==='window')content+=saleRows(story,i,t);
    else if(key==='bucket')content+=i===2?grid(t):buckets(story,i,t);
    else content+=runOrder(t);
    content+=note(s,t,key+i);
    // Keep the writing area on the page, without an inset panel.
    const zoom=vertical?1.103:1.055;
    art+=move(group(content,'transform="scale('+zoom+')"'),540-482*zoom,vertical?528:311);
    const bottom=vertical?1514:1182;
    const bodySize=Math.min(vertical?57:49,...s.note.map(v=>955/measure(v,sans,-.034)));
    s.note.forEach((v,j)=>{
      const p=ease(t,(s.rewind?1.94:key==='window'&&i===3?2.58:.4)+j*.13,.36);
      art+=move(str(60,bottom+j*(vertical?76:63),v,bodySize,sans,ink,'start',-bodySize*.034,(!j && i===4)?700:400),0,(1-p)*12,p);
    });
    if(vertical){
      const progress=(i+t/s.seconds)/story.scenes.length;
      art+=box(59,1749,962,3,'#d8d6cb')+box(59,1749,962*progress,3,grey);
      art+=str(59,1820,'dailydatabricks.tips',32,mono,grey)+str(1021,1820,'Scott Bell',32,mono,grey,'end');
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc([...s.title,...s.note].join(' '))+'" viewBox="0 0 1080 '+h+'" width="1080" height="'+h+'">'+art+'</svg>';
  }
  // Advance widths of the bundled typefaces in em units.
  const widths={"Inter":{"a":0.5806,"b":0.6304,"c":0.5884,"d":0.6304,"e":0.5957,"f":0.3979,"g":0.6318,"h":0.6226,"i":0.271,"j":0.271,"k":0.5801,"l":0.271,"m":0.9126,"n":0.6226,"o":0.6133,"p":0.6304,"q":0.6304,"r":0.4072,"s":0.5601,"t":0.3662,"u":0.6226,"v":0.5996,"w":0.8501,"x":0.5801,"y":0.6021,"z":0.5728,"A":0.7466,"B":0.6616,"C":0.7397,"D":0.7222,"E":0.6074,"F":0.5869,"G":0.7505,"H":0.7471,"I":0.2808,"J":0.5845,"K":0.7192,"L":0.5654,"M":0.9316,"N":0.7622,"O":0.7705,"P":0.6479,"Q":0.7769,"R":0.6567,"S":0.6548,"T":0.6675,"U":0.7319,"V":0.7466,"W":1.0376,"X":0.7383,"Y":0.731,"Z":0.6641,"0":0.6743,"1":0.4312,"2":0.6299,"3":0.6455,"4":0.6763,"5":0.6221,"6":0.6494,"7":0.5815,"8":0.6509,"9":0.6494,"’":0.3105,".":0.334,",":0.334,"?":0.5596,"=":0.6787,"(":0.377,")":0.377,"'":0.3389,"-":0.4678,"/":0.3882," ":0.2368,"£":0.6387,":":0.334},"Fraunces":{"a":0.5795,"b":0.6285,"c":0.539,"d":0.64,"e":0.5455,"f":0.424,"g":0.5965,"h":0.6615,"i":0.3335,"j":0.3335,"k":0.638,"l":0.3345,"m":0.9815,"n":0.661,"o":0.6085,"p":0.6435,"q":0.6295,"r":0.5055,"s":0.51,"t":0.414,"u":0.65,"v":0.5705,"w":0.8605,"x":0.575,"y":0.5875,"z":0.51,"A":0.7605,"B":0.7405,"C":0.712,"D":0.8165,"E":0.6755,"F":0.6315,"G":0.7745,"H":0.876,"I":0.434,"J":0.555,"K":0.828,"L":0.6485,"M":0.955,"N":0.772,"O":0.8,"P":0.7315,"Q":0.8005,"R":0.7905,"S":0.628,"T":0.721,"U":0.758,"V":0.7375,"W":1.089,"X":0.7425,"Y":0.7,"Z":0.652,"0":0.702,"1":0.489,"2":0.6415,"3":0.591,"4":0.6625,"5":0.6095,"6":0.6455,"7":0.5495,"8":0.6535,"9":0.647,"’":0.2615,".":0.298,",":0.31,"?":0.569,"=":0.5655,"(":0.3815,")":0.3815,"'":0.1985,"-":0.404,"/":0.502," ":0.2105,"£":0.6555,":":0.3},"Caveat":{"a":0.446,"b":0.444,"c":0.364,"d":0.402,"e":0.334,"f":0.3,"g":0.364,"h":0.473,"i":0.196,"j":0.213,"k":0.374,"l":0.178,"m":0.569,"n":0.459,"o":0.362,"p":0.378,"q":0.377,"r":0.36,"s":0.35,"t":0.331,"u":0.37,"v":0.331,"w":0.517,"x":0.343,"y":0.341,"z":0.315,"A":0.511,"B":0.523,"C":0.477,"D":0.587,"E":0.534,"F":0.466,"G":0.494,"H":0.574,"I":0.409,"J":0.315,"K":0.508,"L":0.426,"M":0.729,"N":0.619,"O":0.505,"P":0.468,"Q":0.492,"R":0.544,"S":0.495,"T":0.458,"U":0.482,"V":0.49,"W":0.72,"X":0.524,"Y":0.504,"Z":0.522,"0":0.45,"1":0.45,"2":0.45,"3":0.45,"4":0.45,"5":0.434,"6":0.471,"7":0.446,"8":0.45,"9":0.438,"’":0.117,".":0.198,",":0.198,"?":0.374,"=":0.446,"(":0.33,")":0.33,"'":0.117,"-":0.326,"/":0.33," ":0.242,"£":0.45,":":0.198}};
  // Landscape crop for the library. Reuse the actual opening examples,
  // including the three custom animated diagrams, at their settled state.
  frame.thumbnail = (story,featured=false)=>{
    const scene=story.scenes[0],t=scene.seconds;
    const header=featured?120:0;
    let example;
    if(scene.hook){
      const block=reviewScene(scene,t);
      example=scene.hook.length===3
        ? group(block,'transform="translate(48 -129) scale(.9)"')
        : move(block,0,scene.hook.length===1?-137:-174);
    } else {
      const diagram=story.key==='window'?saleRows(story,0,t):
        story.key==='bucket'?buckets(story,0,t):code(scene,story.key,0,t);
      example=group(diagram,'transform="translate(120 -72) scale(.75)"');
    }
    let art=move(example,0,header)+move(note(scene,t,story.key),0,header-234);
    if(featured)art+=str(52,76,'CODE REVIEW',34,mono,grey)+str(912,76,scene.label,34,mono,grey,'end')+box(52,108,860,2,'#b6b4aa');
    return '<svg xmlns="http://www.w3.org/2000/svg" class="dd-paper" viewBox="0 0 964 '+(header+530)+'">'+art+'</svg>';
  };
  window.DD_review=frame;
})();
