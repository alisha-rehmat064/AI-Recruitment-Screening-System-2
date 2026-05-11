function loadNavbar() {
  const container = document.getElementById('navbar-container');
  if (!container) return;

  // Determine path to navbar.html based on current location
  // If we are in the root (index.html), we need 'pages/navbar.html'
  // If we are in pages/, we need 'navbar.html'
  const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
  const navbarPath = isRoot ? 'pages/navbar.html' : 'navbar.html';
  const rootPath = isRoot ? './' : '../';

  fetch(navbarPath)
    .then(response => {
      if (!response.ok) throw new Error('Navbar fetch failed');
      return response.text();
    })
    .then(html => {
      container.innerHTML = html;

      // Fix links in navbar depending on current location
      const links = container.querySelectorAll('a');
      links.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#')) {
          // If we are in pages/ and the link goes to index.html, it should go up a level
          if (!isRoot && href === 'index.html') {
            link.setAttribute('href', '../index.html');
          } else if (isRoot && href !== 'index.html' && !href.startsWith('pages/')) {
            // If we are in root and link is just 'login.html', make it 'pages/login.html'
            link.setAttribute('href', 'pages/' + href);
          }
        }
      });

      // Fix image source
      const img = container.querySelector('img');
      if (img) {
        img.src = rootPath + 'sources/logo.png';
      }

      // Add event listener for mobile menu toggle
      const menuToggle = container.querySelector('.menu-toggle');
      const navList = container.querySelector('nav ul');
      if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
          navList.classList.toggle('open');
        });
      }
    })
    .catch(error => console.error('Error loading navbar:', error));
}

// Call on DOMContentLoaded
document.addEventListener('DOMContentLoaded', loadNavbar);
