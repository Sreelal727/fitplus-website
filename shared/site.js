/* Fitplus — shared behaviour for every landing-page option:
   header, the sections below the hero, smooth scrolling, soft reveals and gentle parallax.
   A page sets <body data-option="Breathe" data-hero="dark|light"> and puts <div id="rest"></div> after its hero. */
(function(){
  var body=document.body, opt=body.dataset.option||'', dark=body.dataset.hero==='dark';
  function withIntro(v){var p=new URLSearchParams(location.search);p.set('intro',v);return '?'+p.toString()}
  body.classList.add('pre');

  /* header */
  var top=document.createElement('header');
  top.className='top'+(dark?' on-dark':'');
  top.innerHTML='<div class="wrap"><a href="#"><img class="logo light" src="../assets/brand/logo_light.png" alt="Fitplus">'+
    '<img class="logo dark" src="../assets/brand/logo_dark.png" alt=""></a>'+
    '<nav><a href="#care">Care</a><a href="#pause">The club</a><a href="#join">Membership</a><a href="#visit">Visit</a></nav>'+
    '<a class="cta" href="#join">Enquire</a></div>';
  body.prepend(top);

  /* the sections below the hero — identical on every option so only the hero differs */
  /* the six departments of Hawaii Fit Plus, in the client's order */
  var care=[
    ['fitness','Fitness & Recovery','Guided EMS sessions with a coach, then a recovery suite to rebuild.',['EMS training','Aerobic studio','Red light, sauna & ice bath'],'Sharaf Mishal','fitness'],
    ['physio','Physio & Rehab','We find the cause of pain, not just where it shows up.',['Physiotherapy','Post-surgery rehab','Wellness massage'],'Dr Mashood','physio'],
    ['mind','Mental Wellness','Private, unhurried sessions. What you share stays in the room.',['One-to-one counselling','Stress & sleep','Habit coaching'],'Shifa Gafoor','mind'],
    ['skin','Skin Clinic','Every plan begins with a doctor’s consultation, not a price list.',['Skin treatments','Body toning','Doctor-approved skincare'],'Dr Salmanul Faris','skin'],
    ['cafe','Resto Cafe','Fresh high-protein food, matched to your nutrition plan.',['High-protein meals','Half-cooked food to take home','Supplements'],'Shameer P','cafe'],
    ['styling','Personal Grooming','A calm, private salon by appointment. No waiting, no rush.',['Haircuts & beard care','Hair & scalp treatments','Occasion grooming'],'Sajeer','grooming']
  ];
  var rest=document.getElementById('rest');
  if(rest){
    rest.innerHTML=
      '<section class="sec statement"><div class="wrap"><span class="eyebrow rv">The Fitplus way</span>'+
      '<p id="statement">Your coach, your dermatologist, your physio and your dietitian, under one roof and <em>talking to each other</em>, so you never have to hold it all together alone.</p></div></section>'+
      '<section class="sec" id="care" style="padding-top:0"><div class="wrap">'+
        '<div class="care-head"><div><span class="eyebrow rv">Everything you need, gently connected</span><h2 class="serif rv">Hawaii <em style="color:var(--sage)">Fit Plus</em></h2></div>'+
        '<p class="rv d1">Six departments under one name. Each has its own lead specialist, and all of them work from the same plan for you.</p></div>'+
        '<div class="cards">'+care.map(function(c,i){return '<a class="card rv d'+(i%3)+'" href="../studios/'+c[5]+'.html"><div class="ph"><img src="../assets/photos/'+c[0]+'.jpg" alt="" loading="lazy"></div>'+
          '<div class="txt"><span class="n">0'+(i+1)+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p><ul>'+c[3].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
          '<div class="lead"><span>Lead: <b>'+c[4]+'</b></span><span class="det">Details →</span></div></div></a>'}).join('')+
        '</div></div></section>'+
      '<section class="pause" id="pause"><img data-speed=".14" src="../assets/photos/massage.jpg" alt="" loading="lazy">'+
        '<div><blockquote class="rv">Balance is a practice, not a destination.</blockquote><small class="rv d1">Fitplus · Thriving Life</small></div></section>'+
      '<section class="sec join" id="join"><div class="wrap"><span class="eyebrow rv">Membership</span>'+
        '<h2 class="serif rv d1">By membership only, and <em>deliberately few.</em></h2>'+
        '<p class="rv d2">Fitplus is an annual subscription. We keep the numbers small so every member has time, space and a specialist’s full attention.</p>'+
        '<a class="btn rv d3" href="#visit">Request an invitation <i></i></a></div></section>'+
      '<footer class="foot" id="visit"><div class="wrap"><div class="cols">'+
        '<div><img src="../assets/brand/logo_light.png" alt="Fitplus"><p>A private wellness club by Hawaii.</p></div>'+
        '<div><h4>Visit</h4><p>Club address goes here<br>City, State PIN</p></div>'+
        '<div><h4>Hours</h4><p>Opening hours go here<br>Cafe hours go here</p></div>'+
        '<div><h4>Talk to us</h4><p>Phone goes here<br>hello@example.com</p></div></div>'+
        '<div class="demo"><b>Option '+opt+'</b><a href="'+withIntro('full')+'">Replay first visit</a><a href="'+withIntro('short')+'">Replay return visit</a><a href="../">See all options</a></div>'+
      '</div></footer>';
  }

  /* statement words light up as you read down */
  var st=document.getElementById('statement'), words=[];
  if(st){
    st.innerHTML=st.innerHTML.replace(/(<em>)|(<\/em>)|([^\s<]+)/g,function(m,a,b,w){return a||b||'<span class="w">'+w+'</span>'});
    words=[].slice.call(st.querySelectorAll('.w'));
  }

  /* smooth scrolling (Lenis) with a plain fallback */
  var lenis=null;
  if(window.Lenis&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    lenis=new Lenis({lerp:.075,wheelMultiplier:.9,smoothWheel:true});
    window.fitplusLenis=lenis;
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
    document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href');
      e.preventDefault();lenis.scrollTo(id==='#'?0:id,{duration:1.8,offset:-40})});
    lenis.stop();
  }
  document.addEventListener('fitplus:open',function(){body.classList.remove('pre')});
  document.addEventListener('fitplus:done',function(){if(lenis)lenis.start()});

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

  var par=[].slice.call(document.querySelectorAll('[data-speed]')), lastY=0, hero=document.querySelector('.hero');
  function tick(){
    var y=window.scrollY, H=innerHeight;
    var heroH=hero?hero.offsetHeight:H;
    top.classList.toggle('solid',y>heroH-90);
    top.classList.toggle('hide',y>heroH&&y>lastY+2);
    if(y<lastY-2) top.classList.remove('hide');
    lastY=y;
    par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<-100||r.top>H+100)return;
      var c=(r.top+r.height/2-H/2)/H;el.style.transform='translate3d(0,'+(-c*parseFloat(el.dataset.speed)*100).toFixed(2)+'%,0)'});
    if(words.length){var r=st.getBoundingClientRect(),p=(H*.82-r.top)/(H*.45+r.height),k=Math.max(0,Math.min(1,p))*words.length;
      words.forEach(function(w,i){w.classList.toggle('lit',i<k)})}
    if(window.fitplusHeroScroll) window.fitplusHeroScroll(y,H);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
