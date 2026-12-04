const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* 1. Navbar: shadow on scroll, active link, hamburger menu */
function initNavbar() {
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const links = $$('.nav__link');
  const sections = $$('main section[id]');


  toggle.addEventListener('click', () => {
    nav.classList.toggle('nav--open');
    toggle.classList.toggle('nav-toggle--open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('nav--open'));
  });
  $$('.nav a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('nav--open');
    toggle.classList.remove('nav-toggle--open');
  }));

  window.addEventListener('scroll', () => {
    $('#header').classList.toggle('header--scrolled', window.scrollY > 10);
    let current = 'home';
    sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 160) current = s.id; });
    links.forEach((l) => l.classList.toggle('nav__link--active', l.getAttribute('href') === '#' + current));
  });
}
/* 2. Smooth scroll with 80px header offset */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = $(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
  });
}

/* TOTAL VISITOR COUNTER */

function initVisitorCounter() {
    const visitorCount = document.getElementById("visitorCount");

    if (!visitorCount) return;

    let totalVisitors = localStorage.getItem("totalVisitors");

    if (totalVisitors === null) {
        totalVisitors = 1;
    } else {
        totalVisitors = Number(totalVisitors) + 1;
    }

    localStorage.setItem("totalVisitors", totalVisitors);

    visitorCount.textContent = totalVisitors;
}

initVisitorCounter();


/* 3. EXPEDITIONS: Mountain Data */


const expeditions = [
  {
    title: 'Everest Base Camp',
    level: 'Beginner',
    days: 14,
    altitude: '5364m',
    price: 'RS: 65,000',
    rating: 4.9,
    img: 'photo-1486870591958-9b9d0d1dda99',
    alt: 'Trekkers heading toward Everest Base Camp',
    location: 'Khumbu Region, Nepal',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Everest+Base+Camp+Nepal',
    bestTime: 'March to May, September to November',
    description: 'Everest Base Camp is one of the most famous trekking destinations in the world. It offers beautiful mountain views, glaciers and amazing Himalayan landscapes.',
    preparation: 'Good walking fitness, warm clothing, comfortable trekking shoes and proper preparation are recommended.'
  },

  {
    title: 'K2 Base Camp',
    level: 'Advanced',
    days: 18,
    altitude: '5150m',
    price: 'RS: 85,000',
    rating: 4.8,
    img: 'photo-1519681393784-d120267933ba',
    alt: 'Starry night above a high-altitude camp',
    location: 'Gilgit-Baltistan, Pakistan',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=K2+Base+Camp+Pakistan',
    bestTime: 'June to August',
    description: 'K2 Base Camp is located in the spectacular Karakoram mountain range. This expedition offers views of glaciers, rocky landscapes and some of the highest mountains in the world.',
    preparation: 'Experienced trekking guides, suitable equipment, fitness and careful altitude planning are essential.'
  },

  {
    title: 'Nanga Parbat Trek',
    level: 'Intermediate',
    days: 12,
    altitude: '4200m',
    price: 'RS: 75,000',
    rating: 4.7,
    img: 'photo-1454496522488-7a8e488e8606',
    alt: 'Rugged snowy peak at Nanga Parbat',
    location: 'Diamer, Gilgit-Baltistan, Pakistan',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Nanga+Parbat+Diamer+Pakistan',
    bestTime: 'June to September',
    description: 'Nanga Parbat is one of the most beautiful mountain destinations in Pakistan. The trek provides spectacular views of forests, valleys and snowy peaks.',
    preparation: 'Comfortable trekking shoes, warm clothes, basic fitness and an experienced local guide are recommended.'
  },

  {
    title: 'Hunza Valley Expedition',
    level: 'Beginner',
    days: 10,
    altitude: '3800m',
    price: 'RS: 45,000',
    rating: 4.9,
    img: 'photo-1506905925346-21bda4d32df4',
    alt: 'Green valley beneath mountains in Hunza',
    location: 'Hunza Valley, Gilgit-Baltistan, Pakistan',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Hunza+Valley+Pakistan',
    bestTime: 'April to October',
    description: 'Hunza Valley is famous for its beautiful mountains, peaceful villages, green landscapes and amazing natural scenery.',
    preparation: 'Comfortable walking shoes, seasonal clothing and basic travel preparation are recommended.'
  },

  {
    title: 'Rakaposhi Base Camp',
    level: 'Beginner',
    days: 9,
    altitude: '3500m',
    price: 'RS: 55,000',
    rating: 4.8,
    img: 'photo-1551632811-561732d1e306',
    alt: 'Hiker on a trail toward Rakaposhi Base Camp',
    location: 'Nagar Valley, Gilgit-Baltistan, Pakistan',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Rakaposhi+Base+Camp+Pakistan',
    bestTime: 'May to September',
    description: 'Rakaposhi Base Camp offers beautiful views of Rakaposhi mountain, green meadows and impressive mountain landscapes.',
    preparation: 'Basic trekking fitness, comfortable shoes, water and suitable outdoor clothing are recommended.'
  },

  {
    title: 'Broad Peak Adventure',
    level: 'Advanced',
    days: 20,
    altitude: '5400m',
    price: 'RS: 35,000',
    rating: 4.9,
    img: 'photo-1483728642387-6c3bdd6c93e5',
    alt: 'Climbers on a high ridge near Broad Peak',
    location: 'Karakoram Range, Gilgit-Baltistan, Pakistan',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Broad+Peak+Pakistan',
    bestTime: 'June to August',
    description: 'Broad Peak is a famous mountain in the Karakoram range. Its surrounding landscape features spectacular glaciers and enormous mountain peaks.',
    preparation: 'Specialist mountaineering experience, qualified guides, suitable equipment and professional planning are required.'
  }
];


