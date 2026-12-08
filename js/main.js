/* ASCII Gradient */
function initAsciiHover() {
    const middleParts = document.querySelectorAll('.ascii-middle');

    middleParts.forEach(span => {
        span.addEventListener('mouseenter', () => {
            middleParts.forEach(s => s.classList.add('is-hovered'));
        });

        span.addEventListener('mouseleave', (e) => {
            if (!e.relatedTarget || !Array.from(middleParts).includes(e.relatedTarget)) {
                middleParts.forEach(s => s.classList.remove('is-hovered'));
            }
        });
    });
}

function initAsciiTouch() {
    const middleParts = document.querySelectorAll('.ascii-middle');

    middleParts.forEach(span => {
        span.addEventListener('touchstart', () => {
            middleParts.forEach(s => s.classList.add('is-hovered'));
        }, { passive: true });

        span.addEventListener('touchend', () => {
            middleParts.forEach(s => s.classList.remove('is-hovered'));
        });

        span.addEventListener('touchcancel', () => {
            middleParts.forEach(s => s.classList.remove('is-hovered'));
        });
    });
}

/* Ładowanie */
function loadHTML(id, filename) {
    const element = document.getElementById(id);
    if (!element) return Promise.resolve();

    return fetch(filename)
        .then(response => {
            if (!response.ok) throw new Error(`Could not load ${filename}`);
            return response.text();
        })
        .then(text => {
            element.innerHTML = text;
        })
        .catch(error => console.error(`Error loading HTML (${filename}):`, error));
}

function markCurrentNavLink() {
    const normalizePath = path => path.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
    const currentPath = normalizePath(window.location.pathname);

    document.querySelectorAll('#nav-placeholder a[href]').forEach(link => {
        const url = new URL(link.href, window.location.origin);
        if (url.origin === window.location.origin && normalizePath(url.pathname) === currentPath) {
            link.setAttribute('aria-current', 'page');
        }
    });
}

function initBreadcrumbs() {
    const nav = document.getElementById('siteBreadcrumb');
    if (!nav) return;

    let list = nav.querySelector('ol.breadcrumb');
    if (!list) {
        list = document.createElement('ol');
        list.className = 'breadcrumb';
        nav.appendChild(list);
    }

    const segments = window.location.pathname
        .replace(/\/index\.html$/i, '')
        .split('/')
        .filter(Boolean);

    const items = [{ text: 'Home', href: '/' }];
    let path = '';

    segments.forEach(segment => {
        path += '/' + segment;
        const clean = decodeURIComponent(segment)
            .replace(/\.(html?|aspx?|php|jsp)$/i, '')
            .replace(/[-_]+/g, ' ');
        const label = clean.charAt(0).toUpperCase() + clean.slice(1);
        items.push({ text: label, href: path + '/' });
    });

    list.innerHTML = '';
    items.forEach((item, index) => {
        const li = document.createElement('li');
        const isLast = index === items.length - 1;

        if (isLast) {
            li.textContent = item.text;
            li.setAttribute('aria-current', 'page');
        } else {
            const a = document.createElement('a');
            a.href = item.href;
            a.textContent = item.text;
            li.appendChild(a);
        }

        list.appendChild(li);
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    initAsciiHover();
    initAsciiTouch();
    initBreadcrumbs();

    await Promise.all([
        loadHTML("nav-placeholder", "/nav.html").then(markCurrentNavLink),
        loadHTML("hobbies-placeholder", "/hobbies.html"),
        loadHTML("footer-placeholder", "/footer.html")
    ]);
});