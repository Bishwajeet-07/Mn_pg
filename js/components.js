import { escapeHtml } from './data-service.js';
import { getIcon } from './icons.js';

/**
 * Pure reusable component renderers powered by pg-data.json.
 */

const AVATAR_COLORS = ['#4285F4', '#34A853', '#D98218', '#EA4335', '#7B52AB'];

export function renderHighlights(container, highlights = []) {
  if (!container) return;
  container.innerHTML = highlights
    .map(
      (item, index) => `
      <div class="matrix-cell">
        <div class="matrix-cell__top">
          <span class="matrix-cell__index">${String(index + 1).padStart(2, '0')}</span>
          <div class="matrix-cell__icon">${getIcon(item.icon)}</div>
        </div>
        <div>
          <div class="matrix-cell__title">${escapeHtml(item.title)}</div>
          <p class="matrix-cell__desc">${escapeHtml(item.description)}</p>
        </div>
      </div>`
    )
    .join('');
}

export function renderRooms(container, rooms = [], filter = 'all') {
  if (!container) return;
  const filtered = filter === 'all'
    ? rooms
    : rooms.filter((room) => room.category === filter);

  container.innerHTML = filtered
    .map(
      (room) => `
      <article class="card card--interactive room-card">
        <div style="display: grid; gap: var(--space-4);">
          <div class="room-card__top">
            ${room.badge ? `<span class="badge badge--gold">${escapeHtml(room.badge)}</span>` : '<span></span>'}
            <span class="status-dot">Available</span>
          </div>

          <div class="room-card__media">
            <img src="${escapeHtml(room.image)}" alt="${escapeHtml(room.imageAlt)}" loading="lazy" />
          </div>

          <div>
            <h3 class="room-card__title">${escapeHtml(room.title)}</h3>
            <p class="room-card__desc">${escapeHtml(room.description)}</p>
          </div>

          ${
            room.specs?.length
              ? `<div class="room-specs-bar">
                  ${room.specs
                    .map(
                      (spec) => `
                    <div class="room-spec">
                      <span class="room-spec__label">${escapeHtml(spec.label)}</span>
                      <span class="room-spec__value">${escapeHtml(spec.value)}</span>
                    </div>`
                    )
                    .join('')}
                </div>`
              : ''
          }

          <ul class="room-card__features">
            ${(room.features || [])
              .map(
                (feat) => `
              <li class="room-card__feature">
                ${getIcon('check')}
                <span>${escapeHtml(feat)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>

        <div class="room-card__footer">
          <div>
            <span class="room-card__tariff-label">${escapeHtml(room.tariffLabel)}</span>
            <span class="room-card__tariff-value">${escapeHtml(room.tariffValue)}</span>
          </div>
          <button class="btn btn--primary" type="button" data-open-enquiry="${escapeHtml(room.title)}">
            Enquire ↗
          </button>
        </div>
      </article>`
    )
    .join('');
}

export function renderAmenities(container, amenities = []) {
  if (!container) return;
  container.innerHTML = amenities
    .map((item) => {
      const bullets = Array.isArray(item.bullets) && item.bullets.length
        ? item.bullets
        : [item.description || ''];

      return `
      <article class="card card--interactive facility-tile">
        <div class="facility-tile__header">
          <div class="facility-tile__icon">${getIcon(item.icon)}</div>
          <h3 class="facility-tile__title">${escapeHtml(item.title)}</h3>
        </div>
        <ul class="facility-tile__list">
          ${bullets
            .filter(Boolean)
            .map((line) => `<li class="facility-tile__item"><span>${escapeHtml(line)}</span></li>`)
            .join('')}
        </ul>
        <div class="facility-tile__footer">
          <span class="facility-tile__meta">Stay Facility</span>
          <span class="facility-tile__status">${escapeHtml(item.status || 'Included')}</span>
        </div>
      </article>`;
    })
    .join('');
}

export function renderDiningTags(container, tags = []) {
  if (!container) return;
  container.innerHTML = tags
    .map((tag) => `<span class="badge badge--gold badge--pill">${escapeHtml(tag)}</span>`)
    .join('');
}

export function renderGallery(container, gallery = []) {
  if (!container) return;
  container.innerHTML = gallery
    .map(
      (photo, index) => `
      <button
        class="gallery-tile ${index === 0 ? 'gallery-tile--featured' : ''}"
        type="button"
        data-gallery-index="${index}"
        aria-label="Open photo: ${escapeHtml(photo.caption)}"
      >
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy" />
        <div class="gallery-tile__caption">${escapeHtml(photo.caption)}</div>
      </button>`
    )
    .join('');
}

export function renderReviews(container, reviews = [], startIndex = 0, visibleCount = 3) {
  if (!container || !reviews.length) return;
  const items = [];
  const total = reviews.length;
  const count = Math.min(visibleCount, total);

  for (let i = 0; i < count; i += 1) {
    const idx = (startIndex + i) % total;
    items.push({ review: reviews[idx], idx });
  }

  container.innerHTML = items
    .map(({ review, idx }) => {
      const stars = '★'.repeat(Math.max(1, Math.min(5, Number(review.rating) || 5)));
      const initial = (review.author || 'G').trim().charAt(0).toUpperCase();
      const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];

      return `
      <article class="card review-card">
        <div>
          <div class="review-card__top">
            <div class="review-card__stars" aria-label="${escapeHtml(review.rating)} out of 5 stars">${stars}</div>
            <span class="google-source-chip">
              ${getIcon('googleG')}
              <span>Google</span>
            </span>
          </div>
          <p class="review-card__quote">“${escapeHtml(review.text)}”</p>
        </div>
        <div class="review-card__author">
          <div class="review-card__profile">
            <span class="review-card__avatar" style="background-color: ${avatarColor};" aria-hidden="true">${escapeHtml(initial)}</span>
            <div>
              <div class="review-card__name">${escapeHtml(review.author)}</div>
              <div class="review-card__date">${escapeHtml(review.date)}</div>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

export function renderLandmarks(container, landmarks = []) {
  if (!container) return;
  container.innerHTML = landmarks
    .map((place) => `<span class="badge badge--pill">${escapeHtml(place)}</span>`)
    .join('');
}

export function renderFaqs(container, faqs = []) {
  if (!container) return;
  container.innerHTML = faqs
    .map((faq, index) => {
      const isFirst = index === 0;
      const panelId = `faq-panel-${index}`;
      return `
      <article class="faq-item">
        <button
          class="faq-item__trigger"
          type="button"
          aria-expanded="${isFirst ? 'true' : 'false'}"
          aria-controls="${panelId}"
        >
          <span>${escapeHtml(faq.question)}</span>
          <span class="faq-item__icon">${getIcon('chevronDown')}</span>
        </button>
        <div class="faq-item__panel" id="${panelId}" ${isFirst ? '' : 'hidden'}>
          <p>${escapeHtml(faq.answer)}</p>
        </div>
      </article>`;
    })
    .join('');
}

export function renderDirectContactActions(container, contact = {}) {
  if (!container) return;

  if (contact.phoneHref) {
    const callLink = document.createElement('a');
    callLink.className = 'btn btn--primary';
    callLink.href = `tel:${contact.phoneHref}`;
    callLink.textContent = `Call ${contact.phoneDisplay || contact.phoneHref}`;
    container.prepend(callLink);
  }

  if (contact.whatsappNumber) {
    const waLink = document.createElement('a');
    waLink.className = 'btn btn--whatsapp';
    waLink.href = `https://wa.me/${encodeURIComponent(contact.whatsappNumber)}?text=${encodeURIComponent(contact.defaultMessage || '')}`;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.textContent = 'Chat on WhatsApp';
    container.prepend(waLink);
  }
}
