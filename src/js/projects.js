import Swiper from 'swiper';
import { Scrollbar, EffectCards } from 'swiper/modules';

function cleanProjectSlideRoles(root) {
  if (!root) return;
  root.querySelectorAll('li.swiper-slide[role]').forEach(slide => {
    slide.removeAttribute('role');
  });
}

const projectsSwiperEl = document.querySelector('.projects-swiper-container');
const projectsWrapper = projectsSwiperEl?.querySelector('.swiper-wrapper');

new Swiper('.projects-swiper-container', {
  modules: [Scrollbar, EffectCards],
  direction: 'horizontal',
  loop: false,
  slidesPerView: 1,
  spaceBetween: 10,
  // mousewheel: true,
  effect: 'cards',
  grabCursor: true,
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  navigation: {
    nextEl: '.projects-btn-next',
    prevEl: '.projects-btn-prev',
    disabledClass: 'projects-swiper-btn-disabled',
  },
  on: {
    init(swiper) {
      cleanProjectSlideRoles(swiper.el);
    },
    slideChange(swiper) {
      cleanProjectSlideRoles(swiper.el);
    },
  },
});

if (projectsWrapper) {
  cleanProjectSlideRoles(projectsWrapper);
  new MutationObserver(() => {
    cleanProjectSlideRoles(projectsWrapper);
  }).observe(projectsWrapper, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['role'],
  });
}
