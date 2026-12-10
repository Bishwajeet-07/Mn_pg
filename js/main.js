import { loadPgData, bindDataAttributes } from './data-service.js';
import {
  renderHighlights,
  renderRooms,
  renderAmenities,
  renderDiningTags,
  renderGallery,
  renderLandmarks,
  renderFaqs,
  renderDirectContactActions
} from './components.js';
import {
  initNavigation,
  initRoomFilters,
  initFloatingWidget,
  initFaqAccordion,
  initReviewsCarousel,
  initGalleryLightbox,
  initModalsAndEnquiry
} from './interactions.js';
import { initAmbientCanvases, refreshAmbientCanvases, initScrollReveals } from './canvas-effects.js';

/**
 * Application entry point.
 * Loads data/pg-data.json, hydrates reusable UI sections, and binds interactions.
 */
async function bootstrap() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initNavigation();
  initFloatingWidget();
  initAmbientCanvases();

  try {
    const data = await loadPgData('./data/pg-data.json');

    bindDataAttributes(data);
    renderHighlights(document.getElementById('highlights-grid'), data.highlights);
    renderRooms(document.getElementById('rooms-grid'), data.rooms, 'all');
    initRoomFilters(data.rooms);
    renderAmenities(document.getElementById('amenities-grid'), data.amenities);
    renderDiningTags(document.getElementById('dining-tags'), data.dining?.tags);
    renderGallery(document.getElementById('gallery-grid'), data.gallery);
    renderLandmarks(document.getElementById('landmarks-list'), data.landmarks);

    const faqContainer = document.getElementById('faq-list');
    renderFaqs(faqContainer, data.faqs);
    initFaqAccordion(faqContainer);

    renderDirectContactActions(document.getElementById('direct-contact-actions'), data.contact);
    initReviewsCarousel(data.reviews);
    initGalleryLightbox(data.gallery);
    initModalsAndEnquiry(data.contact);
    initScrollReveals();
    requestAnimationFrame(refreshAmbientCanvases);
    window.addEventListener('load', refreshAmbientCanvases);
  } catch (error) {
    console.error('Failed to initialize M.N PG website:', error);
    initModalsAndEnquiry({});
    initScrollReveals();
  }
}

document.addEventListener('DOMContentLoaded', bootstrap);
