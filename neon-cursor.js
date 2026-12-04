(() => {
  const cursor = document.querySelector('.neon-cursor');
  if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const main = cursor.querySelector('.cursor-main');
  const trail = cursor.querySelector('.cursor-trail');
  const glow = cursor.querySelector('.cursor-glow');
  const pointer = { x: -100, y: -100 };
  const followers = {
    trail: { x: -100, y: -100 },
    glow: { x: -100, y: -100 },
  };
  const interactiveSelector = 'a, button, input, select, textarea, [role="button"], [data-hover="true"]';
  let visible = false;

  function moveElement(element, x, y) {
    element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function animateFollowers() {
    followers.trail.x += (pointer.x - followers.trail.x) * 0.28;
    followers.trail.y += (pointer.y - followers.trail.y) * 0.28;
    followers.glow.x += (pointer.x - followers.glow.x) * 0.16;
    followers.glow.y += (pointer.y - followers.glow.y) * 0.16;
    moveElement(trail, followers.trail.x, followers.trail.y);
    moveElement(glow, followers.glow.x, followers.glow.y);
    requestAnimationFrame(animateFollowers);
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!visible) {
      visible = true;
      followers.trail.x = pointer.x;
      followers.trail.y = pointer.y;
      followers.glow.x = pointer.x;
      followers.glow.y = pointer.y;
      cursor.classList.add('is-visible');
      requestAnimationFrame(animateFollowers);
    }
    moveElement(main, pointer.x, pointer.y);
  }, { passive: true });

  window.addEventListener('pointerdown', () => cursor.classList.add('is-clicking'));
  window.addEventListener('pointerup', () => cursor.classList.remove('is-clicking'));
  window.addEventListener('blur', () => cursor.classList.remove('is-clicking'));

  document.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'mouse' && event.target.closest?.(interactiveSelector)) {
      cursor.classList.add('is-hovering');
    }
  });
  document.addEventListener('pointerout', (event) => {
    if (event.pointerType === 'mouse' && event.target.closest?.(interactiveSelector) &&
        !event.relatedTarget?.closest?.(interactiveSelector)) {
      cursor.classList.remove('is-hovering');
    }
  });
  window.addEventListener('blur', () => cursor.classList.remove('is-visible'));
  window.addEventListener('focus', () => {
    if (visible) cursor.classList.add('is-visible');
  });
})();
