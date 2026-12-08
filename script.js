document.addEventListener('DOMContentLoaded', () => {
  // 1. Category Filter for Projects
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects .card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 2. Auto-Create Lightbox Modal If Missing From HTML & Bind Click/Keyboard Zoom
  let lightbox = document.getElementById('lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML = `
      <button id="lightbox-close" class="lightbox-close" aria-label="Close">&times;</button>
      <img id="lightbox-img" src="" alt="Full preview" />
      <p id="lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);
  }

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const openLightbox = (media) => {
    if (!lightbox || !lightboxImg) return;
    const imgInside = media.querySelector('img');
    // Prefer the loaded <img> src first so mismatched data-full paths never break!
    const fullSrc = (imgInside && imgInside.getAttribute('src')) || media.dataset.full || '';
    if (!fullSrc) return;

    lightboxImg.src = fullSrc;
    if (lightboxCaption) {
      lightboxCaption.textContent = media.dataset.caption || (imgInside ? imgInside.alt : '');
    }
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  };

  document.querySelectorAll('.card-media').forEach((media) => {
    media.addEventListener('click', () => openLightbox(media));
    media.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(media);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // 3. One-Click Copy for Email & Discord
  const copyStatus = document.getElementById('copy-status');

  function setupCopyButton(id, label) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || btn.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
        if (copyStatus) copyStatus.textContent = `${label} copied to clipboard!`;
      } catch {
        if (copyStatus) copyStatus.textContent = `${label}: ${value}`;
      }
    });
  }

  setupCopyButton('copy-email', 'Email');
  setupCopyButton('copy-discord', 'Discord handle');
});
