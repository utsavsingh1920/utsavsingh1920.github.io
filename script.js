const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = open ? '×' : '☰';
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    if (menuButton) menuButton.textContent = '☰';
  });
});

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

// Highlight the section currently in view without adding heavy animation.
const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const sections = sectionLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}


// Project demo video modal: opens and starts playback from the user's click.
const demoModal = document.getElementById('demoModal');
const demoVideo = document.getElementById('projectDemoVideo');
const demoTitle = document.getElementById('demoModalTitle');
const closeDemo = () => {
  if (!demoModal || !demoVideo) return;
  demoVideo.pause();
  demoVideo.removeAttribute('src');
  demoVideo.load();
  demoModal.classList.remove('is-open');
  demoModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('demo-open');
};
document.querySelectorAll('[data-demo-video]').forEach(button => {
  button.addEventListener('click', async () => {
    if (!demoModal || !demoVideo) return;
    const source = button.getAttribute('data-demo-video');
    demoTitle.textContent = button.getAttribute('data-demo-title') || 'App Demo';
    demoVideo.src = source;
    demoModal.classList.add('is-open');
    demoModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('demo-open');
    try {
      await demoVideo.play();
    } catch (error) {
      // If autoplay is blocked, native controls remain available to start playback.
    }
  });
});
demoModal?.querySelectorAll('[data-close-demo]').forEach(element => {
  element.addEventListener('click', closeDemo);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && demoModal?.classList.contains('is-open')) closeDemo();
});
