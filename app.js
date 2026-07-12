/* -------------------------------------------------------------
   CELUZ — INTERATIVIDADE PREMIUM (app.js)
   Lógica e Efeitos Visuais Dinâmicos
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initCursorGlow();
  initMobileMenu();
  initFAQAccordion();
  initWhatsAppCTAs();
  initScrollAnimations();
});

/**
 * 1. EFEITO CURSOR GLOW (BRILHO RADIAL SEGUIDOR DE CURSOR)
 */
function initCursorGlow() {
  // Criar elemento glow se não existir
  let glow = document.querySelector('.cursor-glow');
  if (!glow) {
    glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
  }

  let mouseX = 0;
  let mouseY = 0;
  let glowX = 0;
  let glowY = 0;

  // Suavização do movimento (Física simples de interpolação)
  const speed = 0.08; 

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Loop de animação suave
  function animate() {
    // Interpolação Linear (lerp) para suavizar
    glowX += (mouseX - glowX) * speed;
    glowY += (mouseY - glowY) * speed;

    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;

    requestAnimationFrame(animate);
  }
  animate();

  // Efeito de aumentar o brilho em elementos interativos
  const interactiveElements = document.querySelectorAll('a, button, .glass-panel, .faq-item');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      glow.style.width = '750px';
      glow.style.height = '750px';
      glow.style.background = 'radial-gradient(circle, rgba(255, 212, 0, 0.06) 0%, rgba(255, 212, 0, 0) 70%)';
    });
    
    el.addEventListener('mouseleave', () => {
      glow.style.width = '600px';
      glow.style.height = '600px';
      glow.style.background = 'radial-gradient(circle, rgba(255, 212, 0, 0.04) 0%, rgba(255, 212, 0, 0) 70%)';
    });
  });

  // Ocultar glow em ecrãs táteis (onde não há cursor)
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    glow.style.display = 'none';
  }
}

/**
 * 2. MENU MOBILE RESPONSIVO
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu() {
    mobileMenu.classList.toggle('translate-x-full');
    document.body.classList.toggle('overflow-hidden');
  }

  menuBtn.addEventListener('click', toggleMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    });
  });
}

/**
 * 3. ACORDEÃO DE PERGUNTAS FREQUENTES (FAQ)
 */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    
    if (!trigger || !content) return;

    item.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Fechar todos os outros itens primeiro para comportamento limpo
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = '0px';
        }
      });

      // Alternar o item clicado
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = '0px';
      } else {
        item.classList.add('active');
        // Define a altura dinâmica baseada no conteúdo real
        content.style.maxHeight = `${content.scrollHeight + 20}px`;
      }
    });
  });
}

/**
 * 4. CONFIGURAÇÃO DOS CTAs DO WHATSAPP COM DIRECIONAMENTO INTELIGENTE
 */
function initWhatsAppCTAs() {
  const phone = '351912832486'; // Número de WhatsApp oficial
  const baseLink = `https://wa.me/${phone}?text=`;

  // Mapeamento de mensagens baseadas no objetivo do clique
  const ctaLinks = document.querySelectorAll('[data-cta]');

  ctaLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const ctaType = link.getAttribute('data-cta');
      let message = 'Olá Celuz! Venho através do site e gostaria de solicitar informações sobre os vossos serviços.';

      switch (ctaType) {
        case 'hero':
          message = 'Olá Celuz! Gostaria de falar com um especialista sobre um projeto de eletricidade/canalização.';
          break;
        case 'instalações':
          message = 'Olá Celuz! Gostaria de pedir um orçamento para novas instalações elétricas ou de canalização.';
          break;
        case 'comércio':
          message = 'Olá Celuz! Gostaria de saber a disponibilidade de stock e preços de materiais elétricos/canalização.';
          break;
        case 'assistência':
          message = 'Olá Celuz! Preciso de assistência técnica especializada para um problema no meu espaço.';
          break;
        case 'geral':
          message = 'Olá Celuz! Gostaria de obter mais informações gerais sobre as vossas soluções.';
          break;
        case 'urgente':
          message = 'Olá Celuz! Preciso de uma intervenção técnica urgente de eletricidade/canalização.';
          break;
      }

      // Encodar mensagem para URL e redirecionar
      const finalUrl = baseLink + encodeURIComponent(message);
      window.open(finalUrl, '_blank', 'noopener,noreferrer');
    });
  });
}

/**
 * 5. ANIMAÇÕES DE REVEAL COM O SCROLL (FADE-IN SUAVE)
 */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-8');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        observer.unobserve(entry.target); // Animará apenas uma vez
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.scroll-reveal');
  animatedElements.forEach(el => {
    // Definir estado inicial nas classes para evitar piscar de conteúdo
    el.classList.add('transition-all', 'duration-700', 'ease-out', 'opacity-0', 'translate-y-8');
    observer.observe(el);
  });
}
