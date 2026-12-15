// Keep the column in reach at high text zoom and on short landscape screens.
const titleColumn = document.querySelector('main header');
const readingPage = document.querySelector('main');
function fitColumn() {
  const available = window.innerHeight - parseFloat(getComputedStyle(readingPage).paddingTop);
  titleColumn.classList.toggle('too-tall', titleColumn.offsetHeight + 16 > available);
}
new ResizeObserver(fitColumn).observe(titleColumn);
window.addEventListener('resize', fitColumn);
fitColumn();
