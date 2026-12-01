const sectionNav = document.querySelector('nav');
const sectionLinks = [...sectionNav.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
}));
let pendingFrame = 0;
function highlightSection() {
  pendingFrame = 0;
  if (!sectionNav.getClientRects().length) return;
  const boundary = sectionNav.getBoundingClientRect().height + 16;
  let selected = sectionLinks[0];
  for (const item of sectionLinks) {
    if (item.section.getBoundingClientRect().top <= boundary) selected = item;
  }
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    selected = sectionLinks[sectionLinks.length - 1];
  }
  for (const item of sectionLinks) {
    if (item === selected) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  }
}
function scheduleHighlight() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(highlightSection);
}
for (const event of ['scroll', 'resize', 'load', 'hashchange', 'pageshow']) {
  window.addEventListener(event, scheduleHighlight, {passive: true});
}
scheduleHighlight();
