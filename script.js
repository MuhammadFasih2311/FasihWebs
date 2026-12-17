// AOS INITIALIZATION
AOS.init({
  duration: 800,
  offset: 100
});

// TYPED TEXT EFFECT
const textArray = [
  "Full-Stack Developer",
  "Building Scalable Web Apps",
  "Multi-Stack Developer",
  "Problem Solver",
  "Passionate Coder"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typedTextElement = document.getElementById("typed-text");

function typeEffect() {
  if (!typedTextElement) return;
  
  const currentText = textArray[textIndex];
  
  if (isDeleting) {
    typedTextElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }
  
  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typeEffect, 2000);
    return;
  }
  
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(typeEffect, 500);
    return;
  }
  
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

document.addEventListener('DOMContentLoaded', () => {
  if (typedTextElement) {
    setTimeout(typeEffect, 500);
  }
});

// CUSTOM CURSOR
if (!('ontouchstart' in window)) {
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  
  if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      cursorDot.style.opacity = '1';
    });
    
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-card, .timeline-content, .contact-info-item');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = `scale(1.5)`;
        cursor.style.borderColor = '#6a0dad';
        cursorDot.style.transform = `scale(0.5)`;
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = `scale(1)`;
        cursor.style.borderColor = '#20c997';
        cursorDot.style.transform = `scale(1)`;
      });
    });
  }
} else {
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  if (cursor) cursor.style.display = 'none';
  if (cursorDot) cursorDot.style.display = 'none';
}

// DARK MODE
const darkModeToggle = document.getElementById('darkModeToggle');
const themeIcon = darkModeToggle ? darkModeToggle.querySelector('i') : null;

function setDarkMode(isDark) {
  if (isDark) {
    document.body.classList.add('dark-mode');
    if (themeIcon) {
      themeIcon.classList.remove('bi-moon-fill');
      themeIcon.classList.add('bi-sun-fill');
    }
    localStorage.setItem('darkMode', 'enabled');
  } else {
    document.body.classList.remove('dark-mode');
    if (themeIcon) {
      themeIcon.classList.remove('bi-sun-fill');
      themeIcon.classList.add('bi-moon-fill');
    }
    localStorage.setItem('darkMode', 'disabled');
  }
}

if (localStorage.getItem('darkMode') === 'enabled') {
  setDarkMode(true);
}

if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    setDarkMode(!isDark);
  });
}

// SCROLL TO TOP BUTTON
const scrollTopBtn = document.getElementById('scrollTopBtn');

function toggleScrollButton() {
  if (scrollTopBtn) {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
}

window.addEventListener('scroll', toggleScrollButton);

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// NAVBAR SCROLL EFFECT
const navbar = document.querySelector('.navbar');

function handleNavbarScroll() {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
}

window.addEventListener('scroll', handleNavbarScroll);
handleNavbarScroll();

// ACTIVE NAV LINK ON SCROLL 
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveLink() {
  let current = '';
  const scrollPosition = window.scrollY + 150;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  if (current === '' && window.scrollY < 100) {
    current = 'home';
  }
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${current}`) {
      link.classList.add('active');
    } else if (current === 'home' && href === '#home') {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);
setActiveLink();

// SMOOTH SCROLL FOR NAV LINKS
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      // Close mobile menu first if open
      const navbarCollapse = document.querySelector('.navbar-collapse');
      const isMobile = window.innerWidth <= 991;
      const menuOpen = navbarCollapse && navbarCollapse.classList.contains('show');

      const doScroll = () => {
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        window.scrollTo({
          top: targetElement.offsetTop - navbarHeight,
          behavior: 'smooth'
        });
      };

      if (isMobile && menuOpen) {
        // Wait for menu to fully close (Bootstrap hidden event) then scroll
        const onHidden = () => {
          navbarCollapse.removeEventListener('hidden.bs.collapse', onHidden);
          // small delay to let body unlock styles settle
          setTimeout(doScroll, 50);
        };
        navbarCollapse.addEventListener('hidden.bs.collapse', onHidden);
        // Trigger collapse
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
        bsCollapse.hide();
      } else {
        doScroll();
      }
    }
  });
});

// SKILL PROGRESS BARS ANIMATION
const skillSection = document.querySelector('#skills');
let animated = false;

function animateProgressBars() {
  if (skillSection && !animated) {
    const rect = skillSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      const progressBars = document.querySelectorAll('.progress-bar');
      progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
          bar.style.width = width;
        }, 100);
      });
      animated = true;
    }
  }
}

window.addEventListener('scroll', animateProgressBars);
animateProgressBars();

// CONTACT FORM VALIDATION
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    const name = this.querySelector('input[name="name"]');
    const email = this.querySelector('input[name="email"]');
    const message = this.querySelector('textarea[name="message"]');
    
    if (name && name.value.trim().length < 2) {
      e.preventDefault();
      alert('Please enter a valid name');
      name.focus();
      return false;
    }
    
    if (email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        e.preventDefault();
        alert('Please enter a valid email address');
        email.focus();
        return false;
      }
    }
    
    if (message && message.value.trim().length < 5) {
      e.preventDefault();
      alert('Please enter a message (minimum 5 characters)');
      message.focus();
      return false;
    }
    
    const submitBtn = this.querySelector('.btn-submit');
    if (submitBtn) {
      submitBtn.innerHTML = 'Sending... <i class="bi bi-hourglass-split"></i>';
      submitBtn.disabled = true;
    }
  });
}

// LAZY LOAD IMAGES WITH FADE IN
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.style.opacity = '1';
      img.style.transition = 'opacity 0.5s ease';
      observer.unobserve(img);
    }
  });
}, { threshold: 0.1 });

images.forEach(img => {
  img.style.opacity = '0';
  imageObserver.observe(img);
});

// PAGE LOAD
window.addEventListener('load', () => {
  document.body.style.visibility = 'visible';
  console.log('Portfolio loaded successfully!');
});

// YEAR UPDATE IN FOOTER
const footerYear = document.querySelector('.footer p');
if (footerYear) {
  footerYear.innerHTML = `&copy; ${new Date().getFullYear()} Fasih. All rights reserved.`;
}

// MOBILE MENU SCROLL FIX
(function() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  if (!navbarToggler || !navbarCollapse) return;
  
  let isMenuOpen = false;
  let savedScrollY = 0;

  function lockScroll() {
    if (isMenuOpen) return;
    savedScrollY = window.pageYOffset || document.documentElement.scrollTop;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    isMenuOpen = true;
  }

  function unlockScroll(restoreScroll = true) {
    if (!isMenuOpen) return;
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    isMenuOpen = false;
    if (restoreScroll) {
      window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    }
  }

  navbarCollapse.addEventListener('show.bs.collapse', function () {
    lockScroll();
  });

  navbarCollapse.addEventListener('hidden.bs.collapse', function () {
    unlockScroll(true);
  });

  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 991 && navbarCollapse.classList.contains('show')) {
        unlockScroll(false);
      }
    });
  });

  window.addEventListener('resize', function() {
    if (window.innerWidth > 991) {
      unlockScroll(false);
    }
  });
})();
