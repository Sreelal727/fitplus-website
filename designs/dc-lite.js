/* dc-lite — a tiny local stand-in for the Claude Design runtime, so the five design versions
   can be opened straight from localhost. Supports what those pages use: {{ holes }}, <sc-for>,
   <sc-if>, onClick handlers, state + setState, and <helmet> (moved into <head>). */
(function(){
  var tpl=document.getElementById('dc'), mount=document.getElementById('app');
  var src=document.querySelector('script[data-dc-script]');
  function DCLogic(props){this.props=props||{};this.state={}}
  DCLogic.prototype.setState=function(p){Object.assign(this.state,typeof p==='function'?p(this.state):p);schedule()};
  DCLogic.prototype.forceUpdate=function(){schedule()};
  var Component=new Function('DCLogic',src.textContent+'\n;return Component;')(DCLogic);
  var comp=new Component({});
  if(!comp.state) comp.state={};

  /* <helmet>: fonts and styles go to <head> once */
  var helmet=tpl.content.querySelector('helmet');
  if(helmet){[].slice.call(helmet.childNodes).forEach(function(n){if(n.nodeType===1)document.head.appendChild(n.cloneNode(true))});helmet.remove()}

  var HOLE=/\{\{\s*([^}]+?)\s*\}\}/g, WHOLE=/^\{\{\s*([^}]+?)\s*\}\}$/;
  function lookup(path,scopes){
    path=path.trim();
    if(path==='true')return true; if(path==='false')return false; if(path==='null')return null;
    if(/^-?\d+(\.\d+)?$/.test(path))return parseFloat(path);
    if(/^'.*'$|^".*"$/.test(path))return path.slice(1,-1);
    var parts=path.split('.'), head=parts[0], v;
    for(var i=scopes.length-1;i>=0;i--){if(head in scopes[i]){v=scopes[i][head];break}}
    for(var j=1;j<parts.length&&v!=null;j++) v=v[parts[j]];
    return v;
  }
  function interp(s,scopes){return s.replace(HOLE,function(m,p){var v=lookup(p,scopes);return v==null?'':String(v)})}

  function build(node,scopes,out){
    if(node.nodeType===3){out.push(document.createTextNode(interp(node.nodeValue,scopes)));return}
    if(node.nodeType!==1)return;
    var tag=node.tagName.toLowerCase();
    if(tag==='sc-for'){
      var m=(node.getAttribute('list')||'').match(WHOLE), list=m?lookup(m[1],scopes):[], as=node.getAttribute('as')||'item';
      (list||[]).forEach(function(item,idx){var sc={};sc[as]=item;sc.$index=idx;
        [].forEach.call(node.childNodes,function(c){build(c,scopes.concat([sc]),out)})});
      return;
    }
    if(tag==='sc-if'){
      var mv=(node.getAttribute('value')||'').match(WHOLE);
      if(mv&&lookup(mv[1],scopes)) [].forEach.call(node.childNodes,function(c){build(c,scopes,out)});
      return;
    }
    var el=document.createElementNS(node.namespaceURI,node.localName);
    el.__h={};
    [].forEach.call(node.attributes,function(a){
      var name=a.name, val=a.value;
      if(name.indexOf('hint-')===0)return;
      var w=val.match(WHOLE);
      if(/^on[a-z]+$/.test(name)&&w){var fn=lookup(w[1],scopes);if(typeof fn==='function')el.__h[name.slice(2)]=fn;return}
      if(w){var v=lookup(w[1],scopes);if(v===false||v==null)return;el.setAttribute(name,v===true?'':String(v));return}
      el.setAttribute(name,interp(val,scopes));
    });
    var kids=[];[].forEach.call((node.content||node).childNodes,function(c){build(c,scopes,kids)});
    kids.forEach(function(k){el.appendChild(k)});
    out.push(el);
  }

  /* patch the live page from a freshly built copy, so nothing replays its entrance animation */
  function handle(e){var h=e.currentTarget.__h&&e.currentTarget.__h[e.type];if(h)h(e)}
  function sync(live,next){
    var la=live.attributes, i;
    for(i=la.length-1;i>=0;i--){if(!next.hasAttribute(la[i].name))live.removeAttribute(la[i].name)}
    [].forEach.call(next.attributes,function(a){if(live.getAttribute(a.name)!==a.value)live.setAttribute(a.name,a.value)});
    var oldH=live.__h||{}, newH=next.__h||{};
    Object.keys(newH).forEach(function(ev){if(!oldH[ev])live.addEventListener(ev,handle)});
    Object.keys(oldH).forEach(function(ev){if(!newH[ev])live.removeEventListener(ev,handle)});
    live.__h=newH;
    morph(live,[].slice.call(next.childNodes));
  }
  function bindAll(el){if(el.__h)Object.keys(el.__h).forEach(function(ev){el.addEventListener(ev,handle)});[].forEach.call(el.children||[],bindAll)}
  function morph(parent,nodes){
    var cur=[].slice.call(parent.childNodes);
    nodes.forEach(function(n,i){
      var o=cur[i];
      if(!o){parent.appendChild(n);if(n.nodeType===1)bindAll(n);return}
      if(o.nodeType!==n.nodeType||(o.nodeType===1&&o.tagName!==n.tagName)){parent.replaceChild(n,o);if(n.nodeType===1)bindAll(n);return}
      if(o.nodeType===3){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return}
      sync(o,n);
    });
    for(var j=cur.length-1;j>=nodes.length;j--) parent.removeChild(cur[j]);
  }

  var queued=false;
  function schedule(){if(queued)return;queued=true;Promise.resolve().then(function(){queued=false;render()})}
  function render(){
    var vals=comp.renderVals?comp.renderVals():{}, out=[];
    [].forEach.call(tpl.content.childNodes,function(c){build(c,[vals],out)});
    morph(mount,out);
  }
  render();
  if(comp.componentDidMount) comp.componentDidMount();
})();
