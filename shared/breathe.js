/* Fitplus — Breathe, full edition: light motes in the hero, a breathing orb, the ink that fills a sentence,
   a day that crosses the sky, a wave drawn one breath at a time and a picture that opens like a pupil. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var body=document.body, top=$('#top'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,
      fine=matchMedia('(hover:hover) and (pointer:fine)').matches, mobile=matchMedia('(max-width:900px)');
  function clamp(v,a,b){return v<a?a:v>b?b:v}
  function lerp(a,b,t){return a+(b-a)*t}

  /* smooth scroll, held still until the intro has gone */
  var lenis=null;
  if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.075,wheelMultiplier:.85,smoothWheel:true});lenis.stop()}
  document.addEventListener('fitplus:open',function(){body.classList.remove('pre');body.classList.add('go');vid&&vid.play&&vid.play().catch(function(){})});
  document.addEventListener('fitplus:done',function(){if(lenis)lenis.start()});

  /* hero: words that breathe in, video at a slower pace */
  var h1=$('#h1'), n=0;
  h1.innerHTML=h1.innerHTML.replace(/(<em>)|(<\/em>)|([^\s<]+)/g,function(m,a,b,w){return a||b||'<span class="w" style="transition-delay:'+(.35+.24*n++)+'s">'+w+'</span>'});
  var vid=$('#vid');
  function slow(){try{vid.playbackRate=.6}catch(e){}}
  vid.addEventListener('loadedmetadata',slow);vid.addEventListener('play',slow);slow();
  if(reduce) vid.pause();

  /* menu + gentle anchor glides */
  var menuBtn=$('#menuBtn'), sheet=$('#sheetMenu');
  function setMenu(open){menuBtn.setAttribute('aria-expanded',open);
    if(open){sheet.hidden=false;requestAnimationFrame(function(){sheet.classList.add('open')});if(lenis)lenis.stop();top.classList.remove('hide')}
    else{sheet.classList.remove('open');setTimeout(function(){if(!sheet.classList.contains('open'))sheet.hidden=true},500);if(lenis)lenis.start()}}
  menuBtn.addEventListener('click',function(){setMenu(menuBtn.getAttribute('aria-expanded')!=='true')});
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;var href=a.getAttribute('href')||'';
    if(href.charAt(0)==='#'&&href.length>1){var t=$(href);if(!t)return;e.preventDefault();
      if(sheet.classList.contains('open'))setMenu(false);
      if(lenis)lenis.scrollTo(t,{duration:2.2,offset:0});else t.scrollIntoView({behavior:reduce?'auto':'smooth'})}
  });

  /* split headings into words that rise */
  $$('.split').forEach(function(el){var i=0;
    el.innerHTML=el.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g,function(m,tag,w){return tag||'<span class="w"><span style="--i:'+(i++)+'">'+w+'</span></span>'})});
  /* the story sentence, word by word, for the ink */
  var ink=$('#ink'), inkWords=[];
  if(ink){ink.innerHTML=ink.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g,function(m,tag,w){return tag||'<span class="w">'+w+'</span>'});inkWords=$$('.w',ink)}

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
  $$('.rv,.split,.ring-wrap,.art').forEach(function(el){io.observe(el)});
  /* clipped photos have no visible area of their own, so watch their place instead */
  var iio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('.iris',e.target).forEach(function(r){r.classList.add('in')});iio.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -10% 0px'});
  $$('.iris').forEach(function(el){iio.observe(el.parentElement)});

  /* numbers count up once */
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
    var el=e.target,to=+el.dataset.count,t0=null;if(reduce||to<2){el.textContent=to;return}
    (function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/2200);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now())})},{threshold:.6});
  $$('[data-count]').forEach(function(el){el.textContent='0';cio.observe(el)});

  /* the five arts light up in turn, slowly, while they are on screen */
  var art=$('#art'), arts=art?$$('li',art):[], artI=-1, artT=null;
  arts.forEach(function(li,i){li.style.setProperty('--i',i)});
  if(art&&!reduce) new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting&&!artT){artT=setInterval(function(){artI=(artI+1)%arts.length;arts.forEach(function(l,i){l.classList.toggle('lit',i===artI)})},1700)}
    else if(!e.isIntersecting&&artT){clearInterval(artT);artT=null}})}).observe(art);

  /* ── the breathing orb ── */
  var orb=$('#orb'), orbBtn=$('#orbBtn'), word=$('#orbWord'), count=$('#orbCount'), prog=$('#orbProg'), halos=orb?$$('.halo',orb):[], C=603.2, run=0, ac=null;
  if(orb) orb.classList.add('idle');
  function tone(on,dur){ /* a soft, low pad that swells with the inhale and settles with the exhale */
    try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
      var t=ac.currentTime;
      if(!tone.g){tone.g=ac.createGain();tone.g.gain.value=0;tone.g.connect(ac.destination);
        [196,293.66,392].forEach(function(f,i){var o=ac.createOscillator();o.type='sine';o.frequency.value=f;var g=ac.createGain();g.gain.value=[.5,.25,.12][i];o.connect(g);g.connect(tone.g);o.start()})}
      tone.g.gain.cancelScheduledValues(t);tone.g.gain.setValueAtTime(tone.g.gain.value,t);tone.g.gain.linearRampToValueAtTime(on,t+dur)
    }catch(e){}}
  function phase(name,scale,secs,id,done){
    if(id!==run)return;
    word.textContent=name;halos.forEach(function(h){h.style.setProperty('--t',secs+'s');h.style.setProperty('--s',scale)});
    prog.style.transition='none';prog.style.strokeDashoffset=C;prog.getBoundingClientRect();
    prog.style.transition='stroke-dashoffset '+secs+'s linear';prog.style.strokeDashoffset=0;
    var left=secs;count.textContent=left;
    var tick=setInterval(function(){if(id!==run){clearInterval(tick);return}left--;if(left>0)count.textContent=left;else{clearInterval(tick);done()}},1000);
  }
  function breathe(){
    var id=++run, i=0;orb.classList.remove('idle');orbBtn.textContent='Stop';
    (function cycle(){if(id!==run)return;
      if(i===3){word.textContent='Well done';count.textContent='welcome to fitplus';tone(0,2);
        halos.forEach(function(h){h.style.setProperty('--t','3s');h.style.setProperty('--s',.7)});
        setTimeout(function(){if(id===run){orb.classList.add('idle');orbBtn.textContent='Breathe again';run++}},3200);return}
      i++;
      tone(.045,4);phase('Breathe in',1,4,id,function(){
        phase('Hold',1,4,id,function(){
          tone(0,6);phase('Breathe out',.62,6,id,cycle)})})})();
  }
  if(orbBtn) orbBtn.addEventListener('click',function(){
    if(orbBtn.textContent==='Stop'){run++;tone(0,1);orb.classList.add('idle');word.textContent='Breathe';count.textContent='whenever you’re ready';
      prog.style.transition='stroke-dashoffset .8s';prog.style.strokeDashoffset=C;orbBtn.textContent='Start three breaths';return}
    breathe()});

  /* FAQ, one open at a time */
  var qs=$$('.q');
  qs.forEach(function(q){$('button',q).addEventListener('click',function(){
    var open=!q.classList.contains('open');
    qs.forEach(function(o){o.classList.remove('open');$('button',o).setAttribute('aria-expanded','false')});
    if(open){q.classList.add('open');this.setAttribute('aria-expanded','true')}
    setTimeout(function(){if(lenis)lenis.resize();dirty=true},900)})});

  /* demo form */
  var form=$('#joinForm');
  if(form) form.addEventListener('submit',function(e){e.preventDefault();$('.sent',form).hidden=false;$('button',form).disabled=true});

  /* buttons lean gently toward the pointer */
  if(fine&&!reduce) $$('.mag').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();
      b.style.transition='transform .25s';b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.3).toFixed(1)+'px)'});
    b.addEventListener('pointerleave',function(){b.style.transition='transform .8s cubic-bezier(.2,.7,.2,1)';b.style.transform=''});
  });

  /* ── light motes drifting through the sunbeam ── */
  var cv=$('#motes'), cx=cv&&cv.getContext('2d'), motes=[], heroOn=true, ptr={x:-999,y:-999}, dpr=Math.min(1.5,window.devicePixelRatio||1);
  function sizeMotes(){if(!cv)return;cv.width=cv.offsetWidth*dpr;cv.height=cv.offsetHeight*dpr;
    var count=mobile.matches?34:70;motes=[];
    for(var i=0;i<count;i++)motes.push({x:Math.random()*cv.width,y:Math.random()*cv.height,r:(Math.random()*1.6+.5)*dpr,vx:(Math.random()-.5)*.12*dpr,vy:-(Math.random()*.18+.05)*dpr,ph:Math.random()*6.28,sp:Math.random()*.01+.004})}
  function drawMotes(){
    var w=cv.width,h=cv.height;cx.clearRect(0,0,w,h);
    for(var i=0;i<motes.length;i++){var m=motes[i];
      m.ph+=m.sp;m.x+=m.vx+Math.sin(m.ph)*.18*dpr;m.y+=m.vy;
      var dx=m.x-ptr.x*dpr,dy=m.y-ptr.y*dpr,d2=dx*dx+dy*dy,R=120*dpr;
      if(d2<R*R){var d=Math.sqrt(d2)||1,f=(1-d/R)*1.6;m.x+=dx/d*f;m.y+=dy/d*f}
      if(m.y<-10)m.y=h+10;if(m.x<-10)m.x=w+10;if(m.x>w+10)m.x=-10;
      /* brighter near the sun, top left of the frame */
      var near=1-Math.min(1,Math.hypot(m.x/w-.3,m.y/h-.3)*1.6), a=(.25+.55*near)*(.6+.4*Math.sin(m.ph*2));
      cx.beginPath();cx.arc(m.x,m.y,m.r*(1+near*.8),0,6.283);cx.fillStyle='rgba(255,236,200,'+a.toFixed(3)+')';cx.fill()}
  }
  if(!reduce&&cv){sizeMotes();
    $('#hero').addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top});
    $('#hero').addEventListener('pointerleave',function(){ptr.x=ptr.y=-999})}

  /* ── a sunlit patch that follows the pointer over the dark rooms ── */
  var sun=$('#sunlight'), sp={x:innerWidth/2,y:innerHeight/2,tx:innerWidth/2,ty:innerHeight/2,moving:false};
  if(fine&&!reduce) addEventListener('pointermove',function(e){sp.tx=e.clientX;sp.ty=e.clientY;sp.moving=true;checkSun()},{passive:true});
  function checkSun(){if(!fine||reduce)return;var yy=window.scrollY+sp.ty,dark=false;
    for(var i=tones.length-1;i>=0;i--){if(yy>=tones[i].top&&yy<tones[i].top+tones[i].h){dark=tones[i].dark;break}}
    sun.classList.toggle('on',dark)}

  /* ── a day at fitplus: sky colours from dawn to night ── */
  var day=$('#studios'), sky=$('#sky'), glow=$('#glow'), stars=$('#stars'), sunEl=$('#sun'), arc=$('#arcPath'), arcSvg=arc&&arc.ownerSVGElement,
      clock=$('#clock'), moments=$$('.moment'), ticks=$$('#ticks li'), arcPts=[], curM=0, lastClock='';
  var SKY=[ /* at, top, bottom, glow colour (r,g,b,a) */
    [0,   [20,48,42],  [43,74,62],  [255,190,140,.55]],
    [.35, [62,108,90], [30,68,56],  [255,240,200,.38]],
    [.62, [52,96,80],  [30,68,56],  [255,220,160,.42]],
    [.82, [28,58,50],  [58,58,44],  [214,130,90,.55]],
    [1,   [10,31,27],  [18,50,43],  [120,140,180,.08]]];
  function skyAt(p){for(var i=1;i<SKY.length;i++)if(p<=SKY[i][0]){var a=SKY[i-1],b=SKY[i],t=(p-a[0])/(b[0]-a[0]);
      return [0,1,2].map(function(k){return [a[1+k],b[1+k]]}).map(function(pr){return pr[0].map(function(v,j){return lerp(v,pr[1][j],t)})})}
    var l=SKY[SKY.length-1];return [l[1],l[2],l[3]]}
  function rgb(c){return 'rgb('+c.map(function(v){return Math.round(v)}).join(',')+')'}
  function sampleArc(){arcPts=[];if(!arc)return;var L=arc.getTotalLength(),r=arcSvg.getBoundingClientRect(),pr=$('#dayPin').getBoundingClientRect();
    for(var i=0;i<=120;i++){var pt=arc.getPointAtLength(L*i/120);arcPts.push([r.left-pr.left+pt.x/1000*r.width, r.top-pr.top+pt.y/420*r.height])}}
  function dayFrame(p){
    var c=skyAt(p);
    sky.style.background='linear-gradient(180deg,'+rgb(c[0])+','+rgb(c[1])+')';
    /* the sun rises from the left and sets to the right, then the stars come out */
    var sp2=clamp(p/.9,0,1), k=Math.round(sp2*120), pt=arcPts[k]||[0,0];
    sunEl.style.transform='translate3d('+pt[0].toFixed(1)+'px,'+pt[1].toFixed(1)+'px,0) scale('+(1+.25*Math.sin(sp2*Math.PI)).toFixed(3)+')';
    sunEl.style.opacity=(p>.86?clamp(1-(p-.86)/.08,0,1):1).toFixed(3);
    glow.style.setProperty('--gx',(sp2*100).toFixed(1)+'%');
    glow.style.setProperty('--gc','rgba('+c[2].slice(0,3).map(Math.round).join(',')+','+c[2][3].toFixed(3)+')');
    stars.style.opacity=clamp((p-.82)/.12,0,1).toFixed(3);
    /* the clock moves from 7 am to 8 pm in five-minute steps, landing on each studio's time as it shows */
    var T=[7,10,12.5,14,17,20], pos=clamp(p*T.length-.5,0,T.length-1), ti=Math.min(T.length-2,Math.floor(pos)),
        mins=Math.round(lerp(T[ti],T[ti+1],pos-ti)*60/5)*5, hh=Math.floor(mins/60), mm=mins%60, ap=hh>=12?'pm':'am', h12=hh%12||12,
        txt=h12+':'+(mm<10?'0':'')+mm+' <small>'+ap+'</small>';
    if(txt!==lastClock){clock.innerHTML=txt;lastClock=txt}
    var m=Math.min(moments.length-1,Math.floor(p*moments.length*.999));
    if(m!==curM){moments.forEach(function(el,i){el.classList.toggle('on',i===m);el.classList.toggle('past',i<m)});
      ticks.forEach(function(el,i){el.classList.toggle('on',i===m)});curM=m}
  }

  /* ── cached positions so scrolling never asks the page to measure itself ── */
  var tones=[], navSecs=[], navLinks=$$('.links a'), ink0={}, dayM={}, waveM={}, pauseM={}, joinM={}, heroH=0, pars=[];
  var wave=$('#wave'), waveL=wave?wave.getTotalLength():0, steps=$$('.step'), aperture=$('#aperture'), pauseCopy=$('#pauseCopy'),
      media=$('#media'), inner=$('#inner'), joinImg=$('#joinImg');
  if(wave){wave.style.strokeDasharray=waveL;wave.style.strokeDashoffset=waveL}
  function docTop(el){var r=el.getBoundingClientRect();return {top:r.top+window.scrollY,h:r.height}}
  function measure(){
    tones=$$('[data-tone]').map(function(el){var m=docTop(el);m.dark=el.dataset.tone==='dark';return m});
    navSecs=navLinks.map(function(a){var t=$(a.getAttribute('href'));return t?docTop(t):{top:1e9,h:0}});
    if(ink)ink0=docTop(ink);
    if(day){dayM=docTop(day);sampleArc()}
    if(wave)waveM=docTop($('#waveWrap'));
    if(aperture)pauseM=docTop($('#pause'));
    if(joinImg)joinM=docTop($('#join'));
    pars=$$('[data-speed]').map(function(el){var m=docTop(el.parentElement);m.el=el;m.s=+el.dataset.speed;return m});
    heroH=innerHeight;dirty=true;
  }
  var dirty=true, lastY=-1, prevY=0;
  function remeasure(){clearTimeout(remeasure.t);remeasure.t=setTimeout(function(){if(lenis)lenis.resize();measure()},120)}
  addEventListener('resize',function(){remeasure();if(cv&&!reduce)sizeMotes()});
  addEventListener('load',measure);
  if(window.ResizeObserver) new ResizeObserver(remeasure).observe(body);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measure);
  measure();

  /* the hero video and motes only run while the hero is on screen */
  new IntersectionObserver(function(es){heroOn=es[0].isIntersecting;
    if(!reduce){if(heroOn)vid.play().catch(function(){});else vid.pause()}}).observe($('#hero'));

  function scrollWork(y){
    var H=innerHeight;
    /* header: light over cream rooms; hides on the way down */
    var probe=y+40, light=false;
    for(var i=tones.length-1;i>=0;i--){if(probe>=tones[i].top&&probe<tones[i].top+tones[i].h){light=!tones[i].dark;break}}
    top.classList.toggle('light',light);
    if(y>H*.8&&y>prevY+4&&!sheet.classList.contains('open'))top.classList.add('hide');else if(y<prevY-4||y<H*.8)top.classList.remove('hide');
    prevY=y;
    var here=-1;for(var j=0;j<navSecs.length;j++){if(y+H*.4>=navSecs[j].top)here=j}
    navLinks.forEach(function(a,k){a.classList.toggle('here',k===here)});

    /* hero settles back: the video zooms out and dims, words drift up */
    if(y<H*1.2){var hp=clamp(y/H,0,1);
      media.style.transform='scale('+(1+hp*.12).toFixed(4)+')';media.style.opacity=(1-hp*.55).toFixed(3);
      inner.style.transform='translate3d(0,'+(y*.28).toFixed(1)+'px,0)';inner.style.opacity=clamp(1-hp*1.4,0,1).toFixed(3)}

    /* ink fills the sentence as you read */
    if(inkWords.length){var ip=clamp((y+H*.85-ink0.top)/(H*.45+ink0.h),0,1),kk=Math.round(ip*inkWords.length);
      for(var w=0;w<inkWords.length;w++)inkWords[w].classList.toggle('on',w<kk)}

    /* soft parallax on the story circles */
    for(var q=0;q<pars.length;q++){var pm=pars[q],c=(pm.top+pm.h/2-(y+H/2))/H;if(Math.abs(c)<1.5)pm.el.style.translate='0 '+(c*pm.s*6).toFixed(1)+'px'}

    /* a day at fitplus */
    if(day&&y+H>dayM.top&&y<dayM.top+dayM.h)dayFrame(clamp((y-dayM.top)/(dayM.h-H),0,1));

    /* the wave draws itself, a step lights as the line reaches it */
    if(wave){var wp=clamp((y+H*.78-waveM.top)/(H*.55),0,1);wave.style.strokeDashoffset=(waveL*(1-wp)).toFixed(1);
      steps.forEach(function(s){s.classList.toggle('lit',wp>=+s.dataset.at)})}

    /* the pause picture opens like a pupil letting in light */
    if(aperture&&y+H>pauseM.top&&y<pauseM.top+pauseM.h){var pp=clamp((y-pauseM.top+H*.35)/(pauseM.h-H*.65),0,1), e=1-Math.pow(1-pp,2);
      aperture.style.setProperty('--r',(14+e*62).toFixed(2)+'%');aperture.style.setProperty('--z',(1.25-e*.25).toFixed(4));
      aperture.style.setProperty('--dim',(.12+e*.36).toFixed(3));aperture.style.setProperty('--sx',(-100+clamp((pp-.25)/.6,0,1)*200).toFixed(1)+'%');
      pauseCopy.style.setProperty('--o',clamp((pp-.45)/.3,0,1).toFixed(3))}

    /* the leaves behind the membership form drift slower than the page */
    if(joinImg&&y+H>joinM.top&&y<joinM.top+joinM.h){var jc=(joinM.top+joinM.h/2-(y+H/2))/H;joinImg.style.transform='translate3d(0,'+(jc*-60).toFixed(1)+'px,0)'}
  }

  function frame(t){
    if(lenis)lenis.raf(t);
    var y=window.scrollY;
    if(dirty||y!==lastY){scrollWork(y);if(fine&&!reduce)checkSun();lastY=y;dirty=false}
    if(heroOn&&cx&&!reduce&&!document.hidden)drawMotes();
    if(sp.moving){sp.x+=(sp.tx-sp.x)*.12;sp.y+=(sp.ty-sp.y)*.12;sun.style.transform='translate3d('+sp.x.toFixed(1)+'px,'+sp.y.toFixed(1)+'px,0)';
      if(Math.abs(sp.tx-sp.x)<.3&&Math.abs(sp.ty-sp.y)<.3)sp.moving=false}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
