import { renderReviews, renderRooms } from './components.js';

/**
 * Interactive UI controllers: mobile nav, room filters, gallery lightbox,
 * review carousel, FAQ accordion, enquiry modal, and form validation.
 */

export function initNavigation() {
  const toggleBtn = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

export function initRoomFilters(rooms = []) {
  const tabContainer = document.getElementById('room-filter-tabs');
  const roomsGrid = document.getElementById('rooms-grid');
  if (!tabContainer || !roomsGrid) return;

  tabContainer.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-room-filter]');
    if (!tab) return;

    const filter = tab.getAttribute('data-room-filter') || 'all';
    tabContainer.querySelectorAll('[data-room-filter]').forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderRooms(roomsGrid, rooms, filter);
  });
}

export function initFloatingWidget() {
  const widget = document.getElementById('floating-widget');
  const closeBtn = document.getElementById('close-floating-widget');
  if (!widget || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    widget.hidden = true;
  });
}

export function initFaqAccordion(container) {
  if (!container) return;

  container.addEventListener('click', (event) => {
    const trigger = event.target.closest('.faq-item__trigger');
    if (!trigger) return;

    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!isExpanded));
    panel.hidden = isExpanded;
  });
}

export function initReviewsCarousel(reviews = []) {
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  const indicator = document.getElementById('reviews-page-indicator');
  if (!track || !reviews.length) return;

  let currentIndex = 0;

  const getVisibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  const updateView = () => {
    const visibleCount = getVisibleCount();
    renderReviews(track, reviews, currentIndex, visibleCount);
    if (indicator) {
      const startNum = currentIndex + 1;
      const endNum = Math.min(currentIndex + visibleCount, reviews.length);
      indicator.textContent = `Showing ${startNum}–${endNum} of ${reviews.length} featured reviews`;
    }
  };

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    updateView();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % reviews.length;
    updateView();
  });

  window.addEventListener('resize', updateView);
  updateView();
}

export function initGalleryLightbox(gallery = []) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const galleryGrid = document.getElementById('gallery-grid');
  const openBtn = document.getElementById('open-gallery-btn');

  if (!modal || !img || !gallery.length) return;

  let activeIndex = 0;

  const showPhoto = (index) => {
    activeIndex = (index + gallery.length) % gallery.length;
    const item = gallery[activeIndex];
    img.src = item.src;
    img.alt = item.alt || item.caption;
    if (caption) caption.textContent = item.caption || '';
    if (counter) counter.textContent = `${activeIndex + 1} / ${gallery.length}`;
  };

  const openLightbox = (index = 0) => {
    showPhoto(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  galleryGrid?.addEventListener('click', (event) => {
    const tile = event.target.closest('[data-gallery-index]');
    if (!tile) return;
    openLightbox(Number(tile.getAttribute('data-gallery-index')) || 0);
  });

  openBtn?.addEventListener('click', () => openLightbox(0));
  prevBtn?.addEventListener('click', () => showPhoto(activeIndex - 1));
  nextBtn?.addEventListener('click', () => showPhoto(activeIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'ArrowLeft') showPhoto(activeIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(activeIndex + 1);
  });
}

export function initModalsAndEnquiry(contact = {}) {
  const enquiryModal = document.getElementById('enquiry-modal');
  const modalRoomInput = document.getElementById('modal-room');
  const modalMessage = document.getElementById('modal-message');
  const charCount = document.getElementById('modal-char-count');

  const updateCharCount = () => {
    if (!modalMessage || !charCount) return;
    charCount.textContent = `${modalMessage.value.length} / ${modalMessage.maxLength || 300}`;
  };

  modalMessage?.addEventListener('input', updateCharCount);
  updateCharCount();

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-open-enquiry]');
    if (opener && enquiryModal) {
      const topic = opener.getAttribute('data-open-enquiry');
      if (modalRoomInput && topic) {
        modalRoomInput.value = topic;
      }
      enquiryModal.hidden = false;
      document.body.style.overflow = 'hidden';
      document.getElementById('modal-name')?.focus();
      return;
    }

    const closer = event.target.closest('[data-close-modal]');
    if (closer) {
      closeModal(document.getElementById(closer.getAttribute('data-close-modal')));
      return;
    }

    if (event.target.classList.contains('modal-backdrop')) {
      closeModal(event.target);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
    }
  });

  document.querySelectorAll('[data-enquiry-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const statusBox = form.querySelector('.form-status');
      const name = form.elements.name?.value.trim() || '';
      const mobileRaw = form.elements.mobile?.value.replace(/\D/g, '') || '';
      const roomType = form.elements.roomType?.value.trim() || 'PG Stay';
      const message = form.elements.message?.value.trim() || '';

      if (!name || mobileRaw.length !== 10) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status form-status--error';
          statusBox.textContent = 'Please enter your name and a valid 10-digit Indian mobile number.';
        }
        return;
      }

      if (contact.whatsappNumber) {
        const composed = `Hello M.N PG, my name is ${name} (${mobileRaw}). Interested in: ${roomType}. ${message}`;
        window.open(
          `https://wa.me/${encodeURIComponent(contact.whatsappNumber)}?text=${encodeURIComponent(composed)}`,
          '_blank',
          'noopener,noreferrer'
        );
      }

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.className = 'form-status form-status--success';
        statusBox.textContent = `Thank you, ${name}. Your enquiry for ${roomType} has been recorded—M.N PG will contact +91 ${mobileRaw} shortly.`;
      }

      form.reset();
      if (form.dataset.enquiryForm === 'modal' && modalMessage && contact.defaultMessage) {
        modalMessage.value = contact.defaultMessage;
        updateCharCount();
      }
    });
  });
}
