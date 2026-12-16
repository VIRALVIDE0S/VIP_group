// Demo clips are loaded only for the selected thumbnail or when a visitor opens a preview.
const cards = [...document.querySelectorAll('.video-card')];
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');

cards.forEach((card) => {
  const file = card.dataset.video;
  const preview = card.querySelector('video');
  preview.src = file;
  preview.addEventListener('loadedmetadata', () => {
    // Seek slightly into the clip so the thumbnail uses a frame from the actual MP4.
    try { preview.currentTime = Math.min(1, Math.max(0, preview.duration / 3)); } catch (_) {}
  }, { once: true });
  preview.addEventListener('seeked', () => preview.pause(), { once: true });
  card.addEventListener('click', () => {
    modalVideo.src = file;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalVideo.play().catch(() => {});
  });
});
function closeModal() {
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
