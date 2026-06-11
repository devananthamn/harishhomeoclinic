// Clinic Website Application Logic
// Handles client-side routing, carousels, live search, form submissions, navigation, and lightbox features.

document.addEventListener('DOMContentLoaded', () => {
  // Initialize App
  initRouter();
  initStickyNav();
  initMobileNav();
  initSearch();
  initScrollToTop();
  initLightbox();
});

/* ==========================================================================
   CLIENT-SIDE ROUTER
   ========================================================================== */
function initRouter() {
  const contentArea = document.getElementById('content');
  
  const handleRouting = () => {
    // Show spinner during transition for premium feel
    contentArea.innerHTML = `
      <div class="page-loading-spinner">
        <div class="double-bounce1"></div>
        <div class="double-bounce2"></div>
      </div>
    `;

    // Clean hash route
    let rawHash = window.location.hash;
    let route = rawHash.replace(/^#/, '');
    if (!route || route === '') {
      route = '/';
    }

    // Retrieve page data from globally declared database
    const pageData = window.siteContent[route];

    // Scroll to top of window smoothly on transition
    window.scrollTo({ top: 0, behavior: 'instant' });

    setTimeout(() => {
      if (pageData) {
        // Set SEO Title
        document.title = `${pageData.title} — Harish Homeo Clinic`;
        
        // Update SEO Meta Description dynamically
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && pageData.seoDescription) {
          metaDesc.setAttribute('content', pageData.seoDescription);
        }

        // Toggle Hero Visibility & Header Size
        const heroWrapper = document.getElementById('home-hero-content');
        const headerEl = document.querySelector('.header');
        if (heroWrapper && headerEl) {
          if (route === '/') {
            heroWrapper.classList.remove('hidden');
            headerEl.classList.add('home-active');
          } else {
            heroWrapper.classList.add('hidden');
            headerEl.classList.remove('home-active');
          }
        }

        // Render Page Content
        if (pageData.contentHTML) {
          contentArea.innerHTML = pageData.contentHTML;
          
          // Re-initialize specific components depending on the route
          if (route === '/') {
            initHomeCarousels();
          } else if (route === '/gallery') {
            initGalleryGrid();
          } else if (route === '/contact') {
            initAppointmentForm();
          } else if (route === '/about') {
            initAboutBookLightbox();
          }
        } else {
          // Dynamic Disease Detail Page Template
          contentArea.innerHTML = renderDiseaseDetail(pageData);
        }

        // Update Nav Menu active classes
        updateActiveNavLink(rawHash || '#/');
      } else {
        // 404 Page Not Found Fallback
        document.title = 'Page Not Found — Harish Homeo Clinic';
        contentArea.innerHTML = `
          <article class="post-404">
            <header class="post-header">
              <h1 class="post-title">Page Not Found</h1>
            </header>
            <div class="post-content">
              <p class="lead-text">We're sorry, but the page you are looking for does not exist or has been moved.</p>
              <p>Please use the navigation bar above or click the button below to return to the home page.</p>
              <div style="margin-top: 30px;">
                <a href="#/" class="nav-cta-btn" style="margin-left: 0; padding: 12px 25px !important; display: inline-block;">
                  <i class="fa-solid fa-house"></i> Back to Homepage
                </a>
              </div>
            </div>
          </article>
        `;
        updateActiveNavLink('');
      }
    }, 200); // Small delay for spinner aesthetics
  };

  // Bind Router Events
  window.addEventListener('hashchange', handleRouting);
  // Initial check
  handleRouting();
}

