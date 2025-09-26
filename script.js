// 语言切换
document.getElementById('langToggle').addEventListener('click', () => {
  const zhElems = document.querySelectorAll('[data-lang="zh"]');
  const enElems = document.querySelectorAll('[data-lang="en"]');
  const isZhVisible = zhElems[0].style.display !== 'none';
  zhElems.forEach(el => el.style.display = isZhVisible ? 'none' : '');
  enElems.forEach(el => el.style.display = isZhVisible ? '' : 'none');
});

// 滚动触发动画
const sections = document.querySelectorAll('.fade-section, .slide-left, .slide-right, .slide-up');
function checkPosition() {
  sections.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}
window.addEventListener('scroll', checkPosition);
window.addEventListener('load', checkPosition);