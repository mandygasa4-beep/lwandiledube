// Opens and closes the menu on small screens
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Contact page: copies the email address (only runs if the button exists on the page)
const copyBtn = document.querySelector('.copy-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const emailEl = document.querySelector('.email-text');
    const email = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
    } catch (err) {
      // Fallback: select the text so it can be copied by hand
      const range = document.createRange();
      range.selectNodeContents(emailEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand('copy');
    }
    copyBtn.textContent = 'Copied';
    setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2000);
  });
}
// Gallery page: click a photo to view it large (only runs if a lightbox exists on the page)
const box = document.querySelector('.lightbox');
if (box) {
  const big = box.querySelector('img');
  document.querySelectorAll('.gallery button').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      big.src = img.src;
      big.alt = img.alt;
      box.showModal();
    });
  });
  // Clicking anywhere except the photo (or pressing Esc) closes it
  box.addEventListener('click', e => { if (e.target !== big) box.close(); });
}
// Video previews: clicking a thumbnail swaps it for the YouTube player
document.querySelectorAll('.video-thumb').forEach(btn => {
  btn.addEventListener('click', () => {
    const frame = document.createElement('div');
    frame.className = 'video-frame';
    frame.innerHTML = '<iframe src="https://www.youtube.com/embed/' + btn.dataset.video +
      '?autoplay=1" title="' + btn.dataset.title + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    btn.replaceWith(frame);
  });
});