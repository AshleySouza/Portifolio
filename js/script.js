// Função para enviar mensagem via WhatsApp ao clicar no botão
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');
    const btn = document.getElementById('enviar-whatsapp');
    if (!form || !btn) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;
        // Número do WhatsApp com DDD e país
        const numero = '5511970648133';
        const texto = `Olá, meu nome é ${nome} (Email: ${email})\n${mensagem}`;
        const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
        window.open(url, '_blank');
        form.reset();
    });
});

// Função para rolar até a seção ajustando a barra de navegação fixa
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const nav = document.querySelector('.navegacao');
                const navHeight = nav ? nav.offsetHeight : 0;
                const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
            const menu = document.querySelector('.menu');
            const toggle = document.querySelector('.nav-toggle');
            if (menu && toggle && menu.classList.contains('is-open')) {
                menu.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// Modal de vídeo
const modal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const openButtons = document.querySelectorAll('[data-video]');
const body = document.body;

const closeModal = () => {
    if (!modal || !modalVideo) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    modalVideo.pause();
    modalVideo.removeAttribute('src');
};

openButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        if (!modal || !modalVideo) return;
        const src = button.getAttribute('data-video');
        if (!src) return;
        modalVideo.setAttribute('src', src);
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        body.classList.add('modal-open');
    });
});

document.querySelectorAll('[data-close="true"]').forEach(el => {
    el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Filtro de projetos
const filtroBotoes = document.querySelectorAll('.filtro-btn');
const projetos = document.querySelectorAll('.projeto-card');

filtroBotoes.forEach(btn => {
    btn.addEventListener('click', () => {
        const filtro = btn.getAttribute('data-filter');
        filtroBotoes.forEach(b => {
            b.classList.remove('is-active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        projetos.forEach(card => {
            const tags = (card.getAttribute('data-tags') || '').split(' ');
            const mostrar = filtro === 'all' || tags.includes(filtro);
            card.style.display = mostrar ? 'flex' : 'none';
        });
    });
});

// Menu mobile
const navToggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');

if (navToggle && menu) {
    navToggle.addEventListener('click', () => {
        const open = menu.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
}
