document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Project category filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectCards .card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Project detail modal
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalDescription = document.getElementById('modalDescription');
  const modalClose = document.getElementById('modalClose');
  const modalJoinBtn = document.getElementById('modalJoinBtn');
  const volProjectSelect = document.getElementById('volProject');

  function openProjectModal(card) {
    if (!modal) return;
    modalTitle.textContent = card.dataset.title || '';
    modalBadge.textContent = card.dataset.tag || '';
    modalDescription.textContent = card.dataset.details || '';
    if (volProjectSelect && card.dataset.title) {
      volProjectSelect.value = card.dataset.title;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.card-detail-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      if (card) openProjectModal(card);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalJoinBtn) modalJoinBtn.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  // Animated impact counters
  const counters = document.querySelectorAll('.counter');
  let animated = false;
  const animateCounters = () => {
    if (animated) return;
    animated = true;
    counters.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = `${value.toLocaleString()}+`;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = `${target.toLocaleString()}+`;
      };
      requestAnimationFrame(step);
    });
  };

  const impactSection = document.getElementById('impact');
  if (impactSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(impactSection);
  }

  // Support tier preview
  const pledgeBtns = document.querySelectorAll('.pledge-btn');
  const pledgePreview = document.getElementById('pledgePreview');
  pledgeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pledgeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (pledgePreview) {
        const amount = Number(btn.dataset.amount || 0).toLocaleString('en-IN');
        pledgePreview.innerHTML = `<strong>₹${amount}</strong> — ${btn.dataset.impact}`;
      }
    });
  });

  // Volunteer form submission feedback
  const volunteerForm = document.getElementById('volunteerForm');
  const formStatus = document.getElementById('formStatus');
  if (volunteerForm && formStatus) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('volName').value.trim();
      const project = document.getElementById('volProject').value;
      formStatus.textContent = `Thank you, ${name}! Your interest in ${project} has been recorded. Our team will reach out via support@inamigosfoundation.org.in.`;
      volunteerForm.reset();
    });
  }
});
