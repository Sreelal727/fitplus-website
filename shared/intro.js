/* Fitplus loading screen — shared by every page.
   Draws the rust "+", settles it into the logo, plays one soft chime by itself,
   then opens the "+" as a window onto the page underneath.
   Fires `fitplus:open` on document when the window starts opening, `fitplus:done` when it is gone.
   ?intro=full / ?intro=short force a version; ?intro=off skips it (handy while designing). */
(function(){
  var q=new URLSearchParams(location.search).get('intro');
  function fire(name){document.dispatchEvent(new CustomEvent(name))}
  /* coming back to the home page from a studio page (or within it) doesn't replay it */
  var inSite=false; try{var ref=new URL(document.referrer);inSite=ref.origin===location.origin&&/\/(home|studios)\//.test(ref.pathname)&&/\/home\//.test(location.pathname)}catch(e){}
  if(q==='off'||(inSite&&q!=='full'&&q!=='short')){window.addEventListener('DOMContentLoaded',function(){fire('fitplus:open');fire('fitplus:done')});return}

  document.body.classList.add('locked');
  var wrap=document.createElement('div');
  wrap.id='intro'; wrap.setAttribute('aria-label','Fitplus — Thriving Life');
  wrap.innerHTML=
    '<div class="stack"><div class="logo">'+
      '<i class="f" style="--l:0;--r:12.6;--n:0"></i><i class="f" style="--l:12.6;--r:17.4;--n:1"></i>'+
      '<i class="f" style="--l:17.4;--r:32.9;--n:2"></i><i style="--l:32.9;--r:48.6;--n:3"></i>'+
      '<i style="--l:48.6;--r:60.8;--n:4"></i><i style="--l:60.8;--r:75.7;--n:5"></i>'+
      '<i style="--l:75.7;--r:100;--n:6"></i><i class="whole"></i></div>'+
      '<div class="tag"></div>'+
      '<div class="gate">'+
      '<button class="sound" aria-pressed="true"><span class="bars"><b></b><b></b><b></b></span><span class="lbl">Sound on</span></button></div>'+
    '</div><span class="ring"></span><svg aria-hidden="true"><path fill="#B36A43"/></svg><div class="load"><i></i></div>';
  document.body.appendChild(wrap);

  var intro=wrap, logo=wrap.querySelector('.logo'), path=wrap.querySelector('path'), ring=wrap.querySelector('.ring'),
      gate=wrap.querySelector('.gate'), load=wrap.querySelector('.load'), soundBtn=wrap.querySelector('.sound');

  /* Geometry of the "+" in logo pixels (artwork is 1400 × 218), measured from the brand file. */
  var P={cx:1309,cy:74.75,a:15.5,f:25,v:63,h:79.5}, RUST=[179,106,67], GREEN=[27,71,61];

  var seen=false; try{seen=localStorage.getItem('fitplus-intro-seen')==='1'}catch(e){}
  var mode=q==='full'||q==='short'?q:(seen?'short':'full');
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var soundOn=true; try{soundOn=localStorage.getItem('fitplus-sound')!=='off'}catch(e){}
  function paintSound(){soundBtn.setAttribute('aria-pressed',soundOn);soundBtn.querySelector('.lbl').textContent=soundOn?'Sound on':'Sound off'}
  paintSound();

  function clamp(x){return x<0?0:x>1?1:x}
  function outCubic(x){x=clamp(x);return 1-Math.pow(1-x,3)}
  function inOutCubic(x){x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
  function inOutQuart(x){x=clamp(x);return x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2}
  function lerp(a,b,t){return a+(b-a)*t}
  function mix(c1,c2,t){return 'rgb('+c1.map(function(v,i){return Math.round(lerp(v,c2[i],t))}).join(',')+')'}
  function n(v){return Math.round(v*100)/100}
  function target(){var r=logo.getBoundingClientRect(),u=r.width/1400;return {u:u,x:r.left+P.cx*u,y:r.top+P.cy*u}}

  function parts(cx,cy,k,v,h,f){
    var a=P.a*k,d='';f*=k;
    if(v>0) d+='M'+n(cx-a)+' '+n(cy-v*k)+'H'+n(cx+a)+'V'+n(cy+v*k)+'H'+n(cx-a)+'Z';
    if(h>0) d+='M'+n(cx-h*k)+' '+n(cy-a)+'H'+n(cx+h*k)+'V'+n(cy+a)+'H'+n(cx-h*k)+'Z';
    if(f>.2){
      d+='M'+n(cx+a)+' '+n(cy-a)+'V'+n(cy-a-f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx+a+f)+' '+n(cy-a)+'Z';
      d+='M'+n(cx+a)+' '+n(cy+a)+'H'+n(cx+a+f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx+a)+' '+n(cy+a+f)+'Z';
      d+='M'+n(cx-a)+' '+n(cy+a)+'V'+n(cy+a+f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx-a-f)+' '+n(cy+a)+'Z';
      d+='M'+n(cx-a)+' '+n(cy-a)+'H'+n(cx-a-f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx-a)+' '+n(cy-a-f)+'Z';
    }
    return d;
  }
  function outline(cx,cy,k){
    var a=P.a*k,f=P.f*k,v=P.v*k,h=P.h*k;
    return 'M'+n(cx-a)+' '+n(cy-v)+'H'+n(cx+a)+'V'+n(cy-a-f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx+a+f)+' '+n(cy-a)+
      'H'+n(cx+h)+'V'+n(cy+a)+'H'+n(cx+a+f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx+a)+' '+n(cy+a+f)+
      'V'+n(cy+v)+'H'+n(cx-a)+'V'+n(cy+a+f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx-a-f)+' '+n(cy+a)+
      'H'+n(cx-h)+'V'+n(cy-a)+'H'+n(cx-a-f)+'A'+n(f)+' '+n(f)+' 0 0 0 '+n(cx-a)+' '+n(cy-a-f)+'Z';
  }

  /* Browsers keep sound muted until the visitor clicks, taps or presses a key on the site.
     One audio context is made now and woken by the first such gesture, so the chime plays
     whenever it is allowed (straight away for returning visitors, after any click otherwise). */
  var AC=window.AudioContext||window.webkitAudioContext, actx=null;
  try{if(AC) actx=new AC()}catch(e){}
  function wake(){if(actx&&actx.state==='suspended') actx.resume()}
  ['pointerdown','keydown','touchstart'].forEach(function(ev){addEventListener(ev,wake,{capture:true,passive:true})});

  /* one soft bowl-like chime, synthesised in the browser (no audio file) */
  function chime(){
    if(!actx) return; wake();
    if(actx.state!=='running'){actx.addEventListener('statechange',function once(){if(actx.state==='running'){actx.removeEventListener('statechange',once);if(state==='open'&&performance.now()-openAt<900) chime()}});return}
    var ctx=actx, t=ctx.currentTime+.03, sr=ctx.sampleRate;
    var out=ctx.createGain(); out.gain.value=.9; out.connect(ctx.destination);
    var lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=3400;
    var dry=ctx.createGain(); dry.gain.value=.85; var wet=ctx.createGain(); wet.gain.value=.32;
    var verb=ctx.createConvolver(), len=Math.floor(sr*3.2), ir=ctx.createBuffer(2,len,sr);
    for(var c=0;c<2;c++){var d=ir.getChannelData(c);for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.4)}
    verb.buffer=ir;
    lp.connect(dry);dry.connect(out);lp.connect(verb);verb.connect(wet);wet.connect(out);
    function strike(f,at,vol,partials){
      partials.forEach(function(p){
        var o=ctx.createOscillator(),g=ctx.createGain();
        o.type='sine'; o.frequency.value=f*p[0];
        g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(p[1]*vol,at+.015);
        g.gain.exponentialRampToValueAtTime(.0001,at+p[2]);
        o.connect(g); g.connect(lp); o.start(at); o.stop(at+p[2]+.05);
      });
    }
    var bowl=[[1,1,5.8],[1.0045,.55,5.2],[2.71,.2,2.8],[5.12,.06,1.4]];
    strike(392,t,.15,bowl);
    strike(587.33,t+.22,.06,bowl);
  }

  var T=mode==='full'
    ? {draw:350,ring:1450,travel:2050,travelLen:1150,letters:2900,tag:3600,gate:4700,hold:700,sp:1}
    : {draw:150,ring:950,travel:1250,travelLen:950,letters:1900,tag:2400,gate:3200,hold:450,sp:.7};
  intro.style.setProperty('--t',T.letters+'ms');
  intro.style.setProperty('--tt',T.tag+'ms');

  var t0=performance.now(), state='intro', openAt=0, raf, loaded=document.readyState==='complete', waitingSince=0;
  addEventListener('load',function(){loaded=true});

  function frame(now){
    var t=now-t0, g=target(), W=innerWidth, H=innerHeight, kEnd=g.u, sp=T.sp;
    var k0=Math.min(88,W*.2)/(2*P.v);
    var p=outCubic((t-T.draw)/(850*sp)), h=outCubic((t-T.draw-380*sp)/(900*sp)), m=inOutCubic((t-T.travel)/T.travelLen);
    var cx=lerp(W/2,g.x,m), cy=lerp(H/2,g.y,m)-Math.sin(Math.PI*m)*Math.min(26,H*.03);
    var k=lerp(k0,kEnd,m), v=P.v*p, hh=lerp(P.v,P.h,m)*h, f=P.f*clamp((h-.45)/.55);
    var color=mix(RUST,GREEN,clamp((t-T.travel-200*sp)/(900*sp)));

    if(state==='waiting'){var w=(now-waitingSince)/1000;k*=1+.028*Math.sin(w*Math.PI*2/4.2)*clamp(w/1.5)}

    if(state==='open'){
      var o=now-openAt;
      k*=1+.1*Math.sin(Math.PI*clamp(o/520));
      if(o>420){
        var e=inOutQuart((o-420)/1500), need=0;
        [[0,0],[W,0],[0,H],[W,H]].forEach(function(c){var dx=Math.abs(c[0]-cx),dy=Math.abs(c[1]-cy);
          need=Math.max(need,Math.min(dx,dy)/(P.a*kEnd),Math.max(dx,dy)/(P.v*kEnd))});
        var clip='path(evenodd,"M-2 -2H'+(W+2)+'V'+(H+2)+'H-2Z'+outline(cx,cy,kEnd*lerp(1,need*1.12,e))+'")';
        intro.style.clipPath=clip; intro.style.webkitClipPath=clip;
        path.setAttribute('d','');
        if(o>1920){finish();return}
        raf=requestAnimationFrame(frame);return;
      }
    }

    path.setAttribute('d',parts(cx,cy,k,v,hh,f));
    path.setAttribute('fill',color);

    if(t>=T.ring&&!ring.classList.contains('on')){ring.style.left=W/2+'px';ring.style.top=H/2+'px';ring.classList.add('on')}
    load.firstElementChild.style.transform='scaleX('+Math.min(clamp(t/(T.gate-600)),loaded?1:.9)+')';
    if(t>T.gate-500&&loaded) load.classList.add('done');
    if(t>=T.letters+6*80+1150) logo.classList.add('settled');
    if(t>=T.tag+400) gate.classList.add('show');
    if(state==='intro'&&t>=T.gate&&loaded){state='waiting';waitingSince=now;setTimeout(begin,T.hold)}
    raf=requestAnimationFrame(frame);
  }

  function begin(){
    if(state==='open') return;
    if(soundOn) chime();
    try{localStorage.setItem('fitplus-intro-seen','1')}catch(e){}
    state='open'; openAt=performance.now();
    gate.classList.remove('show');
    setTimeout(function(){fire('fitplus:open')},420);
  }
  function finish(){cancelAnimationFrame(raf);intro.remove();document.body.classList.remove('locked');fire('fitplus:done')}

  intro.addEventListener('click',function(e){
    if(e.target.closest('.sound')){soundOn=!soundOn;paintSound();try{localStorage.setItem('fitplus-sound',soundOn?'on':'off')}catch(_){}return}
  });

  if(still){
    logo.classList.add('settled'); intro.querySelector('.tag').style.cssText='animation:none;opacity:1';
    var g=target(); path.setAttribute('d',parts(g.x,g.y,g.u,P.v,P.h,P.f)); path.setAttribute('fill',mix(GREEN,GREEN,1));
    load.classList.add('done'); gate.classList.add('show'); state='waiting';
    begin=function(){if(state==='open')return;state='open';if(soundOn)chime();try{localStorage.setItem('fitplus-intro-seen','1')}catch(e){}
      fire('fitplus:open');intro.style.transition='opacity .8s';intro.style.opacity=0;setTimeout(finish,850)};
    setTimeout(begin,1200);
    return;
  }
  requestAnimationFrame(function(){intro.classList.add('run');raf=requestAnimationFrame(frame)});
})();
