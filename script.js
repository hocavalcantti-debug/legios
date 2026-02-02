/*
script.js - Instituto Cultural LEGIOS
Autor: Herbert (via Claude)
Data: 02/02/2026
Descrição: Interatividade e funcionalidades completas para o site one-page do Instituto Cultural LEGIOS.
Foco: WCAG 2.1 AA, Performance, Experiência do Usuário, Robustez.
Dependências: Modern JavaScript (ES6+), compatível com todos navegadores modernos.
*/
class LegiosWebsite {
    constructor() {
        // Dados da timeline (pode ser carregado via API em um projeto maior)
        this.timelineData = [
            {
                year: '2010',
                title: 'Fundação do Instituto',
                description: 'O Instituto Cultural LEGIOS é fundado com a missão de promover a integração comunitária através da cultura, esporte e lazer.',
                thumb: 'https://picsum.photos/id/200/100/70?grayscale&blur=2', // Imagem miniatura
                full: 'https://picsum.photos/id/200/800/600' // Imagem em tamanho real para lightbox
            },
            {
                year: '2012',
                title: 'Primeiros Projetos Esportivos',
                description: 'Lançamento dos primeiros programas esportivos, focando em futebol e capoeira para jovens da comunidade.',
                thumb: 'https://picsum.photos/id/201/100/70?grayscale&blur=2',
                full: 'https://picsum.photos/id/201/800/600'
            },
            {
                year: '2015',
                title: 'Expansão Cultural',
                description: 'Início das oficinas de dança, teatro e música, ampliando o alcance cultural do instituto.',
                thumb: 'https://picsum.photos/id/202/100/70?grayscale&blur=2',
                full: 'https://picsum.photos/id/202/800/600'
            },
            {
                year: '2018',
                title: 'Parcerias Comunitárias',
                description: 'Estabelecimento de parcerias estratégicas com escolas e associações locais para fortalecer o impacto social.',
                thumb: 'https://picsum.photos/id/203/100/70?grayscale&blur=2',
                full: 'https://picsum.photos/id/203/800/600'
            },
            {
                year: '2020',
                title: 'Adaptação Digital',
                description: 'Criação de plataformas online para continuar as atividades durante a pandemia, alcançando mais pessoas.',
                thumb: 'https://picsum.photos/id/204/100/70?grayscale&blur=2',
                full: 'https://picsum.photos/id/204/800/600'
            },
            {
                year: '2023',
                title: 'Festival LEGIOS de Cultura',
                description: 'Realização do primeiro grande festival de cultura e esporte, celebrando as conquistas da comunidade.',
                thumb: 'https://picsum.photos/id/205/100/70?grayscale&blur=2',
                full: 'https://picsum.photos/id/205/800/600'
            }
        ];
        this.init();
    }init() {
    this.cacheElements();
    this.initMenu();
    this.initScrollEffects();
    this.initTimeline();
    this.initSmoothScroll();
    this.initLazyLoading();
    this.initEventListeners();
    this.initAnimations();
    this.initBackToTop();
    this.initFormValidation();
    this.initAccessibility();
}

// 1. Cache de Elementos DOM
cacheElements() {
    // Header e Navegação
    this.header = document.getElementById('main-header');
    this.hamburger = document.getElementById('hamburger');
    this.navList = document.getElementById('nav-list');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.skipLink = document.querySelector('.skip-link');

    // Hero Section
    this.heroSection = document.querySelector('.hero-section');

    // Timeline
    this.timelineThumbnails = document.getElementById('timeline-thumbnails');
    this.timelineMainImg = document.getElementById('timeline-main-img');
    this.lightbox = document.getElementById('image-lightbox');
    this.lightboxImg = document.getElementById('lightbox-img');
    this.closeLightbox = document.querySelector('.close-lightbox');
    this.lightboxCaption = document.getElementById('lightbox-caption');

    // Formulários e Botões
    this.whatsappButtons = document.querySelectorAll('.whatsapp-cta, .whatsapp-link');
    this.ctaButtons = document.querySelectorAll('.cta-button');
    this.backToTop = document.querySelector('.back-to-top');
    this.contactForm = document.getElementById('contact-form');

    // Sections para scroll spy
    this.sections = document.querySelectorAll('section[id]');

    // Elementos para animação
    this.animatedElements = document.querySelectorAll('[data-animate]');
}

// 2. Menu Hamburger e Navegação Mobile
initMenu() {
    if (!this.hamburger || !this.navList) return;

    this.hamburger.addEventListener('click', () => {
        this.toggleMenu();
    });

    // Fecha o menu ao clicar em um link de navegação
    this.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (this.navList.classList.contains('active')) {
                this.toggleMenu();
            }
        });
    });

    // Fecha o menu ao clicar fora dele (apenas em mobile)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 &&
            !this.navList.contains(e.target) &&
            !this.hamburger.contains(e.target) &&
            this.navList.classList.contains('active')) {
            this.toggleMenu();
        }
    });

    // Fecha o menu com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.navList.classList.contains('active')) {
            this.toggleMenu();
        }
    });
}

