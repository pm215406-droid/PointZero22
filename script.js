// ========== БУРГЕР-МЕНЮ ==========
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

if (burger && nav) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav__list a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !burger.contains(e.target)) {
            nav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ========== КАЛЬКУЛЯТОР ==========
const serviceSelect = document.getElementById('serviceSelect');
const sizeSelect = document.getElementById('sizeSelect');
const totalPrice = document.getElementById('totalPrice');

function calculate() {
    const servicePrice = parseFloat(serviceSelect?.value) || 0;
    const sizeMultiplier = parseFloat(sizeSelect?.value) || 1;
    const result = servicePrice * sizeMultiplier;

    if (totalPrice) {
        totalPrice.textContent = result === 0 ? '0 ₽' : result.toLocaleString('ru-RU') + ' ₽';
    }
}

if (serviceSelect && sizeSelect) {
    serviceSelect.addEventListener('change', calculate);
    sizeSelect.addEventListener('change', calculate);
}

// ========== СЛАЙДЕРЫ ДО/ПОСЛЕ ==========
document.querySelectorAll('.compare').forEach(compare => {
    const slider = compare.querySelector('input[type="range"]');
    const before = compare.querySelector('.compare-before');

    if (!slider || !before) return;

    slider.addEventListener('input', function() {
        before.style.width = this.value + '%';
    });

    // Тач-перетаскивание пальцем
    let isDragging = false;

    compare.addEventListener('touchstart', (e) => {
        isDragging = true;
        updateSliderTouch(e);
    }, { passive: true });

    compare.addEventListener('touchmove', (e) => {
        if (isDragging) {
            e.preventDefault();
            updateSliderTouch(e);
        }
    }, { passive: false });

    compare.addEventListener('touchend', () => {
        isDragging = false;
    }, { passive: true });

    function updateSliderTouch(e) {
        const rect = compare.getBoundingClientRect();
        const touch = e.touches[0];
        if (!touch) return;
        const x = ((touch.clientX - rect.left) / rect.width) * 100;
        const val = Math.min(100, Math.max(0, x));
        slider.value = val;
        before.style.width = val + '%';
    }
});

// ========== ПЛАВНЫЙ СКРОЛЛ ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== АНИМАЦИЯ КАРТОЧЕК ПРИ СКРОЛЛЕ ==========
if ('IntersectionObserver' in window) {
    const cards = document.querySelectorAll('.service-card, .compare');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}