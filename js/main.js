/**
 * Isonan Production - Core Client Interactions
 * Vanilla JavaScript Implementation
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initFAQAccordion();
  initPortfolioFilter();
  initBackToTop();
  initContactForm();
  highlightActiveLink();
});

/**
 * 1. Sticky Header Scroll Effect
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check in case page loads scrolled down
  handleScroll();
}

/**
 * 2. Mobile Drawer Navigation
 */
function initMobileDrawer() {
  const menuToggle = document.getElementById('menu-toggle');
  const closeDrawer = document.getElementById('close-drawer');
  const drawer = document.getElementById('nav-drawer');
  const overlay = document.getElementById('drawer-overlay');

  if (!drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeDrawerFunc = () => {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  menuToggle?.addEventListener('click', openDrawer);
  closeDrawer?.addEventListener('click', closeDrawerFunc);
  overlay?.addEventListener('click', closeDrawerFunc);

  // Close drawer when a link is clicked
  const drawerLinks = drawer.querySelectorAll('.drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawerFunc);
  });
}

/**
 * 3. FAQ Accordion Logic
 */
function initFAQAccordion() {
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('active');

      // Close all other items first (optional, but creates a cleaner look)
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        const content = otherItem.querySelector('.faq-content');
        if (content) content.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        const content = item.querySelector('.faq-content');
        if (content) {
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      }
    });
  });
}

/**
 * 4. Portfolio Category Filtering
 */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const container = document.getElementById('portfolio-container');

  if (filterBtns.length === 0 || portfolioItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button state
      filterBtns.forEach(b => {
        b.classList.remove('filter-active');
      });
      btn.classList.add('filter-active');

      // Filter and animate items
      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        // Apply scaling & fade animation
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

        setTimeout(() => {
          if (filter === 'all' || itemCategory === filter) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.display = 'none';
          }
        }, 250);
      });
    });
  });
}

/**
 * 5. Back to Top Floating Action Button
 */
function initBackToTop() {
  const backTopBtn = document.getElementById('scroll-top');
  if (!backTopBtn) return;

  const toggleBtnVisibility = () => {
    if (window.scrollY > 500) {
      backTopBtn.classList.add('show');
    } else {
      backTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleBtnVisibility);
  
  backTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * 6. Contact Form Validation and Success Interaction
 */
function initContactForm() {
  const form = document.querySelector('.contact-form-panel form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Fetch field values
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    const serviceSelect = form.querySelector('select');
    const messageTextarea = form.querySelector('textarea');

    let isValid = true;

    // Basic Validation
    if (!nameInput?.value.trim()) {
      showFieldError(nameInput, 'Nama lengkap wajib diisi');
      isValid = false;
    } else {
      clearFieldError(nameInput);
    }

    if (!emailInput?.value.trim()) {
      showFieldError(emailInput, 'Alamat email wajib diisi');
      isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
      showFieldError(emailInput, 'Format email tidak valid');
      isValid = false;
    } else {
      clearFieldError(emailInput);
    }

    if (!messageTextarea?.value.trim()) {
      showFieldError(messageTextarea, 'Pesan Anda tidak boleh kosong');
      isValid = false;
    } else {
      clearFieldError(messageTextarea);
    }

    if (!isValid) return;

    // Simulate Form Submission Success
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    
    submitBtn.disabled = true;
    submitBtn.innerText = 'Mengirim...';

    setTimeout(() => {
      // Create success notification
      alert(`Terima kasih, ${nameInput.value}! Pesan Anda mengenai "${serviceSelect.value}" telah berhasil dikirim. Kami akan segera menghubungi Anda.`);
      
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
    }, 1500);
  });
}

function showFieldError(inputElement, message) {
  if (!inputElement) return;
  inputElement.style.borderColor = '#ba1a1a';
  inputElement.style.boxShadow = '0 0 0 2px rgba(186, 26, 26, 0.15)';
  
  // Check if error label already exists
  let errorLabel = inputElement.parentElement.querySelector('.error-label');
  if (!errorLabel) {
    errorLabel = document.createElement('span');
    errorLabel.className = 'error-label text-xs';
    errorLabel.style.color = '#ba1a1a';
    errorLabel.style.marginTop = '4px';
    errorLabel.style.fontWeight = '600';
    inputElement.parentElement.appendChild(errorLabel);
  }
  errorLabel.innerText = message;
}

function clearFieldError(inputElement) {
  if (!inputElement) return;
  inputElement.style.borderColor = '';
  inputElement.style.boxShadow = '';
  const errorLabel = inputElement.parentElement.querySelector('.error-label');
  if (errorLabel) {
    errorLabel.remove();
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Helper: Automatically highlight active navbar links based on filename
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const fileName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
  
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const matchLink = (links) => {
    links.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === fileName || (fileName === 'index.html' && href === '#') || (fileName === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  };

  matchLink(navLinks);
  matchLink(drawerLinks);
}
