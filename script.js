// --- 1. TICKER DE MAPAS (Animação) ---
function iniciarTicker() {
    const tickerElement = document.getElementById('map-ticker');
    // Verifica se existe e se já não foi iniciado para evitar duplicação
    if (tickerElement && !tickerElement.dataset.iniciado) {
        const mapsData = [
            "ACTIVE DUTY POOL", "MIRAGE - A EXECUTE", "INFERNO - BANANA CONTROL",
            "NUKE - OUTSIDE SMOKES", "OVERPASS - B SHORT PEEK", 
            "VERTIGO - A RAMP TAKE", "ANCIENT - MID CONTROL", "ANUBIS - WATER RUSH"
        ];
        let tickerHTML = mapsData.map(map => `<span class="ticker-item">${map}</span>`).join('');
        tickerElement.innerHTML = tickerHTML + tickerHTML + tickerHTML + tickerHTML;
        tickerElement.dataset.iniciado = "true";
    }
}

// Tenta iniciar o Ticker imediatamente ou assim que a página carregar
iniciarTicker();
window.addEventListener("DOMContentLoaded", iniciarTicker);


// --- 2. CONTROLE DE CLIQUES (Menu e FAQ) ---
document.addEventListener('click', function(e) {
    
    // -> A. Lógica do Menu (Scroll Suave)
    const linkNav = e.target.closest('.nav-links a');
    if (linkNav) {
        const href = linkNav.getAttribute('href');
        
        // Verifica se é um link com #
        if (href && href.startsWith('#') && href.length > 1) {
            const id = href.substring(1);
            const section = document.getElementById(id);

            if (section) {
                e.preventDefault();
                const headerOffset = 80; // Compensa a altura do menu
                const elementPosition = section.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
                return; // Para o código aqui se for clique no menu
            }
        }
    }

    // -> B. Lógica do FAQ (Dúvidas)
    const questionBtn = e.target.closest('.faq-question');
    if (questionBtn) {
        e.preventDefault();
        
        const faqItem = questionBtn.closest('.faq-item');
        const faqAnswer = faqItem.querySelector('.faq-answer');
        
        if (!faqItem || !faqAnswer) return; 

        const isActive = faqItem.classList.contains('active');

        // Fecha todas as outras
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            const answer = item.querySelector('.faq-answer');
            if (answer) {
                answer.style.maxHeight = null;
            }
        });

        // Abre a que foi clicada
        if (!isActive) {
            faqItem.classList.add('active');
            faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
        }
    }
});