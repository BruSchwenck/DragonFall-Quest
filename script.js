// ==========================================================================
// TELA DE LOADING & ANIMAÇÕES INICIAIS
// ==========================================================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Suaviza a saída da tela de loading
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        // Dispara animações sequenciais da Hero Section
        animateHero();
    }, 1200); 
});

function animateHero() {
    const elements = document.querySelectorAll('.hero-content > *');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('show');
        }, index * 250); // Efeito cascata cinematográfico
    });
}

// ==========================================================================
// EFEITO PARALLAX NO FUNDO HERO
// ==========================================================================
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.parallax-bg');

    if (!parallax) return;

    let scrollPosition = window.pageYOffset;

    parallax.style.transform = `translateY(${scrollPosition * 0.4}px)`;
});

// ==========================================================================
// SISTEMA AUTOMÁTICO DE GALERIA DE IMAGENS
// ==========================================================================
/* Como navegadores normais não leem diretórios locais por segurança, 
   organize os nomes das suas imagens na lista abaixo. Sempre que colocar uma imagem
   nova na pasta "assets", basta adicionar o nome dela aqui para atualizar o site.
*/
const imagensGaleria = [
    'galeria1.jpg',
    'galeria2.jpg',
    'galeria3.png'
];

function carregarGaleria() {
    const galleryGrid = document.getElementById('dynamic-gallery');
    if(!galleryGrid) return;

    galleryGrid.innerHTML = ''; // Limpa antes de popular

    imagensGaleria.forEach(nomeImg => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = `assets/${nomeImg}`;
        img.alt = 'Print do Jogo - Dragonfall Quest';
        img.loading = 'lazy'; // Melhora performance de carregamento

        item.appendChild(img);
        galleryGrid.appendChild(item);
    });
}
// Inicializa a galeria
carregarGaleria();

// ==========================================================================
// ANIMAÇÃO AO ROLAR A PÁGINA (Scroll Reveal)
// ==========================================================================
const animatedElements = document.querySelectorAll('.target-animate');

const observerOptions = {
    root: null,
    threshold: 0.15, // Ativa quando 15% do elemento estiver visível
    rootMargin: "0px 0px -50px 0px"
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // Roda a animação apenas uma vez
        }
    });
}, observerOptions);

animatedElements.forEach(el => sectionObserver.observe(el));

// ==========================================================================
// SISTEMA DE PARTICULAS MÁGICAS (Efeito Leve na Hero)
// ==========================================================================
function criarParticulas() {
    const container = document.getElementById('particles-container');
    if(!container) return;

    const totalParticulas = 30;

    for (let i = 0; i < totalParticulas; i++) {
        const particula = document.createElement('span');
        particula.style.position = 'absolute';
        particula.style.width = Math.random() * 4 + 2 + 'px';
        particula.style.height = particula.style.width;
        
        // Cores alternadas baseadas na imagem (Fogo e Gelo)
        particula.style.background = Math.random() > 0.5 ? '#ff4500' : '#00d2ff';
        particula.style.borderRadius = '50%';
        
        // Posição inicial aleatória
        particula.style.left = Math.random() * 100 + 'vw';
        particula.style.top = Math.random() * 100 + 'vh';
        particula.style.opacity = Math.random();
        
        // Configuração de animação CSS direta
        particula.style.animation = `subirEFlutuar ${Math.random() * 4 + 4}s infinite linear`;
        
        container.appendChild(particula);
    }
}

// Inserção da animação de partículas direto no cabeçalho de estilo do script
const style = document.createElement('style');
style.innerHTML = `
@keyframes subirEFlutuar {
    0% { transform: translateY(0) translateX(0); opacity: 0; }
    50% { opacity: 0.7; }
    100% { transform: translateY(-150px) translateX(${Math.random() * 40 - 20}px); opacity: 0; }
}`;
document.head.appendChild(style);
criarParticulas();