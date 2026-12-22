//====================  Navbar Responsive JS===============
    // প্রয়োজনীয় HTML এলিমেন্টগুলো সিলেক্ট করা
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
const hamburgerIcon = hamburger.querySelector('i');

// ১. মোবাইল মেনু ওপেন ও ক্লোজ করা
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // আইকন পরিবর্তন (bars থেকে close/xmark আইকন)
    if (navMenu.classList.contains('active')) {
        hamburgerIcon.classList.remove('fa-bars');
        hamburgerIcon.classList.add('fa-xmark');
    } else {
        hamburgerIcon.classList.remove('fa-xmark');
        hamburgerIcon.classList.add('fa-bars');
    }
});

// ২. মোবাইলে যেকোনো লিংকে ক্লিক করলে মেনু অটোমেটিক বন্ধ হওয়া
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburgerIcon.classList.remove('fa-xmark');
        hamburgerIcon.classList.add('fa-bars');
    });
});

// ৩. পেজ স্ক্রল করলে নেভবারে শ্যাডো ইফেক্ট যোগ করা
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});



//==================== Hero Section JS===============
// Hero Section ফর্ম সাবমিশন হ্যান্ডেল করা
const visitForm = document.getElementById('visitForm');
const formMessage = document.getElementById('formMessage');

visitForm.addEventListener('submit', function(e) {
    e.preventDefault(); // পেজ রিলোড হওয়া বন্ধ করবে

    const name = document.getElementById('clientName').value;
    const plot = document.getElementById('plotType').options[document.getElementById('plotType').selectedIndex].text;

    // কনফার্মেশন মেসেজ দেখানো
    formMessage.style.color = '#2d6a4f';
    formMessage.textContent = `Thank you, ${name}! Our team will call you soon regarding ${plot}.`;

    // ফর্ম রিসেট করা
    visitForm.reset();
});

//====================  Project section  JS===============
// Projects Section ফিল্টার ট্যাব লজিক
const tabButtons = document.querySelectorAll('.tab-btn');
const projectCards = document.querySelectorAll('.project-card');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // সক্রিয় বাটনের স্টাইল পরিবর্তন
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        // ক্যাটাগরি অনুযায়ী কার্ড শো বা হাইড করা
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (filterValue === 'all' || filterValue === cardCategory) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});

//====================  Contact us JS===============
// Contact Form সাবমিশন হ্যান্ডেল করা
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const senderName = document.getElementById('cName').value;
    const selectedTopic = document.getElementById('cSubject').value;

    contactStatus.style.color = '#2d6a4f';
    contactStatus.textContent = `Thank you, ${senderName}! Your inquiry regarding "${selectedTopic}" has been received. Our advisor will reach out shortly.`;

    contactForm.reset();
});


//====================  Footer section JS===============
// ১. Newsletter সাবস্ক্রিপশন হ্যান্ডেল করা
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');

newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    newsletterMsg.textContent = 'Subscribed! You will receive our latest plot offers.';
    newsletterForm.reset();
});

// ২. Scroll to Top বাটন শো/হাইড এবং ক্লিক অ্যাকশন
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


//====================  Chatbot  JS===============
// NextGen Landworks AI Chatbot লজিক
const chatbotWrapper = document.querySelector('.chatbot-wrapper');
const chatbotToggler = document.getElementById('chatbotToggler');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatBody = document.getElementById('chatBody');
const quickBtns = document.querySelectorAll('.quick-btn');

// ১. চ্যাট উইন্ডো ওপেন ও ক্লোজ করা
chatbotToggler.addEventListener('click', () => {
    chatbotWrapper.classList.toggle('active');
});

closeChatBtn.addEventListener('click', () => {
    chatbotWrapper.classList.remove('active');
});

// ২. NextGen Landworks-এর স্মার্ট নলেজ বেস (প্রশ্ন অনুযায়ী উত্তর)
function getBotResponse(userText) {
    const text = userText.toLowerCase();

    if (text.includes('hello') || text.includes('hi') || text.includes('salam')) {
        return "Hello! 👋 How can I help you explore NextGen Landworks plots today?";
    } 
    else if (text.includes('price') || text.includes('size') || text.includes('katha') || text.includes('cost')) {
        return "We offer <strong>3, 5, 10 & 20 Katha</strong> residential and commercial plots. Prices start from <strong>BDT 18 Lac per Katha</strong> depending on project location. Would you like a brochure?";
    } 
    else if (text.includes('installment') || text.includes('emi') || text.includes('payment') || text.includes('booking')) {
        return "Yes! We provide <strong>0% interest monthly installment (EMI)</strong> plans up to <strong>60 months</strong> with just a 20% down payment.";
    } 
    else if (text.includes('location') || text.includes('where') || text.includes('project')) {
        return "Our active projects are located in <strong>Purbachal East Zone, Uttara Sector 18 Adjacent, Mawa Expressway,</strong> and <strong>Bashundhara Link Road</strong>.";
    } 
    else if (text.includes('visit') || text.includes('tour') || text.includes('book')) {
        return "We arrange <strong>free guided site visits</strong> every Friday & Saturday! Please fill out the 'Book a Site Visit' form at the top or call us at <strong>+880 1700-000000</strong>.";
    } 
    else if (text.includes('legal') || text.includes('document') || text.includes('rajuk') || text.includes('paper')) {
        return "All NextGen plots are <strong>100% dispute-free</strong> with verified CS, SA, RS, and BS records and immediate registry facilities.";
    } 
    else if (text.includes('contact') || text.includes('phone') || text.includes('office')) {
        return "Our Head Office is at <strong>House 42, Road 11, Banani, Dhaka</strong>. Hotline: <strong>+880 1700-000000</strong>.";
    } 
    else {
        return "Thank you for your query! Our land advisor can give you exact details on this. Please call <strong>+880 1700-000000</strong> or leave your number in our Contact section.";
    }
}

// ৩. চ্যাট বডিতে মেসেজ যুক্ত করার ফাংশন
function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// ৪. টাইপিং অ্যানিমেশন দেখিয়ে উত্তর দেওয়া
function handleUserMessage(messageText) {
    if (!messageText.trim()) return;

    // ইউজারের মেসেজ দেখানো
    appendMessage(messageText, 'user');

    // বটের টাইপিং ইন্ডিকেটর তৈরি
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('typing-indicator');
    typingDiv.innerHTML = `<span></span><span></span><span></span>`;
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    // ৭০০ মিলিসেকেন্ড পর আসল উত্তর দেখানো
    setTimeout(() => {
        typingDiv.remove();
        const reply = getBotResponse(messageText);
        appendMessage(reply, 'bot');
    }, 700);
}

// ফর্ম সাবমিট ইভেন্ট
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userText = chatInput.value;
    chatInput.value = '';
    handleUserMessage(userText);
});

// কুইক রিপ্লাই বাটনে ক্লিক ইভেন্ট
quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const question = btn.getAttribute('data-question');
        handleUserMessage(question);
    });
});
