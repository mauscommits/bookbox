// The box as a live preview inside the onboarding page (box.html?r=you&embed=1).
(function(){
  var q=new URLSearchParams(location.search);
  if(q.get('bg')==='site') document.documentElement.classList.add('bb-site');
  if(q.get('b')&&!q.get('embed')) (function place(){   // came from a link: go to the story it was copied in
    var A=window.__rpApp; if(!A||!document.querySelector('.tray')) return setTimeout(place,60);
    var id=A.takePlace(q); A.forceUpdate();
    if(id){ A.open(true); A.setState({stage:'open'},function(){ A.openReader(id,A.RP.items[id]); }); }
  })();
  if(!q.get('embed')) return;
  document.documentElement.classList.add('bb-embed');
  var shown=0;
  function all(s){return [].slice.call(document.querySelectorAll(s))}
  function pop(el){el.classList.remove('bb-in'); void el.offsetWidth; el.classList.add('bb-in')}
  function slots(n){
    all('.tray button.item').forEach(function(b,i){
      var on=n>=3||i<n, cover=b.querySelector('.book,.wild'); if(!cover) return;
      cover.classList.toggle('bb-blank',!on); b.classList.toggle('bb-empty',!on);
      if(on&&i>=shown) pop(cover);
    });
    all('.dtray .qcard').forEach(function(c){ var was=c.classList.contains('bb-blank'); c.classList.toggle('bb-blank',n<3); if(was&&n>=3) pop(c); });
    shown=n>=3?99:n;
  }
  function boot(){
    var A=window.__rpApp; if(!A||!document.querySelector('.tray')) return setTimeout(boot,60);
    A.open(true); A.setState({stage:'open'},function(){setTimeout(function(){slots(0); rect(); parent.postMessage({bb:'ready'},'*')},50)});
  }
  addEventListener('message',function(e){var d=e.data||{}; if(!d.bbAnswers) return; var A=window.__rpApp;
    Object.assign(A.own,window.__BB.buildSeq(d.bbAnswers));
    A.forceUpdate(function(){setTimeout(function(){slots(d.bbAnswers.length)},30)});
  });
  function rect(){
    if(document.documentElement.classList.contains('mob')) return;
    var u=null; all('.box,.drawer').forEach(function(e){var r=e.getBoundingClientRect(); if(!r.width) return;
      u=u?{l:Math.min(u.l,r.left),t:Math.min(u.t,r.top),r:Math.max(u.r,r.right),b:Math.max(u.b,r.bottom)}:{l:r.left,t:r.top,r:r.right,b:r.bottom}});
    parent.postMessage({bb:'rect',r:[u.l,u.t,u.r-u.l,u.b-u.t]},'*');
  }
  addEventListener('resize',function(){ setTimeout(rect,300); });
  addEventListener('message',function(e){ if(e.data&&e.data.bbFull) document.documentElement.classList.remove('bb-embed'); });
  addEventListener('load',boot);
})();
