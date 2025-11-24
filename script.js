class DifyChatBot {
    constructor() {
        this.apiKey = '';
        this.apiUrl = 'https://api.dify.ai/v1';
        this.userId = 'web-user';
        this.conversationId = '';
        
        this.initializeElements();
        this.loadConfig();
        this.bindEvents();
        this.setWelcomeTime();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.charCount = document.getElementById('charCount');
        this.configModal = document.getElementById('configModal');
    }

    bindEvents() {
        // Send message events
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Character count
        this.messageInput.addEventListener('input', () => {
            const length = this.messageInput.value.length;
            this.charCount.textContent = `${length}/500`;
            
            if (length > 450) {
                this.charCount.style.color = '#dc2626';
            } else if (length > 400) {
                this.charCount.style.color = '#f59e0b';
            } else {
                this.charCount.style.color = '#64748b';
            }
        });

        // Modal events
        window.addEventListener('click', (e) => {
            if (e.target === this.configModal) {
                this.closeConfigModal();
            }
        });

        // Auto-resize textarea
        this.messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });
    }

    setWelcomeTime() {
        const welcomeTimeElement = document.getElementById('welcomeTime');
        if (welcomeTimeElement) {
            welcomeTimeElement.textContent = this.formatTime(new Date());
        }
    }

    loadConfig() {
        const savedConfig = localStorage.getItem('difyConfig');
        if (savedConfig) {
            const config = JSON.parse(savedConfig);
            this.apiKey = config.apiKey || '';
            this.apiUrl = config.apiUrl || 'https://api.dify.ai/v1';
            this.userId = config.userId || 'web-user';
        }
    }

    saveConfig(apiKey, apiUrl, userId) {
        const config = {
            apiKey: apiKey,
            apiUrl: apiUrl,
            userId: userId
        };
        localStorage.setItem('difyConfig', JSON.stringify(config));
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
        this.userId = userId;
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();
        
        if (!message) return;
        
        if (!this.apiKey) {
            this.showError('Vui lòng cấu hình API Key trước khi sử dụng!');
            this.openConfigModal();
            return;
        }

        // Disable input while processing
        this.setInputState(false);
        
        // Add user message to chat
        this.addMessage(message, 'user');
        
        // Clear input
        this.messageInput.value = '';
        this.charCount.textContent = '0/500';
        this.charCount.style.color = '#64748b';
        
        // Show loading
        this.showLoading(true);
        
        try {
            const response = await this.callDifyAPI(message);
            this.handleDifyResponse(response);
        } catch (error) {
            console.error('Error:', error);
            this.addMessage('Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.', 'bot', true);
            
            if (error.message.includes('401')) {
                this.showError('API Key không hợp lệ. Vui lòng kiểm tra lại cấu hình.');
            } else if (error.message.includes('429')) {
                this.showError('Đã vượt quá giới hạn API. Vui lòng thử lại sau.');
            } else {
                this.showError('Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.');
            }
        } finally {
            this.showLoading(false);
            this.setInputState(true);
        }
    }

    async callDifyAPI(message) {
        const endpoint = `${this.apiUrl}/chat-messages`;
        
        const requestBody = {
            inputs: {},
            query: message,
            response_mode: "blocking",
            conversation_id: this.conversationId,
            user: this.userId
        };

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return await response.json();
    }

    handleDifyResponse(response) {
        if (response.answer) {
            this.addMessage(response.answer, 'bot');
            
            // Save conversation ID for context
            if (response.conversation_id) {
                this.conversationId = response.conversation_id;
            }
        } else {
            this.addMessage('Xin lỗi, tôi không thể trả lời câu hỏi này.', 'bot', true);
        }
    }

    addMessage(content, sender, isError = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const now = new Date();
        const timeString = this.formatTime(now);
        
        const avatarIcon = sender === 'bot' ? 'fas fa-robot' : 'fas fa-user';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="${avatarIcon}"></i>
            </div>
            <div class="message-content ${isError ? 'error-message' : ''}">
                <p>${this.formatMessageContent(content)}</p>
                <span class="message-time">${timeString}</span>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessageContent(content) {
        // Basic text formatting
        return content
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>');
    }

    formatTime(date) {
        return date.toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    setInputState(enabled) {
        this.messageInput.disabled = !enabled;
        this.sendButton.disabled = !enabled;
        
        if (enabled) {
            this.messageInput.focus();
        }
    }

    showLoading(show) {
        this.loadingIndicator.classList.toggle('show', show);
        if (show) {
            this.scrollToBottom();
        }
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }

    showError(message) {
        // You can customize this to show errors in a better way
        this.addMessage(message, 'bot', true);
    }

    // Config Modal Methods
    openConfigModal() {
        const apiKeyInput = document.getElementById('difyApiKey');
        const apiUrlInput = document.getElementById('difyApiUrl');
        const userIdInput = document.getElementById('difyUser');
        
        // Load current values
        apiKeyInput.value = this.apiKey;
        apiUrlInput.value = this.apiUrl;
        userIdInput.value = this.userId;
        
        this.configModal.style.display = 'block';
        apiKeyInput.focus();
    }

    closeConfigModal() {
        this.configModal.style.display = 'none';
    }

    saveConfigFromModal() {
        const apiKey = document.getElementById('difyApiKey').value.trim();
        const apiUrl = document.getElementById('difyApiUrl').value.trim();
        const userId = document.getElementById('difyUser').value.trim();
        
        if (!apiKey) {
            alert('Vui lòng nhập API Key!');
            return;
        }
        
        if (!apiUrl) {
            alert('Vui lòng nhập API URL!');
            return;
        }
        
        this.saveConfig(apiKey, apiUrl, userId);
        this.closeConfigModal();
        
        // Show success message
        this.addMessage('Cấu hình đã được lưu thành công! Bạn có thể bắt đầu trò chuyện ngay bây giờ.', 'bot');
    }
}

// Global functions for HTML events
function openConfigModal() {
    chatBot.openConfigModal();
}

function closeConfigModal() {
    chatBot.closeConfigModal();
}

function saveConfig() {
    chatBot.saveConfigFromModal();
}

function toggleApiKeyVisibility() {
    const apiKeyInput = document.getElementById('difyApiKey');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (apiKeyInput.type === 'password') {
        apiKeyInput.type = 'text';
        toggleIcon.className = 'fas fa-eye-slash';
    } else {
        apiKeyInput.type = 'password';
        toggleIcon.className = 'fas fa-eye';
    }
}

// Initialize chatbot when page loads
let chatBot;
document.addEventListener('DOMContentLoaded', function() {
    chatBot = new DifyChatBot();
    
    // Add some sample quick actions
    addQuickActions();
});

function addQuickActions() {
    const quickActionsHTML = `
        <div class="quick-actions">
            <h4>Gợi ý câu hỏi:</h4>
            <button class="quick-btn" onclick="sendQuickMessage('Xin chào, bạn có thể giúp gì cho tôi?')">
                👋 Chào hỏi
            </button>
            <button class="quick-btn" onclick="sendQuickMessage('Bạn có thể làm gì?')">
                🤖 Khả năng của AI
            </button>
            <button class="quick-btn" onclick="sendQuickMessage('Hướng dẫn sử dụng')">
                📖 Hướng dẫn
            </button>
        </div>
    `;
    
    // Add quick actions after welcome message if no config
    if (!chatBot.apiKey) {
        const welcomeMessage = document.querySelector('.bot-message');
        if (welcomeMessage) {
            welcomeMessage.insertAdjacentHTML('afterend', quickActionsHTML);
        }
    }
}

function sendQuickMessage(message) {
    chatBot.messageInput.value = message;
    chatBot.sendMessage();
    
    // Remove quick actions after first use
    const quickActions = document.querySelector('.quick-actions');
    if (quickActions) {
        quickActions.remove();
    }
}

// Add CSS for quick actions
const quickActionsCSS = `
    <style>
        .quick-actions {
            background: #f8fafc;
            padding: 15px 20px;
            margin: 10px 0;
            border-radius: 10px;
            border-left: 4px solid #4f46e5;
        }
        
        .quick-actions h4 {
            margin: 0 0 10px 0;
            color: #374151;
            font-size: 0.9rem;
        }
        
        .quick-btn {
            background: white;
            border: 1px solid #e2e8f0;
            padding: 8px 12px;
            margin: 5px 5px 5px 0;
            border-radius: 15px;
            cursor: pointer;
            font-size: 0.85rem;
            transition: all 0.3s ease;
        }
        
        .quick-btn:hover {
            background: #4f46e5;
            color: white;
            transform: translateY(-2px);
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', quickActionsCSS);