toggleMenu() {
    this.navList.classList.toggle('active');
    this.hamburger.classList.toggle('active');
    const isExpanded = this.hamburger.getAttribute('aria-expanded') === 'true';
    this.hamburger.setAttribute('aria-expanded', !isExpanded);
    document.body.classList.toggle('no-scroll'); // Impede rolagem do body quando menu está aberto
}

// 3. Efeitos de Scroll (Header Sticky, Scroll Spy, Back to Top)
initScrollEffects() {
    if (!this.header || !this.sections || !this.backToTop) return;

    const handleScroll = this.debounce(() => {
        // Header Sticky
        if (window.scrollY > 50) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }

        // Scroll Spy para links de navegação
        let currentSectionId = '';
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop - this.header.offsetHeight; // Ajusta para altura do header
            const sectionBottom = sectionTop + section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSectionId = section.id;
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSectionId) {
                link.classList.add('active');
            }
        });

        // Botão Voltar ao Topo
        if (window.scrollY > 300) {
            this.backToTop.classList.add('show');
        } else {
            this.backToTop.classList.remove('show');
        }
    }, 100); // Debounce para otimizar o evento de scroll

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Executa uma vez ao carregar a página
}

initBackToTop() {
    if (!this.backToTop) return;
    this.backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 4. Timeline Interativa com Lightbox
initTimeline() {
    if (!this.timelineThumbnails || !this.timelineMainImg || !this.lightbox) return;

    // Preenche a timeline com os dados
    this.timelineData.forEach((item, index) => {
        const thumbElement = document.createElement('button');
        thumbElement.classList.add('timeline-thumbnail');
        thumbElement.setAttribute('role', 'tab');
        thumbElement.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        thumbElement.setAttribute('aria-controls', `timeline-image-¨D{index}`);
        thumbElement.setAttribute('tabindex', index === 0 ? '0' : '-1'); // Apenas o primeiro é focável inicialmente
        thumbElement.innerHTML = `
            <img src="¨D{item.thumb}" alt="Miniatura do evento: ¨D{item.title}" loading="lazy">
            <span class="year">¨D{item.year}</span>
        `;

        // Evento de clique para mudar a imagem principal e abrir lightbox
        thumbElement.addEventListener('click', () => {
            this.updateTimelineMainImage(item, index);
        });

        // Suporte a teclado para navegação na timeline
        thumbElement.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.updateTimelineMainImage(item, index);
            }
        });

        this.timelineThumbnails.appendChild(thumbElement);

        // Define a primeira imagem como padrão na timeline principal
        if (index === 0) {
            this.timelineMainImg.src = item.full;
            this.timelineMainImg.alt = item.title;
            this.lightboxCaption.textContent = item.title;
        }
    });

    // Lightbox functionality
    if (this.closeLightbox) {
        this.closeLightbox.addEventListener('click', () => {
            this.closeLightboxFunc();
        });
    }

    if (this.lightbox) {
        // Fecha lightbox ao clicar fora da imagem
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightboxFunc();
            }
        });
    }

    // Fecha lightbox com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.lightbox && this.lightbox.classList.contains('active')) {
            this.closeLightboxFunc();
        }
    });
}

updateTimelineMainImage(item, index) {
    this.timelineMainImg.src = item.full;
    this.timelineMainImg.alt = item.title;
    this.lightboxCaption.textContent = item.title; // Atualiza a legenda do lightbox

    // Atualiza o estado 'active' e 'aria-selected' das miniaturas
    document.querySelectorAll('.timeline-thumbnail').forEach((thumb, i) => {
        thumb.classList.remove('active');
        thumb.setAttribute('aria-selected', 'false');
        thumb.setAttribute('tabindex', '-1');
        if (i === index) {
            thumb.classList.add('active');
            thumb.setAttribute('aria-selected', 'true');
            thumb.setAttribute('tabindex', '0');
        }
    });

    // Abre o lightbox
    if (this.lightbox) {
        this.lightboxImg.src = item.full;
        this.lightboxImg.alt = item.title;
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Impede rolagem do body
        if (this.closeLightbox) {
            this.closeLightbox.focus(); // Move o foco para o botão de fechar
        }
    }
}

closeLightboxFunc() {
    if (this.lightbox) {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Retorna o foco para a miniatura que abriu o lightbox (se possível)
        const activeThumbnail = document.querySelector('.timeline-thumbnail.active');
        if (activeThumbnail) {
            activeThumbnail.focus();
        }
    }
}

// 5. Smooth Scroll para links internos
initSmoothScroll() {
    this.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - this.header.offsetHeight; // Ajusta para altura do header
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// 6. Lazy Loading de Imagens (usando IntersectionObserver)
initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) { // Verifica se tem data-src para lazy load
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src'); // Remove para não carregar novamente
                    }
                    img.classList.add('loaded'); // Adiciona classe para possíveis efeitos de fade-in
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '0px 0px 100px 0px' // Carrega imagens 100px antes de entrar na viewport
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback para navegadores sem IntersectionObserver
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// 7. Event Listeners Gerais (ex: botões de WhatsApp)
initEventListeners() {
    if (this.whatsappButtons) {
        this.whatsappButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Lógica para enviar evento de analytics, se houver
                console.log('Botão WhatsApp clicado!');
            });
        });
    }

    if (this.ctaButtons) {
        this.ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                console.log('Botão CTA clicado!');
            });
        });
    }
}

