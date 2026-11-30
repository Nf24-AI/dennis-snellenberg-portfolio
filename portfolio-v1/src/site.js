const canAnimatePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const link of document.querySelectorAll('.action')) {
  link.addEventListener('pointermove', event => {
    if (!canAnimatePointer.matches || event.pointerType !== 'mouse') return;
    const bounds = link.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.11;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.18;
    link.style.transform = `translate(${x}px, ${y}px)`;
  });
  for (const event of ['pointerleave', 'blur']) {
    link.addEventListener(event, () => { link.style.transform = ''; });
  }
  canAnimatePointer.addEventListener('change', () => { link.style.transform = ''; });
}
