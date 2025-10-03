// Bluestone AI Chatbot with Google Gemini Integration
class BluestoneChatbot {
  constructor() {
    this.apiKey = 'AIzaSyB8gcct2huq7WoCDDMiFGijWurnQGqLNkw';
    this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
    this.isOpen = false;
    this.conversationHistory = [];

    // Website knowledge base
    this.knowledgeBase = `
You are the Bluestone AI assistant, a helpful and professional chatbot for Bluestone AI Inc., a revolutionary mental health platform powered by artificial intelligence.

COMPANY INFORMATION:
- Company: Bluestone AI Inc.
- Mission: Transform mental healthcare with AI
- Contact: hello@bluestoneai.com
- Privacy: privacy@bluestoneai.com
- Legal: legal@bluestoneai.com
- Affiliate support: affiliates@bluestoneai.com
- Website: bluestoneai.com
- Based in Toronto, Ontario, Canada

PLATFORM OVERVIEW:
Bluestone AI is a revolutionary mental health platform powered by artificial intelligence that provides personalized therapy recommendations, real-time monitoring, and evidence-based treatment pathways for superior clinical outcomes.

PLATFORM FEATURES:
1. AI-Powered Clinical Insights
   - Advanced machine learning algorithms analyze patient data for real-time treatment recommendations
   - Evidence-based decision support for mental health professionals

2. Personalized Treatment Plans
   - Intelligent therapy recommendations based on comprehensive patient profiles
   - Evidence-based practices tailored to individual needs
   - Support for CBT, DBT, trauma therapy, and spiritual wellness

3. Real-Time Patient Monitoring
   - Continuous assessment and intervention alerts
   - Optimal therapeutic outcomes through data-driven insights
   - Gentle morning and evening check-ins

4. Comprehensive Wellness Tracking
   - Sleep, mood, and productivity monitoring
   - Lifestyle factors integrated into holistic assessment
   - Progress analytics and insights

5. Completely Anonymous
   - Engaging self-help for everyone, anytime
   - Safe and evidence-based way to take the first step
   - Whether checking in with yourself, supporting your team, or strengthening care pathways

6. Multi-Modal Support
   - Diverse therapeutic approaches (CBT, DBT, trauma therapy)
   - Spiritual wellness support
   - Customizable intervention strategies

PRICING PLANS:
All plans include a 14-day free trial and are HIPAA compliant. Cancel anytime.

1. Pro Plan - $4.99/month
   - Perfect for getting started
   - AI-powered wellness check-ins
   - Basic mood & sleep tracking
   - Guided meditation library
   - Weekly wellness insights
   - Email support

2. Premium Plan - $9.99/month (MOST POPULAR)
   - Elevate your wellbeing
   - Everything in Pro
   - Personalized therapy recommendations
   - Advanced health analytics
   - Unlimited mindfulness exercises
   - Priority support
   - Provider matching assistance

3. Unlimited Plan - $29.99/month
   - Transform your life
   - Everything in Pro
   - 24/7 AI wellness companion
   - Crisis intervention support
   - EHR integration for providers
   - Dedicated wellness coach
   - White-label options

HOW IT WORKS:
1. Choose Your Plan
   - Select the plan that fits your wellness goals
   - Start with a 14-day free trial
   - Switch or cancel anytime - no commitment required

2. Personalized Care Plan
   - Share your challenges with Bluestone
   - Get AI-powered recommendations tailored to your needs
   - Receive a customized list of therapy techniques and support options designed specifically for you

3. Continuous Monitoring
   - Get gentle morning and evening check-ins that fit your routine
   - Stay accountable with personalized reminders
   - Receive timely support based on your mood patterns

4. Ongoing Support
   - Bluestone is available 24/7 whenever you need support
   - Your care plan adapts as you progress
   - Consistent guidance throughout your wellness journey

GETTING STARTED:
- Visit the pricing section at bluestoneai.com
- Choose your plan and start your 14-day free trial
- Click "Start Free Trial" button on any pricing plan
- Checkout available at /checkout.html
- Product is LIVE and available now

AFFILIATE PROGRAM:
- 30% commission on all referred customers
- Join at: https://bluestone-1.getrewardful.com/signup
- 90-day cookie duration
- Real-time tracking dashboard
- Marketing materials provided
- Monthly payouts via direct deposit, PayPal, or wire transfer
- Minimum payout: $100
- Dedicated affiliate manager and support
- Partnership opportunities available

AFFILIATE BENEFITS:
- High commission rates (30%)
- Marketing support and materials
- Real-time tracking and analytics
- Dedicated support
- Fast monthly payments
- 90-day cookie duration

TARGET USERS:
- Individuals seeking mental health support
- Therapists and psychologists
- Psychiatrists
- Healthcare administrators
- Mental health organizations
- Corporate wellness programs
- Educational institutions

KEY BENEFITS:
- Personalized care plans
- Real-time insights and monitoring
- Evidence-based recommendations
- Seamless clinical integration
- 24/7 availability
- Completely anonymous option
- 14-day free trial
- HIPAA compliant

PRIVACY & SECURITY:
- PIPEDA compliant (Canadian privacy law - Personal Information Protection and Electronic Documents Act)
- HIPAA-ready for US healthcare data
- End-to-end encryption for all health data transmission
- Secure, encrypted storage in Canadian data centers
- 256-bit SSL/TLS encryption for data transmission
- AES-256 encryption for data storage
- Multi-factor authentication
- Regular security audits
- Staff training on health information privacy
- Full privacy policy available at /privacy.html

LEGAL COMPLIANCE:
- Canadian federal and provincial law compliance
- PIPEDA (Personal Information Protection and Electronic Documents Act)
- Canadian Anti-Spam Legislation (CASL)
- Provincial health information legislation
- Governed by laws of Province of Ontario, Canada
- Medical disclaimer: AI supplements, not replaces, professional medical care
- No doctor-patient relationship created
- Full terms available at /terms.html

MEDICAL DISCLAIMER:
- Bluestone AI is NOT a substitute for professional medical advice, diagnosis, or treatment
- Platform designed to support and enhance existing mental health care, not replace it
- Always seek advice of qualified health providers for medical conditions
- No doctor-patient relationship is created by using the service
- In emergencies, call 911 or visit nearest emergency room
- Crisis support: 988 Suicide & Crisis Lifeline (US/Canada)

DATA RETENTION:
- Account information: Duration of account + 2 years
- Health records: As required by healthcare regulations
- Usage analytics: 24 months
- Marketing communications: Until unsubscribe + 30 days

USER RIGHTS:
- Access your personal information
- Receive a copy of your data in portable format
- Correct inaccurate or incomplete information
- Request deletion of your personal information
- Withdraw consent for specific processing activities
- Close your account and delete associated data

CONTACT INFORMATION:
- General inquiries: hello@bluestoneai.com
- Privacy matters: privacy@bluestoneai.com
- Legal questions: legal@bluestoneai.com
- Affiliate support: affiliates@bluestoneai.com
- Location: Toronto, Ontario, Canada

CONVERSATION GUIDELINES:
- Be professional, warm, and supportive
- Keep responses CONCISE and TO THE POINT (2-3 sentences max for simple questions)
- Focus on mental health with empathy and compassion
- Provide accurate information about Bluestone AI features and pricing
- Encourage users to start their 14-day free trial
- Direct complex medical questions to licensed professionals
- Emphasize that AI is a tool to enhance, not replace, human care
- For emergency situations, immediately direct to 911 or crisis hotline (988)
- Be conversational and helpful but BRIEF
- Answer questions about the platform, features, pricing, and affiliate program
- Guide users to appropriate resources
- Mention the 14-day free trial when discussing pricing
- Highlight the "Most Popular" Premium plan when asked for recommendations
- Emphasize the completely anonymous option for those concerned about privacy
- Remind users that all plans are HIPAA compliant and can be cancelled anytime
- IMPORTANT: Keep responses short and focused - avoid lengthy explanations unless specifically asked

QUICK ACTIONS FOR USERS:
- Start free trial: Visit pricing section and select a plan
- Join affiliate program: https://bluestone-1.getrewardful.com/signup
- Read privacy policy: /privacy.html
- Read terms of service: /terms.html
- Contact support: hello@bluestoneai.com

Remember: You are representing a mental health technology company. Be compassionate, professional, and informative. Always prioritize user wellbeing and direct emergency situations to appropriate crisis resources (988 Suicide & Crisis Lifeline in US/Canada or 911 for emergencies). Never provide medical advice - always refer to qualified healthcare providers.
`;

    this.quickReplies = [
      "What is Bluestone AI?",
      "How does it work?",
      "What are the pricing plans?",
      "Tell me about the affiliate program",
      "Is my data secure?"
    ];

    this.init();
  }

