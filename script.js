/* 새소망교회 홈페이지 공통 스크립트 */
(function(){
  var nav=document.getElementById('nav');
  if(nav){
    var onScroll=function(){ nav.classList.toggle('is-scrolled', window.scrollY>8); };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }
  document.querySelectorAll('.menu-panel a').forEach(function(a){
    a.addEventListener('click', function(){
      var d=a.closest('details'); if(d) d.removeAttribute('open');
    });
  });
  /* 모바일 메뉴 패널 바깥을 누르면 닫기 */
  document.addEventListener('click', function(e){
    document.querySelectorAll('details.menu[open]').forEach(function(d){
      if(!d.contains(e.target)) d.removeAttribute('open');
    });
  });
})();
