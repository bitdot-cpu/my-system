// In lcars.js:
// function topFunction()
// function playSound(audioId = "audio4")
// function playSoundAndRedirect(audioId, url)
// function goToAnchor(anchorId)

// Side Menu

const isMobile = () => window.matchMedia('(max-width: 780px)').matches;
if (isMobile()) {
    closeSideMenu();
} else {
    openSideMenu();
}

const sideMenuViewport = window.matchMedia('(max-width: 780px)');
sideMenuViewport.addEventListener('change', (event) => {
    if (event.matches) {
        closeSideMenu();
    } else {
        openSideMenu();
    }
});

function toggleSideMenu() {
    const sideMenu = document.getElementById('side-menu');
    const sideMenuTopSweep = document.getElementById('side-menu-top-sweep');
    const sideMenuBottomSweep = document.getElementById('side-menu-bottom-sweep');

    if (sideMenu.classList.contains('is-collapsed')) {
        openSideMenu();
    } else {
        closeSideMenu();
    }

    sideMenu.classList.remove('no-animations')
    sideMenuTopSweep.classList.remove('no-animations')
    sideMenuBottomSweep.classList.remove('no-animations')
}
function openSideMenu() {
    const sideMenu = document.getElementById('side-menu');
    const sideMenuWhitespace = document.getElementById('side-menu-whitespace');
    const sideMenuToggler = document.getElementById('side-menu-toggler');
    const sideMenuFixedToggler = document.getElementById('side-menu-fixed-toggler');
    const sideMenuTopSweep = document.getElementById('side-menu-top-sweep');
    const sideMenuBottomSweep = document.getElementById('side-menu-bottom-sweep');

    sideMenuToggler.innerHTML = '<span class="hop" aria-hidden="true">Hide</span>&nbsp;Menu';
    sideMenuFixedToggler.innerHTML = '<span class="hop" aria-hidden="true">Hide</span>&nbsp;Menu';
    sideMenu.classList.remove('is-collapsed');
    sideMenuWhitespace.classList.remove('is-collapsed');
    sideMenuTopSweep.classList.remove('is-collapsed');
    sideMenuBottomSweep.classList.remove('is-collapsed');

    sideMenuTopSweep.classList.remove('is-blinking');
    sideMenuBottomSweep.classList.remove('is-blinking');
    void sideMenu.offsetWidth; // trigger reflow
    sideMenuTopSweep.classList.add('is-blinking');
    sideMenuBottomSweep.classList.add('is-blinking');

    document.dispatchEvent(new CustomEvent('lcars:sideMenuUpdate', {
        detail: {
            type: 'toggle', sideMenuIsCollapsed: false
        }
    }));
}
function closeSideMenu() {
    const sideMenu = document.getElementById('side-menu');
    const sideMenuWhitespace = document.getElementById('side-menu-whitespace');
    const sideMenuToggler = document.getElementById('side-menu-toggler');
    const sideMenuFixedToggler = document.getElementById('side-menu-fixed-toggler');
    const sideMenuTopSweep = document.getElementById('side-menu-top-sweep');
    const sideMenuBottomSweep = document.getElementById('side-menu-bottom-sweep');

    sideMenuToggler.innerHTML = '<span class="hop" aria-hidden="true">Show</span>&nbsp;Menu';
    sideMenuFixedToggler.innerHTML = '<span class="hop" aria-hidden="true">Show</span>&nbsp;Menu';
    sideMenu.classList.add('is-collapsed');
    sideMenuWhitespace.classList.add('is-collapsed');
    sideMenuTopSweep.classList.add('is-collapsed');
    sideMenuBottomSweep.classList.add('is-collapsed');

    sideMenuTopSweep.classList.remove('is-blinking');
    sideMenuBottomSweep.classList.remove('is-blinking');
    void sideMenu.offsetWidth; // trigger reflow
    sideMenuTopSweep.classList.add('is-blinking');
    sideMenuBottomSweep.classList.add('is-blinking');

    document.dispatchEvent(new CustomEvent('lcars:sideMenuUpdate', {
        detail: {
            type: 'toggle', sideMenuIsCollapsed: true
        }
    }));
}
document.addEventListener('click', (e) => {
    const sideMenu = document.getElementById('side-menu');
    const sideMenuToggler = document.getElementById('side-menu-toggler');

    if (!isMobile() || sideMenu.classList.contains('is-collapsed')) return;
    if (!sideMenu.contains(e.target) && !sideMenuToggler.contains(e.target)) {
        closeSideMenu();
    }
});

// Astro bundles scripts as modules, but legacy inline onclick handlers use globals.
window.toggleSideMenu = toggleSideMenu;
window.openSideMenu = openSideMenu;
window.closeSideMenu = closeSideMenu;