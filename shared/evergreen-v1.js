/* Fitplus — Evergreen home page: smooth scroll, reveals, the 80 counter, studio tabs,
   drifting words, parallax pictures and the scroll progress line. Works in every modern browser. */
(function(){
  var body=document.body, top=document.getElementById('top');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
  function clamp(x,a,b){return x<a?a:x>b?b:x}

  /* smooth, slightly slowed scrolling; held still while the intro plays */
  var lenis=null;
  if(window.Lenis&&!reduce){
    lenis=new Lenis({lerp:.075,wheelMultiplier:.9,smoothWheel:true});
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
    lenis.stop();
    window.fitplusLenis=lenis;
  }
  function goTo(t){if(lenis) lenis.scrollTo(t,{offset:-20,duration:1.8}); else t.scrollIntoView({behavior:reduce?'auto':'smooth'})}
  document.addEventListener('fitplus:open',function(){body.classList.remove('pre');body.classList.add('go')});
  document.addEventListener('fitplus:done',function(){if(lenis) lenis.start()});

  /* menu for phones */
  var menuBtn=$('#menuBtn'), sheet=$('#sheet');
  function setMenu(open){
    menuBtn.setAttribute('aria-expanded',open);menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
    if(open){sheet.hidden=false;requestAnimationFrame(function(){sheet.classList.add('open')});if(lenis)lenis.stop();top.classList.remove('hide')}
    else{sheet.classList.remove('open');setTimeout(function(){if(!sheet.classList.contains('open'))sheet.hidden=true},500);if(lenis)lenis.start()}
  }
  menuBtn.addEventListener('click',function(){setMenu(menuBtn.getAttribute('aria-expanded')!=='true')});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&menuBtn.getAttribute('aria-expanded')==='true'){setMenu(false);menuBtn.focus()}});

  /* links: in-page ones glide, links to studio pages fade the page out first */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var href=a.getAttribute('href')||'';
    if(href.charAt(0)==='#'){e.preventDefault();var t=href.length>1&&document.querySelector(href);
      if(menuBtn.getAttribute('aria-expanded')==='true') setMenu(false);
      if(t) setTimeout(function(){goTo(t)},sheet.hidden?0:120);return}
    if(a.target||e.metaKey||e.ctrlKey||e.shiftKey||a.origin!==location.origin||(a.pathname===location.pathname&&a.search===location.search))return;
    e.preventDefault();body.classList.add('leaving');setTimeout(function(){location.href=a.href},520);
  });
  addEventListener('pageshow',function(e){if(e.persisted) body.classList.remove('leaving')});

  /* reveal on scroll */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* the 80 counts up when it comes into view */
  var count=$('#count');
  if(count&&!reduce){
    count.textContent='0';
    var cio=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;cio.disconnect();
      var t0=performance.now();
      (function tick(now){var p=clamp((now-t0)/2200,0,1),e=1-Math.pow(1-p,4);count.textContent=Math.round(80*e);if(p<1)requestAnimationFrame(tick)})(t0);
    },{threshold:.5});
    cio.observe(count);
  }

  /* statement words light up as you read down */
  var st=$('#statement'), words=[];
  if(st&&!reduce){
    st.innerHTML=st.innerHTML.replace(/(<em>)|(<\/em>)|([^\s<]+)/g,function(m,a,b,w){return a||b||'<span class="w">'+w+'</span>'});
    words=$$('.w',st);
  }

  /* studio tabs: click or arrow keys; the new studio fades in */
  var tabs=$$('#tabs [role="tab"]'), panels=tabs.map(function(t){return document.getElementById(t.getAttribute('aria-controls'))});
  function show(i,focus){
    tabs.forEach(function(t,j){var on=j===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[j].hidden=!on;panels[j].classList.toggle('on',on)});
    var p=panels[i];p.classList.remove('enter');void p.offsetWidth;if(!reduce)p.classList.add('enter');
    if(focus) tabs[i].focus();
    if(lenis) lenis.resize();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(i)});
    t.addEventListener('keydown',function(e){
      var k=e.key,n=tabs.length,j=k==='ArrowRight'?(i+1)%n:k==='ArrowLeft'?(i-1+n)%n:k==='Home'?0:k==='End'?n-1:-1;
      if(j>-1){e.preventDefault();show(j,true)}
    });
  });

  /* questions open softly, one at a time */
  var qs=$$('#qs .q');
  qs.forEach(function(q){$('button',q).addEventListener('click',function(){
    var open=!q.classList.contains('open');
    qs.forEach(function(o){o.classList.remove('open');$('button',o).setAttribute('aria-expanded','false')});
    if(open){q.classList.add('open');this.setAttribute('aria-expanded','true')}
    setTimeout(function(){if(lenis) lenis.resize()},800);
  })});

  /* the form is a demo: say so instead of sending anything */
  var form=$('#joinForm');
  form.addEventListener('submit',function(e){e.preventDefault();$('.sent',form).hidden=false;$('button',form).textContent='Thank you'});

  /* a soft warm light follows the pointer across the hero */
  var hero=$('#hero'), glow=$('#glow');
  if(matchMedia('(hover:hover)').matches&&!reduce){
    hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();glow.style.transform='translate3d('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px,0)'});
  }

  /* everything tied to the scroll position, once per frame */
  var prog=$('#prog'), heroCopy=$('#heroCopy'), mq=$('#mq'), stepsEl=$('#steps'), stepLine=$('#stepLine'),
      pauseImg=$('#pauseImg'), joinImg=$('#joinImg'), darkHero=hero,
      navLinks=$$('.top .links a'), navSecs=navLinks.map(function(a){return document.querySelector(a.getAttribute('href'))}),
      lastY=0, mqX=0, lastT=performance.now(), lastScroll=window.scrollY;

  function drift(img){if(!img)return;var r=img.parentNode.parentNode.getBoundingClientRect(),H=innerHeight;
    if(r.bottom>0&&r.top<H){var c=(r.top+r.height/2-H/2)/H;img.style.transform='translate3d(0,'+(c*-9).toFixed(2)+'%,0)'}}

  function frame(now){
    var y=window.scrollY, H=innerHeight, docH=document.documentElement.scrollHeight-H;
    prog.style.transform='scaleX('+(docH>0?clamp(y/docH,0,1):0).toFixed(4)+')';

    /* header: clear over the hero, solid green after; tucks away while reading down */
    top.classList.toggle('scrolled',y>H*.6);
    if(menuBtn.getAttribute('aria-expanded')!=='true'){
      if(y>H&&y>lastY+4) top.classList.add('hide'); else if(y<lastY-4||y<H) top.classList.remove('hide');
    }
    lastY=y;

    if(!reduce){
      /* hero copy settles back and fades as you leave */
      var hp=Math.min(1,y/H);
      heroCopy.style.transform='translate3d(0,'+(y*.25).toFixed(1)+'px,0)';heroCopy.style.opacity=(1-hp*1.2).toFixed(3);

      /* outlined words drift on their own and speed up with the scroll */
      var dt=Math.min(64,now-lastT), dy=y-lastScroll; lastT=now; lastScroll=y;
      mqX-=dt*.045+Math.abs(dy)*.6;
      var half=mq.scrollWidth/2; if(half>0&&-mqX>half) mqX+=half;
      mq.style.transform='translate3d('+mqX.toFixed(1)+'px,0,0)';

      /* the line above the three steps draws itself */
      var sr=stepsEl.getBoundingClientRect();
      stepLine.style.transform='scaleX('+clamp((H*.85-sr.top)/(H*.6),0,1).toFixed(3)+')';

      /* photos drift slower than the page */
      drift(pauseImg);drift(joinImg);

      /* statement words */
      if(words.length){var r=st.getBoundingClientRect(),p=(H*.85-r.top)/(H*.5+r.height),k=clamp(p,0,1)*words.length;
        for(var w=0;w<words.length;w++) words[w].classList.toggle('lit',w<k)}
    }

    /* the nav marks the section you're in */
    var mid=H*.4;
    for(var i=0;i<navSecs.length;i++){var s=navSecs[i];if(!s)continue;var b=s.getBoundingClientRect();navLinks[i].classList.toggle('here',b.top<=mid&&b.bottom>mid)}

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
