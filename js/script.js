/*
 * Main Crafts Technology - Modern Responsive Multi-Page Business Website
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
  // Page Transition: Add loaded class to body for transition effect
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);

  // Initialize Preloader Fading
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    });
    // Fallback if load event already fired or delayed
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 1500);
  }

  // Active Navigation Link Highlighting & Smooth Page Transitions Interceptor
  const navLinks = document.querySelectorAll('.nav-link, .footer-links a');
  const currentPath = window.location.pathname;
  const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentFile) {
      link.classList.add('active');
    }

    // Intercept clicks for smooth page exits
    if (link.classList.contains('nav-link')) {
      link.addEventListener('click', (e) => {
        const targetUrl = link.getAttribute('href');
        if (targetUrl && targetUrl !== '#' && !targetUrl.startsWith('http')) {
          e.preventDefault();
          document.body.classList.add('fade-out');
          setTimeout(() => {
            window.location.href = targetUrl;
          }, 400); // Match CSS transition duration
        }
      });
    }
  });

  // Sticky Header on Scroll
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  });

  // Mobile Hamburger Navigation Drawer
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking outside of it
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }

  // Scroll to Top Button Visibility and Smooth Scrolling
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Dark/Light Mode Theme Toggle
  const themeToggleBtn = document.getElementById('themeToggle');
  const body = document.body;

  // Check saved preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
  } else {
    body.classList.remove('dark-mode');
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDarkMode = body.classList.contains('dark-mode');
      
      if (isDarkMode) {
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
      } else {
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // Scroll Reveal Animations Utility
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const revealTop = reveal.getBoundingClientRect().top;
      const revealPoint = 100; // Trigger when element is 100px into view

      if (revealTop < windowHeight - revealPoint) {
        reveal.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial check

  // ABOUT PAGE: Animated Counters
  const counterElements = document.querySelectorAll('.stat-number');
  if (counterElements.length > 0) {
    const startCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      let count = 0;
      const speed = target / 100; // Complete in ~100 steps
      
      const updateCount = () => {
        count += speed;
        if (count < target) {
          el.innerText = Math.floor(count) + suffix;
          setTimeout(updateCount, 15);
        } else {
          el.innerText = target + suffix;
        }
      };
      updateCount();
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounter(entry.target);
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  // ABOUT PAGE: Skill Progress Bars Animation
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  if (skillFills.length > 0) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const percentage = fill.getAttribute('data-width');
          fill.style.width = percentage + '%';
          observer.unobserve(fill); // Trigger only once
        }
      });
    }, { threshold: 0.5 });

    skillFills.forEach(fill => skillsObserver.observe(fill));
  }

  // CONTACT PAGE: Form Validation and Custom Submission Logic
  const contactForm = document.getElementById('contactForm');
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModal');

  if (contactForm) {
    const fields = {
      name: {
        el: document.getElementById('name'),
        errorEl: document.getElementById('nameError'),
        validate: (val) => {
          if (!val.trim()) return 'Full Name is required.';
          if (val.trim().length < 3) return 'Name must be at least 3 characters.';
          if (!/^[a-zA-Z\s]+$/.test(val)) return 'Name must contain only letters and spaces.';
          return '';
        }
      },
      email: {
        el: document.getElementById('email'),
        errorEl: document.getElementById('emailError'),
        validate: (val) => {
          if (!val.trim()) return 'Email address is required.';
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(val)) return 'Please enter a valid email address (e.g., name@example.com).';
          return '';
        }
      },
      phone: {
        el: document.getElementById('phone'),
        errorEl: document.getElementById('phoneError'),
        validate: (val) => {
          if (!val.trim()) return 'Phone number is required.';
          // Regex for typical phone numbers: supports spaces, dashes, parentheses and starts with + (optionally)
          const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/;
          if (!phoneRegex.test(val)) return 'Please enter a valid phone number (at least 10 digits).';
          return '';
        }
      },
      subject: {
        el: document.getElementById('subject'),
        errorEl: document.getElementById('subjectError'),
        validate: (val) => {
          if (!val.trim()) return 'Subject is required.';
          if (val.trim().length < 5) return 'Subject must be at least 5 characters.';
          return '';
        }
      },
      message: {
        el: document.getElementById('message'),
        errorEl: document.getElementById('messageError'),
        validate: (val) => {
          if (!val.trim()) return 'Message content is required.';
          if (val.trim().length < 10) return 'Message must be at least 10 characters.';
          return '';
        }
      }
    };

    // Show error helper
    const showError = (fieldKey, message) => {
      const field = fields[fieldKey];
      const parent = field.el.parentElement;
      if (message) {
        parent.classList.add('error');
        field.errorEl.innerText = message;
      } else {
        parent.classList.remove('error');
        field.errorEl.innerText = '';
      }
    };

    // Add event listeners for instant validation
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      
      field.el.addEventListener('blur', () => {
        const errorMsg = field.validate(field.el.value);
        showError(key, errorMsg);
      });

      field.el.addEventListener('input', () => {
        // If it already has an error, validate instantly on input to clear it
        if (field.el.parentElement.classList.contains('error')) {
          const errorMsg = field.validate(field.el.value);
          showError(key, errorMsg);
        }
      });
    });

    // Form Submission Interceptor
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasErrors = false;

      // Validate all fields
      Object.keys(fields).forEach(key => {
        const field = fields[key];
        const errorMsg = field.validate(field.el.value);
        showError(key, errorMsg);
        if (errorMsg) {
          hasErrors = true;
        }
      });

      if (!hasErrors) {
        // Submit simulated via AJAX logic: disable inputs and submit button, show loading
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        // Simulate network latency (1.5 seconds)
        setTimeout(() => {
          // Success Response Actions
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;

          // Open the beautiful overlay modal
          if (successModal) {
            successModal.classList.add('show');
          }

          // Reset the form
          contactForm.reset();
          
          // Clear any persistent error wrapper styles
          Object.keys(fields).forEach(key => {
            fields[key].el.parentElement.classList.remove('error');
          });

        }, 1500);
      } else {
        // Scroll to the first error item
        const firstErrorField = Object.values(fields).find(field => 
          field.el.parentElement.classList.contains('error')
        );
        if (firstErrorField) {
          firstErrorField.el.focus();
        }
      }
    });
  }

  // Dismiss Success Validation Popup Modal
  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.remove('show');
    });

    // Click outside modal content to close
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('show');
      }
    });
  }
});
