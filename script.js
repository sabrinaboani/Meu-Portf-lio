const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 60;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

const fadeElements = document.querySelectorAll('section');
const fadeInOnScroll = () => {
    const windowBottom = window.innerHeight + window.scrollY;
    fadeElements.forEach(el => {
        const elementTop = el.offsetTop + 100;
        if (windowBottom >= elementTop) {
            el.classList.add('fade-in');
        }
    });
};
const portfolioCards = document.querySelectorAll('.portfolio-cards .card');

portfolioCards.forEach(card => {
    const overlay = card.querySelector('.overlay');
    const img = card.querySelector('img');

    card.addEventListener('mouseenter', () => {
        overlay.style.opacity = '1';
        img.style.transform = 'scale(1.1)'; // zoom suave da imagem
    });

    card.addEventListener('mouseleave', () => {
        overlay.style.opacity = '0';
        img.style.transform = 'scale(1)';
    });
});


window.addEventListener('scroll', fadeInOnScroll);
window.addEventListener('load', fadeInOnScroll);