function renderDiseaseDetail(pageData) {
  const hasTypes = pageData.types && pageData.types.length > 0;
  const hasCauses = pageData.causes && pageData.causes.length > 0;
  
  return `
    <article class="disease-detail-page">
      <header class="post-header">
        <h1 class="post-title">${pageData.title}</h1>
      </header>
      
      <div class="post-content">
        ${pageData.image ? `
        <div class="disease-detail-container" style="margin-bottom: 25px;">
          <img src="${pageData.image}" alt="${pageData.title}" class="disease-banner-img" onerror="this.src='https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg';">
        </div>
        ` : ''}
        
        <p class="lead-text">${pageData.description}</p>
        
        <div class="disease-grid-section" style="margin-bottom: 30px;">
          ${hasTypes ? `
          <div class="detail-block">
            <h4>Types & Presentations</h4>
            <ul>
              ${pageData.types.map(type => `<li>${type}</li>`).join('')}
            </ul>
          </div>
          ` : ''}
          
          ${hasCauses ? `
          <div class="detail-block">
            <h4>Common Causes</h4>
            <ul>
              ${pageData.causes.map(cause => `<li>${cause}</li>`).join('')}
            </ul>
          </div>
          ` : ''}
        </div>
        
        <div class="treatment-highlight-box" style="margin-bottom: 35px;">
          <h4><i class="fa-solid fa-hand-holding-medical"></i> Homeopathic Treatment Approach</h4>
          <p>${pageData.treatment}</p>
        </div>
        
        <div style="text-align: center; background-color: var(--color-bg); border: 1px solid var(--color-border); padding: 30px; border-radius: var(--border-radius-md);">
          <h5 style="font-family: var(--font-headings); font-size: 18px; margin-bottom: 10px; color: var(--color-graphite);">Seek Root-Cause Healing</h5>
          <p style="font-size: 14.5px; color: var(--color-text-light); margin-bottom: 20px;">Get customized, side-effect-free homeopathic medicines compiled for your specific genetic constitution.</p>
          <a href="#/contact" class="nav-cta-btn" style="display: inline-block; margin-left: 0; padding: 12px 30px !important;">
            <i class="fa-regular fa-calendar-check"></i> Book Treatment Consultation
          </a>
        </div>
      </div>
    </article>
  `;
}

function updateActiveNavLink(currentHash) {
  const menuItems = document.querySelectorAll('#primary-menu li');
  menuItems.forEach(item => item.classList.remove('active'));
  
  const links = document.querySelectorAll('#primary-menu a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    // Exact match or sub-menu match
    if (href === currentHash) {
      link.parentElement.classList.add('active');
      
      // Highlight ancestor categories (like 'Diseases' if inside skin sub-menu)
      let parent = link.parentElement.parentElement;
      while (parent && parent.id !== 'primary-menu') {
        if (parent.tagName === 'LI') {
          parent.classList.add('active');
        }
        parent = parent.parentElement;
      }
    }
  });
}

/* ==========================================================================
   CAROUSEL SLIDESHOW ENGINE
   ========================================================================== */
function initHomeCarousels() {
  const homeData = window.siteContent['/'];
  if (!homeData) return;

  // Initialize Clinic Carousel
  setupCarousel('clinic-carousel', homeData.clinicImages);
  
  // Initialize COVID Camp Carousel
  setupCarousel('camp-carousel', homeData.campImages);
}

function setupCarousel(carouselId, imagesList) {
  const carousel = document.getElementById(carouselId);
  if (!carousel || !imagesList || imagesList.length === 0) return;

  const track = carousel.querySelector('.carousel-track');
  const dotsContainer = carousel.querySelector('.carousel-nav-dots');
  if (!track || !dotsContainer) return;

  // Clear placeholders
  track.innerHTML = '';
  dotsContainer.innerHTML = '';

  // Generate slides and indicators
  imagesList.forEach((src, idx) => {
    // Create Slide
    const slide = document.createElement('li');
    slide.className = 'carousel-slide';
    const img = document.createElement('img');
    img.className = 'carousel-image';
    img.src = src;
    img.alt = `${carouselId.replace('-', ' ')} image ${idx + 1}`;
    img.loading = 'lazy';
    
    // Zoomable support inside slider
    slide.addEventListener('click', () => {
      openLightboxModal(src);
    });
    slide.style.cursor = 'zoom-in';

    slide.appendChild(img);
    track.appendChild(slide);

    // Create Navigation Dot
    const dot = document.createElement('button');
    dot.className = 'carousel-indicator';
    if (idx === 0) dot.classList.add('current-slide');
    dot.setAttribute('aria-label', `Navigate to slide ${idx + 1}`);
    dotsContainer.appendChild(dot);
  });

  // Slide Logic
  let currentIndex = 0;
  const slides = Array.from(track.children);
  const dots = Array.from(dotsContainer.children);

  const moveToSlide = (targetIndex) => {
    if (targetIndex < 0) targetIndex = slides.length - 1;
    if (targetIndex >= slides.length) targetIndex = 0;
    
    currentIndex = targetIndex;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('current-slide');
      } else {
        dot.classList.remove('current-slide');
      }
    });
  };

  // Prev / Next button listeners
  const nextBtn = carousel.querySelector('.btn-next');
  const prevBtn = carousel.querySelector('.btn-prev');

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent zooming
      moveToSlide(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent zooming
      moveToSlide(currentIndex - 1);
    });
  }

  // Dots click listeners
  dots.forEach((dot, index) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent zooming
      moveToSlide(index);
    });
  });

  // Autoplay functionality
  const isAutoplay = carousel.getAttribute('data-autoplay') === 'true';
  let intervalId;

  const startAutoplay = () => {
    if (!isAutoplay) return;
    intervalId = setInterval(() => {
      moveToSlide(currentIndex + 1);
    }, 4500);
  };

  const stopAutoplay = () => {
    if (intervalId) clearInterval(intervalId);
  };

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  
  startAutoplay();
}

