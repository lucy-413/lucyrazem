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

document.addEventListener("DOMContentLoaded", async () => {
    initAsciiHover();
    initAsciiTouch();

    await Promise.all([
        loadHTML("nav-placeholder", "/nav.html").then(markCurrentNavLink),
        loadHTML("hobbies-placeholder", "/hobbies.html"),
        loadHTML("footer-placeholder", "/footer.html")
    ]);
});

if ($('#siteBreadcrumb ol.breadcrumb')) {
  var here = location.href.replace(/(\?.*)$/, '').split('/').slice(3);

  var parts = [{
    "text": 'Home',
    "link": '/'
  }];

  for (var j = 0; j < here.length; j++) {
    var part = here[j];
    var pageName = part.toLowerCase();
    pageName = part.charAt(0).toUpperCase() + part.slice(1);
    var link = '/' + here.slice(0, j + 1).join('/');
    $('#siteBreadcrumb ol.breadcrumb').append('<li><a href="' + link + '">' + pageName.replace(/\.(htm[l]?|asp[x]?|php|jsp)$/, '') + '</a></li>');
    parts.push({
      "text": pageName,
      "link": link
    });
  }
}