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


// PAYMENT SETTINGS: replace this with the UPI ID linked to your QR code.
const UPI_ID = 'YOUR_UPI_ID_HERE';
const UPI_NAME = 'MERI RANI';
const MEMBERSHIP_AMOUNT = '49.00';
const paymentModal = document.getElementById('paymentModal');
const upiPay = document.getElementById('upiPay');
function openPayment() {
  paymentModal.classList.add('open');
  paymentModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closePayment() {
  paymentModal.classList.remove('open');
  paymentModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-payment]').forEach((button) => button.addEventListener('click', openPayment));
paymentModal.querySelectorAll('[data-payment-close]').forEach((el) => el.addEventListener('click', closePayment));
upiPay.addEventListener('click', (event) => {
  if (!UPI_ID || UPI_ID === 'YOUR_UPI_ID_HERE') {
    event.preventDefault();
    alert('Please add your real UPI ID in script.js before publishing the payment button.');
    return;
  }
  const params = new URLSearchParams({ pa: UPI_ID, pn: UPI_NAME, am: MEMBERSHIP_AMOUNT, cu: 'INR', tn: 'Weekly membership' });
  upiPay.href = `upi://pay?${params.toString()}`;
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && paymentModal.classList.contains('open')) closePayment(); });


// Elegant scroll-in reveals (with graceful fallback when motion is reduced).
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}
