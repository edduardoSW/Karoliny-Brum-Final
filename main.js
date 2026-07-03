(() => {
  document.documentElement.classList.add('js');
  
  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menuIcon = document.querySelector('[data-menu-icon]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const mobileLinks = document.querySelectorAll('[data-menu-link]');
  
  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };

  const setMenuOpen = (open) => {
    if (!mobileMenu || !menuIcon) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuIcon.className = `fas ${open ? 'fa-times' : 'fa-bars'}`;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('is-open');
      setMenuOpen(open);
    });
  }
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
  
  const reviews = [
    {
      name: 'Mariana Silva',
      text: 'Atendimento impecável! Saí da clínica me sentindo renovada. A Karoliny tem mãos de fada e o ambiente é super acolhedor.'
    },
    {
      name: 'Juliana Costa',
      text: 'Resultados incríveis no meu tratamento facial. Profissionais super preparadas e tecnologia de ponta. Recomendo demais!'
    },
    {
      name: 'Patrícia Almeida',
      text: 'Me sinto em casa toda vez que venho. O cuidado com cada detalhe faz toda a diferença. Minha autoestima agradece!'
    }
  ];
  
  const carousel = document.querySelector('[data-review-carousel]');
  const reviewName = document.querySelector('[data-review-name]');
  const reviewText = document.querySelector('[data-review-text]');
  const dotsRoot = document.querySelector('[data-review-dots]');
  const prevBtn = document.querySelector('[data-review-prev]');
  const nextBtn = document.querySelector('[data-review-next]');
  let idx = 0;
  
  const renderDots = () => {
    if (!dotsRoot) return;
    dotsRoot.innerHTML = '';
    reviews.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = `dot ${i === idx ? 'is-active' : ''}`;
      dotsRoot.appendChild(dot);
    });
  };
  
  const renderReview = () => {
    if (!carousel || !reviewName || !reviewText) return;
    const r = reviews[idx];
    reviewName.textContent = r.name;
    reviewText.textContent = `"${r.text}"`;
    renderDots();
  };
  
  if (carousel) {
    renderReview();
    prevBtn?.addEventListener('click', () => {
      idx = (idx - 1 + reviews.length) % reviews.length;
      renderReview();
    });
    nextBtn?.addEventListener('click', () => {
      idx = (idx + 1) % reviews.length;
      renderReview();
    });

    // Swipe functionality for mobile
    let startX = 0;
    let endX = 0;

    carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0) {
          // Swipe left - next review
          idx = (idx + 1) % reviews.length;
        } else {
          // Swipe right - previous review
          idx = (idx - 1 + reviews.length) % reviews.length;
        }
        renderReview();
      }
    }, { passive: true });
  }
  
  const form = document.querySelector('[data-contact-form]');
  if (form instanceof HTMLFormElement) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const nome = String(data.get('nome') || '').trim();
      const email = String(data.get('email') || '').trim();
      const telefone = String(data.get('telefone') || '').trim();
      const mensagem = String(data.get('mensagem') || '').trim();
      if (!nome || !email || !telefone || !mensagem) {
        alert('Por favor, preencha todos os campos.');
        return;
      }
      if (!email.includes('@')) {
        alert('Por favor, insira um email válido.');
        return;
      }
      const text = `Olá! Gostaria de agendar uma avaliação na clínica.%0A%0A*Nome:* ${nome}%0A*Email:* ${email}%0A*Telefone:* ${telefone}%0A*Mensagem:* ${mensagem}`;
      const whatsappUrl = `https://wa.me/5527997958981?text=${text}`;
      window.open(whatsappUrl, '_blank');
      form.reset();
    });
  }
})();

