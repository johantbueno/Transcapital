// Chatbot "Karinita" for Transcapital Grupo

let chatbotResponses = [];
let chatHistory = [];
let isChatOpen = false;

// Load chatbot responses
async function loadChatbotResponses() {
    try {
        const response = await fetch('data/chatbot-responses.json');
        if (response.ok) {
            chatbotResponses = await response.json();
        }
    } catch (error) {
        console.error('Error loading chatbot responses:', error);
        // Fallback responses
        chatbotResponses = [
            {
                intents: ["saludo", "hola", "buenos días"],
                responses: [
                    "¡Hola! Soy Karinita, tu asistente virtual de Transcapital Grupo. ¿En qué puedo ayudarte?"
                ]
            },
            {
                intents: ["préstamo", "financiamiento"],
                responses: [
                    "Ofrecemos préstamos con tu vehículo como garantía con aprobación inmediata. Llámanos al 809-384-9798."
                ]
            }
        ];
    }
}

// Toggle chat window
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatButton = document.querySelector('.chat-widget button');
    
    if (isChatOpen) {
        // Close chat
        anime({
            targets: chatWindow,
            scale: [1, 0.8],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuad',
            complete: () => {
                chatWindow.style.display = 'none';
            }
        });
        
        chatButton.classList.remove('bg-red-500');
        chatButton.classList.add('bg-gradient-to-r', 'from-blue-900', 'to-blue-700');
        isChatOpen = false;
    } else {
        // Open chat
        chatWindow.style.display = 'block';
        
        anime({
            targets: chatWindow,
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutBack'
        });
        
        chatButton.classList.remove('bg-gradient-to-r', 'from-blue-900', 'to-blue-700');
        chatButton.classList.add('bg-red-500');
        isChatOpen = true;
        
        // Auto-greet if first time
        if (chatHistory.length === 0) {
            setTimeout(() => {
                showTypingIndicator();
                setTimeout(() => {
                    hideTypingIndicator();
                    addBotMessage("¡Hola! Soy Karinita, tu asistente virtual de Transcapital Grupo. ¿En qué puedo ayudarte hoy?");
                }, 1500);
            }, 500);
        }
    }
}

// Handle chat key press
function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Send message
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addUserMessage(message);
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Process message and get response
    setTimeout(() => {
        const response = processMessage(message);
        hideTypingIndicator();
        addBotMessage(response);
    }, 1000 + Math.random() * 1000); // Random delay for more natural feel
}

