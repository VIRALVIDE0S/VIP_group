/* MERI RANI site configuration. Replace these values before publishing. */
const SITE_CONFIG = {
  telegramUrl: "https://t.me/YOUR_TELEGRAM_USERNAME",
  collections: [
    { title: "The After Hours Edit", category: "CURATED COLLECTION", description: "A preview space for your first collection.", shade: "#6e1435", glow: "#d94f82" },
    { title: "The Velvet Room", category: "FEATURED SERIES", description: "Add a lawful, consensual preview video for this collection.", shade: "#4b0b25", glow: "#b43c68" },
    { title: "The Private Selection", category: "MEMBERS’ EDIT", description: "A dedicated space for your members-only selection.", shade: "#74152e", glow: "#d36c83" },
    { title: "The Red Chapter", category: "NEW ARRIVALS", description: "Highlight a new addition to your collection.", shade: "#5c1022", glow: "#c34a62" },
    { title: "The Signature Edit", category: "EDITOR’S PICK", description: "Feature a selected preview from your catalogue.", shade: "#65102f", glow: "#d05b8a" },
    { title: "The Midnight List", category: "EXCLUSIVE PREVIEW", description: "Showcase a preview before members request access.", shade: "#39091d", glow: "#a42e5c" }
  ]
};

const grid = document.querySelector('#collectionGrid');
const modal = document.querySelector('#previewModal');
const modalTitle = document.querySelector('#modalTitle');
const modalDescription = document.querySelector('#modalDescription');
const telegramLink = document.querySelector('#telegramLink');
const accessButtons = [telegramLink, document.querySelector('#modalAccess')];

function isConfiguredTelegram() { return SITE_CONFIG.telegramUrl && !SITE_CONFIG.telegramUrl.includes('YOUR_TELEGRAM_USERNAME'); }
function openTelegram() {
  if (!isConfiguredTelegram()) {
    alert('Add your Telegram username or invite link in script.js → SITE_CONFIG.telegramUrl before publishing.');
    return;
  }
  window.open(SITE_CONFIG.telegramUrl, '_blank', 'noopener,noreferrer');
}
telegramLink.addEventListener('click', e => { e.preventDefault(); openTelegram(); });
document.querySelector('#modalAccess').addEventListener('click', openTelegram);

SITE_CONFIG.collections.forEach((item, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'collection-card reveal';
  card.style.setProperty('--shade', item.shade);
  card.style.setProperty('--glow', item.glow);
  card.innerHTML = `<span class="card-art"></span><span class="card-index">0${index + 1} / 06</span><span class="card-play">↗</span><span class="card-content"><small>${item.category}</small><h3>${item.title}</h3></span>`;
  card.addEventListener('click', () => {
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  grid.appendChild(card);
});
function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
