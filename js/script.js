/* ==========================================================================
   WanderVista Travels - Global JavaScript Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive functions
  initStickyHeader();
  initMobileMenu();
  initActiveNavLink();
  initScrollToTop();
  initStatsCounter();
  initFaqAccordion();
});

/* ==========================================================================
   1. Sticky Header
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.header');
  
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  };

  // Run on load in case page starts scrolled
  handleScroll();
  window.addEventListener('scroll', handleScroll);
}

/* ==========================================================================
   2. Mobile Navigation Drawer & Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-item a');

  if (!hamburger || !navMenu) return;

  // Toggle mobile menu active classes
  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Toggle body scroll locking when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Close menu when clicking outside the menu drawer
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
      toggleMenu();
    }
  });
}

/* ==========================================================================
   3. Active Navigation Links Highlighting
   ========================================================================== */
function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-menu .nav-item a');
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    // Remove active class first
    link.classList.remove('active');
    
    // Get link href attribute
    const href = link.getAttribute('href');
    
    // Check if current path contains the href or if it's the home page
    if (currentPath.endsWith(href) || 
        (href === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('index.html')))) {
      link.classList.add('active');
    }
  });
}

/* ==========================================================================
   4. Scroll To Top Button
   ========================================================================== */
function initScrollToTop() {
  const scrollTopBtn = document.querySelector('.scroll-top-btn');

  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   5. About Page - Stats Counter Animation
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  if (statNumbers.length === 0) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const speed = 100; // lower number means slower speed
    const step = target / speed;
    let current = 0;

    const updateCount = () => {
      current += step;
      if (current < target) {
        el.innerText = Math.ceil(current) + (el.getAttribute('data-suffix') || '');
        setTimeout(updateCount, 15);
      } else {
        el.innerText = target + (el.getAttribute('data-suffix') || '');
      }
    };

    updateCount();
  };

  // Using Intersection Observer to trigger animation when section enters viewport
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  statNumbers.forEach(stat => {
    observer.observe(stat);
  });
}

/* ==========================================================================
   6. FAQ Accordion (Contact Page)
   ========================================================================== */
function initFaqAccordion() {
  const faqHeaders = document.querySelectorAll('.faq-header');

  if (faqHeaders.length === 0) return;

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const faqItem = header.parentElement;
      const faqBody = faqItem.querySelector('.faq-body');
      const faqIcon = header.querySelector('.faq-toggle-icon i');

      // Check if item is already active
      const isActive = faqItem.classList.contains('active');

      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const body = item.querySelector('.faq-body');
        if (body) body.style.maxHeight = null;
        
        const icon = item.querySelector('.faq-toggle-icon i');
        if (icon) {
          icon.className = 'fa-solid fa-plus';
        }
      });

      // If clicked item wasn't active, open it
      if (!isActive) {
        faqItem.classList.add('active');
        faqBody.style.maxHeight = faqBody.scrollHeight + 'px';
        faqIcon.className = 'fa-solid fa-minus';
      }
    });
  });
}
