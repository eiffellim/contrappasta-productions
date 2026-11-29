document.querySelectorAll('.teamnav-item').forEach(item => {
    const toggle = item.querySelector('.teamnav-link');
    const submenu = item.querySelector('.teamnav-sub');
    if (!toggle || !submenu) return;
  
    toggle.addEventListener('click', e => {
      e.preventDefault();   // never navigate
      e.stopPropagation();
      const open = item.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
  
    submenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', e => {
        e.stopPropagation();
        item.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
  
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  });
  


// ICON STAY

const navItems = document.querySelectorAll('.teamnav-item, .teamnav-subitem');

function setActive(id) {
  navItems.forEach(el => {
    const href = el.getAttribute('href');
    el.classList.toggle('is-active', href === '#' + id);
  });
}

document.querySelectorAll('div[id]').forEach(section => {
  ScrollTrigger.create({
    trigger: section,
    start: 'top 40%',
    end: 'bottom 40%',
    onEnter: () => setActive(section.id),
    onEnterBack: () => setActive(section.id),
  });
});
