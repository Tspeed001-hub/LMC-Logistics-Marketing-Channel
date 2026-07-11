// LMC Bot - AI Powered Chatbot

const BOT_RESPONSES = {
    greetings: {
        patterns: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'],
        responses: [
            "Hello!  Welcome to LMC Marketplace. How can I help you today?",
            "Hi there! I'm LMC Bot, your shopping assistant. What can I do for you?",
            "Hey! Great to see you. Looking for something specific today?"
        ]
    },
    track: {
        patterns: ['track', 'order status', 'where is my order', 'tracking', 'delivery status', 'shipped', 'delivery update'],
        responses: [
            ` To track your order:\n\n1. Login to your account\n2. Go to "My Orders" \n3. Click on any order to see real-time status\n\nOr visit our Track Order page: pages/track.html\n\nYou can also contact us on WhatsApp: +234 913 155 3100`
        ]
    },
    payment: {
        patterns: ['pay', 'payment', 'opay', 'how do i pay', 'transfer', 'send money'],
        responses: [
            ` Payment Methods at LMC:\n\n**OPay (Recommended)**\n• Account Number: 9131553100\n• Account Name: Banig Enterprise\n• Fast & secure\n\n**Other Options:**\n• Bank Transfer\n• Card Payment on delivery\n• Cash on Delivery (Lagos only)\n\nAll payments are verified before processing.`
        ]
    },
    phones: {
        patterns: ['phone', 'iphone', 'samsung', 'android', 'mobile', 'show me phones', 'buy phone', 'smartphone'],
        responses: [
            ` We have amazing phones! Here are our top picks:\n\n• **iPhone 15 Pro Max** - ₦1,850,000\n• **Samsung Galaxy S24 Ultra** - ₦1,450,000\n• **Samsung Galaxy A54 5G** - ₦425,000\n• **Xiaomi 14 Pro** - ₦850,000\n\nView all phones: pages/marketplace.html?cat=phones\n\nWhich one interests you?`
        ]
    },
    return: {
        patterns: ['return', 'refund', 'exchange', 'warranty', 'damaged', 'wrong item'],
        responses: [
            `↩ Return Policy:\n\n• **7-day return** for unopened items\n• **3-day return** for defective products\n• Items must be in original packaging\n• Full refund or replacement available\n\nTo start a return:\n1. Contact us via WhatsApp: +234 913 155 3100\n2. Provide order number and reason\n3. We'll arrange pickup\n\nNeed help with a specific order?`
        ]
    },
    delivery: {
        patterns: ['delivery', 'shipping', 'how long', 'when will i get', 'logistics', 'free delivery'],
        responses: [
            ` Delivery Information:\n\n• **Lagos**: 24 hours\n• **Major Cities**: 1-3 business days\n• **Other States**: 2-5 business days\n\n**FREE delivery** on orders above ₦50,000!\n\nStandard fee: ₦2,500\n\nWe deliver nationwide via trusted logistics partners.`
        ]
    },
    discount: {
        patterns: ['discount', 'sale', 'offer', 'deal', 'cheap', 'promo', 'awoof', 'flash sale', 'coupon'],
        responses: [
            ` Current Deals:\n\n• **Flash Sales** - Up to 70% OFF (limited time)\n• **Awoof of the Month** - Crazy deals\n• **Free Delivery** on ₦50,000+\n• **Bundle Discounts** on select items\n\nBrowse deals: pages/marketplace.html?sale=flash\n\nNew deals every week!`
        ]
    },
    account: {
        patterns: ['account', 'login', 'signup', 'register', 'create account', 'sign in'],
        responses: [
            ` Account Features:\n\n• Save addresses for faster checkout\n• Track orders in real-time\n• View order history\n• Wishlist favorites\n• Personalized recommendations\n\nCreate your account: pages/account.html?action=signup\n\nAlready have one? Login: pages/account.html`
        ]
    },
    contact: {
        patterns: ['contact', 'phone number', 'email', 'whatsapp', 'support', 'help', 'reach'],
        responses: [
            ` Contact LMC Marketplace:\n\n• **Phone**: +234 913 155 3100\n• **WhatsApp**: wa.me/2349131553100\n• **Email**: banigenterprise@gmail.com\n\n⏰ We're available 24/7\n\nWhatsApp is the fastest way to reach us!`
        ]
    },
    thanks: {
        patterns: ['thanks', 'thank you', 'thx', 'appreciate', 'great', 'awesome'],
        responses: [
            "You're welcome!  Happy to help.",
            "Anytime! Let me know if you need anything else.",
            "Glad I could help! Enjoy shopping at LMC 🛍️"
        ]
    },
    tv: {
        patterns: ['tv', 'television', 'smart tv', 'led tv', 'screen'],
        responses: [
            ` Top TVs at LMC:\n\n• **Samsung 65" QLED 4K** - ₦1,850,000\n• **LG 55" OLED C3** - ₦1,450,000\n• **Sony 50" Bravia 4K** - ₦885,000\n• **Hisense 43" 4K UHD** - ₦425,000\n\nView all: pages/marketplace.html?cat=tv`
        ]
    },
    appliances: {
        patterns: ['appliance', 'kitchen', 'blender', 'mixer', 'kettle', 'home appliance'],
        responses: [
            ` Kitchen Appliances:\n\n• Blenders from ₦45,000\n• Stand Mixers from ₦45,000\n• Juicers from ₦75,000\n• Kettles from ₦35,000\n• Dishwashers from ₦545,000\n\nView all: pages/marketplace.html?cat=appliances`
        ]
    },
    fashion: {
        patterns: ['fashion', 'clothes', 'clothing', 'dress', 'shirt', 'wear'],
        responses: [
            ` Fashion Collection:\n\n• Men's Clothing\n• Women's Clothing\n• Kids & Children\n• Beauty & Makeup\n• Sneakers\n\nView all: pages/marketplace.html?cat=fashion`
        ]
    },
    default: {
        patterns: [],
        responses: [
            "I'm not sure I understand. Could you rephrase that? Or choose one of the quick options below!",
            "Hmm, I didn't quite get that. Try asking about:\n• Products\n• Orders\n• Payment\n• Delivery",
            "Sorry, I couldn't find what you're looking for. Try the quick action buttons below or contact us on WhatsApp: +234 913 155 3100"
        ]
    }
};

