// Orthographic data diagrams. A single progress value drives web, print and film.
(() => {
  const ink = '#212533', red = '#e3242b';
  const palettes = {
    white: ['#fff','#e9ebee','#cdd2d9'],
    shade: ['#e8eaef','#d8dce2','#b2b8c2'],
    ink: ['#373d4b','#252b38','#161b26'],
    red: ['#ff4946','#e3242b','#b91529'],
    pale: ['#ffc7c2','#ff968f','#f56e6a']
  };
  const range = (n, f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const point = (x,y,z=0) => [300 + x-y, 231 + .48*(x+y)-z];
  const poly = (pts,color,edge=ink,w=1.25) =>
    '<polygon points="'+pts.join(' ')+'" fill="'+color+'" stroke="'+edge+'" stroke-width="'+w+'"/>';
  function block(x,y,z,w,d,h,c='white',line=1.25) {
    const [up,left,right] = palettes[c], X=x+w,Y=y+d,Z=z+h;
    const a=point(x,Y,Z),b=point(X,Y,Z),k=point(X,y,Z),l=point(X,Y,z);
    return poly([a,b,l,point(x,Y,z)],left,ink,line)
      + poly([b,k,point(X,y,z),l],right,ink,line)
      + poly([a,b,k,point(x,y,Z)],up,ink,line);
  }
  function stroke(pts,c=ink,width=1.1,dash='') {
    return '<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
  }
  const wire = (pts,c,w,dash)=>stroke(pts.map(p=>point(...p)),c,w,dash);
  const plane = (x,y,z,w,d,col) => poly([point(x,y,z),point(x+w,y,z),point(x+w,y+d,z),point(x,y+d,z)],col,'none');
  function table(z,split,mode) {
    return range(3,i=>{
      const x=i*59-87, y=-77, lift=z+(i===1?split:0);
      const hot=mode==='rename' && i===1;
      return block(x,y,lift,56,154,13,hot?'red':'white') +
        plane(x+2,y+2,lift+13,52,30,hot?'#c51020':ink) +
        range(5,j=>{
          let Y=y+34+24*j;
          return (mode==='window' && (j===1||j===2)?plane(x+1,Y,lift+13,54,24,'#ffc9c7'):'')
            + wire([[x,Y,lift+13],[x+56,Y,lift+13]],hot?'#ffe9e7':'#abb0b9',.85)
            + plane(x+9,Y+10,lift+13,19+(17*i+j*37)%20,4,hot?'#fff':(j===1||j===2)&&mode==='window'?red:'#949aa7');
        }) + plane(x+9,y+15,lift+13,34,4,'#fff');
    });
  }

  function diagram(kind, t=1, mini=false) {
    // Match each topic to a diagram and animate its featured element.
    const variant=kind;
    const grouping={
      bucket:'analytics',atomic:'ledger',grants:'access',timeout:'clock',jobruns:'jobs',catalog:'compare',
      undrop:'ledger',brickster:'analytics',tests:'checks',bindings:'settings',filestore:'ledger',
      timing:'clock',explain:'tree',events:'jobs',path:'tree',context:'settings',transform:'compare',
      columns:'rename',mcp:'ai',traces:'jobs',tellr:'analytics',identity:'access',noop:'checks'
    };
    kind=grouping[kind]||kind;
    const p=Math.max(0,Math.min(1,t)), lift=46*p;
    let s='', scene='', grid='';
    for(let i=-14;i<=14;i++){
      grid+=wire([[i*32,-400,0],[i*32,400,0]],'#9099a8',.62)
          +wire([[-400,i*32,0],[400,i*32,0]],'#9099a8',.62);
    }
    const uid='dd-'+variant+(mini?'-s':'-l');
    if(!mini){
      s+='<defs><radialGradient id="'+uid+'-g"><stop offset=".45" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><mask id="'+uid+'-m"><rect width="600" height="412" fill="url(#'+uid+'-g)"/></mask></defs>'
        +'<g mask="url(#'+uid+'-m)" opacity=".45">'+grid+'</g>';
      // Small registration crosses and data paths.
      for (let [x,y] of [[76,98],[461,50],[534,287],[146,350],[355,375]]) {
        s+=stroke([[x-4,y],[x+4,y]],'#858a92')+stroke([[x,y-4],[x,y+4]],'#858a92');
      }
      const lines=[
        [[-225,32,0],[-150,32,0],[-150,0,0],[0,0,0]],
        [[0,-80,0],[0,-151,0],[55,-151,0],[55,-216,0]],
        [[45,72,0],[45,169,0],[-22,169,0],[-22,216,0]],
        [[95,0,0],[154,0,0],[154,-36,0],[251,-36,0]]
      ];
      lines.forEach((pts,i)=>{
        s+=wire(pts,i%2?ink:red,1.45,i%2?'5 5':'');
        for(const [x,y] of pts.slice(1,-1)) s+='<circle cx="'+point(x,y)[0]+'" cy="'+point(x,y)[1]+'" r="3" fill="white" stroke="'+(i%2?ink:red)+'" stroke-width="1.4"/>';
      });
      for (let [x,y,size,h,c] of [[-210,27,23,24,'red'],[-176,49,11,12,'white'],[46,-188,25,27,'ink'],[27,-164,11,14,'red'],[-33,175,21,24,'white'],[169,-45,23,27,'red'],[198,-19,12,12,'white']]){
        s+=plane(x+8,y,0,size,size,'#d0d2d8')+block(x,y,0,size,size,h*(.4+p*.6),c);
      }
    }
    // Hatched base and machined side rails.
    scene+=plane(-93,-83,-32,207,188,'#d6d9dd');
    scene+=range(36,i=>wire([[-99+i*5.75,-87,-31],[-99+i*5.75,99,-31]],'#a6abb6',.7));
    scene+=block(-102,-91,-24,204,182,17,'ink');
    scene+=range(9,i=>wire([[45+i*5,91,-10],[45+i*5,91,-20]],'#9399a5',1.6))
      +range(3,i=>wire([[102,-78+i*10,-15],[102,-73+i*10,-15]],i===0?red:'white',3));
    if(kind==='rename'||kind==='window'||kind==='history'){
      for(let [x,y] of [[-87,76],[87,76],[87,-76],[-87,-76]])
        scene+=wire([[x,y,-7],[x,y,33+lift*1.3]],red,1.1,'4 5');
      scene+=block(-93,-84,2+lift*.48,186,168,13,kind==='history'?'white':'red');
      if(kind==='history') {
        scene+=block(-88,-79,26+lift,176,158,14,'white')+block(-81,-73,44+lift*1.6,162,146,15,'red');
        scene+=range(5,i=>plane(-63,-45+i*21,59+lift*1.6,i%2?125:94,7,'#fff'));
      } else {
        scene+=table(24+lift*1.13,kind==='rename'?lift*.82:0,kind);
      }
    } else if(kind==='ledger'||kind==='compare'){
      const flipped=variant==='undrop'?1-p:p;
      for(let i=0;i<3;i++){
        const z=4+i*(19+flipped*19);
        const color=i===(variant==='atomic'?1:2)?'red':'white';
        scene+=block(-84,-72,z,168,144,11,color,1.75);
        for(let j=0;j<5;j++) {
          scene+=plane(-68,-59+j*23,z+11,variant==='catalog'?46:15,10,color==='red'?'#fff':ink);
          scene+=plane(variant==='catalog'?0:-37,-59+j*23,z+11,variant==='catalog'?57:80+(j%3)*9,10,color==='red'?'#ffd4cc':'#aab1bd');
        }
      }
    } else if(kind==='checks'||kind==='settings'){
      for(let j=0;j<3;j++){
        const z=j===1?18*p:2;
        scene+=block(-85,-69+j*49,z,170,38,14,'white',2);
        scene+=plane(-72,-52+j*49,z+14,136,5,'#949aa7');
        const x=kind==='checks'?-72+108*p:-72+[108,48,6][j]*p;
        scene+=block(x,-63+j*49,z+14,25,25,12,j===1?'ink':'red',1.7);
      }
    } else if(kind==='tree'){
      const steps=[[-74,-63],[-5,-63],[46,-5],[46,51],[-53,51]];
      for(let i=1;i<steps.length;i++){
        const [a,b]=steps[i-1],[x,y]=steps[i];
        scene+=wire([[a+13,b+13,4],[x+13,b+13,4],[x+13,y+13,4]],'#ff6e61',3);
      }
      steps.forEach(([x,y],i)=>{scene+=block(x,y,0,29,29,12+37*Math.max(0,Math.min(1,p*5-i)),i===2?'red':'white',2)});
    } else if(kind==='clock'){
      scene+=block(-85,-76,3,170,152,12,'white',2);
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        scene+=block(Math.cos(a)*61-5,Math.sin(a)*61-5,15,10,10,5,j%3===0?'red':'shade');
      }
      const tick=p*Math.PI*1.45;
      scene+=wire([[-20,-24,19],[0,0,19],[Math.cos(tick)*48,Math.sin(tick)*48,19]],ink,5);
      scene+=block(-6,-6,19,12,12,9,'red');
    } else if(kind==='analytics'){
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)
        scene+=block(-85+i*44,-65+j*46,-7,36,36,16+p*([25,75,48,109][i]-11*j),i===3?'red':j===1?'shade':'white',2);
    } else if(kind==='jobs'){
      for(let i=0;i<3;i++){
        scene+=block(-83,i*54-76,-7,166,44,15,'white',2);
        scene+=block(-75+i*30,i*54-70,8,48+i*18,32,23+i*15*p,i===2?'red':i===0?'ink':'red',2);
      }
    } else if(kind==='access'){
      for(let i=0;i<3;i++)scene+=block(-80+i*58,-62,-7,45,124,32+p*(13+i*17),'white',2);
      scene+=block(-23,-32,47,46,64,35+p*40,'red',2);
      scene+=block(-10,-18,82+p*40,20,36,9,'ink',2);
    } else if(kind==='ai'){
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)
        scene+=block(-82+i*57,-82+j*57,-7,50,50,i===1&&j===1?68+p*67:(i+j)%2?28:62,i===1&&j===1?'red':(i+j)%2?'shade':'white',2);
    } else {
      scene+=block(-89,-75,0,178,150,25,'white',2);
      scene+=block(-76,-67,38,152,134,15,'red',2);
      scene+=range(4,i=>plane(-57,-41+i*24,53,97-i%2*36,8,'#fff'));
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Isometric '+kind+' diagram" viewBox="'+(mini?'82 25 436 355':'0 0 600 412')+'" fill="none" stroke-linejoin="round" stroke-linecap="round">'+s+scene+'</svg>';
  }
  window.DD_diagram = diagram;
})();