/* DISPLAY EXPEDITION CARDS */

function initExpeditionFilter() {

  const grid = $('#expeditionGrid');
  const buttons = $$('.filters__btn');

  if (!grid) return;

  const showCards = (list) => {

    grid.innerHTML = list.map((e) => `

      <article class="expedition-card reveal"
        data-category="${e.level.toLowerCase()}">

        <img class="expedition-card__img"
          src="https://images.unsplash.com/${e.img}?auto=format&fit=crop&w=600&q=70"
          alt="${e.alt}"
          loading="lazy"
          width="600"
          height="220">

        <div class="expedition-card__body">

          <span class="badge badge--${e.level.toLowerCase()}">
            ${e.level}
          </span>

          <h3 class="expedition-card__title">${e.title}</h3>

          <ul class="expedition-card__meta">
            <li>${e.days} Days</li>
            <li>${e.altitude}</li>
            <li>Rating ${e.rating} / 5</li>
          </ul>

         <p class="expedition-card__price"></p>
          
          

         <div class="d-flex gap-2 flex-wrap">

  <button class="btn btn--secondary btn--small"
    type="button"
    data-expedition="${e.title}">
    Detailed
  </button>

  <a href="${e.mapLink}"
     target="_blank"
     rel="noopener noreferrer"
     class="btn btn-warning btn-sm">
    <i class="bi bi-geo-alt-fill"></i>
    View Location
  </a>

</div>

        </div>
      </article>

    `).join('');

    watch(grid.querySelectorAll('.reveal'));
  };


  /* FILTER BUTTONS */

  buttons.forEach((btn) => {

    btn.addEventListener('click', () => {

      buttons.forEach((b) =>
        b.classList.remove('filters__btn--active')
      );

      btn.classList.add('filters__btn--active');

      grid.classList.add('grid--fading');

      setTimeout(() => {

        const filter = btn.dataset.filter;

        showCards(
          filter === 'all'
            ? expeditions
            : expeditions.filter(
                (e) => e.level.toLowerCase() === filter
              )
        );

        grid.classList.remove('grid--fading');

      }, 300);

    });

  });


  /* DETAILED BUTTON */

  grid.addEventListener('click', (e) => {

    const button = e.target.closest('[data-expedition]');

    if (!button) return;

    const mountain = expeditions.find(
      (item) => item.title === button.dataset.expedition
    );

    if (!mountain) return;

    const details = document.getElementById('mountainDetails');
    const content = document.getElementById('detailsContent');

    content.innerHTML = `

      <h2>${mountain.title}</h2>

      <p><strong>Location:</strong> ${mountain.location}</p>

      <p><strong>Mountain Height:</strong> ${mountain.altitude}</p>

      <p><strong>Duration:</strong> ${mountain.days} Days</p>

      <p><strong>Difficulty:</strong> ${mountain.level}</p>

      <p><strong>Price:</strong> price: "Rs. 85,000"</p>
     


      <p><strong>Rating:</strong> ${mountain.rating} / 5</p>

      <p><strong>Best Time to Visit:</strong> ${mountain.bestTime}</p>

      <h3>About This Expedition</h3>

      <p>${mountain.description}</p>

      <h3>Preparation Information</h3>

      <p>${mountain.preparation}</p>

    `;

    details.style.display = 'block';

    details.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    // Contact form expedition selection
    const select = $('#expedition');

    if (select) {
      select.value = mountain.title;
    }

  });


  /* INITIAL CARDS */

  showCards(expeditions);

}


