// Poliklinika Slaj-Anic, koncept V1
(function(){
  // mobilni izbornik
  var b=document.querySelector('.burger'), m=document.querySelector('.mobile-menu');
  var hd=document.querySelector('header.site');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);if(hd)hd.classList.toggle('menu-open',o)});}
  // header na naslovnici: proziran preko hera, bijel nakon skrola
  if(hd&&document.body.classList.contains('home')){var sc=function(){hd.classList.toggle('scrolled',window.scrollY>30)};sc();window.addEventListener('scroll',sc,{passive:true});}

  // tabovi
  document.querySelectorAll('[role="tablist"]').forEach(function(list){
    var tabs=list.querySelectorAll('[role="tab"]');
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){select(i)});
      t.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'){select((i+1)%tabs.length);tabs[(i+1)%tabs.length].focus()}
        if(e.key==='ArrowLeft'){var j=(i-1+tabs.length)%tabs.length;select(j);tabs[j].focus()}
      });
    });
    var sec=list.parentNode, cur=0, dots=sec.querySelectorAll('.dots span');
    function select(i){
      cur=i;
      tabs.forEach(function(t,k){
        var on=k===i; t.setAttribute('aria-selected',on); t.tabIndex=on?0:-1;
        document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
        if(dots[k])dots[k].classList.toggle('on',on);
      });
      var pm=sec.querySelector('.panel-more'), pn=document.getElementById(tabs[i].getAttribute('aria-controls'));
      if(pm&&pn&&pn.dataset.more)pm.href=pn.dataset.more;
    }
    var pv=sec.querySelector('.sc-prev'), nx=sec.querySelector('.sc-next');
    if(pv)pv.addEventListener('click',function(){select((cur-1+tabs.length)%tabs.length)});
    if(nx)nx.addEventListener('click',function(){select((cur+1)%tabs.length)});
    select(0);
  });

  // naslovnica na mobitelu: kartice kao vrtuljak sa strelicama i tockicama (kao Wally)
  var tpl=document.querySelector('.slide-ctl');
  if(tpl&&document.body.classList.contains('home')){
    var L=tpl.querySelector('.sc-prev').innerHTML, R=tpl.querySelector('.sc-next').innerHTML;
    document.querySelectorAll('.rv-row,.areas,.tech,.gallery').forEach(function(row){
      var items=[].slice.call(row.children); if(items.length<2)return;
      row.classList.add('mcar');
      var ctl=document.createElement('div'); ctl.className='slide-ctl mctl';
      ctl.innerHTML='<button class="sc-prev" aria-label="Prethodno">'+L+'</button><div class="dots" aria-hidden="true">'+items.map(function(){return '<span></span>'}).join('')+'</div><button class="sc-next" aria-label="Sljedeće">'+R+'</button>';
      row.parentNode.insertBefore(ctl,row.nextSibling);
      var dots=ctl.querySelectorAll('.dots span');
      function step(){return items[1].offsetLeft-items[0].offsetLeft||row.clientWidth}
      function cur(){return Math.max(0,Math.min(items.length-1,Math.round(row.scrollLeft/step())))}
      function mark(){var c=cur();dots.forEach(function(d,k){d.classList.toggle('on',k===c)})}
      function go(i){i=(i+items.length)%items.length;row.scrollTo({left:i*step(),behavior:'smooth'})}
      ctl.querySelector('.sc-prev').addEventListener('click',function(){go(cur()-1)});
      ctl.querySelector('.sc-next').addEventListener('click',function(){go(cur()+1)});
      row.addEventListener('scroll',mark,{passive:true}); mark();
    });
  }

  // reveal
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  } else {document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}

  // demo forma: ne salje nista
  document.querySelectorAll('form[data-demo]').forEach(function(f){
    var pre=new URLSearchParams(location.search).get('usluga');
    if(pre){var s=f.querySelector('select');if(s){s.value=pre}}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity())return;
      f.querySelector('.form-ok').style.display='block';
      f.querySelector('button[type=submit]').disabled=true;
    });
  });
})();
