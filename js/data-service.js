/**
 * Data loading and safe DOM text/attribute binding utilities.
 */

export async function loadPgData(path = './data/pg-data.json') {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Unable to load PG data (${response.status})`);
  }
  return response.json();
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function bindDataAttributes(data) {
  const fieldMap = {
    siteName: data.site?.name,
    siteTagline: data.site?.tagline,
    shortLocation: data.site?.shortLocation,
    fullAddress: data.site?.fullAddress,
    enquiryHours: data.contact?.enquiryHours,
    heroEyebrow: data.hero?.eyebrow,
    heroTitle: data.hero?.title,
    heroDescription: data.hero?.description,
    ratingScore: data.hero?.rating?.score,
    ratingCount: data.hero?.rating?.countLabel,
    diningEyebrow: data.dining?.eyebrow,
    diningTitle: data.dining?.title,
    diningDescription: data.dining?.description
  };

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    if (fieldMap[key]) {
      el.textContent = fieldMap[key];
    }
  });

  const hrefMap = {
    viewMapUrl: data.site?.mapLinks?.viewUrl,
    directionsUrl: data.site?.mapLinks?.directionsUrl
  };

  document.querySelectorAll('[data-bind-href]').forEach((el) => {
    const key = el.getAttribute('data-bind-href');
    if (hrefMap[key]) {
      el.setAttribute('href', hrefMap[key]);
    }
  });

  const logoSrc = data.site?.logo?.src;
  const logoAlt = data.site?.logo?.alt || `${data.site?.name || 'M.N PG'} Logo`;

  if (logoSrc) {
    document.querySelectorAll('[data-bind-logo]').forEach((imgEl) => {
      imgEl.setAttribute('src', logoSrc);
      imgEl.setAttribute('alt', logoAlt);
    });

    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((linkEl) => {
      linkEl.setAttribute('href', logoSrc);
    });
  }

  const heroImg = document.getElementById('hero-image');
  if (heroImg && data.hero?.image) {
    heroImg.src = data.hero.image;
    heroImg.alt = data.hero.imageAlt || data.site?.name || 'M.N PG';
  }

  const diningImg = document.getElementById('dining-image');
  if (diningImg && data.dining?.image) {
    diningImg.src = data.dining.image;
    diningImg.alt = data.dining.imageAlt || 'Dining area';
  }

  const mapEmbed = document.getElementById('google-map-embed');
  if (mapEmbed && data.site?.mapLinks?.embedUrl) {
    mapEmbed.src = data.site.mapLinks.embedUrl;
  }

  const modalMsg = document.getElementById('modal-message');
  if (modalMsg && data.contact?.defaultMessage) {
    modalMsg.value = data.contact.defaultMessage;
  }
}
