/* Fitplus — studio pages: smooth scroll, the slowly changing wall, soft reveals and small scroll-linked moments. */
(function(){
  var body=document.body, top=document.getElementById('top');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* smooth, slightly slowed scrolling */
  var lenis=null;
  if(window.Lenis&&!reduce){
    lenis=new Lenis({lerp:.07,wheelMultiplier:.85,smoothWheel:true});
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
    window.fitplusLenis=lenis;
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var href=a.getAttribute('href')||'';
    if(href.charAt(0)==='#'){e.preventDefault();var t=document.querySelector(href);if(!t)return;
      if(lenis) lenis.scrollTo(t,{duration:2}); else t.scrollIntoView({behavior:'smooth'});return}
    /* other pages on this site: let the wall fade over before leaving */
    if(a.target||e.metaKey||e.ctrlKey||e.shiftKey||a.origin!==location.origin) return;
    e.preventDefault();body.classList.add('leaving');setTimeout(function(){location.href=a.href},560);
  });
  addEventListener('pageshow',function(e){if(e.persisted) body.classList.remove('leaving')});
  requestAnimationFrame(function(){requestAnimationFrame(function(){body.classList.add('go')})});

  /* reveal on scroll */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rv,.svc li,.prose p.usp').forEach(function(el){io.observe(el)});

  /* the quote over the pause picture lights up word by word */
  var quote=document.getElementById('quote'), words=[];
  if(quote){quote.innerHTML=quote.textContent.replace(/(\S+)/g,'<span class="w">$1</span>');words=[].slice.call(quote.querySelectorAll('.w'))}

  /* colour of the wall, blended between sections */
  var secs=[].slice.call(document.querySelectorAll('[data-tone]')).map(function(el){return {el:el,c:hex(el.dataset.tone)}});
  function hex(h){h=h.replace('#','');return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})}
  function mix(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})}
  function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}

  var heroCopy=document.getElementById('heroCopy'), heroImg=document.getElementById('heroImg'), wall=document.getElementById('wall'),
      pauseImg=document.getElementById('pauseImg'), track=document.getElementById('track'), rule=document.getElementById('rule'),
      stops=[].slice.call(document.querySelectorAll('.stop')), darks=[].slice.call(document.querySelectorAll('[data-dark]')), mobile=matchMedia('(max-width:900px)'), lastY=0, shownBg='';

  function frame(){
    var y=window.scrollY, H=innerHeight, probe=y+H*.6;

    var col=secs[0].c;
    for(var i=0;i<secs.length;i++){
      var r=secs[i].el.getBoundingClientRect(), a=r.top+y, b=a+r.height;
      if(probe>=a&&probe<b){
        var next=secs[i+1]?secs[i+1].c:secs[i].c, span=Math.min(r.height*.45,H*.9), t=Math.max(0,(probe-(b-span))/span);
        col=mix(secs[i].c,next,ease(Math.min(1,t)));break;
      }
      if(i===secs.length-1&&probe>=b) col=secs[i].c;
    }
    var bg='rgb('+col.join(',')+')';
    if(bg!==shownBg){body.style.background=bg;document.documentElement.style.background=bg;
      top.style.setProperty('--bgc','rgba('+col.join(',')+',.92)');body.style.setProperty('--bgnow',bg);shownBg=bg}
    var lum=(col[0]*.299+col[1]*.587+col[2]*.114)/255;
    body.classList.toggle('dark',lum<.6);
    /* sections overlap where one slides over the next, so the one on top (last in the page) decides */
    var od=false;for(var d=secs.length-1;d>=0;d--){var dr=secs[d].el.getBoundingClientRect();if(dr.top<=42&&dr.bottom>=42){od=secs[d].el.hasAttribute('data-dark');break}}
    top.classList.toggle('on-dark',od);
    if(wall) wall.style.opacity=Math.max(0,Math.min(1,(lum-.55)/.3)).toFixed(3);

    top.classList.toggle('scrolled',y>40);
    if(y>H&&y>lastY+3) top.classList.add('hide'); else if(y<lastY-3||y<H) top.classList.remove('hide');
    lastY=y;

    /* hero settles back as you leave it */
    var hp=Math.min(1,y/H);
    heroCopy.style.transform='translate3d(0,'+(y*.2).toFixed(1)+'px,0)';heroCopy.style.opacity=(1-hp*1.25).toFixed(3);
    heroImg.style.translate='0 '+(y*.08).toFixed(1)+'px';

    /* pause picture drifts slower than the page, its quote lights up */
    if(pauseImg){var pr=pauseImg.parentNode.getBoundingClientRect();
      if(pr.bottom>0&&pr.top<H){var c=(pr.top+pr.height/2-H/2)/H;pauseImg.style.transform='translate3d(0,'+(-c*8).toFixed(2)+'%,0)'}
      var qr=quote.getBoundingClientRect(),qp=(H*.85-qr.top)/(H*.4+qr.height),k=Math.max(0,Math.min(1,qp))*words.length;
      for(var w=0;w<words.length;w++) words[w].classList.toggle('lit',w<k)}

    /* the path line draws itself and lights each stop as it reaches it */
    if(track){var tr=track.getBoundingClientRect(), tp;
      if(mobile.matches){tp=Math.max(0,Math.min(1,(H*.7-tr.top)/tr.height));rule.style.width='';rule.style.height=(tp*100).toFixed(2)+'%'}
      else{tp=Math.max(0,Math.min(1,(H*.82-tr.top)/(H*.5)));rule.style.height='';rule.style.width=(tp*100).toFixed(2)+'%'}
      for(var s=0;s<stops.length;s++) stops[s].classList.toggle('lit',tp>=(s/stops.length)+.02)}

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* questions open softly, one at a time */
  var qs=[].slice.call(document.querySelectorAll('.q'));
  qs.forEach(function(q){q.querySelector('button').addEventListener('click',function(){
    var open=!q.classList.contains('open');
    qs.forEach(function(o){o.classList.remove('open');o.querySelector('button').setAttribute('aria-expanded','false')});
    if(open){q.classList.add('open');this.setAttribute('aria-expanded','true')}
    setTimeout(function(){if(lenis) lenis.resize()},950);
  })});

  /* shadows lean a little with the pointer */
  var lean=document.getElementById('lean');
  if(lean) addEventListener('pointermove',function(e){lean.style.transform='translate3d('+((e.clientX/innerWidth-.5)*-26).toFixed(1)+'px,'+((e.clientY/innerHeight-.5)*-16).toFixed(1)+'px,0)'});
})();
