// Chat Widget — funções protegidas contra ausência do elemento (carregamento assíncrono)

function toggleChat() {
  const chatBox = document.getElementById('chat-box');
  if (chatBox) {
    chatBox.classList.toggle('open');
  }
}

function sendMessage() {
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');
  if (!chatInput || !chatBody) return;

  const messageText = chatInput.value.trim();
  if (messageText !== '') {
    // Mensagem do usuário
    const userMessage = document.createElement('p');
    userMessage.classList.add('chat-message', 'user');
    userMessage.textContent = messageText;
    chatBody.appendChild(userMessage);

    chatInput.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;

    // Resposta simulada
    setTimeout(() => {
      const botResponse = document.createElement('p');
      botResponse.classList.add('chat-message', 'bot');
      botResponse.textContent = 'Obrigado por sua mensagem! Nossa equipe entrará em contato em breve para ajudá-lo.';
      chatBody.appendChild(botResponse);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 600);
  }
}

// Expõe uma função para ser chamada após o chat_widget.html carregar
window.initChat = function initChat() {
  const input = document.getElementById('chat-input');
  if (!input) return;

  // Evita múltiplos listeners caso o HTML seja recarregado
  input.onkeypress = function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };
};
