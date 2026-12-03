
/* =========================================
   ATLAS AI ASSISTANT
   Chatbot interface — v1.0
   ========================================= */

(function () {
  'use strict';

  if (document.querySelector('.atlas-chat')) return;

  const widget = document.createElement('div');
  widget.className = 'atlas-chat';

  widget.innerHTML = `
    <button class="atlas-chat-trigger"
      type="button"
      aria-label="Abrir assistente Atlas"
      aria-expanded="false">
      ✳
    </button>

    <section class="atlas-chat-window"
      role="dialog"
      aria-label="Assistente Atlas"
      aria-modal="false">

      <header class="atlas-chat-header">
        <div class="atlas-chat-brand">
          <img class="atlas-chat-symbol"
            src="/atlas/assets/atlas-simbolo-A.png"
            alt="Atlas">

          <div>
            <div class="atlas-chat-title">ATLAS ASSISTANT</div>
            <div class="atlas-chat-status">Assistente digital</div>
          </div>
        </div>

        <button class="atlas-chat-close"
          type="button"
          aria-label="Fechar chat">×</button>
      </header>

      <div class="atlas-chat-messages" aria-live="polite">
        <div class="atlas-chat-welcome">
          <span class="atlas-chat-eyebrow">
            BUSINESS & TECHNOLOGY
          </span>

          <h3>Olá. Como podemos movimentar seu negócio?</h3>

          <p>
            Sou o assistente virtual do Atlas.
            Posso apresentar nossas soluções e ajudar
            você a encontrar o próximo passo.
          </p>

          <div class="atlas-chat-suggestions">
            <button class="atlas-chat-suggestion" type="button">
              Conhecer o Atlas
            </button>
            <button class="atlas-chat-suggestion" type="button">
              Soluções digitais
            </button>
            <button class="atlas-chat-suggestion" type="button">
              Identidade visual
            </button>
            <button class="atlas-chat-suggestion" type="button">
              Falar com a equipe
            </button>
          </div>
        </div>
      </div>

      <form class="atlas-chat-form">
        <div class="atlas-chat-input-wrap">
          <input
            class="atlas-chat-input"
            type="text"
            placeholder="Escreva sua mensagem..."
            aria-label="Sua mensagem"
            autocomplete="off"
            required>

          <button class="atlas-chat-send"
            type="submit"
            aria-label="Enviar mensagem">↑</button>
        </div>
      </form>

      <footer class="atlas-chat-footer">
        ATLAS — BUSINESS & TECHNOLOGY
      </footer>
    </section>
  `;

  document.body.appendChild(widget);

  const trigger = widget.querySelector('.atlas-chat-trigger');
  const close = widget.querySelector('.atlas-chat-close');
  const messages = widget.querySelector('.atlas-chat-messages');
  const form = widget.querySelector('.atlas-chat-form');
  const input = widget.querySelector('.atlas-chat-input');
  const send = widget.querySelector('.atlas-chat-send');
  const suggestions = widget.querySelectorAll('.atlas-chat-suggestion');

  function openChat() {
    widget.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    input.focus();
  }

  function closeChat() {
    widget.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus();
  }

  trigger.addEventListener('click', openChat);
  close.addEventListener('click', closeChat);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && widget.classList.contains('is-open')) {
      closeChat();
    }
  });

  function addMessage(text, type) {
    const message = document.createElement('div');
    message.className = 'atlas-chat-message ' + type;
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'atlas-chat-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
    return typing;
  }

  function respond(text) {
    const value = text.toLowerCase();

    if (value.includes('digital') || value.includes('site')) {
      return 'A Atlas Digital desenvolve sites, landing pages, catálogos e lojas virtuais para fortalecer a presença digital e ampliar oportunidades de negócio. Quer conhecer nossas soluções?';
    }

    if (value.includes('design') || value.includes('marca') || value.includes('identidade')) {
      return 'A Atlas Design trabalha com identidade visual, branding e comunicação de marca para fortalecer o reconhecimento e a conexão com o público.';
    }

    if (value.includes('consultoria') || value.includes('consulting')) {
      return 'A Atlas Consulting é uma frente em preparação, dedicada à estratégia, organização de processos, indicadores e melhoria contínua.';
    }

    if (value.includes('contato') || value.includes('equipe') || value.includes('falar')) {
      return 'Será um prazer conversar! Você pode entrar em contato com nossa equipe pelo formulário: atlasprojeto24@gmail.com';
    }

    if (value.includes('atlas') || value.includes('empresa')) {
      return 'O Atlas é uma empresa de Business & Technology que une estratégia, tecnologia e criatividade para ajudar negócios a evoluírem.';
    }

    return 'Obrigado pelo interesse no Atlas! Atuamos com presença digital e identidade de marca. Você gostaria de conhecer melhor nossas soluções de Digital ou Design?';
  }

  function sendMessage(text) {
    const cleanText = text.trim();
    if (!cleanText) return;

    addMessage(cleanText, 'user');
    input.value = '';
    send.disabled = true;

    const typing = showTyping();

    setTimeout(function () {
      typing.remove();
      addMessage(respond(cleanText), 'bot');
      send.disabled = false;
      input.focus();
    }, 800);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    sendMessage(input.value);
  });

  suggestions.forEach(function (button) {
    button.addEventListener('click', function () {
      sendMessage(button.textContent);
    });
  });

})();
