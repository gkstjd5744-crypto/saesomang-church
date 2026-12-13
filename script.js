/* 새소망교회 홈페이지 공통 스크립트 */
(function(){
  var nav=document.getElementById('nav');
  if(nav){
    var onScroll=function(){ nav.classList.toggle('is-scrolled', window.scrollY>8); };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
    /* 배너가 메뉴 높이까지 덮도록 실제 높이를 넘겨준다 */
    var setNavH=function(){
      document.documentElement.style.setProperty('--nav-real', nav.offsetHeight + 'px');
    };
    setNavH();
    window.addEventListener('resize', setNavH);
    window.addEventListener('load', setNavH);
    if(document.fonts && document.fonts.ready){ document.fonts.ready.then(setNavH); }
  }
  var toTop=document.getElementById('toTop');
  if(toTop){
    var onScrollTop=function(){ toTop.classList.toggle('is-on', window.scrollY>420); };
    window.addEventListener('scroll', onScrollTop, {passive:true});
    onScrollTop();
    toTop.addEventListener('click', function(e){
      e.preventDefault();
      window.scrollTo({top:0, behavior:'smooth'});
    });
  }
  document.querySelectorAll('.menu-panel a').forEach(function(a){
    a.addEventListener('click', function(){
      var d=a.closest('details'); if(d) d.removeAttribute('open');
    });
  });

  /* 하위 메뉴 — 주 메뉴를 누르면 하위 메뉴가 가로로 펼쳐진다.
     하위 메뉴가 있는 주 메뉴가 여럿이어도(앞으로 추가되더라도) 모두 같이 동작한다. */
  var subItems = Array.prototype.slice.call(document.querySelectorAll('.nav-item.has-sub'));
  if(subItems.length){
    var isHover = window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:861px)').matches;
    var setSub = function(item, on){
      item.classList.toggle('is-open', on);
      var btn = item.querySelector('.nav-toggle');
      if(btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    };
    var closeAll = function(except){
      subItems.forEach(function(item){ if(item !== except) setSub(item, false); });
    };
    subItems.forEach(function(item){
      var btn = item.querySelector('.nav-toggle');
      var panel = item.querySelector('.nav-sub');
      if(btn){
        btn.addEventListener('click', function(e){
          e.preventDefault();
          /* 마우스를 쓰는 PC에서는 올리기만 해도 열리므로 클릭은 '열기'로만 둔다 */
          var willOpen = isHover ? true : !item.classList.contains('is-open');
          closeAll(item);
          setSub(item, willOpen);
        });
      }
      if(isHover){
        item.addEventListener('mouseenter', function(){ closeAll(item); setSub(item, true); });
        item.addEventListener('mouseleave', function(){ setSub(item, false); });
      }
      if(panel){
        panel.querySelectorAll('a').forEach(function(a){
          a.addEventListener('click', function(){ setSub(item, false); });
        });
      }
    });
    document.addEventListener('click', function(e){
      subItems.forEach(function(item){
        if(!item.contains(e.target)) setSub(item, false);
      });
    });
    document.addEventListener('keydown', function(e){
      if(e.key !== 'Escape') return;
      subItems.forEach(function(item){
        if(!item.classList.contains('is-open')) return;
        setSub(item, false);
        var btn = item.querySelector('.nav-toggle');
        if(btn) btn.focus();
      });
    });
  }
  /* 모바일 메뉴 패널 바깥을 누르면 닫기 */
  document.addEventListener('click', function(e){
    document.querySelectorAll('details.menu[open]').forEach(function(d){
      if(!d.contains(e.target)) d.removeAttribute('open');
    });
  });
})();
