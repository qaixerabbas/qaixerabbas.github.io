document.querySelectorAll('a[href]:not(.site-nav a):not(.bibtex-link)').forEach((link) => {
    link.target = '_blank';
    link.rel = 'noopener';
});

const siteNav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav-toggle');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const newsList = document.querySelector('.news-list');
if (newsList) {
  const visibleCount = Number(newsList.dataset.visibleItems);
  const newsItems = newsList.querySelectorAll('li');

  if (newsItems.length > visibleCount) {
    const fitVisibleItems = () => {
      const lastVisibleItem = newsItems[visibleCount - 1];
      const listBounds = newsList.getBoundingClientRect();
      const itemBounds = lastVisibleItem.getBoundingClientRect();
      newsList.style.maxHeight = `${itemBounds.bottom - listBounds.top + newsList.scrollTop}px`;
    };

    fitVisibleItems();
    window.addEventListener('resize', fitVisibleItems);
  }
}
