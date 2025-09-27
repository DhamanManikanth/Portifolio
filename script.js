// Chat functionality
class ChatBot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.clearBtn = document.getElementById('clearChat');
        
        this.conversationHistory = [];
        this.isTyping = false;
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        this.clearBtn.addEventListener('click', () => this.clearChat());
        
        // Quick action buttons
        const quickActionBtns = document.querySelectorAll('.quick-action-btn');
        quickActionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const message = btn.dataset.message;
                this.chatInput.value = message;
                this.sendMessage();
            });
        });
        
        // Toggle quick actions
        const toggleBtn = document.getElementById('toggleQuickActions');
        const predefinedMessages = document.getElementById('predefinedMessages');
        toggleBtn.addEventListener('click', () => {
            predefinedMessages.classList.toggle('hidden');
            const icon = toggleBtn.querySelector('i');
            if (predefinedMessages.classList.contains('hidden')) {
                icon.className = 'fas fa-lightbulb';
                toggleBtn.innerHTML = '<i class="fas fa-lightbulb"></i> Quick Actions';
            } else {
                icon.className = 'fas fa-eye-slash';
                toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i> Hide Actions';
            }
        });
    }
    
    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message to chat
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        this.sendBtn.disabled = true;
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Get AI response
            const response = await this.getAIResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'assistant');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage('Sorry, I encountered an error. Please try again later.', 'assistant');
            console.error('Chat error:', error);
        }
        
        this.sendBtn.disabled = false;
    }
    
    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = `<p>${this.formatMessage(content)}</p>`;
        
        messageDiv.appendChild(messageContent);
        this.chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        
        // Store in conversation history
        this.conversationHistory.push({ content, sender, timestamp: new Date() });
    }
    
    formatMessage(content) {
        // Convert line breaks to HTML
        return content.replace(/\n/g, '<br>');
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message assistant-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        const typingMessage = this.chatMessages.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }
    
    async getAIResponse(userMessage) {
        try {
            console.log('Sending request to backend chat endpoint...');
            
            // Call our backend chat endpoint
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: userMessage
                })
            });
            
            console.log('Response status:', response.status);
            
            if (!response.ok) {
                const errorData = await response.json();
                console.error('Backend Error:', errorData);
                throw new Error(`Backend request failed: ${response.status} - ${errorData.error || 'Unknown error'}`);
            }
            
            const data = await response.json();
            console.log('Backend Response:', data);
            
            if (data.response) {
                console.log('Generated response:', data.response);
                return data.response;
            } else {
                console.error('Invalid response format:', data);
                throw new Error('Invalid response format from backend');
            }
            
        } catch (error) {
            console.error('Full Backend Error:', error);
            return this.getSmartFallback(userMessage);
        }
    }
    
    
    getSmartFallback(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Experience questions
        if (message.includes('experience') || message.includes('work') || message.includes('job')) {
            return `Hi! I'm Dhaman, and I work as a Data Analyst. I love what I do because I get to work with data every day and help businesses make better decisions.

I specialize in SQL and Python, and I really enjoy the process of cleaning data, finding patterns, and creating visualizations that tell a story. There's something satisfying about taking messy data and turning it into clear insights that people can actually use.

I work with various tools like Tableau and Power BI for visualization, and I'm always learning new techniques to make my analysis more effective. What specific aspect of my work would you like to know more about?`;
        }
        
        // Skills questions
        if (message.includes('skill') || message.includes('technology') || message.includes('programming')) {
            return `Great question! My main technical skills are:

**Programming & Data:**
- Python (I use Pandas, NumPy, Matplotlib, Seaborn for data analysis)
- SQL (I love writing complex queries and optimizing them)
- JavaScript (Node.js, Express, React for web development)

**Data Visualization:**
- Tableau and Power BI for creating interactive dashboards
- I enjoy making charts and graphs that are both beautiful and informative

**My Approach:**
I believe the best data analysis combines technical skills with storytelling. It's not just about the numbers - it's about what those numbers mean and how they can help people make better decisions.

What would you like to know about my technical background?`;
        }
        
        // Project questions
        if (message.includes('project') || message.includes('portfolio')) {
            return `I love talking about my projects! I've worked on various data analysis projects, and each one teaches me something new.

Some of the work I'm proud of includes building interactive dashboards that help teams understand their data better, creating automated reports that save time, and developing models that can predict trends.

I really enjoy the full process - from understanding the business problem, to cleaning the data, to building the solution, and finally presenting the insights in a way that's easy to understand.

What kind of projects are you interested in hearing about?`;
        }
        
        // Internship questions
        if (message.includes('internship') || message.includes('intern')) {
            return `My internship experiences were really valuable for my career development. I had the chance to work on real data projects and learn from experienced analysts.

During my internships, I got hands-on experience with data collection, analysis, and visualization. It was exciting to see how the techniques I was learning in school could be applied to solve actual business problems.

Those experiences really confirmed my passion for data analysis and helped me understand what I wanted to focus on in my career. They were great learning opportunities!

Is there something specific about my internship experience you'd like to know?`;
        }
        
        // Education questions
        if (message.includes('education') || message.includes('degree')) {
            return `I studied Computer Science, which gave me a strong foundation in programming and analytical thinking. What I really enjoyed was the combination of technical skills and problem-solving approaches.

The coursework in statistics, machine learning, and data mining was particularly interesting to me because it showed me how to apply mathematical concepts to real-world data problems.

I've also pursued some certifications to keep my skills current, including Google Data Analytics and Tableau certifications. I believe in continuous learning, especially in the fast-moving field of data analysis.

What would you like to know about my educational background?`;
        }
        
        // Default response
        return `Hi there! I'm Dhaman, and I'm excited to chat with you! I'm a Data Analyst who's passionate about turning data into insights.

Feel free to ask me about:
- My work as a Data Analyst
- My technical skills and tools
- Projects I've worked on
- My educational background
- What I love about data analysis

What would you like to know about me?`;
    }
    
    
    clearChat() {
        this.chatMessages.innerHTML = `
            <div class="message assistant-message">
                <div class="message-content">
                    <p>Hi there! I'm Dhaman, and I'm excited to chat with you! I'm a Data Analyst who's passionate about turning data into insights. What would you like to know about me?</p>
                </div>
            </div>
        `;
        this.conversationHistory = [];
    }
}

