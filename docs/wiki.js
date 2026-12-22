const photo = document.querySelector('.photo');
const views = document.querySelectorAll('.thumbs a');
for (const view of views) {
  view.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const item of views) item.removeAttribute('aria-current');
    view.setAttribute('aria-current', 'true');
    photo.href = view.href;
    photo.firstElementChild.src = view.href;
    photo.firstElementChild.alt = view.getAttribute('aria-label');
  });
}

const contents = document.querySelector('details');
const narrow = matchMedia('(max-width:850px)');
function adaptMenu() {
  contents.open = !narrow.matches;
}
adaptMenu();
narrow.addEventListener('change', adaptMenu);
contents.querySelector('nav').addEventListener('click', event => {
  if (narrow.matches && event.target.closest('a')) contents.open = false;
});
for (const link of document.querySelectorAll('.lang a')) {
  link.addEventListener('click', () => { link.hash = location.hash; });
}
