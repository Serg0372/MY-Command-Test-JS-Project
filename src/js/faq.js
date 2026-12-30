import Accordion from 'accordion-js';
import 'accordion-js/dist/accordion.min.css';

const container = document.querySelector('.accordion');

new Accordion(container, {
  openOnInit: [],
  showMultiple: false,
  duration: 500,
  elementClass: 'accordion-item',
  panelClass: 'accordion-content',
  triggerClass: 'btn-svg-opn',
});

const faqButtons = document.querySelectorAll('.btn-svg-opn');

faqButtons.forEach(button => {
  button.addEventListener('click', () => {
    faqButtons.forEach(btn => {
      if (btn !== button) {
        btn.classList.remove('rotate');
      }
    });

    button.classList.toggle('rotate');
  });
});

document.querySelectorAll('[id^="ac-trigger-"]').forEach(btn => {
  const syncLabel = () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-label', expanded ? 'Close section' : 'Open section');
  };
  syncLabel();
  new MutationObserver(syncLabel).observe(btn, {
    attributes: true,
    attributeFilter: ['aria-expanded'],
  });
});
