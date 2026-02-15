// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const overlay = document.getElementById('overlay');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    overlay.classList.toggle('active');
});

overlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    overlay.classList.remove('active');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
    });
});

// AI Chatbot
const aiChatButton = document.getElementById('aiChatButton');
const aiChatWindow = document.getElementById('aiChatWindow');
const aiCloseChat = document.getElementById('aiCloseChat');
const aiChatInput = document.getElementById('aiChatInput');
const aiSendBtn = document.getElementById('aiSendBtn');
const aiChatMessages = document.getElementById('aiChatMessages');
const aiTypingIndicator = document.getElementById('aiTypingIndicator');

const AI_RESPONSE = `
    <div class="ai-contact-info">
        <strong>📞 संपर्क करें:</strong>
        <strong>फोन:</strong> 9058545076<br>
        <strong>📧 ईमेल:</strong>
        b.l.verdantix2026@gmail.com<br><br>
        कृपया उपरोक्त नंबर या ईमेल पर संपर्क करें।<br>
        हमारी टीम जल्द ही आपकी सहायता करेगी! 🌱
    </div>
`;

aiChatButton.addEventListener('click', () => {
    aiChatWindow.classList.toggle('active');
    if (aiChatWindow.classList.contains('active')) {
        aiChatInput.focus();
    }
});

aiCloseChat.addEventListener('click', () => {
    aiChatWindow.classList.remove('active');
});

function sendAIMessage() {
    const message = aiChatInput.value.trim();
    if (message === '') return;

    addAIMessage(message, 'user');
    aiChatInput.value = '';

    aiTypingIndicator.style.display = 'block';
    scrollAIToBottom();

    setTimeout(() => {
        aiTypingIndicator.style.display = 'none';
        addAIMessage(AI_RESPONSE, 'bot');
        scrollAIToBottom();
    }, 1200);
}

function addAIMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${sender}`;
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'ai-message-bubble';
    bubbleDiv.innerHTML = text;
    
    messageDiv.appendChild(bubbleDiv);
    aiChatMessages.appendChild(messageDiv);
}

function scrollAIToBottom() {
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

aiSendBtn.addEventListener('click', sendAIMessage);
aiChatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendAIMessage();
    }
});

scrollAIToBottom();