function getBotResponse(message) {
    const msg = message.toLowerCase().trim();
    
    for (const [key, data] of Object.entries(BOT_RESPONSES)) {
        if (key === 'default') continue;
        for (const pattern of data.patterns) {
            if (msg.includes(pattern)) {
                const responses = data.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }
    
    const defaults = BOT_RESPONSES.default.responses;
    return defaults[Math.floor(Math.random() * defaults.length)];
}

function sendBotMessage() {
    const input = document.getElementById('botInput');
    if (!input) return;
    const msg = input.value.trim();
    if (!msg) return;
    
    addBotMessage(msg, 'user');
    input.value = '';
    
    // Show typing indicator
    const typingId = showBotTyping();
    
    setTimeout(() => {
        removeBotTyping(typingId);
        const response = getBotResponse(msg);
        addBotMessage(response, 'bot');
    }, 800 + Math.random() * 700);
}

function addBotMessage(text, type) {
    const container = document.getElementById('botMessages');
    if (!container) return;
    const msg = document.createElement('div');
    msg.className = `bot-message bot-message-${type}`;
    msg.innerHTML = text.replace(/\n/g, '<br>');
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

function showBotTyping() {
    const container = document.getElementById('botMessages');
    if (!container) return null;
    const typing = document.createElement('div');
    typing.className = 'bot-message bot-message-bot typing-indicator';
    typing.id = 'botTyping';
    typing.innerHTML = '<span></span><span></span><span></span>';
    typing.style.cssText = 'display:flex;gap:4px;padding:14px;';
    typing.querySelectorAll('span').forEach((s, i) => {
        s.style.cssText = `width:8px;height:8px;background:var(--gray);border-radius:50%;animation:typing 1s ${i*0.2}s infinite;`;
    });
    
    // Add typing animation
    if (!document.getElementById('typingStyle')) {
        const style = document.createElement('style');
        style.id = 'typingStyle';
        style.textContent = '@keyframes typing{0%,60%,100%{opacity:0.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-4px)}}';
        document.head.appendChild(style);
    }
    
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
    return 'botTyping';
}

function removeBotTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

function botQuickAction(text) {
    const input = document.getElementById('botInput');
    if (input) {
        input.value = text;
        sendBotMessage();
    }
}

// Toggle bot window
function toggleBot() {
    const win = document.getElementById('botWindow');
    if (win) {
        win.classList.toggle('open');
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('botToggle');
    const close = document.getElementById('botClose');
    
    if (toggle) toggle.addEventListener('click', toggleBot);
    if (close) close.addEventListener('click', () => {
        document.getElementById('botWindow').classList.remove('open');
    });
});
