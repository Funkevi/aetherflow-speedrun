document.addEventListener('DOMContentLoaded', () => {
  if (typeof computeIsolatedPricingMatrix === 'function') computeIsolatedPricingMatrix();
  if (typeof syncSharedLayoutContext === 'function') syncSharedLayoutContext();

  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', !isOpen);
      panel.style.maxHeight = isOpen ? '0px' : panel.scrollHeight + 'px';
    });
  });
});