// 8. Animações de Entrada (usando IntersectionObserver)
initAnimations() {
    if (!this.animatedElements.length || !('IntersectionObserver' in window)) return;

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px 0px -10% 0px' // Ativa a animação quando 90% do elemento está visível
    });

    this.animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
}

// 9. Validação de Formulário de Contato
initFormValidation() {
    if (!this.contactForm) return;

    this.contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Previne o envio padrão do formulário
        let isValid = true;

        // Validação do Nome
        const nameInput = document.getElementById('name');
        const nameError = document.getElementById('name-error');
        if (nameInput && nameError) {
            if (nameInput.value.trim() === '') {
                nameInput.closest('.form-group').classList.add('error');
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameInput.closest('.form-group').classList.remove('error');
                nameError.style.display = 'none';
            }
        }

        // Validação do Email
        const emailInput = document.getElementById('email');
        const emailError = document.getElementById('email-error');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+¨D/;
        if (emailInput && emailError) {
            if (!emailPattern.test(emailInput.value.trim())) {
                emailInput.closest('.form-group').classList.add('error');
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailInput.closest('.form-group').classList.remove('error');
                emailError.style.display = 'none';
            }
        }

        // Validação do Telefone (opcional, mas com padrão)
        const phoneInput = document.getElementById('phone');
        const phoneError = document.getElementById('phone-error');
        const phonePattern = /^|¨D?\d{2}¨D|?[\s-]?\d{4,5}-?\d{4}¨D/; // Ex: (71) 99988-8998 ou 71999888998
        if (phoneInput && phoneError && phoneInput.value.trim() !== '') {
            if (!phonePattern.test(phoneInput.value.trim())) {
                phoneInput.closest('.form-group').classList.add('error');
                phoneError.style.display = 'block';
                isValid = false;
            } else {
                phoneInput.closest('.form-group').classList.remove('error');
                phoneError.style.display = 'none';
            }
        } else if (phoneInput && phoneError && phoneInput.value.trim() === '') {
            phoneInput.closest('.form-group').classList.remove('error');
            phoneError.style.display = 'none';
        }


        // Validação da Mensagem
        const messageInput = document.getElementById('message');
        const messageError = document.getElementById('message-error');
        if (messageInput && messageError) {
            if (messageInput.value.trim() === '') {
                messageInput.closest('.form-group').classList.add('error');
                messageError.style.display = 'block';
                isValid = false;
            } else {
                messageInput.closest('.form-group').classList.remove('error');
                messageError.style.display = 'none';
            }
        }

        if (isValid) {
            // Se tudo estiver válido, você pode enviar o formulário (ex: via AJAX)
            alert('Formulário enviado com sucesso! Em breve entraremos em contato.');
            this.contactForm.reset(); // Limpa o formulário
            // Aqui você faria uma requisição fetch/XMLHttpRequest para enviar os dados
            // Ex: fetch('/api/contact', { method: 'POST', body: new FormData(this.contactForm) });
        } else {
            alert('Por favor, corrija os erros no formulário.');
        }
    });
}

// 10. Acessibilidade
initAccessibility() {
    // Skip link funcionalidade
    if (this.skipLink) {
        this.skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const mainContent = document.querySelector('main');
            if (mainContent) {
                mainContent.setAttribute('tabindex', '-1'); // Torna o main focável
                mainContent.focus();
                mainContent.removeAttribute('tabindex'); // Remove tabindex após focar
            }
        });
    }

    // Adicionar outline visível para foco em elementos interativos
    document.body.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('user-is-tabbing');
        }
    });
    document.body.addEventListener('mousedown', () => {
        document.body.classList.remove('user-is-tabbing');
    });

    // Suporte a prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.body.classList.add('reduced-motion');
    }
    prefersReducedMotion.addEventListener('change', () => {
        if (prefersReducedMotion.matches) {
            document.body.classList.add('reduced-motion');
        } else {
            document.body.classList.remove('reduced-motion');
        }
    });
}

// Funções utilitárias para otimização de eventos de scroll/resize
// Função utilitária para throttle (limitar a frequência de execução de uma função)
throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Função utilitária para debounce (atrasar a execução de uma função até que um período de inatividade passe)
debounce(func, delay) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), delay);
    };
}
}// Inicializa a aplicação quando o DOM estiver completamente carregado
document.addEventListener('DOMContentLoaded', () => {
    new LegiosWebsite();
});// Captura erros globais não tratados
window.addEventListener('error', (event) => {
    console.error('Erro JavaScript não tratado:', event.message, 'em', event.filename, 'linha', event.lineno);
});// Captura rejeições de promises não tratadas
window.addEventListener('unhandledrejection', (event) => {
    console.error('Rejeição de Promise não tratada:', event.reason);
});