const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const typeWord = document.querySelector('.type-word');
const words = ['industry', 'infrastructure', 'energy', 'progress'];
let wordIndex = 0;

function typeNextWord() {
  const next = words[wordIndex];
  typeWord.textContent = '';
  let character = 0;
  const typer = window.setInterval(() => {
    typeWord.textContent += next[character++];
    if (character === next.length) {
      window.clearInterval(typer);
      wordIndex = (wordIndex + 1) % words.length;
      window.setTimeout(typeNextWord, 1900);
    }
  }, 70);
}

if (typeWord && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.setTimeout(typeNextWord, 1600);
}
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get('name') || 'there';
  document.querySelector('.form-message').textContent = `Thanks, ${name}. Your enquiry is ready to be sent to the KEF team.`;
  event.currentTarget.reset();
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealTargets = document.querySelectorAll('.reveal');
if (revealTargets.length && !reducedMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

const counters = document.querySelectorAll('.stat-num');
if (counters.length) {
  const runCounter = el => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    const format = value => value.toLocaleString('en-IN');
    if (reducedMotion || target === 0) {
      el.textContent = `${format(target)}${suffix}`;
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${format(Math.round(target * eased))}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterObserver.observe(el));
}

const galleryTrack = document.querySelector('.gallery__track');
if (galleryTrack) {
  const prevButton = document.querySelector('.gallery__prev');
  const nextButton = document.querySelector('.gallery__next');
  const slideStep = () => {
    const slide = galleryTrack.querySelector('.gallery__slide');
    const gap = parseFloat(getComputedStyle(galleryTrack).columnGap || getComputedStyle(galleryTrack).gap || 0);
    return slide ? slide.getBoundingClientRect().width + gap : galleryTrack.clientWidth;
  };
  nextButton && nextButton.addEventListener('click', () => {
    const atEnd = galleryTrack.scrollLeft + galleryTrack.clientWidth >= galleryTrack.scrollWidth - 5;
    galleryTrack.scrollTo({ left: atEnd ? 0 : galleryTrack.scrollLeft + slideStep(), behavior: 'smooth' });
  });
  prevButton && prevButton.addEventListener('click', () => {
    galleryTrack.scrollTo({ left: Math.max(0, galleryTrack.scrollLeft - slideStep()), behavior: 'smooth' });
  });

  if (!reducedMotion) {
    let autoplay = window.setInterval(() => {
      const atEnd = galleryTrack.scrollLeft + galleryTrack.clientWidth >= galleryTrack.scrollWidth - 5;
      galleryTrack.scrollTo({ left: atEnd ? 0 : galleryTrack.scrollLeft + slideStep(), behavior: 'smooth' });
    }, 4500);
    const pause = () => window.clearInterval(autoplay);
    const resume = () => {
      pause();
      autoplay = window.setInterval(() => {
        const atEnd = galleryTrack.scrollLeft + galleryTrack.clientWidth >= galleryTrack.scrollWidth - 5;
        galleryTrack.scrollTo({ left: atEnd ? 0 : galleryTrack.scrollLeft + slideStep(), behavior: 'smooth' });
      }, 4500);
    };
    ['mouseenter', 'touchstart', 'focusin'].forEach(evt => galleryTrack.addEventListener(evt, pause));
    ['mouseleave', 'touchend', 'focusout'].forEach(evt => galleryTrack.addEventListener(evt, resume));
  }
}