/* ==========================================================================
   STATIC GALLERY RENDERING
   ========================================================================== */
function initGalleryGrid() {
  const galleryGrid = document.getElementById('clinic-gallery-grid');
  const homeData = window.siteContent['/'];
  if (!galleryGrid || !homeData) return;

  galleryGrid.innerHTML = '';
  
  // Load images from clinic images database
  homeData.clinicImages.forEach((src, idx) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `
      <img src="${src}" alt="Clinic portfolio record ${idx + 1}" class="gallery-grid-img" loading="lazy" onerror="this.src='https://homoeoremedy.com/wp-content/uploads/2019/05/23.jpg';">
      <div class="gallery-overlay-hover">
        <i class="fa-solid fa-magnifying-glass-plus"></i>
      </div>
    `;

    // Lightbox triggers
    item.addEventListener('click', () => {
      openLightboxModal(src);
    });

    galleryGrid.appendChild(item);
  });
}

function initAboutBookLightbox() {
  const bookImg = document.querySelector('.book-cover-image');
  if (bookImg) {
    bookImg.style.cursor = 'zoom-in';
    bookImg.addEventListener('click', () => {
      openLightboxModal(bookImg.src);
    });
  }
}

/* ==========================================================================
   LIGHTBOX COMPONENT
   ========================================================================== */
let lightboxModal = null;

function initLightbox() {
  // Build Lightbox modal dynamically and append to body to avoid clutter in index.html
  lightboxModal = document.createElement('div');
  lightboxModal.id = 'lightbox-modal';
  lightboxModal.className = 'lightbox-modal';
  lightboxModal.innerHTML = `
    <div class="lightbox-content-wrapper">
      <button class="lightbox-close" id="lightbox-close-btn" aria-label="Close image preview">&times;</button>
      <img class="lightbox-img" id="lightbox-img" src="" alt="Full view screen">
    </div>
  `;
  document.body.appendChild(lightboxModal);

  // Close when clicking background backdrop or the X close icon
  lightboxModal.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal' || e.target.id === 'lightbox-close-btn') {
      lightboxModal.classList.remove('active');
    }
  });

  // Support ESC keyboard exit
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      lightboxModal.classList.remove('active');
    }
  });
}

function openLightboxModal(src) {
  if (!lightboxModal) return;
  const img = lightboxModal.querySelector('#lightbox-img');
  img.src = src;
  lightboxModal.classList.add('active');
}

/* ==========================================================================
   STICKY HEADER NAVIGATION
   ========================================================================== */
function initStickyNav() {
  const navContainer = document.getElementById('nav-container');
  const headerBanner = document.querySelector('.header');
  if (!navContainer) return;

  let threshold = headerBanner ? headerBanner.offsetHeight : 180;

  window.addEventListener('resize', () => {
    if (headerBanner) threshold = headerBanner.offsetHeight;
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > threshold) {
      navContainer.classList.add('sticky');
    } else {
      navContainer.classList.remove('sticky');
    }
  });
}

