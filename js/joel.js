var typed = new Typed('.text', {
    strings: ['Developer', 'Designer', 'Freelancer', 'Photographer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Menu Mobile
const menuToggle = document.createElement('div');
menuToggle.className = 'menu-toggle';
menuToggle.innerHTML = `
  <span></span>
  <span></span>
  <span></span>
`;

document.querySelector('.header').appendChild(menuToggle);

menuToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    document.querySelector('.navbar').classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        document.querySelector('.navbar').classList.remove('active');
    });
});

// Novo JS para as funcionalidades adicionadas
document.addEventListener('DOMContentLoaded', function () {
    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Atualizar navegação ativa
                document.querySelectorAll('.navbar a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Animação das barras de habilidades
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillProgressBars.forEach(bar => {
        observer.observe(bar);
    });

    // Animação dos círculos de progresso
    const circularProgressBars = document.querySelectorAll('.circular-progress');

    circularProgressBars.forEach(progressBar => {
        const progressValue = progressBar.querySelector('.progress-value');
        const percent = parseInt(progressBar.getAttribute('data-percent'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    let progressStartValue = 0;
                    let progressEndValue = percent;
                    let speed = 20;

                    let progress = setInterval(() => {
                        progressStartValue++;
                        progressValue.textContent = `${progressStartValue}%`;
                        progressBar.style.background = `conic-gradient(#0ef ${progressStartValue * 3.6}deg, #112e42 0deg)`;

                        if (progressStartValue === progressEndValue) {
                            clearInterval(progress);
                        }
                    }, speed);

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(progressBar);
    });

    // Atualizar navegação ativa ao rolar
    window.addEventListener('scroll', function () {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navbar a');

        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Formulário de contato
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
});