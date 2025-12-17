// ================================================
// NSUPURE - Interactive Water Experience
// ================================================

'use strict';

// ================================================
// INITIALIZATION
// ================================================

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initWaterCanvas();
  initMobileMenu();
  initSmoothScroll();
  initScrollAnimations();
  initCounters();
  initPurificationProcess();
  initFactsCarousel();
  initThemeToggle();
  initContactForm();
});

// ================================================
// CUSTOM CURSOR
// ================================================

function initCursor() {
  const cursor = document.querySelector('.cursor-follower');
  if (!cursor) return;
  
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animateCursor() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * 0.1;
    cursorY += dy * 0.1;
    
    cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
    
    requestAnimationFrame(animateCursor);
  }
  
  animateCursor();
}

// ================================================
// WATER CANVAS ANIMATION
// ================================================

function initWaterCanvas() {
  const canvas = document.getElementById('waterCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * 1 - 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    
    draw() {
      ctx.fillStyle = `rgba(0, 180, 255, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  function createParticles() {
    const particleCount = window.innerWidth < 768 ? 30 : 50;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  
  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          ctx.strokeStyle = `rgba(0, 180, 255, ${0.2 - distance / 750})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    connectParticles();
    requestAnimationFrame(animate);
  }
  
  createParticles();
  animate();
}

// ================================================
// MOBILE MENU
// ================================================

function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');
  
  if (!toggle || !navLinks) return;
  
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    toggle.classList.toggle('active');
  });
  
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}

// ================================================
// SMOOTH SCROLL
// ================================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const targetPosition = target.offsetTop - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ================================================
// SCROLL ANIMATIONS
// ================================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Animate sections on scroll
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
  });
}

// ================================================
// ANIMATED COUNTERS
// ================================================

function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseFloat(element.getAttribute('data-target'));
  const duration = 2000;
  const start = performance.now();
  const isDecimal = target % 1 !== 0;
  
  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = target * easeOutQuart;
    
    if (isDecimal) {
      element.textContent = current.toFixed(1);
    } else {
      element.textContent = Math.floor(current);
    }
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = isDecimal ? target.toFixed(1) : target;
    }
  }
  
  requestAnimationFrame(update);
}

// ================================================
// PURIFICATION PROCESS
// ================================================

function initPurificationProcess() {
  const processButtons = document.querySelectorAll('.process-btn');
  const processSteps = document.querySelectorAll('.process-step');
  
  if (!processButtons.length || !processSteps.length) return;
  
  processButtons.forEach(button => {
    button.addEventListener('click', () => {
      const step = button.getAttribute('data-step');
      
      // Update buttons
      processButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Update steps
      processSteps.forEach(stepEl => {
        if (stepEl.getAttribute('data-step') === step) {
          stepEl.classList.add('active');
        } else {
          stepEl.classList.remove('active');
        }
      });
    });
  });
}

// ================================================
// FACTS CAROUSEL
// ================================================

function initFactsCarousel() {
  const slides = document.querySelectorAll('.fact-slide');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const dotsContainer = document.querySelector('.carousel-dots');
  
  if (!slides.length) return;
  
  let currentIndex = 0;
  let autoplayInterval;
  
  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('carousel-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
  
  const dots = document.querySelectorAll('.carousel-dot');
  
  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');
    
    currentIndex = index;
    
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
    
    resetAutoplay();
  }
  
  function nextSlide() {
    goToSlide((currentIndex + 1) % slides.length);
  }
  
  function prevSlide() {
    goToSlide((currentIndex - 1 + slides.length) % slides.length);
  }
  
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }
  
  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }
  
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });
  
  startAutoplay();
  
  // Pause on hover
  const carousel = document.querySelector('.facts-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carousel.addEventListener('mouseleave', startAutoplay);
  }
}

// ================================================
// HYDRATION CALCULATOR
// ================================================

window.calculateHydration = function() {
  const weight = parseFloat(document.getElementById('weight').value);
  const activity = parseFloat(document.getElementById('activity').value);
  const climate = parseFloat(document.getElementById('climate').value);
  const resultDiv = document.getElementById('calc-result');
  
  if (!weight || weight < 30 || weight > 200) {
    resultDiv.textContent = 'Please enter a valid weight (30-200 kg)';
    resultDiv.classList.add('show');
    resultDiv.style.background = 'linear-gradient(135deg, #ff4444, #ff6666)';
    return;
  }
  
  // Base calculation: 30-35ml per kg
  const baseWater = weight * 33;
  
  // Adjust for activity level
  const activityWater = baseWater * activity;
  
  // Adjust for climate
  const totalWater = activityWater * climate;
  
  // Convert to liters
  const liters = (totalWater / 1000).toFixed(1);
  
  // Calculate bottles (assuming 500ml)
  const bottles = Math.ceil(totalWater / 500);
  
  resultDiv.innerHTML = `
    <div style="font-size: 48px; font-weight: 900; margin-bottom: 10px;">
      ${liters}L
    </div>
    <div style="font-size: 16px; opacity: 0.9;">
      Recommended daily intake
    </div>
    <div style="font-size: 14px; opacity: 0.8; margin-top: 10px;">
      That's approximately ${bottles} bottles of NSUPURE
    </div>
  `;
  resultDiv.classList.add('show');
  resultDiv.style.background = 'linear-gradient(135deg, #0066ff, #00b4ff)';
};

