// --- Константы ---
const TELEGRAM_URL = '#'; // Заглушка для ссылки на Telegram
const EMAIL = 'example@email.com'; // Заглушка для email

document.addEventListener('DOMContentLoaded', () => {

    // --- Установка ссылок ---
    const telegramLinks = [
        document.getElementById('telegram-link-main'),
        document.getElementById('telegram-link-footer')
    ];
    telegramLinks.forEach(link => {
        if (link) link.href = TELEGRAM_URL;
    });

    const emailLink = document.getElementById('email-link');
    if (emailLink) {
        emailLink.href = `mailto:${EMAIL}`;
        emailLink.textContent = EMAIL;
    }

    // --- Переключатель темы ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Проверяем сохраненную тему в localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        // Сохраняем выбор темы
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark-theme');
        } else {
            localStorage.removeItem('theme');
        }
    });

    // --- Плавный скролл к якорям ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Аккордеон в секции "Услуги" ---
    const detailsButtons = document.querySelectorAll('.details-btn');
    detailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const isActive = content.classList.contains('active');

            // Закрываем все открытые аккордеоны
            document.querySelectorAll('.details-content.active').forEach(activeContent => {
                activeContent.classList.remove('active');
                activeContent.style.maxHeight = 0;
            });

            // Открываем текущий, если он был закрыт
            if (!isActive) {
                content.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // --- Фильтр портфолио ---
    const filterButtons = document.querySelectorAll('.tag-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Управление активным классом для кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const tags = card.getAttribute('data-tags');
                if (filter === 'all' || tags.includes(filter)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // --- Анимация появления секций при скролле ---
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // --- Кнопка "Наверх" ---
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Обработка формы контактов ---
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const message = e.target.message.value;

        if (name && email && message) {
            // Вариант с mailto:
            const subject = `Сообщение с сайта от ${name}`;
            const body = `${message}\n\nОтправитель: ${name} (${email})`;
            window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            // Или можно просто показать алерт
            // alert('Сообщение отправлено (демо)');

            e.target.reset();
        } else {
            alert('Пожалуйста, заполните все поля.');
        }
    });
});
