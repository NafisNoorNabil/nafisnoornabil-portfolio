// Responsive navigation and active section highlighting.
const header = document.getElementById('site-header');
const menuButton = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

if (header && menuButton && menu) {
    const mobile = window.matchMedia('(max-width: 900px)');
    const links = [...menu.querySelectorAll('.site-nav-link')];
    const sections = links.map(link => ({
        link,
        section: document.getElementById(link.hash.slice(1))
    })).filter(item => item.section);
    let frame = null;

    function setMenu(open) {
        open = open && mobile.matches;
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        menu.classList.toggle('is-open', open);
        menu.inert = mobile.matches && !open;
    }

    const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

    function highlightSection() {
        frame = null;
        const cutoff = header.getBoundingClientRect().bottom + 32;
        const ordered = sections.map(item => ({
            ...item,
            top: item.section.getBoundingClientRect().top
        })).sort((a, b) => a.top - b.top);
        let current = ordered[0]?.link;
        for (const item of ordered) {
            if (item.top <= cutoff) current = item.link;
        }
        const root = document.scrollingElement;
        if (root && root.scrollHeight > root.clientHeight + 2 &&
            root.scrollTop + root.clientHeight >= root.scrollHeight - 3) {
            current = ordered.at(-1)?.link;
        }
        for (const link of links) {
            if (link === current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
    }

    function scheduleHighlight() {
        if (frame === null) frame = requestAnimationFrame(highlightSection);
    }

    header.classList.add('nav-enhanced');
    setMenu(false);
    menuButton.addEventListener('click', () => setMenu(!isOpen()));
    menu.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link || !isOpen()) return;
        setMenu(false);
        if (link.hash) document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
        else menuButton.focus({ preventScroll: true });
    });
    header.querySelector('.site-brand')?.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && isOpen()) {
            setMenu(false);
            menuButton.focus();
        }
    });
    document.addEventListener('click', event => {
        if (isOpen() && !header.contains(event.target)) setMenu(false);
    });
    mobile.addEventListener('change', () => {
        const focusWasInMenu = menu.contains(document.activeElement);
        setMenu(false);
        if (mobile.matches && focusWasInMenu) menuButton.focus();
        scheduleHighlight();
    });
    window.addEventListener('scroll', scheduleHighlight, { passive: true });
    for (const event of ['resize', 'load', 'hashchange']) {
        window.addEventListener(event, scheduleHighlight);
    }
    if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(scheduleHighlight);
        const content = document.getElementById('content');
        if (content) observer.observe(content);
        sections.forEach(({ section }) => observer.observe(section));
    }
    scheduleHighlight();
}

// Experience and Education slider.
const journey = document.querySelector('.portfolio-journey');
if (journey) {
    const tabs = journey.querySelector('.journey-tabs');
    const buttons = journey.querySelectorAll('.journey-tab');
    const panels = journey.querySelectorAll('.journey-panel');
    const track = journey.querySelector('.journey-track');
    const viewport = journey.querySelector('.journey-viewport');
    let active = 0;

    function updateHeight() {
        viewport.style.height = `${panels[active].offsetHeight}px`;
    }

    function switchJourney(index) {
        active = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        tabs.dataset.active = index === 0 ? 'experience' : 'education';
        buttons.forEach((button, i) => {
            const selected = i === index;
            button.setAttribute('aria-selected', String(selected));
            button.tabIndex = selected ? 0 : -1;
        });
        panels.forEach((panel, i) => {
            panel.inert = i !== index;
            panel.setAttribute('aria-hidden', String(i !== index));
        });
        updateHeight();
    }

    buttons.forEach((button, i) => button.addEventListener('click', () => switchJourney(i)));
    tabs.addEventListener('keydown', event => {
        let index;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') index = 1 - active;
        else if (event.key === 'Home') index = 0;
        else if (event.key === 'End') index = 1;
        else return;
        event.preventDefault();
        switchJourney(index);
        buttons[index].focus();
    });
    journey.classList.add('journey-enhanced');
    switchJourney(0);
    window.addEventListener('resize', updateHeight);
    window.addEventListener('load', updateHeight);
    if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(updateHeight);
        panels.forEach(panel => observer.observe(panel));
    }
}

// Reusable, one-time scroll reveals (including dynamically inserted content).
const revealObserver = 'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0 }) : null;

function observeReveals(root = document) {
    if (!revealObserver) return;
    const selector = '.reveal, .revealup';
    const elements = root.matches?.(selector) ? [root] : root.querySelectorAll(selector);
    for (const element of elements) {
        if (element.classList.contains('reveal-ready')) continue;
        element.classList.add('reveal-ready');
        revealObserver.observe(element);
    }
}

observeReveals();