// Add user message to chat
function addUserMessage(message) {
    const chatBody = document.getElementById('chatBody');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<div>${message}</div>`;
    
    chatBody.appendChild(messageDiv);
    chatHistory.push({ type: 'user', message: message });
    
    // Animate message appearance
    anime({
        targets: messageDiv,
        opacity: [0, 1],
        translateX: [50, 0],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    // Scroll to bottom
    scrollChatToBottom();
}

// Add bot message to chat
function addBotMessage(message) {
    const chatBody = document.getElementById('chatBody');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `<div>${message}</div>`;
    
    chatBody.appendChild(messageDiv);
    chatHistory.push({ type: 'bot', message: message });
    
    // Animate message appearance
    anime({
        targets: messageDiv,
        opacity: [0, 1],
        translateX: [-50, 0],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    // Scroll to bottom
    scrollChatToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    indicator.style.display = 'block';
    
    anime({
        targets: indicator,
        opacity: [0, 1],
        duration: 200
    });
}

// Hide typing indicator
function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    
    anime({
        targets: indicator,
        opacity: [1, 0],
        duration: 200,
        complete: () => {
            indicator.style.display = 'none';
        }
    });
}

// Scroll chat to bottom
function scrollChatToBottom() {
    const chatBody = document.getElementById('chatBody');
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Process user message and generate response
function processMessage(message) {
    const lowerMessage = message.toLowerCase();
    
    // Find matching response
    for (const responseGroup of chatbotResponses) {
        for (const intent of responseGroup.intents) {
            if (lowerMessage.includes(intent)) {
                const responses = responseGroup.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }
    
    // Check for specific keywords and patterns
    if (lowerMessage.includes('precio') || lowerMessage.includes('cuánto') || lowerMessage.includes('costo')) {
        return "Nuestros precios varían según el tipo de servicio. Para una cotización personalizada, llámanos al 809-384-9798 o envíanos un WhatsApp.";
    }
    
    if (lowerMessage.includes('tiempo') || lowerMessage.includes('cuándo') || lowerMessage.includes('rápido')) {
        return "Nuestros préstamos vehiculares se aprueban en menos de 24 horas. El tiempo exacto depende de la documentación completa.";
    }
    
    if (lowerMessage.includes('documentos') || lowerMessage.includes('papeles') || lowerMessage.includes('requisitos')) {
        return "Para préstamos necesitas: vehículo en buen estado (si es vehicular), documentación completa, ingresos verificables y referencias personales.";
    }
    
    if (lowerMessage.includes('oficina') || lowerMessage.includes('ubicación') || lowerMessage.includes('dónde')) {
        return "Estamos en Plaza Michelle I, Calle masonería No. 05 esq. Club rotario, ensanche ozama. Te esperamos de lunes a sábado!";
    }
    
    if (lowerMessage.includes('horario') || lowerMessage.includes('hora') || lowerMessage.includes('abierto')) {
        return "Atendemos de lunes a viernes de 8:00 AM a 6:00 PM y sábados de 9:00 AM a 1:00 PM. ¡Visítanos!";
    }
    
    if (lowerMessage.includes('gracias') || lowerMessage.includes('thank')) {
        return "¡Con gusto! Estoy aquí para ayudarte. ¿Hay algo más en lo que pueda asistirte?";
    }
    
    if (lowerMessage.includes('adiós') || lowerMessage.includes('bye') || lowerMessage.includes('hasta luego')) {
        return "¡Hasta luego! Que tengas un excelente día. Transcapital Grupo está siempre a tu servicio.";
    }
    
    // Default response
    const defaultResponses = [
        "Gracias por tu mensaje. Para mejor atención, te recomiendo llamarnos al 809-384-9798 o escribirnos por WhatsApp al +1 (809) 769-3061.",
        "No estoy segura de entender tu pregunta. ¿Podrías ser más específico o prefieres que te llame un asesor?",
        "Estoy aquí para ayudarte con información sobre préstamos, inversiones y gestión de activos. ¿Sobre qué tema necesitas más detalles?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Quick responses
function sendQuickResponse(response) {
    addUserMessage(response);
    
    showTypingIndicator();
    
    setTimeout(() => {
        const botResponse = processMessage(response);
        hideTypingIndicator();
        addBotMessage(botResponse);
    }, 1000);
}

// Suggest quick responses
function suggestQuickResponses() {
    const suggestions = [
        "¿Cuáles son los requisitos?",
        "¿Cuánto tiempo toma la aprobación?",
        "¿Cuáles son las tasas de interés?",
        "¿Dónde están ubicados?"
    ];
    
    const chatBody = document.getElementById('chatBody');
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'mb-4';
    suggestionsDiv.innerHTML = `
        <div class="text-xs text-gray-500 mb-2">Preguntas frecuentes:</div>
        <div class="flex flex-wrap gap-2">
            ${suggestions.map(suggestion => `
                <button onclick="sendQuickResponse('${suggestion}')" class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm transition-colors">
                    ${suggestion}
                </button>
            `).join('')}
        </div>
    `;
    
    chatBody.appendChild(suggestionsDiv);
    scrollChatToBottom();
}

// Clear chat history
function clearChat() {
    const chatBody = document.getElementById('chatBody');
    chatBody.innerHTML = '';
    chatHistory = [];
    
    // Add welcome message
    setTimeout(() => {
        addBotMessage("¡Hola! Soy Karinita, tu asistente virtual de Transcapital Grupo. ¿En qué puedo ayudarte hoy?");
        suggestQuickResponses();
    }, 500);
}

// Export chat history
function exportChat() {
    if (chatHistory.length === 0) {
        addBotMessage("No hay mensajes para exportar.");
        return;
    }
    
    const chatText = chatHistory.map(msg => `${msg.type === 'user' ? 'Tú' : 'Karinita'}: ${msg.message}`).join('\n');
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-transcapital-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addBotMessage("Chat exportado exitosamente.");
}

// Handle chat widget visibility based on scroll
function handleChatWidgetVisibility() {
    const chatWidget = document.querySelector('.chat-widget');
    const heroSection = document.querySelector('#inicio');
    
    if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        
        if (window.scrollY > heroBottom - 200) {
            chatWidget.style.display = 'block';
            anime({
                targets: chatWidget,
                opacity: [0, 1],
                scale: [0.8, 1],
                duration: 300,
                easing: 'easeOutBack'
            });
        } else {
            anime({
                targets: chatWidget,
                opacity: [1, 0],
                scale: [1, 0.8],
                duration: 300,
                easing: 'easeInQuad',
                complete: () => {
                    chatWidget.style.display = 'none';
                }
            });
        }
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadChatbotResponses();
    
    // Handle chat widget visibility
    window.addEventListener('scroll', debounce(handleChatWidgetVisibility, 100));
    
    // Initially hide chat widget
    const chatWidget = document.querySelector('.chat-widget');
    if (chatWidget) {
        chatWidget.style.display = 'none';
    }
    
    // Add chat options menu
    const chatHeader = document.querySelector('.chat-header');
    if (chatHeader) {
        const optionsButton = document.createElement('button');
        optionsButton.className = 'ml-2 text-white hover:text-gray-300';
        optionsButton.innerHTML = `
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
        `;
        optionsButton.onclick = showChatOptions;
        chatHeader.querySelector('.flex').appendChild(optionsButton);
    }
    
    // Auto-open chat after 10 seconds on first visit
    if (!localStorage.getItem('chatAutoOpened')) {
        setTimeout(() => {
            if (!isChatOpen) {
                toggleChat();
                localStorage.setItem('chatAutoOpened', 'true');
            }
        }, 10000);
    }
});

// Show chat options
function showChatOptions() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-md w-full">
            <div class="p-6 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold text-gray-900">Opciones del Chat</h3>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <div class="p-6">
                <div class="space-y-3">
                    <button onclick="clearChat(); closeModal();" class="w-full text-left p-3 hover:bg-gray-100 rounded-lg transition-colors">
                        <div class="font-medium text-gray-900">Limpiar Chat</div>
                        <div class="text-sm text-gray-600">Borrar todos los mensajes</div>
                    </button>
                    <button onclick="exportChat(); closeModal();" class="w-full text-left p-3 hover:bg-gray-100 rounded-lg transition-colors">
                        <div class="font-medium text-gray-900">Exportar Chat</div>
                        <div class="text-sm text-gray-600">Descargar conversación</div>
                    </button>
                    <button onclick="suggestQuickResponses(); closeModal();" class="w-full text-left p-3 hover:bg-gray-100 rounded-lg transition-colors">
                        <div class="font-medium text-gray-900">Sugerencias</div>
                        <div class="text-sm text-gray-600">Ver preguntas frecuentes</div>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}