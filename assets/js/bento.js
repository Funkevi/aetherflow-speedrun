let runtimeSharedIndexContext = 0;
const collectionBentoElements = document.querySelectorAll('.bento-element');
const collectionAccordionControls = document.querySelectorAll('.accordion-control');

function syncSharedLayoutContext() {
  collectionBentoElements.forEach(item => {
    const currentIdx = parseInt(item.getAttribute('data-index'), 10);
    item.classList.toggle('active-bento-node', currentIdx === runtimeSharedIndexContext);
  });

  for (let i = 0; i < 3; i++) {
    const panel = document.getElementById(`panel-${i}`);
    const card = document.getElementById(`acc-card-${i}`);
    const arrow = document.getElementById(`arrow-${i}`);
    const control = document.querySelector(`.accordion-control[data-index="${i}"]`);
    
    if (!panel || !card) continue;

    if (i === runtimeSharedIndexContext) {
      panel.classList.remove('panel-collapsed');
      panel.classList.add('panel-expanded');
      card.classList.add('border-purple-500/30', 'bg-zinc-900/60');
      if (arrow) arrow.style.transform = 'rotate(180deg)';
      if (control) control.setAttribute('aria-expanded', 'true');
    } else {
      panel.classList.remove('panel-expanded');
      panel.classList.add('panel-collapsed');
      card.classList.remove('border-purple-500/30', 'bg-zinc-900/60');
      if (arrow) arrow.style.transform = 'rotate(0deg)';
      if (control) control.setAttribute('aria-expanded', 'false');
    }
  }
}

collectionBentoElements.forEach(item => {
  item.addEventListener('mouseenter', () => {
    runtimeSharedIndexContext = parseInt(item.getAttribute('data-index'), 10);
    syncSharedLayoutContext();
  });
});

collectionAccordionControls.forEach(control => {
  control.addEventListener('click', () => {
    runtimeSharedIndexContext = parseInt(control.getAttribute('data-index'), 10);
    syncSharedLayoutContext();
  });
});

window.addEventListener('resize', syncSharedLayoutContext);
