(() => {
  'use strict';
  const root = document.documentElement;
  const motionButton = document.querySelector('.motion-button');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let preference = null;
  try { preference = localStorage.getItem('boygwapo-motion'); } catch (_) {}
  let motionOff = media.matches || preference === 'off';
  function setMotion() {
    root.dataset.motion = motionOff ? 'off' : 'on';
    motionButton.textContent = `Motion: ${motionOff ? 'off' : 'on'}`;
    motionButton.setAttribute('aria-pressed', String(motionOff));
    motionButton.title = motionOff ? 'Enable decorative animations' : 'Pause decorative animations';
  }
  setMotion();
  motionButton.addEventListener('click', () => {
    motionOff = !motionOff;
    setMotion();
    try { localStorage.setItem('boygwapo-motion', motionOff ? 'off' : 'on'); } catch (_) {}
  });
  media.addEventListener('change', e => { motionOff = e.matches; setMotion(); });
  const stage = document.querySelector('[data-stage]');
  stage.addEventListener('pointermove', event => {
    if (motionOff || event.pointerType !== 'mouse') return;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    stage.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  });
  const markers = [...document.querySelectorAll('.hotspot')];
  const title = document.querySelector('[data-detail-title]');
  const copy = document.querySelector('[data-detail-copy]');
  const closeDetail = document.querySelector('.detail-close');
  let selected = null;
  function reveal(marker) {
    selected = marker;
    markers.forEach(item => item.setAttribute('aria-expanded', String(item === marker)));
    title.textContent = marker.dataset.title + '.';
    copy.textContent = marker.dataset.copy;
    closeDetail.hidden = false;
  }
  function resetDetail() {
    markers.forEach(item => item.setAttribute('aria-expanded', 'false'));
    selected = null;
    title.textContent = 'Made to be explored.';
    copy.textContent = 'Hover, focus, or tap a marker to discover a detail.';
    closeDetail.hidden = true;
  }
  markers.forEach(marker => {
    marker.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') reveal(marker); });
    marker.addEventListener('focus', () => reveal(marker));
    marker.addEventListener('click', () => reveal(marker));
  });
  closeDetail.addEventListener('click', () => {
    const previous = selected;
    if (previous) previous.focus();
    resetDetail();
  });
  const lightbox = document.querySelector('.lightbox');
  document.querySelector('.view-photo').addEventListener('click', () => {
    lightbox.showModal();
    document.body.classList.add('dialog-open');
  });
  document.querySelector('.close-photo').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  lightbox.addEventListener('click', event => {
    if (event.target !== lightbox) return;
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !lightbox.open && selected) resetDetail();
  });
})();
