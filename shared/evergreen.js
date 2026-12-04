/* Fitplus — Evergreen, cinematic edition.
   Smooth scroll; the hero sheet settles back as you leave it; arches open like windows; headings rise
   word by word; the studios slide sideways while the page holds still; photos drift slower than the page. */
(function(){
  var body=document.body, top=document.getElementById('top');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile=matchMedia('(max-width:900px)');
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
  function clamp(x,a,b){return x<a?a:x>b?b:x}
  function ease(t){return 1-Math.pow(1-t,3)}

  /* smooth, slightly slowed scrolling; held still while the intro plays */
  var lenis=null;
  if(window.Lenis&&!reduce){
    lenis=new Lenis({lerp:.07,wheelMultiplier:.85,smoothWheel:true});
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
    lenis.stop();
    window.fitplusLenis=lenis;
  }
  function goTo(t){if(lenis) lenis.scrollTo(t,{offset:-10,duration:2}); else t.scrollIntoView({behavior:reduce?'auto':'smooth'})}
  document.addEventListener('fitplus:open',function(){body.classList.remove('pre');body.classList.add('go')});
  document.addEventListener('fitplus:done',function(){if(lenis) lenis.start()});

  /* the hero video: quiet, looping, and paused for people who prefer stillness */
  var video=$('.hero video');
  if(video){video.muted=true;if(reduce){video.removeAttribute('autoplay');video.pause()}else{var p=video.play();if(p&&p.catch)p.catch(function(){})}}

  /* menu for phones */
  var menuBtn=$('#menuBtn'), sheet=$('#sheetMenu');
  function menuOpen(){return menuBtn.getAttribute('aria-expanded')==='true'}
  function setMenu(open){
    menuBtn.setAttribute('aria-expanded',open);menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
    if(open){sheet.hidden=false;requestAnimationFrame(function(){sheet.classList.add('open')});if(lenis)lenis.stop();top.classList.remove('hide')}
    else{sheet.classList.remove('open');setTimeout(function(){if(!sheet.classList.contains('open'))sheet.hidden=true},500);if(lenis)lenis.start()}
  }
  menuBtn.addEventListener('click',function(){setMenu(!menuOpen())});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&menuOpen()){setMenu(false);menuBtn.focus()}});

  /* links: in-page ones glide, other pages fade out first */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var href=a.getAttribute('href')||'';
    if(href.charAt(0)==='#'){e.preventDefault();var t=href.length>1&&document.querySelector(href);
      var wasOpen=menuOpen(); if(wasOpen) setMenu(false);
      if(t) setTimeout(function(){goTo(t)},wasOpen?150:0);return}
    if(a.target||e.metaKey||e.ctrlKey||e.shiftKey||a.origin!==location.origin||(a.pathname===location.pathname&&a.search===location.search))return;
    e.preventDefault();body.classList.add('leaving');setTimeout(function(){location.href=a.href},520);
  });
  addEventListener('pageshow',function(e){if(e.persisted) body.classList.remove('leaving')});

  /* headings rise word by word */
  $$('.split').forEach(function(el){
    var i=0;
    (function walk(node){
      [].slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach(function(part){
            if(!part) return;
            if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return}
            var w=document.createElement('span');w.className='w';var s=document.createElement('span');s.textContent=part;s.style.setProperty('--i',i++);w.appendChild(s);frag.appendChild(w);
          });
          node.replaceChild(frag,n);
        } else if(n.nodeType===1) walk(n);
      });
    })(el);
  });

  /* reveal on scroll: rises, opening arches, word-by-word headings */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  $$('.rv,.split').forEach(function(el){io.observe(el)});
  /* a fully closed arch has no visible area, so watch its container and open the arches inside */
  var aio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('.reveal',e.target).forEach(function(r){r.classList.add('in')});aio.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -8% 0px'});
  $$('.reveal').forEach(function(el){aio.observe(el.parentElement)});

  /* numbers count up gently when they arrive */
  $$('[data-count]').forEach(function(el){
    var end=parseInt(el.getAttribute('data-count'),10); if(reduce||isNaN(end)) return;
    el.textContent='0';
    var cio=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;cio.disconnect();
      var t0=performance.now(), dur=1800+Math.min(end,80)*12;
      (function tick(now){var p=clamp((now-t0)/dur,0,1);el.textContent=Math.round(end*ease(p));if(p<1)requestAnimationFrame(tick)})(t0);
    },{threshold:.6});
    cio.observe(el);
  });

  /* questions open softly, one at a time */
  var qs=$$('#qs .q');
  qs.forEach(function(q){$('button',q).addEventListener('click',function(){
    var open=!q.classList.contains('open');
    qs.forEach(function(o){o.classList.remove('open');$('button',o).setAttribute('aria-expanded','false')});
    if(open){q.classList.add('open');this.setAttribute('aria-expanded','true')}
    setTimeout(function(){if(lenis) lenis.resize()},900);
  })});

  /* the form is a demo: say so instead of sending anything */
  var form=$('#joinForm');
  form.addEventListener('submit',function(e){e.preventDefault();$('.sent',form).hidden=false;$('button',form).textContent='Thank you'});

  /* the normal pointer is used everywhere (no following aura) */
  var cur=null, cx=-100, cy=-100, tx=-100, ty=-100;
  if(false){
    var label=cur.firstElementChild;
    addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cur.classList.add('on')});
    document.addEventListener('pointerleave',function(){cur.classList.remove('on')});
    document.addEventListener('pointerover',function(e){
      var c=e.target.closest('[data-cursor]'), l=e.target.closest('a,button');
      cur.classList.toggle('big',!!c); label.textContent=c?c.getAttribute('data-cursor'):'';
      cur.classList.toggle('link',!c&&!!l);
    });
  } else cur=null;

  /* the studios drift slowly right to left, forever: a second, hidden-from-readers copy follows the first */
  var studios=$('#studios'), cards=$('#cards'), railBar=$('#railBar'), dist=0;
  if(cards&&!cards.dataset.loop){
    cards.dataset.loop='1';
    [].slice.call(cards.children).forEach(function(c){var k=c.cloneNode(true);k.setAttribute('aria-hidden','true');k.tabIndex=-1;cards.appendChild(k)});
  }
  function layout(){
    studios.style.height='';dist=0;
    if(lenis) lenis.resize();
  }
  layout(); addEventListener('resize',layout); addEventListener('load',layout);
  if(mobile.addEventListener) mobile.addEventListener('change',layout);
  $$('#cards img').forEach(function(img){if(!img.complete)img.addEventListener('load',layout,{once:true})});

  /* everything tied to the scroll position.
     Positions are measured once (and again only when the layout changes), so a frame does no layout work,
     and the scroll-linked pieces only update when the page has actually moved. */
  var heroFrame=$('#heroFrame'), heroMedia=$('#heroMedia'), heroCopy=$('#heroCopy'), pauseFrame=$('#pauseFrame'),
      mq=$('#mq'), steps=$('#steps'), stepLine=$('#stepLine'), stepEls=$$('.step'),
      pars=$$('.par').map(function(el){return {el:el,box:el.parentElement,sp:parseFloat(el.getAttribute('data-speed')||-6)}}),
      tones=$$('[data-tone]').map(function(el){return {el:el,light:el.getAttribute('data-tone')==='light'}}),
      navLinks=$$('.top .links a'), navSecs=navLinks.map(function(a){return {el:document.querySelector(a.getAttribute('href'))}}),
      pauseBox={el:pauseFrame.parentElement}, stepsBox={el:steps}, studiosBox={el:studios},
      lastY=-1, mqX=0, mqHalf=0, mqOn=true, lastT=performance.now(), lastScroll=window.scrollY, dirty=true;

  function measure(){
    var y=window.scrollY;
    function m(o){if(!o.el)return;var r=o.el.getBoundingClientRect();o.top=r.top+y;o.h=r.height}
    tones.forEach(m);navSecs.forEach(m);m(pauseBox);m(stepsBox);m(studiosBox);
    pars.forEach(function(p){var r=p.box.getBoundingClientRect();p.top=r.top+y;p.h=r.height});
    mqHalf=mq.scrollWidth/2;
    dirty=true;
  }
  var mPending=false;
  function remeasure(){if(mPending)return;mPending=true;requestAnimationFrame(function(){mPending=false;measure()})}
  measure();
  addEventListener('resize',remeasure);addEventListener('load',remeasure);
  if(window.ResizeObserver) new ResizeObserver(remeasure).observe(document.body);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(remeasure);

  /* the video and the drifting words only work while you can see them */
  if(window.IntersectionObserver){
    new IntersectionObserver(function(es){if(!video||reduce)return;if(es[0].isIntersecting){var p=video.play();if(p&&p.catch)p.catch(function(){})}else video.pause()}).observe(heroFrame);
    new IntersectionObserver(function(es){mqOn=es[0].isIntersecting}).observe(mq);
  }

  function frame(now){
    var y=window.scrollY, H=innerHeight, dy=y-lastScroll, dt=Math.min(64,now-lastT); lastT=now; lastScroll=y;
    var moved=dirty||y!==lastY; dirty=false;

    if(moved){
      /* header: hides while reading down; turns light over the cream rooms */
      if(!menuOpen()&&lastY>=0){
        if(y>H*.8&&y>lastY+4) top.classList.add('hide'); else if(y<lastY-4||y<H*.8) top.classList.remove('hide');
      }
      var light=false, line=y+44;
      /* sections overlap where one slides over the next, so the one on top (last in the page) decides */
      for(var i=tones.length-1;i>=0;i--){var t=tones[i];if(t.top<=line&&t.top+t.h>line){light=t.light;break}}
      top.classList.toggle('light',light&&!menuOpen());

      /* the menu marks the room you're in */
      var mid=y+H*.4;
      for(var n=0;n<navSecs.length;n++){var ns=navSecs[n];if(ns.el) navLinks[n].classList.toggle('here',ns.top<=mid&&ns.top+ns.h>mid)}
    }

    if(!reduce){
      if(moved){
        /* hero: the sheet of light settles back, its corners soften, the words drift away */
        if(y<H*1.3||lastY<H*1.3){
          var hp=clamp(y/H,0,1);
          heroFrame.style.transform='translate3d(0,'+(hp*H*.18).toFixed(1)+'px,0) scale('+(1-hp*.1).toFixed(4)+')';
          heroFrame.style.setProperty('--r',(hp*120).toFixed(1)+'px');
          heroMedia.style.transform='translate3d(0,'+(hp*-6).toFixed(2)+'%,0) scale('+(1+hp*.08).toFixed(4)+')';
          heroCopy.style.transform='translate3d(0,'+(hp*-60).toFixed(1)+'px,0)';heroCopy.style.opacity=(1-hp*1.5).toFixed(3);
        }

        /* photos drift at their own pace */
        for(var p=0;p<pars.length;p++){var pa=pars[p], t0=pa.top-y;
          if(t0+pa.h>-200&&t0<H+200){var c=(t0+pa.h/2-H/2)/H;pa.el.style.translate='0 '+(c*pa.sp).toFixed(2)+'%'}}

        /* the studios walk sideways */
        if(dist>0){var sp2=clamp((y-studiosBox.top)/dist,0,1);
          cards.style.transform='translate3d('+(-sp2*dist).toFixed(1)+'px,0,0)';railBar.style.transform='scaleX('+sp2.toFixed(4)+')'}

        /* the path between the three steps draws itself and lights each one */
        var st=stepsBox.top-y, lp;
        if(mobile.matches){lp=clamp((H*.7-st)/stepsBox.h,0,1);stepLine.style.transform='scaleY('+lp.toFixed(3)+')'}
        else{lp=clamp((H*.8-st)/(H*.55),0,1);stepLine.style.transform='scaleX('+lp.toFixed(3)+')'}
        for(var s=0;s<stepEls.length;s++) stepEls[s].classList.toggle('lit',lp>=s/stepEls.length+.02);

        /* the pause opens like a window as you reach it */
        var pt=pauseBox.top-y;
        if(pt<H*1.2&&pt+pauseBox.h>-H*.2){var pp=clamp((H-pt)/(H*.9),0,1);pauseFrame.style.transform='scale('+(.9+ease(pp)*.1).toFixed(4)+')'}
      }

      /* outlined words drift on their own, faster while you scroll — only while on screen */
      if(mqOn){
        mqX-=dt*.035+Math.abs(dy)*.5;
        if(mqHalf>0&&-mqX>mqHalf) mqX+=mqHalf;
        mq.style.transform='translate3d('+mqX.toFixed(1)+'px,0,0)';
      }

      /* the aura follows the pointer with a little lag, and rests once it arrives */
      if(cur&&(Math.abs(tx-cx)>.2||Math.abs(ty-cy)>.2)){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)'}
    }

    lastY=y;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
