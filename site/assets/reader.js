/* Progressive enhancement: Quarto provides the full feed and no-JS listing. */
(() => {
  const $=s=>document.querySelector(s);
  const root=$('meta[name="quarto:offset"]')?.content||'./';
  const all=window.DD_LIBRARY, stories=window.DD_STORIES, highlights=stories.slice(0,3);
  const storyFor=item=>stories.find(s=>s.id===item.id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const articleFor=s=>all.find(x=>x.id===s.id);
  const fmt=n=>String(n).padStart(2,'0');
  const icon=(name,size=19)=>{
    const d={
      right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',
      play:'M7 4 20 12 7 20Z',pause:'M8 5v14m8-14v14',
      search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
      save:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
      close:'m5 5 14 14M19 5 5 19',copy:'M9 9h11v12H9zM4 15V3h11v2',
      slides:'M4 3h13v15H4zM8 21h12V7',clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0Zm-10-6v6l4 2',
      more:'M5 9l7 7 7-7',bolt:'M13 2 4 14h7l-1 8 10-12h-8z',
      grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
      list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12'
    };
    return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(name==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+d[name]+'"/></svg>';
  };
  let saved=new Set();
  try{saved=new Set(JSON.parse(localStorage.getItem('dd.saved')||'[]'));}catch{}
  const saveBtn=item=>'<button type="button" class="dd-save" aria-pressed="'+saved.has(item.id)+'" aria-label="Save '+esc(item.title)+'" title="Save for later" data-save="'+esc(item.id)+'">'+icon('save')+'</button>';
  const showButton=(s,video=true)=>'<button class="dd-watch" data-story="'+s.key+'" data-mode="'+(video?'video':'slides')+'">'+icon(video?'play':'slides',17)+(video?'Watch '+DD_frames.duration(s)+'s':'View slides')+'</button>';
  const readLink=(item,label='Read tip')=>'<a class="dd-primary" href="'+esc(root+item.url)+'">'+label+'</a>';
  let notice;
  function message(msg){
    if(!notice){notice=document.createElement('div');notice.className='dd-notice'; notice.setAttribute('role','status');document.body.append(notice);}
    notice.textContent=msg;notice.hidden=false;
    clearTimeout(notice.timer);notice.timer=setTimeout(()=>notice.hidden=true,2400);
  }
  document.addEventListener('click',event=>{
    const save=event.target.closest('[data-save]'), open=event.target.closest('[data-story]');
    if(open) return view(stories.find(s=>s.key===open.dataset.story),open.dataset.mode);
    if(save){
      const id=save.dataset.save;
      if(saved.has(id)) saved.delete(id);else saved.add(id);
      let temporary=false;
      try{localStorage.setItem('dd.saved',JSON.stringify([...saved]));}catch{temporary=true;}
      save.setAttribute('aria-pressed',saved.has(id));
      message((saved.has(id)?'Saved':'Removed from saved')+(temporary?' for this visit':''));
      if($('#dd-home')&&topic==='Saved') render();
    }
  });

  // Both the slide viewer and the player use the same timed SVG scenes as the exported masters.
  function view(s,mode) {
    const dialog=document.createElement('dialog'), length=DD_frames.duration(s);
    dialog.className='dd-player'; dialog.setAttribute('aria-label',s.name);
    const btn=(k,label)=>'<button type="button" data-action="'+k+'" aria-label="'+label+'">'+icon(k,22)+'</button>';
    dialog.innerHTML='<div class="dd-player-top"><div><button data-tab="slides">Slides</button><button data-tab="video">Video</button></div>'+btn('close','Close guide')+'</div>'+
      '<div class="dd-stage"></div><div class="dd-transport"></div><div class="dd-link">'+readLink(articleFor(s),'Read the tip')+'</div>';
    document.body.append(dialog);
    const find=q=>dialog.querySelector(q),stage=find('.dd-stage'),bar=find('.dd-transport');
    let i=0, time=0, last=0, raf=0, playing=false, startX=0;
    function draw() {
      const movie=mode==='video';
      const shot=movie?DD_frames.at(s,time):null;
      stage.innerHTML=movie?shot.svg:DD_frames.frame(s,i);
      const current=s.scenes[movie?shot.index:i];
      const svg=stage.firstElementChild;
      svg.setAttribute('aria-label',[...current.title,...(current.hook||current.code||current.rows?.flat()||[]),current.pen,...current.note].join(' '));
      if(movie){
        find('input').value=time;
        find('output').textContent='0:'+fmt(Math.floor(time))+' / 0:'+length;
      }else{
        find('output').textContent=(i+1)+' / '+s.scenes.length;
        find('[data-action=left]').disabled=i===0;
        find('[data-action=right]').disabled=i===s.scenes.length-1;
      }
    }
    function tick(now){
      if(!playing)return;
      if(now-last>=1000/30){time=Math.min(length,time+(now-last)/1000);last=now;draw();}
      if(time>=length) play(false);else raf=requestAnimationFrame(tick);
    }
    function play(value){
      cancelAnimationFrame(raf); playing=value;
      if(mode==='video'){
        const b=bar.querySelector('button');
        b.innerHTML=icon(value?'pause':'play'); b.setAttribute('aria-label',value?'Pause':'Play');
        if(value){if(time>=length)time=0;last=performance.now();raf=requestAnimationFrame(tick);}
      }
    }
    function change(next,autoplay){
      if(playing) play(false);
      mode=next;
      dialog.dataset.mode=mode;
      dialog.querySelectorAll('[data-tab]').forEach(t=>t.setAttribute('aria-pressed',t.dataset.tab===mode));
      if(mode==='video'){
        bar.innerHTML=btn('play','Play')+'<input type="range" min="0" max="'+length+'" value="0" step=".05" aria-label="Video position"><output></output>';
        find('input').oninput=e=>{time=Number(e.target.value);last=performance.now();draw();};
      }else bar.innerHTML=btn('left','Previous slide')+'<output aria-live="polite"></output>'+btn('right','Next slide');
      draw(); play(autoplay && mode==='video');
    }
    function step(dir){
      if(mode==='slides') i=Math.min(s.scenes.length-1,Math.max(0,i+dir));
      else time=Math.min(length,Math.max(0,time+dir*3));
      draw();
    }
    dialog.onclick=e=>{
      const b=e.target.closest('button');
      if(b?.dataset.tab) return change(b.dataset.tab,true);
      if(e.target===dialog||b?.dataset.action==='close')return dialog.close();
      const a=b?.dataset.action;
      if(a==='play') play(!playing);
      if(a==='left'||a==='right')step(a==='left'?-1:1);
    };
    dialog.onkeydown=e=>{
      if(e.target.matches('input'))return;
      if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}
    };
    stage.ontouchstart=e=>startX=e.changedTouches[0].clientX;
    stage.ontouchend=e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>45)step(d<0?1:-1);};
    dialog.onclose=()=>{play(false);dialog.remove();};
    change(mode,true);dialog.showModal();
  }

  let page='tips', topic='All',limit=9, featured=0, layout='grid';
  const home=$('#dd-home');
  if(!home){
    const here=decodeURIComponent(location.pathname);
    const item=all.find(a=>here.endsWith('/'+a.url)||here.endsWith('/'+a.url.replace(/index\.html$/,'')));
    const head=$('#title-block-header');
    if(item && head){
      const story=storyFor(item);
      const updates={
        jobruns:'The query below filters by period_start_time. The guide uses period_end_time to find runs that finished in the last 24 hours.',
        filestore:'This older article uses DBFS root. The new guide shows how to write a small Excel export to a Unity Catalog volume instead.',
        identity:'The original workaround below is unofficial. For Azure storage, the new guide uses an Access Connector and a Unity Catalog storage credential.',
        traces:'Inspect the spans table before running a query. The new guide uses OpenTelemetry fields with nanosecond timestamps.',
        mcp:'Check the identity running each tool. The new guide shows how to test the permissions for a particular MCP client.',
        bindings:'The new guide uses the documented widgets.getAll() interface to read notebook parameters.',
        context:'The new guide reads one field using safeToJson(). Keep credentials and personal information out of logs.',
        path:'Notebook context APIs depend on the runtime and access mode. The guide handles a missing path on compatible compute.',
        undrop:'Recovery depends on the configured retention window. Check the dropped table ID and the current documentation before restoring.'
      };
      if(story && updates[story.key]){
        const aside=document.createElement('aside');
        aside.className='dd-update';
        const link=document.createElement('a');
        link.href=story.source;
        link.textContent='Technical reference';
        aside.append(updates[story.key]+' ',link);
        head.after(aside);
      }
      // Use the index's shorter display copy without touching executed notebook outputs.
      const title=head.querySelector('h1.title'), desc=head.querySelector('.description');
      if(title && item.title)title.textContent=item.title;
      if(desc && item.summary)desc.textContent=item.summary;
      head.insertAdjacentHTML('beforebegin','<a class="dd-back" href="'+root+'index.html'+(item.type==='tutorial'?'#tutorials':'')+'">'+'All '+item.type+'s</a>');
      head.insertAdjacentHTML('afterend','<div class="dd-byline"><span>'+esc(item.language)+' · '+item.minutes+' min read</span>'+(story?showButton(story,false)+showButton(story):'')+saveBtn(item)+'</div>');
    }
    return;
  }
  const query=$('#dd-input'),sort=$('#dd-sort');
  $('.dd-query').insertAdjacentHTML('afterbegin',icon('search',18));
  $('.dd-filters').insertAdjacentHTML('beforeend','<div class="dd-layout">'+['grid','list'].map(l=>'<button aria-label="'+l+' view" data-layout="'+l+'">'+icon(l,18)+'</button>').join('')+'</div>');
  const displayTopics=['All','SQL','Spark','Unity Catalog','Delta Lake','Notebooks','AI','Operations','Saved'];
  const pictures={SQL:'analytics',Spark:'rename','Unity Catalog':'access',Notebooks:'book','Delta Lake':'history',AI:'ai',Operations:'jobs'};
  const custom={TimeBucket:'analytics',Transactions:'history',FineGrainedDMLPrivileges:'access',WorkspaceDefaults:'jobs',TransformVsWithColumns:'window',withColumns:'ai',TracesInUnityCatalog:'jobs',NOOP:'analytics',MetadataDriven:'window',IpythonEvents:'ai',bindings:'jobs',Customcellmagics:'ai',UnitTests:'access'};
  const preview=(s,art,featured=false)=>s?.style==='review' && window.DD_review?.thumbnail
    ? DD_review.thumbnail(s,featured) : DD_diagram(art,1,!featured);
  function hero(){
    const s=highlights[featured], a=articleFor(s);
    $('#feature').innerHTML='<div class="dd-intro"><div class="dd-kicker"><i></i>Featured tip <b>/</b> '+esc(s.tag)+'</div>'+
      '<h1>'+esc(s.headline[0])+'<br><em>'+esc(s.headline[1])+'</em></h1>'+
      '<p>'+esc(s.summary).replace('withColumnsRenamed()','<code>withColumnsRenamed()</code>').replace('DESCRIBE HISTORY','<code>DESCRIBE HISTORY</code>')+'</p>'+
      '<div class="dd-ctas">'+readLink(a)+showButton(s)+'</div></div>'+
      '<div class="dd-art" aria-hidden="true">'+preview(s,s.key,true)+'</div>'+
      '<div class="dd-switch"><button data-shift="-1" aria-label="Previous featured tip">'+icon('left',16)+'</button><div>'+
      highlights.map((x,i)=>'<button data-index="'+i+'" aria-label="'+esc(x.name)+'" aria-pressed="'+(i===featured)+'"></button>').join('')+
      '</div><button data-shift="1" aria-label="Next featured tip">'+icon('right',16)+'</button></div>';
  }
  function rows(){
    return all.filter(x=>page==='guides'?storyFor(x):x.type===(page==='tutorials'?'tutorial':'tip'));
  }
  function card(a){
    const story=storyFor(a),art=story?.key||custom[a.id]||pictures[a.topic]||'book', guides=page==='guides';
    const date=a.date?new Date(a.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'';
    return '<article class="dd-card"><div class="dd-fig" aria-hidden="true">'+preview(story,art)+'</div>'+
      '<div class="dd-meta">'+esc(a.topic)+'<span>·</span>'+ (guides?DD_frames.duration(story)+'s':a.minutes+' min read')+'</div>'+
      '<div class="dd-info"><h3><a href="'+esc(root+a.url)+'">'+esc(guides?story.name:a.title)+'</a></h3>'+
      '<p>'+esc(guides?story.summary:a.summary)+'</p></div>'+
      '<div class="dd-card-end">'+(guides?showButton(story,false)+showButton(story):'<time>'+date+'</time>')+saveBtn(a)+'</div></article>';
  }
  function render(){
    const items=rows(), terms=query.value.trim().toLowerCase().split(/\s+/);
    const filters=displayTopics.filter(t=>t==='All'||t==='Saved'||items.some(a=>a.topic===t));
    for(const item of items)if(!filters.includes(item.topic))filters.splice(-1,0,item.topic);
    $('#topics').innerHTML=filters.map(t=>'<button data-topic="'+esc(t)+'" aria-pressed="'+(topic===t)+'">'+(t==='Saved'?icon('save',16):'')+esc(t)+'</button>').join('');
    const matches=items.filter(a=>(topic==='All'||(topic==='Saved'?saved.has(a.id):a.topic===topic))&&
      terms.every(w=>[a.title,a.summary,a.topic,a.language,a.id,storyFor(a)?.name,storyFor(a)?.summary,...a.tags].join(' ').toLowerCase().includes(w)));
    if(sort.value==='old')matches.reverse();
    if(sort.value==='quick')matches.sort((a,b)=>a.minutes-b.minutes);
    if(sort.value==='az')matches.sort((a,b)=>a.title.localeCompare(b.title));
    $('#library-title').textContent=page==='tutorials'?'Tutorials':page==='guides'?'Visual guides':topic==='Saved'?'Saved tips':query.value?'Search results':sort.value==='new'?'Latest tips':'All tips';
    $('#entries').className='dd-'+layout;
    document.querySelectorAll('[data-layout]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.layout===layout));
    $('#count').textContent=matches.length+(matches.length===1?' result':' results');
    $('#entries').innerHTML=matches.slice(0,limit).map(card).join('')||
      '<div class="dd-empty"><p>'+(topic==='Saved'&&!query.value?'Bookmark an article to save it on this device.':'No matching articles.')+'</p><button class="dd-watch" data-reset>Clear filters</button></div>';
    $('#more').innerHTML=matches.length>limit?'<button data-more class="dd-watch">Show more '+icon('more',16)+'</button>':'';
  }
  function route(){
    page=location.hash==='#tutorials'?'tutorials':location.hash==='#guides'?'guides':'tips';
    topic='All';limit=9;sort.value='new';
    const hash=new URLSearchParams(location.hash.slice(1));
    query.value=hash.get('category')||hash.get('tag')||'';
    query.placeholder='Search '+page;
    sort.querySelector('[value=quick]').hidden=page==='guides';
    $('#feature').hidden=page!=='tips';
    if(page==='tips')hero();
    document.querySelectorAll('.navbar-nav .nav-link').forEach(a=>{
      const current=a.textContent.trim().toLowerCase().replace('visual ','')===page;
      a.classList.toggle('active',current);
      if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    render();
  }
  home.onclick=e=>{
    const b=e.target.closest('button');
    if(!b||b.dataset.save||b.dataset.story)return;
    const data=b.dataset;
    if('shift' in data||'index' in data){
      featured='index' in data?Number(data.index):(featured+Number(data.shift)+highlights.length)%highlights.length;
      hero();
      $('#feature '+('index' in data?'[data-index="'+data.index+'"]':'[data-shift="'+data.shift+'"]')).focus({preventScroll:true});
      return;
    }
    if(data.topic){topic=data.topic;limit=9;}
    if(data.layout)layout=data.layout;
    if('more' in data)limit+=9;
    if('reset' in data){topic='All';query.value='';}
    render();
    if(data.topic){
      const selected=Array.from(document.querySelectorAll('[data-topic]')).find(el=>el.dataset.topic===topic);
      selected?.focus({preventScroll:true});
      if(selected) $('#topics').scrollLeft=Math.max(0,selected.offsetLeft-$('#topics').offsetLeft-20);
    }
    if('more' in data)document.querySelectorAll('.dd-card h3 a')[limit-9]?.focus({preventScroll:true});
  };
  query.oninput=sort.onchange=()=>{limit=9;render();};
  window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0);});
  route();
  document.documentElement.classList.add('dd-ready');
})();
