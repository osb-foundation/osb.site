// OSB Website - Main JavaScript
// Handles gallery, smooth scroll, and interactive enhancements

(function() {
  'use strict';

  // Gallery carousel functionality
  function initGallery() {
    const gallery = document.querySelector('.gallery');
    if (!gallery) return;

    const items = gallery.querySelectorAll('.gallery-item');
    if (items.length === 0) return;

    // Add keyboard navigation support
    items.forEach((item, index) => {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', `View image ${index + 1} of ${items.length}: ${item.querySelector('figcaption')?.textContent || 'OSB screenshot'}`);

      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });

      item.addEventListener('click', () => openLightbox(index));
    });
  }

  // Lightbox for gallery images
  function openLightbox(startIndex) {
    const items = document.querySelectorAll('.gallery-item');
    if (items.length === 0) return;

    let currentIndex = startIndex;

    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Image gallery');
    lightbox.innerHTML = `
      <div class="lightbox-backdrop" tabindex="-1"></div>
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Close gallery">&times;</button>
        <button class="lightbox-nav lightbox-prev" aria-label="Previous image">&lsaquo;</button>
        <div class="lightbox-figure">
          <div class="lightbox-image"></div>
          <figcaption class="lightbox-caption"></figcaption>
        </div>
        <button class="lightbox-nav lightbox-next" aria-label="Next image">&rsaquo;</button>
      </div>
    `;

    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';

    const imageEl = lightbox.querySelector('.lightbox-image');
    const captionEl = lightbox.querySelector('.lightbox-caption');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const backdrop = lightbox.querySelector('.lightbox-backdrop');

    function updateLightbox() {
      const item = items[currentIndex];
      const placeholder = item.querySelector('.gallery-placeholder');
      const caption = item.querySelector('figcaption')?.textContent || '';

      // Clone the placeholder content (SVG)
      if (placeholder) {
        imageEl.innerHTML = '';
        const clone = placeholder.cloneNode(true);
        clone.style.width = '100%';
        clone.style.height = '100%';
        clone.style.maxWidth = '100%';
        clone.style.maxHeight = '70vh';
        imageEl.appendChild(clone);
      }
      captionEl.textContent = caption;
      captionEl.style.display = caption ? 'block' : 'none';

      // Update button states
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === items.length - 1;
    }

    function navigate(direction) {
      const newIndex = currentIndex + direction;
      if (newIndex >= 0 && newIndex < items.length) {
        currentIndex = newIndex;
        updateLightbox();
      }
    }

    function closeLightbox() {
      document.body.removeChild(lightbox);
      document.body.style.overflow = '';
      // Return focus to the gallery item that opened the lightbox
      items[startIndex]?.focus();
    }

    // Event listeners
    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));
    closeBtn.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', closeLightbox);

    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') navigate(-1);
      else if (e.key === 'ArrowRight') navigate(1);
      else if (e.key === 'Tab') {
        // Trap focus within lightbox
        const focusableElements = lightbox.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    });

    // Initialize
    updateLightbox();
    closeBtn.focus();

    // Handle reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      lightbox.style.transition = 'none';
    }
  }

  // Smooth scroll for anchor links
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Update URL without scrolling
          history.pushState(null, '', targetId);

          // Focus target for accessibility
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  // Active navigation highlighting
  function initActiveNav() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('nav[aria-label="Primary navigation"] a');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            link.setAttribute('aria-current', link.getAttribute('href') === `#${id}` ? 'page' : 'false');
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }

  // Add active nav styles dynamically
  function addActiveNavStyles() {
    const style = document.createElement('style');
    style.textContent = `
      nav[aria-label="Primary navigation"] a.active {
        color: var(--accent);
        background: var(--accent-soft);
      }
      nav[aria-label="Primary navigation"] a[aria-current="page"] {
        color: var(--accent);
        background: var(--accent-soft);
      }
    `;
    document.head.appendChild(style);
  }

  // Lightbox styles
  function addLightboxStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .lightbox {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        animation: fadeIn 0.2s ease;
      }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      .lightbox-backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        animation: fadeIn 0.2s ease;
      }
      .lightbox-content {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        max-width: 90vw;
        max-height: 90vh;
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        box-shadow: var(--shadow);
        overflow: hidden;
      }
      .lightbox-close {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        width: 36px;
        height: 36px;
        border: none;
        background: var(--border);
        color: var(--fg);
        border-radius: 50%;
        font-size: 1.5rem;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        transition: all var(--transition);
      }
      .lightbox-close:hover { background: var(--accent); color: var(--bg); }
      .lightbox-figure { display: flex; flex-direction: column; align-items: center; }
      .lightbox-image {
        display: flex;
        align-items: center;
        justify-content: center;
        max-width: 80vw;
        max-height: 70vh;
        padding: 1rem;
      }
      .lightbox-image svg { max-width: 100%; max-height: 70vh; }
      .lightbox-caption {
        padding: 0 1rem 1rem;
        text-align: center;
        color: var(--fg-muted);
        font-size: 0.9rem;
        max-width: 80vw;
      }
      .lightbox-nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 48px;
        height: 48px;
        border: none;
        background: var(--border);
        color: var(--fg);
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all var(--transition);
        z-index: 10;
      }
      .lightbox-nav:hover:not(:disabled) { background: var(--accent); color: var(--bg); }
      .lightbox-nav:disabled { opacity: 0.3; cursor: not-allowed; }
      .lightbox-prev { left: 1rem; }
      .lightbox-next { right: 1rem; }
      @media (max-width: 640px) {
        .lightbox-nav { width: 40px; height: 40px; font-size: 1.25rem; }
        .lightbox-prev { left: 0.5rem; }
        .lightbox-next { right: 0.5rem; }
      }
    `;
    document.head.appendChild(style);
  }

  // Initialize all functionality
  function init() {
    addLightboxStyles();
    addActiveNavStyles();
    initGallery();
    initSmoothScroll();
    initActiveNav();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();