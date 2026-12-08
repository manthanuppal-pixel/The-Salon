document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-loaded');
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallback && img.src !== img.dataset.fallback) {
        img.src = img.dataset.fallback;
      }
    });
  });

  const header = document.getElementById('siteHeader');
  const handleHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 42);
  };
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileToggle.classList.toggle('is-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  const statusPill = document.getElementById('liveSalonStatus');
  if (statusPill) {
    const now = new Date();
    const istMinutes = ((now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440);
    const openMinutes = 10 * 60;
    const closeMinutes = 21 * 60;
    const isOpen = istMinutes >= openMinutes && istMinutes < closeMinutes;
    const labelEl = statusPill.querySelector('.status-text');
    if (labelEl) {
      labelEl.textContent = isOpen ? 'Open Now • Closes 9:00 PM' : 'Closed • Opens 10:00 AM';
    }
    statusPill.classList.toggle('is-closed', !isOpen);
  }

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length && window.matchMedia('(min-width: 1025px)').matches) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            parallaxEls.forEach((el) => {
              const speed = Number(el.dataset.parallax || 15);
              const offset = Math.max(-28, Math.min(28, (scrollY * speed) / 600));
              el.style.transform = `translate3d(0, ${offset}px, 0)`;
            });
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `tab-${tab.dataset.tab}`;
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
    });
  });

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCap = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightboxModal || !lightboxImg) return;
      const imgEl = card.querySelector('img');
      lightboxImg.src = imgEl ? imgEl.currentSrc || card.dataset.lightboxSrc : card.dataset.lightboxSrc;
      lightboxImg.alt = card.dataset.lightboxCaption || 'The Salon Lookbook';
      if (lightboxCap) lightboxCap.textContent = card.dataset.lightboxCaption || '';
      lightboxModal.classList.add('is-open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('is-open');
      lightboxModal.setAttribute('aria-hidden', 'true');
    });
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('is-open');
        lightboxModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const filterCards = document.querySelectorAll('[data-gallery-category]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.galleryFilter;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      filterCards.forEach((card) => {
        const show = cat === 'all' || card.dataset.galleryCategory === cat;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  const bookingDrawer = document.getElementById('bookingDrawer');
  const bookingBackdrop = document.getElementById('bookingBackdrop');
  const closeBookingBtn = document.getElementById('closeBookingDrawer');
  const bookingForm = document.getElementById('bookingForm');
  const bookingConfirmation = document.getElementById('bookingConfirmation');
  const bookingDateInput = document.getElementById('bookingDate');

  if (bookingDateInput) {
    bookingDateInput.min = new Date().toISOString().split('T')[0];
  }

  const toggleBookingDrawer = (open) => {
    if (!bookingDrawer || !bookingBackdrop) return;
    bookingDrawer.classList.toggle('is-open', open);
    bookingBackdrop.classList.toggle('is-open', open);
    bookingDrawer.setAttribute('aria-hidden', String(!open));
    bookingBackdrop.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => toggleBookingDrawer(true));
  });

  if (closeBookingBtn) closeBookingBtn.addEventListener('click', () => toggleBookingDrawer(false));
  if (bookingBackdrop) bookingBackdrop.addEventListener('click', () => toggleBookingDrawer(false));

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const service = document.getElementById('serviceSelect').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      const notes = document.getElementById('stylistNotes').value.trim();

      const msg = `Hello The Salon Rajouri Garden,%0A%0AI'd like to book an appointment:%0A• Name: ${encodeURIComponent(name)}%0A• Phone: ${encodeURIComponent(phone)}%0A• Service: ${encodeURIComponent(service)}%0A• Date & Time: ${encodeURIComponent(date)} at ${encodeURIComponent(time)}${notes ? `%0A• Notes: ${encodeURIComponent(notes)}` : ''}`;

      if (bookingConfirmation) {
        bookingConfirmation.hidden = false;
        bookingConfirmation.innerHTML = `Thank you, <strong>${name}</strong>. Opening WhatsApp to confirm your <strong>${service}</strong> slot on <strong>${date}</strong> at <strong>${time}</strong>.`;
      }
      window.open(`https://wa.me/919911159595?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');
  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterFeedback.textContent = 'Welcome to The Salon Rajouri Garden journal.';
      newsletterForm.reset();
    });
  }

  const directContactForm = document.getElementById('directContactForm');
  const contactFormStatus = document.getElementById('contactFormStatus');
  if (directContactForm && contactFormStatus) {
    directContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactFormStatus.hidden = false;
      contactFormStatus.textContent = 'Message received! Our Rajouri Garden reception team will call or WhatsApp you shortly.';
      directContactForm.reset();
    });
  }

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    document.querySelectorAll('a, button, .gallery-card').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hovering'));
    });
  }
});