/* ==========================================================================
   MOBILE EXPANDABLE MENU & SUBMENUS
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('main-navigation-menu');
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
    toggleBtn.classList.toggle('active');
  });

  // Close menu when clicking links (excluding parent links with dropdowns on mobile)
  const menuLinks = navMenu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const parentLi = link.parentElement;
      const hasChildren = parentLi.classList.contains('menu-item-has-children');
      
      if (window.innerWidth <= 768 && hasChildren) {
        // Dropdown toggle logic on mobile
        if (!parentLi.classList.contains('open')) {
          e.preventDefault();
          // Close sibling submenus
          const siblings = parentLi.parentElement.children;
          for (let sibling of siblings) {
            if (sibling !== parentLi) {
              sibling.classList.remove('open');
              sibling.querySelectorAll('.menu-item-has-children').forEach(el => el.classList.remove('open'));
            }
          }
          parentLi.classList.add('open');
        } else {
          // If clicked again while open, let link navigate and close mobile menu
          navMenu.classList.remove('active');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.classList.remove('active');
          document.querySelectorAll('.open').forEach(el => el.classList.remove('open'));
        }
      } else {
        // Normal click behavior: close menu
        navMenu.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.classList.remove('active');
        document.querySelectorAll('.open').forEach(el => el.classList.remove('open'));
      }
    });
  });

  // Close mobile menu if clicked outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      navMenu.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.classList.remove('active');
      document.querySelectorAll('.open').forEach(el => el.classList.remove('open'));
    }
  });
}

/* ==========================================================================
   LIVE SEARCH SYSTEM
   ========================================================================== */
function initSearch() {
  const searchBtn = document.getElementById('search-toggle-btn');
  const searchBlock = document.getElementById('search-block-container');
  const searchInput = document.getElementById('search-input-field');
  const searchDropdown = document.getElementById('search-results-preview');
  const searchForm = document.getElementById('global-search-form');

  if (!searchBtn || !searchBlock || !searchInput || !searchDropdown) return;

  // Toggle search bar dropdown
  searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    searchBlock.classList.toggle('hidden');
    if (!searchBlock.classList.contains('hidden')) {
      searchInput.focus();
    }
  });

  // Close search block when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchBlock.contains(e.target) && !searchBtn.contains(e.target)) {
      searchBlock.classList.add('hidden');
      searchDropdown.classList.add('hidden');
    }
  });

  // Key up / input query listener
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query.length < 2) {
      searchDropdown.innerHTML = '';
      searchDropdown.classList.add('hidden');
      return;
    }

    const matches = [];

    // Search keys, titles, descriptions, and treatment protocols
    Object.keys(window.siteContent).forEach(route => {
      const page = window.siteContent[route];
      const matchInTitle = page.title && page.title.toLowerCase().includes(query);
      const matchInDesc = page.description && page.description.toLowerCase().includes(query);
      const matchInTreatment = page.treatment && page.treatment.toLowerCase().includes(query);
      const matchInHTML = page.contentHTML && page.contentHTML.toLowerCase().replace(/<[^>]*>/g, '').includes(query);

      if (matchInTitle || matchInDesc || matchInTreatment || matchInHTML) {
        matches.push({
          route: route,
          title: page.title
        });
      }
    });

    if (matches.length > 0) {
      searchDropdown.innerHTML = matches.map(match => `
        <a href="#${match.route}" class="search-result-item">${match.title}</a>
      `).join('');
      searchDropdown.classList.remove('hidden');
    } else {
      searchDropdown.innerHTML = `<div class="search-no-results">No treatments found for "${escapeHTML(query)}"</div>`;
      searchDropdown.classList.remove('hidden');
    }
  });

  // Click on search item closes search
  searchDropdown.addEventListener('click', (e) => {
    if (e.target.classList.contains('search-result-item')) {
      searchBlock.classList.add('hidden');
      searchDropdown.classList.add('hidden');
      searchInput.value = '';
    }
  });

  // Intercept form submit and navigate to first match
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstResult = searchDropdown.querySelector('.search-result-item');
    if (firstResult) {
      window.location.hash = firstResult.getAttribute('href');
      searchBlock.classList.add('hidden');
      searchDropdown.classList.add('hidden');
      searchInput.value = '';
    }
  });
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

/* ==========================================================================
   APPOINTMENT FORM HANDLER
   ========================================================================== */
function initAppointmentForm() {
  const form = document.getElementById('clinic-appointment-form');
  const alertSuccess = document.getElementById('form-success-alert');
  if (!form || !alertSuccess) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('.submit-form-btn');
    const originalText = submitBtn.textContent;

    // Loading State
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    // Simulate API Network Delay
    setTimeout(() => {
      // Hide form
      form.classList.add('hidden');
      
      // Display Success Alert banner
      alertSuccess.classList.remove('hidden');
      
      // Reset Form fields
      form.reset();
      
      // Restore Button state
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 1200);
  });
}

/* ==========================================================================
   SCROLL TO TOP BUTTON
   ========================================================================== */
function initScrollToTop() {
  const btn = document.getElementById('scroll-to-top-btn');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