/* CLOSE DETAILS BOX */

function closeDetails() {

  const details = document.getElementById('mountainDetails');

  if (details) {
    details.style.display = 'none';
  }

}

/* 4. Accordion: only one panel open */
function initAccordion() {
  const buttons = $$('.accordion__btn');
  buttons.forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    buttons.forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      $('#' + b.getAttribute('aria-controls')).hidden = true;
    });
    if (!open) {
      btn.setAttribute('aria-expanded', 'true');
      $('#' + btn.getAttribute('aria-controls')).hidden = false;
    }
  }));
}

/* 5. Gallery lightbox: open, close, next, prev */
function initGalleryLightbox() {
  const items = Array.from($$('.gallery__item'));
  const box = $('#lightbox');
  const img = $('#lbImg');
  let index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    img.src = items[index].dataset.full;
    img.alt = items[index].querySelector('img').alt;
  };
  items.forEach((item, i) => item.addEventListener('click', () => { show(i); box.hidden = false; }));
  $('#lbClose').addEventListener('click', () => { box.hidden = true; });
  $('#lbNext').addEventListener('click', () => show(index + 1));
  $('#lbPrev').addEventListener('click', () => show(index - 1));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') box.hidden = true; });
}

/* 6. Testimonial slider: auto change every 5 seconds + dots */
function initTestimonialSlider() {
  const slides = $$('.testimonial');
  const dots = $$('.dots__btn');
  let current = 0;

  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('testimonial--active', n === current));
    dots.forEach((d, n) => d.classList.toggle('dots__btn--active', n === current));
  };
  let timer = setInterval(() => show(current + 1), 5000);
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    clearInterval(timer);
    show(i);
    timer = setInterval(() => show(current + 1), 5000);
  }));
}

/* 7. Form validation + success message (no backend) */
function initFormValidation() {
  const form = $('#contactForm');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[+]?[0-9\s-]{7,15}$/;

  const check = (id, isValid, message) => {
    const field = $('#' + id);
    field.classList.toggle('form__input--error', !isValid);
    $('#' + id + 'Error').textContent = isValid ? '' : message;
    return isValid;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = $('#phone').value.trim();
    const ok = [
      check('name', $('#name').value.trim() !== '', 'Please enter your full name.'),
      check('email', emailRegex.test($('#email').value.trim()), 'Please enter a valid email.'),
      check('phone', phone === '' || phoneRegex.test(phone), 'Please enter a valid phone number.')
    ].every(Boolean);

    $('#formSuccess').hidden = !ok;
    if (ok) form.reset();
  });
}

/* 8. Back to top button (shows after 500px) */
function initBackToTop() {
  const btn = $('#toTop');
  window.addEventListener('scroll', () => { btn.hidden = window.scrollY < 500; });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* 9. Fade in when an element enters the screen, fade out when it leaves */
let revealObserver;
function watch(elements) {
    elements.forEach((el) => {
        revealObserver.observe(el);
    });
}
function initScrollReveal() {
  document.documentElement.classList.add('js');
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('reveal--visible', entry.isIntersecting));
  }, { threshold: 0.1 });
  watch($$('.reveal'));
}

/* 10. Footer year */
function initCurrentYear() {
  $('#year').textContent = new Date().getFullYear();
}

initScrollReveal();
initNavbar();
initSmoothScroll();
initExpeditionFilter();
initAccordion();
initGalleryLightbox();
initTestimonialSlider();
initFormValidation();
initBackToTop();
initCurrentYear();


const cards = document.querySelectorAll(".gallery-card");

const modal = document.getElementById("galleryModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

const closeBtn = document.getElementById("modalClose");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const img = card.querySelector("img");
        const title = card.querySelector("h3");

        modalImg.src = img.src;
        modalTitle.textContent = title.textContent;

        modalDesc.textContent =
            "Discover the beauty of " + title.textContent +
            " and enjoy unforgettable mountain adventures.";

        modal.style.display = "flex";

    });

});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});


let visitors = localStorage.getItem("websiteVisitors");

visitors = visitors ? Number(visitors) + 1 : 1;

localStorage.setItem("websiteVisitors", visitors);

document.getElementById("visitorCount").textContent = visitors;
