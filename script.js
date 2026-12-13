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

  /* 예배안내 하위 메뉴 — 클릭하면 '예배 시간 / 주보'가 열린다 */
  var subItem = document.querySelector('.nav-item.has-sub');
  if(subItem){
    var subBtn = subItem.querySelector('.nav-toggle');
    var subPanel = subItem.querySelector('.nav-sub');
    var isHover = window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:861px)').matches;
    var setSub = function(on){
      subItem.classList.toggle('is-open', on);
      if(subBtn) subBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    };
    var subOpen = function(){ return subItem.classList.contains('is-open'); };
    if(subBtn){
      subBtn.addEventListener('click', function(e){
        e.preventDefault();
        /* 마우스를 쓰는 PC에서는 올리기만 해도 열리므로 클릭은 '열기'로만 둔다 */
        setSub(isHover ? true : !subOpen());
      });
    }
    if(isHover){
      subItem.addEventListener('mouseenter', function(){ setSub(true); });
      subItem.addEventListener('mouseleave', function(){ setSub(false); });
    }
    if(subPanel){
      subPanel.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){ setSub(false); });
      });
    }
    document.addEventListener('click', function(e){
      if(!subItem.contains(e.target)) setSub(false);
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && subOpen()){ setSub(false); if(subBtn) subBtn.focus(); }
    });
  }
  /* 모바일 메뉴 패널 바깥을 누르면 닫기 */
  document.addEventListener('click', function(e){
    document.querySelectorAll('details.menu[open]').forEach(function(d){
      if(!d.contains(e.target)) d.removeAttribute('open');
    });
  });
})();