// ================================================
// THEME TOGGLE
// ================================================

function initThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  const icon = document.querySelector('.theme-icon');
  
  if (!toggle) return;
  
  let isDark = true; // Default is dark mode
  
  toggle.addEventListener('click', () => {
    isDark = !isDark;
    
    if (isDark) {
      document.body.style.setProperty('--dark-bg', '#0a0e1a');
      document.body.style.setProperty('--darker-bg', '#050812');
      icon.textContent = '◐';
    } else {
      document.body.style.setProperty('--dark-bg', '#f0f4f8');
      document.body.style.setProperty('--darker-bg', '#e0e7ef');
      document.body.style.color = '#0a0e1a';
      icon.textContent = '◑';
      
      // Adjust text colors for light mode
      document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, a').forEach(el => {
        if (window.getComputedStyle(el).color === 'rgb(255, 255, 255)') {
          el.style.color = '#0a0e1a';
        }
      });
    }
  });
}

// ================================================
// CONTACT FORM
// ================================================

function initContactForm() {
  const form = document.querySelector('.contact-form');
  
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.innerHTML;
    
    // Show loading state
    button.innerHTML = '<span>SENDING...</span>';
    button.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Show success message
    button.innerHTML = '<span>✓ MESSAGE SENT!</span>';
    button.style.background = 'linear-gradient(135deg, #00c853, #00e676)';
    
    // Reset form
    form.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
      button.innerHTML = originalText;
      button.disabled = false;
      button.style.background = '';
    }, 3000);
  });
  
  // Real-time validation
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        input.style.borderColor = 'var(--electric-blue)';
      } else {
        input.style.borderColor = 'var(--glass-border)';
      }
    });
  });
}

// ================================================
// PARALLAX EFFECTS
// ================================================

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  
  // Parallax for hero content
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    heroContent.style.opacity = `${1 - scrolled / 700}`;
  }
  
  // Parallax for molecule
  const molecule = document.querySelector('.h2o-molecule');
  if (molecule) {
    const moleculeSection = molecule.closest('section');
    const sectionTop = moleculeSection.offsetTop;
    const sectionScroll = scrolled - sectionTop + window.innerHeight;
    
    if (sectionScroll > 0 && sectionScroll < moleculeSection.offsetHeight + window.innerHeight) {
      molecule.style.transform = `translateY(${sectionScroll * 0.1}px) rotate(${sectionScroll * 0.05}deg)`;
    }
  }
});

// ================================================
// PRODUCT CARD INTERACTIONS
// ================================================

document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.zIndex = '10';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.zIndex = '1';
  });
  
  // 3D tilt effect
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// ================================================
// PERFORMANCE OPTIMIZATION
// ================================================

// Lazy load images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });
  
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Preload critical resources
window.addEventListener('load', () => {
  // Preload fonts
  const fonts = [
    'Orbitron',
    'Space Mono',
    'DM Sans'
  ];
  
  fonts.forEach(font => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'font';
    link.href = `https://fonts.googleapis.com/css2?family=${font.replace(' ', '+')}&display=swap`;
    document.head.appendChild(link);
  });
});

// ================================================
// ACCESSIBILITY
// ================================================

// Keyboard navigation enhancement
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-navigation');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const style = document.createElement('style');
style.textContent = `
  body.keyboard-navigation *:focus {
    outline: 2px solid var(--electric-blue) !important;
    outline-offset: 4px !important;
  }
`;
document.head.appendChild(style);

// ================================================
// EASTER EGGS
// ================================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);
  
  if (konamiCode.join(',') === konamiSequence.join(',')) {
    activateWaterMode();
  }
});

function activateWaterMode() {
  // Create water ripple effect across the entire screen
  const waterOverlay = document.createElement('div');
  waterOverlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at var(--x, 50%) var(--y, 50%), 
      rgba(0, 255, 255, 0.3) 0%,
      transparent 50%);
    pointer-events: none;
    z-index: 999999;
    animation: waterPulse 2s ease-in-out;
  `;
  
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes waterPulse {
      0%, 100% { opacity: 0; transform: scale(0); }
      50% { opacity: 1; transform: scale(2); }
    }
  `;
  document.head.appendChild(styleSheet);
  document.body.appendChild(waterOverlay);
  
  setTimeout(() => {
    waterOverlay.remove();
    styleSheet.remove();
  }, 2000);
  
  console.log('💧 NSUPURE Water Mode Activated! 💧');
}

console.log('%c💧 NSUPURE - The Future of Pure Water 💧', 'font-size: 20px; color: #00b4ff; font-weight: bold;');
console.log('%cWebsite crafted with precision and passion', 'color: #00ffff;');