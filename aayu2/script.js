// =================== SECTION NAVIGATION ===================
function showSection(sectionId, pushState = true) {
  // Hide all sections
  document.querySelectorAll('section').forEach(section => {
    section.style.display = 'none';
  });

  // Remove active class from all nav links
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
  });

  // Show the selected section
  const selectedSection = document.getElementById(sectionId);
  if (selectedSection) {
    selectedSection.style.display = 'block';
  }

  // Highlight active link - using the onclick attribute to find the correct link
  const activeLink = document.querySelector(`nav a[onclick="showSection('${sectionId}')"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  // Handle animations/filters for specific sections
  if (sectionId === 'resume') setTimeout(animateProgressBars, 100);
  if (sectionId === 'work') setTimeout(() => filterProjects('all'), 100);

  // Update browser history (only when user clicks, not when back button)
  if (pushState) {
    history.pushState({ section: sectionId }, '', `#${sectionId}`);
  }
}

// =================== THEME TOGGLE ===================
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');

  document.body.classList.toggle('dark-theme', currentTheme === 'dark');

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
  });
}

// =================== PROJECT FILTERING ===================
function filterProjects(category) {
  const projects = document.querySelectorAll('.work-item');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === category);
  });

  projects.forEach(project => {
    project.style.display = (category === 'all' || project.dataset.category === category) ? 'block' : 'none';
  });
}

// =================== PROGRESS BAR ===================
function animateProgressBars() {
  document.querySelectorAll('.progress').forEach(bar => {
    const width = bar.dataset.width;
    if (width) bar.style.width = width + '%';
  });
}

// =================== SCROLL ANIMATIONS ===================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.service-item, .work-item, .blog-post');

  const reveal = () => {
    animatedElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < window.innerHeight / 1.3) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };

  window.addEventListener('scroll', reveal);
  reveal(); // Initial check
}

// =================== INITIALIZATION ===================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize navigation
  const hash = window.location.hash.substring(1);
  showSection(hash && document.getElementById(hash) ? hash : 'home', false);

  // Initialize theme toggle
  initTheme();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
    navMenu.addEventListener('click', e => {
      if (e.target.tagName === 'A') navMenu.classList.remove('active');
    });
  }

  // Project filter buttons (event delegation)
  document.body.addEventListener('click', e => {
    if (e.target.classList.contains('filter-btn')) {
      filterProjects(e.target.dataset.filter);
    }
  });

  // Contact form validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const valid = [...formData.values()].every(val => val.trim());
      alert(valid ? 'Thank you! I will get back to you soon.' : 'Please fill in all fields.');
      if (valid) contactForm.reset();
    });
  }

  // Init scroll animations
  initScrollAnimations();

  // Reset progress bars to 0 initially
  document.querySelectorAll('.progress').forEach(bar => (bar.style.width = '0'));
  
  // Initialize animated elements
  const animatedElements = document.querySelectorAll('.service-item, .work-item, .blog-post');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
});

// =================== HANDLE BROWSER BACK/FORWARD ===================
window.addEventListener('popstate', e => {
  const sectionId = (e.state && e.state.section) || 'home';
  showSection(sectionId, false);
});