// Skills functionality
class SkillsManager {
    constructor() {
        this.skillTags = document.querySelectorAll('.skill-tag');
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.skillTags.forEach(tag => {
            tag.addEventListener('click', () => this.handleSkillClick(tag));
        });
    }
    
    handleSkillClick(tag) {
        // Toggle active state
        tag.classList.toggle('active');
        
        // Add some visual feedback
        tag.style.transform = 'scale(0.95)';
        setTimeout(() => {
            tag.style.transform = '';
        }, 150);
        
        // You could add more functionality here, like filtering content or showing skill details
        const skill = tag.dataset.skill;
        console.log(`Clicked skill: ${skill}`);
    }
}

// Smooth scrolling for navigation
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId === '#portfolio') {
                // Scroll to experience section as portfolio
                document.querySelector('.experience').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatBot();
    new SkillsManager();
    initializeSmoothScrolling();
    
    // Add some entrance animations
    const cards = document.querySelectorAll('.section-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// API Key setup instructions
function showAPIKeyInstructions() {
    const instructions = `
To enable AI chat functionality, you need to set up an OpenAI API key:

1. Get an API key from https://platform.openai.com/api-keys
2. Set it as an environment variable: OPENAI_API_KEY=your_key_here
3. Or store it in localStorage: localStorage.setItem('openai_api_key', 'your_key_here')

The chat will work with fallback responses even without an API key.
    `;
    console.log(instructions);
}

// Show instructions on load
showAPIKeyInstructions();

// Test API key function
async function testAPIKey() {
    const apiKey = localStorage.getItem('google_api_key') || 'AIzaSyAnXYgn5YOmQoqTjJC3dE9wfS1L-o44c4Y';
    console.log('Testing API key:', apiKey.substring(0, 10) + '...');
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: 'Hello, this is a test message. Please respond with "API connection successful".'
                    }]
                }]
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('API Test Successful:', data);
            return true;
        } else {
            console.error('API Test Failed:', response.status, await response.text());
            return false;
        }
    } catch (error) {
        console.error('API Test Error:', error);
        return false;
    }
}

// Test API on page load
document.addEventListener('DOMContentLoaded', () => {
    testAPIKey();
});
