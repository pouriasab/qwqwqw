document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const burgerBtn = document.getElementById('burger-btn');
  const searchInput = document.getElementById('sidebar-search');
  const nav = sidebar.querySelector('nav');
  const navLinks = sidebar.querySelectorAll('nav ul li a');

  const isBigScreen = () => window.innerWidth > 900;

  function openSidebar() {
    sidebar.classList.add('expanded');
    burgerBtn.classList.add('open');
    burgerBtn.setAttribute('aria-expanded', true);

    if (isBigScreen()) {
      searchInput?.focus();
    } else {
      // Small screen: animate nav open
      nav.style.maxHeight = nav.scrollHeight + 'px';
      nav.style.opacity = '1';
      nav.style.pointerEvents = 'auto';
    }
  }

  function closeSidebar() {
    sidebar.classList.remove('expanded');
    burgerBtn.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', false);

    if (!isBigScreen()) {
      // Small screen: animate nav close
      nav.style.maxHeight = '0';
      nav.style.opacity = '0';
      nav.style.pointerEvents = 'none';
    }
  }

  function toggleSidebar() {
    if (sidebar.classList.contains('expanded')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  // Initialize sidebar state
  if (isBigScreen()) {
    openSidebar();
  } else {
    closeSidebar();
  }

  // Burger click
  burgerBtn.addEventListener('click', toggleSidebar);

  // Window resize
  window.addEventListener('resize', () => {
    if (isBigScreen()) {
      openSidebar();
      nav.style.maxHeight = '';
      nav.style.opacity = '';
      nav.style.pointerEvents = '';
    } else {
      closeSidebar();
    }
  });

  // Search filter
  searchInput?.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    navLinks.forEach(link => {
      const text = link.textContent.toLowerCase();
      link.parentElement.style.display = text.includes(filter) ? '' : 'none';
    });
  });

  /* ===== Scroll & Sections logic (first 3 only) ===== */
  const snapSections = [
    document.querySelector('.section-one'),
    document.querySelector('.section-two'),
    document.querySelector('.section-three')
  ];

  const colors = [
    { primary: '#056715', bgStart: '#f9f9f9ff', bgEnd: '#56e66e' },
    { primary: '#403f00', bgStart: '#fed003', bgEnd: '#faf5f9ff' },
    { primary: '#0a713dff', bgStart: '#f7f6f7ff', bgEnd: '#06819aff' }
  ];

  const root = document.documentElement;
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  function updateOnScroll() {
    const track = document.getElementById('scroll-track');
    const scrollY = clamp(window.scrollY, 0, track.offsetHeight - window.innerHeight);
    const sectionIndex = Math.min(Math.round(scrollY / window.innerHeight), 2);

    snapSections.forEach((sec, i) => {
      if (i === sectionIndex) {
        sec.style.opacity = '1';
        sec.classList.add('active');
      } else {
        sec.style.opacity = '0';
        sec.classList.remove('active');
      }
    });

    if (sectionIndex < colors.length) {
      const c = colors[sectionIndex];
      root.style.setProperty('--color-primary', c.primary);
      root.style.setProperty('--color-secondary', c.primary);
      document.body.style.background = `linear-gradient(to left, ${c.bgStart} 0%, ${c.bgEnd} 100%)`;
    }

    snapSections.forEach(sec => {
      const note = sec.querySelector('.note');
      const imgContainer = sec.querySelector('.note-image');
      note.style.flex = '1';
      imgContainer.style.flex = '1';
      imgContainer.style.display = 'flex';
      imgContainer.style.justifyContent = 'center';
      imgContainer.style.alignItems = 'center';
      note.style.display = 'flex';
      note.style.flexDirection = 'column';
      note.style.justifyContent = 'center';
    });
  }

  window.addEventListener('scroll', () => requestAnimationFrame(updateOnScroll), { passive: true });
  updateOnScroll();
});
