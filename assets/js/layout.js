document.addEventListener('DOMContentLoaded', () => {
  renderLayout();
  highlightActiveLink();
});

function renderLayout() {
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container">
      <nav class="nav" aria-label="Primary">
        <a class="brand" href="/index.html">
          <span class="brand-logo" aria-hidden="true">Ed</span>
          <span class="brand-name">EduLearn Institute</span>
        </a>
        <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
        <div class="nav-links" role="menubar">
          <a role="menuitem" href="/index.html">Home</a>
          <a role="menuitem" href="/courses.html">Courses</a>
          <a role="menuitem" href="/teachers.html">Teachers</a>
          <a role="menuitem" href="/syllabus.html">Syllabus</a>
          <a role="menuitem" href="/enrollment.html">Enrollment</a>
          <a role="menuitem" href="/progress.html">Progress</a>
          <a role="menuitem" href="/about.html">About</a>
          <a role="menuitem" href="/contact.html">Contact</a>
        </div>
      </nav>
    </div>
  `;

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand" style="color:#e2e8f0;">
            <span class="brand-logo" aria-hidden="true" style="background:#143b53;">Ed</span>
            <span class="brand-name">EduLearn Institute</span>
          </div>
          <div class="spacer-sm"></div>
          <p class="muted" style="color:#9fb3c8;">Empowering students with industry-ready skills.</p>
          <div class="socials" aria-label="Social media">
            <a href="#" aria-label="Twitter" title="Twitter">T</a>
            <a href="#" aria-label="Facebook" title="Facebook">F</a>
            <a href="#" aria-label="LinkedIn" title="LinkedIn">in</a>
            <a href="#" aria-label="YouTube" title="YouTube">▶</a>
          </div>
        </div>
        <div class="explore">
          <strong>Explore</strong>
          <ul class="list">
            <li><a href="/courses.html">Courses</a></li>
            <li><a href="/teachers.html">Teachers</a></li>
            <li><a href="/syllabus.html">Syllabus</a></li>
          </ul>
        </div>
        <div>
          <strong>Stay Updated</strong>
          <form class="newsletter" id="newsletterForm">
            <label class="sr-only" for="nlEmail">Email</label>
            <div class="row">
              <input id="nlEmail" type="email" placeholder="Your email" required />
              <button class="btn" type="submit">Subscribe</button>
            </div>
            <small class="muted">Get course updates and offers. No spam.</small>
          </form>
        </div>
      </div>
      <div class="copyright">© <span id="year"></span> EduLearn Institute. All rights reserved.</div>
    </div>
  `;

  document.body.prepend(header);
  document.body.appendChild(footer);
  const year = footer.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear().toString();
  const toggle = header.querySelector('.nav-toggle');
  const nav = header.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
  const nl = footer.querySelector('#newsletterForm');
  if (nl) {
    nl.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = footer.querySelector('#nlEmail');
      if (input && input.reportValidity()) {
        alert('Thanks for subscribing!');
        input.value = '';
      }
    });
  }
}

function highlightActiveLink() {
  const path = window.location.pathname.replace(/\\/g, '/');
  const page = path.endsWith('/') ? '/index.html' : path;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) {
      a.classList.add('active');
    }
  });
}