(() => {
  const root = document.querySelector('.aba-antes-depois');
  if (!root) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  const cards = Array.from(root.querySelectorAll('.ab-card'));
  cards.forEach(card => {
    const beforeUrl = card.getAttribute('data-before') || '';
    const afterUrl = card.getAttribute('data-after') || '';
    const compare = card.querySelector('[data-compare]');
    if (!compare) return;
    const imgs = compare.querySelectorAll('.ab-compare__img');
    if (imgs[0]) imgs[0].src = beforeUrl;
    if (imgs[1]) imgs[1].src = afterUrl;
    const range = compare.querySelector('.ab-compare__range');
    const setPos = value => {
      const v = Math.max(0, Math.min(100, value));
      compare.style.setProperty('--pos', `${v}%`);
      if (range) range.value = String(v);
    };
    if (range) range.addEventListener('input', e => setPos(Number(e.target.value)));
    const jump = card.querySelector('[data-jump]');
    if (jump) jump.addEventListener('click', () => compare.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  });
  
  const modal = root.querySelector('[data-modal]');
  const modalTitle = root.querySelector('[data-modal-title]');
  const modalCopy = root.querySelector('[data-modal-copy]');
  const modalList = root.querySelector('[data-modal-list]');
  const modalGallery = root.querySelector('[data-modal-gallery]');
  const closeBtn = root.querySelector('[data-modal-close]');
  
  const openModalFromCard = card => {
    if (!modal || !(modal instanceof HTMLDialogElement) || !modalTitle || !modalCopy || !modalList || !modalGallery) return;
    const proc = card.getAttribute('data-proc') || 'Procedimento';
    const copy = card.getAttribute('data-copy') || '';
    const focus = card.getAttribute('data-focus') || 'Avaliação personalizada';
    const time = card.getAttribute('data-time') || 'Sob avaliação';
    const beforeUrl = card.getAttribute('data-before') || '';
    const afterUrl = card.getAttribute('data-after') || '';
    modalTitle.textContent = proc;
    modalCopy.textContent = copy;
    modalList.innerHTML = '';
    ['Avaliação e plano individual', focus, time].forEach(t => {
      const li = document.createElement('li');
      li.textContent = t;
      modalList.appendChild(li);
    });
    modalGallery.innerHTML = '';
    const makePhoto = (label, url) => {
      const fig = document.createElement('figure');
      fig.className = 'ab-modal__photo';
      const img = document.createElement('img');
      img.src = url;
      img.alt = `${proc} — ${label}`;
      img.loading = 'lazy';
      const cap = document.createElement('figcaption');
      cap.className = 'ab-modal__cap';
      cap.textContent = label;
      fig.appendChild(img);
      fig.appendChild(cap);
      return fig;
    };
    modalGallery.appendChild(makePhoto('Antes', beforeUrl));
    modalGallery.appendChild(makePhoto('Depois', afterUrl));
    modal.showModal();
  };
  
  cards.forEach(card => {
    const open = card.querySelector('[data-open]');
    if (open) open.addEventListener('click', () => openModalFromCard(card));
    card.addEventListener('dblclick', () => openModalFromCard(card));
  });
  
  if (closeBtn) closeBtn.addEventListener('click', () => modal instanceof HTMLDialogElement && modal.close());
  if (modal instanceof HTMLDialogElement) {
    modal.addEventListener('click', ev => {
      const rect = modal.getBoundingClientRect();
      const inside = ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
      if (!inside) modal.close();
    });
  }
  
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    root.querySelectorAll('.ab-reveal').forEach(el => io.observe(el));
  } else {
    root.querySelectorAll('.ab-reveal').forEach(el => el.classList.add('is-in'));
  }
  
  const surprise = root.querySelector('[data-surpresa]');
  if (surprise) {
    surprise.addEventListener('click', () => {
      const card = cards[Math.floor(Math.random() * cards.length)];
      if (!card) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('ab-flash');
      setTimeout(() => card.classList.remove('ab-flash'), 900);
      setTimeout(() => openModalFromCard(card), 420);
    });
  }
  
})();

(() => {
  const CAROUSEL_INTERVAL = 4500;
  const slidesData = [
    { src: 'images/IMG_6508.jpg', alt: 'Dra. Karoliny Brum sorrindo em seu consultório' },
    { src: 'images/IMG_9991.jpeg', alt: 'Dra. Karoliny Brum em seu consultório' },
    { src: 'images/IMG_9992.jpeg', alt: 'Ambiente luxuoso, relaxante e sofisticado da clínica de estética' }
  ];
  const container = document.querySelector('.hero-carousel-container');
  const slidesContainer = document.querySelector('[data-hero-carousel-slides]');
  const dotsContainer = document.querySelector('[data-hero-carousel-dots]');
  const prevBtn = document.querySelector('[data-hero-carousel-prev]');
  const nextBtn = document.querySelector('[data-hero-carousel-next]');
  if (!container || !slidesContainer || !dotsContainer || !prevBtn || !nextBtn) return;
  let currentIndex = 0, autoplayTimer = null, isTransitioning = false;
  
  const renderSlides = () => {
    slidesContainer.innerHTML = slidesData.map((slide, i) => `
      <div class="hero-carousel__slide ${i === 0 ? 'is-active' : ''}" data-slide-index="${i}">
        <img class="hero-carousel__image" src="${slide.src}" alt="${slide.alt}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async">
      </div>
    `).join('');
  };
  
  const renderDots = () => {
    dotsContainer.innerHTML = slidesData.map((_, i) => `
      <button class="hero-carousel__dot ${i === 0 ? 'is-active' : ''}" data-dot-index="${i}" aria-label="Ir para o slide ${i + 1}" type="button"></button>
    `).join('');
  };
  
  renderSlides(); renderDots();
  const slides = Array.from(slidesContainer.children);
  const dots = Array.from(dotsContainer.children);
  
  const goToSlide = nextIndex => {
    if (isTransitioning || nextIndex === currentIndex) return;
    isTransitioning = true;
    slides[currentIndex].classList.remove('is-active');
    dots[currentIndex].classList.remove('is-active');
    currentIndex = nextIndex;
    slides[currentIndex].classList.add('is-active');
    dots[currentIndex].classList.add('is-active');
    setTimeout(() => isTransitioning = false, 750);
  };
  
  const nextSlide = () => goToSlide((currentIndex + 1) % slidesData.length);
  const prevSlide = () => goToSlide((currentIndex - 1 + slidesData.length) % slidesData.length);
  
  const startAutoplay = () => { stopAutoplay(); autoplayTimer = setInterval(nextSlide, CAROUSEL_INTERVAL); };
  const stopAutoplay = () => autoplayTimer && (clearInterval(autoplayTimer), autoplayTimer = null);
  
  prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });
  nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });
  dotsContainer.addEventListener('click', e => {
    const dot = e.target.closest('.hero-carousel__dot');
    if (!dot) return;
    goToSlide(parseInt(dot.getAttribute('data-dot-index'), 10));
    startAutoplay();
  });
  
  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);
  container.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); startAutoplay(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); nextSlide(); startAutoplay(); }
  });
  
  startAutoplay();
})();
