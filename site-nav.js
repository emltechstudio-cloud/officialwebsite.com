(() => {
  const seasonalCss = document.createElement('link');
  seasonalCss.rel = 'stylesheet';
  seasonalCss.href = '/seasonal.css';
  document.head.appendChild(seasonalCss);

  document.body.classList.add('eml-seasonal-active');
  if (!document.querySelector('.eml-seasonal-edge')) {
    const edge = document.createElement('div');
    edge.className = 'eml-seasonal-edge';
    edge.setAttribute('aria-hidden', 'true');
    document.body.appendChild(edge);
  }
  if (!document.querySelector('.eml-seasonal-confetti')) {
    const confetti = document.createElement('div');
    confetti.className = 'eml-seasonal-confetti';
    confetti.setAttribute('aria-hidden', 'true');
    const colors = ['#86233e', '#b83b48', '#2e7650', '#f3d48b', '#087f98', '#ffffff'];
    for (let index = 0; index < 24; index += 1) {
      const piece = document.createElement('span');
      piece.className = 'piece';
      piece.style.setProperty('--x', `${(index * 37) % 101}%`);
      piece.style.setProperty('--w', `${5 + (index % 4) * 2}px`);
      piece.style.setProperty('--h', `${7 + (index % 5) * 2}px`);
      piece.style.setProperty('--r', `${(index * 29) % 180}deg`);
      piece.style.setProperty('--drift', `${((index % 7) - 3) * 34}px`);
      piece.style.setProperty('--duration', `${13 + (index % 6) * 2}s`);
      piece.style.setProperty('--delay', `${-((index * 1.7) % 14)}s`);
      piece.style.setProperty('--color', colors[index % colors.length]);
      confetti.appendChild(piece);
    }
    document.body.appendChild(confetti);
  }
  if (!document.querySelector('.eml-seasonal-banner')) {
    const banner = document.createElement('div');
    banner.className = 'eml-seasonal-banner';
    banner.innerHTML = "<span class='eml-seasonal-mark' aria-hidden='true'>✦</span><span class='eml-seasonal-message'>Christmas &amp; New Year greetings from EML Tech Studio — <a href='/season-greetings.html'>read our thank-you note</a></span>";
    const header = document.querySelector('.header');
    if (header) header.insertAdjacentElement('afterend', banner);
    else document.body.insertBefore(banner, document.body.firstChild);
  }

  const mount = document.querySelector('[data-eml-site-nav]');
  if (!mount) return;
  document.body.classList.add('eml-shared-nav-page');

  fetch('/site-nav.html', { headers: { Accept: 'text/html' } })
    .then((response) => {
      if (!response.ok) throw new Error(`Navigation component returned ${response.status}`);
      return response.text();
    })
    .then((markup) => {
      mount.innerHTML = markup;

      const sidebar = mount.querySelector('#sidebar');
      const overlay = mount.querySelector('#overlay');
      const menuToggle = document.getElementById('menuToggle');
      if (!sidebar || !overlay || !menuToggle) return;

      const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
      const isHome = currentPath === '/' || currentPath === '/index.html';
      const homeLink = sidebar.querySelector('[data-nav-home]');
      const homeOnlyLink = sidebar.querySelector('[data-home-only]');
      if (homeLink) homeLink.href = isHome ? '#' : '/index.html';
      if (homeOnlyLink) homeOnlyLink.hidden = !isHome;

      sidebar.querySelectorAll('[data-nav-page]').forEach((link) => {
        const pagePath = link.getAttribute('data-nav-page').replace(/\/$/, '') || '/';
        if (currentPath === pagePath || (currentPath === '/' && pagePath === '/index.html')) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      });

      const closeMenu = () => {
        if (window.innerWidth < 1024) {
          sidebar.classList.remove('active');
          overlay.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      };

      menuToggle.setAttribute('aria-controls', 'sidebar');
      menuToggle.setAttribute('aria-expanded', String(window.innerWidth >= 1024));
      menuToggle.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('active');
        overlay.classList.toggle('active', isOpen && window.innerWidth < 1024);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });
      overlay.addEventListener('click', closeMenu);
      sidebar.addEventListener('click', (event) => {
        if (event.target.closest('a')) closeMenu();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
          sidebar.classList.add('active');
          overlay.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'true');
        } else {
          sidebar.classList.remove('active');
          overlay.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    })
    .catch((error) => console.error('EML navigation could not be loaded:', error));
})();
