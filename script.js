// ── Menu burger mobile
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const b1 = document.getElementById('bar1');
    const b2 = document.getElementById('bar2');
    const b3 = document.getElementById('bar3');
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    // Animation croix
    if (!isOpen) {
        b1.style.transform = 'translateY(8px) rotate(45deg)';
        b2.style.opacity = '0';
        b3.style.transform = 'translateY(-8px) rotate(-45deg)';
        b3.style.width = '20px';
    } else {
        b1.style.transform = ''; b2.style.opacity = ''; b3.style.transform = ''; b3.style.width = '';
    }
}

// ── CAROUSEL : navigation par points + mise à jour au scroll
function goToSlide(carouselId, dotsId, index) {
    const carousel = document.getElementById(carouselId);
    carousel.scrollTo({ left: carousel.offsetWidth * index, behavior: 'smooth' });
    updateDots(dotsId, index);
    // Cacher la flèche après le premier slide
    const hint = document.getElementById('swipeHint' + (carouselId === 'servicesCarousel' ? 'Services' : 'Avis'));
    if (hint) hint.style.opacity = '0';
}

function updateDots(dotsId, activeIndex) {
    const dots = document.getElementById(dotsId);
    if (!dots) return;
    dots.querySelectorAll('button').forEach((dot, i) => {
        dot.className = i === activeIndex
            ? 'w-2.5 h-2.5 rounded-full bg-rose-600 transition-all'
            : 'w-2.5 h-2.5 rounded-full bg-slate-200 transition-all';
    });
}

// Écouter le scroll natif pour mettre à jour les dots
['servicesCarousel', 'avisCarousel'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const dotsId = id === 'servicesCarousel' ? 'servicesDots' : 'avisDots';
    const hintId = id === 'servicesCarousel' ? 'swipeHintServices' : 'swipeHintAvis';
    el.addEventListener('scroll', () => {
        const index = Math.round(el.scrollLeft / el.offsetWidth);
        updateDots(dotsId, index);
        if (index > 0) {
            const hint = document.getElementById(hintId);
            if (hint) hint.style.opacity = '0';
        }
    }, { passive: true });
});

// FAQ accordion
function toggleFaq(el) {
    const answer = el.querySelector('.faq-answer');
    const isOpen = el.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
        item.querySelector('.faq-answer').classList.remove('open');
        item.style.borderColor = '';
    });
    if (!isOpen) {
        el.classList.add('open');
        answer.classList.add('open');
        el.style.borderColor = '#e11d48';
    }
}

// Compteurs animés au scroll
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-count'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const isDecimal = counter.getAttribute('data-decimal') === 'true';
        let current = 0;
        const step = 16;
        const increment = target / (2000 / step);
        const timer = setInterval(() => {
            current = Math.min(current + increment, target);
            counter.textContent = isDecimal
                ? current.toFixed(1) + suffix
                : Math.floor(current).toLocaleString('fr-FR') + suffix;
            if (current >= target) clearInterval(timer);
        }, step);
    });
}

const firstCounter = document.querySelector('[data-count]');
if (firstCounter) {
    new IntersectionObserver((entries, obs));}