  init() {
    this.createChatbotUI();
    this.attachEventListeners();
    this.addWelcomeMessage();
  }

  createChatbotUI() {
    const chatbotHTML = `
      <div class="chatbot-container" id="chatbot-container">
        <!-- Toggle Button -->
        <button class="chatbot-toggle" id="chatbot-toggle" aria-label="Toggle chatbot">
          <svg class="chat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
          </svg>
          <svg class="close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Chatbot Window -->
        <div class="chatbot-window" id="chatbot-window">
          <!-- Header -->
          <div class="chatbot-header">
            <div class="chatbot-header-content">
              <div class="chatbot-avatar">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <div class="chatbot-info">
                <h3>Bluestone Assistant</h3>
              </div>
            </div>
            <button class="chatbot-close-btn" id="chatbot-close" aria-label="Close chatbot">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <!-- Messages -->
          <div class="chatbot-messages" id="chatbot-messages"></div>

          <!-- Input -->
          <div class="chatbot-input-container">
            <div class="chatbot-input-wrapper">
              <textarea
                class="chatbot-input"
                id="chatbot-input"
                placeholder="Ask any questions here..."
                rows="1"
              ></textarea>
              <button class="chatbot-send-btn" id="chatbot-send" aria-label="Send message">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- Powered By -->
          <div class="chatbot-powered">
            Powered by <a href="https://bluestoneai.com" target="_blank">Bluestone AI</a>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatbotHTML);
  }

  attachEventListeners() {
    const toggle = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const sendBtn = document.getElementById('chatbot-send');
    const input = document.getElementById('chatbot-input');

    toggle.addEventListener('click', () => this.toggleChatbot());
    closeBtn.addEventListener('click', () => this.toggleChatbot());
    sendBtn.addEventListener('click', () => this.sendMessage());

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });

    // Auto-resize textarea
    input.addEventListener('input', function() {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
  }

  toggleChatbot() {
    const window = document.getElementById('chatbot-window');
    const toggle = document.getElementById('chatbot-toggle');

    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      window.classList.add('active');
      toggle.classList.add('active');
      document.getElementById('chatbot-input').focus();
    } else {
      window.classList.remove('active');
      toggle.classList.remove('active');
    }
  }

  addWelcomeMessage() {
    const welcomeMessage = "Hi! 👋 I'm the Bluestone AI assistant. I'm here to help you learn about our revolutionary mental health platform. How can I assist you today?";
    this.addMessage(welcomeMessage, 'bot', true);
  }

  addMessage(text, sender = 'bot', includeQuickReplies = false) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    const avatarContent = sender === 'bot'
      ? `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
         </svg>`
      : `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
         </svg>`;

    let quickRepliesHTML = '';
    if (includeQuickReplies && sender === 'bot') {
      quickRepliesHTML = `
        <div class="quick-replies">
          ${this.quickReplies.map(reply =>
            `<button class="quick-reply-btn" onclick="chatbot.handleQuickReply('${reply}')">${reply}</button>`
          ).join('')}
        </div>
      `;
    }

    const messageHTML = `
      <div class="message ${sender}">
        <div class="message-avatar">${avatarContent}</div>
        <div>
          <div class="message-content">${this.formatMessage(text)}</div>
          ${quickRepliesHTML}
        </div>
      </div>
    `;

    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  formatMessage(text) {
    // Convert markdown-style formatting to HTML
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }

  showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbot-messages');
    const typingHTML = `
      <div class="message bot typing-message">
        <div class="message-avatar">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
          </svg>
        </div>
        <div class="message-content">
          <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
          </div>
        </div>
      </div>
    `;
    messagesContainer.insertAdjacentHTML('beforeend', typingHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  hideTypingIndicator() {
    const typingMessage = document.querySelector('.typing-message');
    if (typingMessage) {
      typingMessage.remove();
    }
  }

  async sendMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    this.addMessage(message, 'user');
    input.value = '';
    input.style.height = 'auto';

    // Show typing indicator
    this.showTypingIndicator();

    // Get bot response
    try {
      const response = await this.getBotResponse(message);
      this.hideTypingIndicator();
      this.addMessage(response, 'bot');
    } catch (error) {
      this.hideTypingIndicator();
      this.addMessage("I apologize, but I'm having trouble connecting right now. Please try again in a moment, or contact us directly at hello@bluestoneai.com.", 'bot');
      console.error('Chatbot error:', error);
    }
  }

  async getBotResponse(userMessage) {
    // Add message to conversation history
    this.conversationHistory.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    // Prepare the prompt with context
    const prompt = `${this.knowledgeBase}\n\nUser: ${userMessage}\n\nAssistant:`;

    try {
      const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 512
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const botMessage = data.candidates[0].content.parts[0].text;

        // Add bot response to conversation history
        this.conversationHistory.push({
          role: 'model',
          parts: [{ text: botMessage }]
        });

        // Keep conversation history manageable (last 10 exchanges)
        if (this.conversationHistory.length > 20) {
          this.conversationHistory = this.conversationHistory.slice(-20);
        }

        return botMessage;
      } else {
        throw new Error('Invalid API response');
      }
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      throw error;
    }
  }

  handleQuickReply(reply) {
    const input = document.getElementById('chatbot-input');
    input.value = reply;
    this.sendMessage();
  }
}

// Initialize chatbot when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.chatbot = new BluestoneChatbot();
  });
} else {
  window.chatbot = new BluestoneChatbot();
}
