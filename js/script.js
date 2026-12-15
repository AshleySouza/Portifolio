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

// Menu mobile
const navToggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');

const definirMenu = (aberto) => {
    if (!navToggle || !menu) return;
    menu.classList.toggle('is-open', aberto);
    navToggle.setAttribute('aria-expanded', String(aberto));
    navToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
};
const fecharMenu = () => definirMenu(false);

if (navToggle && menu) {
    navToggle.addEventListener('click', () => definirMenu(!menu.classList.contains('is-open')));
}

// Função para rolar até a seção ajustando a barra de navegação fixa
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            // Fecha o menu antes de medir, para a altura da barra não incluir o menu aberto
            fecharMenu();
            const target = document.querySelector(href);
            if (target) {
                const nav = document.querySelector('.navegacao');
                const navHeight = nav ? nav.offsetHeight : 0;
                const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }
    });
});

// Modal de vídeo
const modal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const openButtons = document.querySelectorAll('[data-video]');
const body = document.body;
let focoAnterior = null;

const closeModal = () => {
    if (!modal || !modalVideo || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    if (focoAnterior) focoAnterior.focus();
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
        focoAnterior = button;
        modal.querySelector('.modal-close').focus();
    });
});

document.querySelectorAll('[data-close="true"]').forEach(el => {
    el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        fecharMenu();
    }
});

// Filtro de projetos
const filtroBotoes = document.querySelectorAll('.filtro-btn');
const projetos = document.querySelectorAll('#projetos .projeto-card');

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
