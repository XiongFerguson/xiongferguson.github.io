const siteHeader = document.querySelector('.site-header');
const menuButton = siteHeader.querySelector('.site-menu-button');
const siteNavigation = siteHeader.querySelector('.site-nav');

function setMenuExpanded(expanded) {
    menuButton.setAttribute('aria-expanded', String(expanded));
    siteHeader.toggleAttribute('data-menu-open', expanded);
}

siteHeader.setAttribute('data-nav-ready', '');
menuButton.hidden = false;

menuButton.addEventListener('click', () => {
    setMenuExpanded(menuButton.getAttribute('aria-expanded') !== 'true');
});

siteNavigation.addEventListener('click', event => {
    if (event.target.closest('a')) {
        setMenuExpanded(false);
    }
});

siteHeader.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuExpanded(false);
        menuButton.focus();
    }
});

const backToTop = document.querySelector('.site-back-to-top');
if (backToTop) {
    const updateBackToTop = () => {
        backToTop.hidden = window.scrollY < 480;
    };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
}
