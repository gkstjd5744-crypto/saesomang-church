// 기본 details 요소가 클릭, 터치, 키보드 열림·닫힘을 처리합니다.
const worshipMenu = document.querySelector('.menu details');
if (worshipMenu) {
  function closeOutside(event) {
    if (!worshipMenu.contains(event.target)) worshipMenu.open = false;
  }

  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && worshipMenu.open) {
      worshipMenu.open = false;
      worshipMenu.querySelector('summary').focus();
    }
  });
  window.addEventListener('pageshow', () => { worshipMenu.open = false; });
}
