// Global variable for Typed instance
let typedInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 50
    });

    // 2. Set the current year in the footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 3. Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.replace('dark-theme', 'light-theme');
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        }
    });

    // 4. Scroll Progress Indicator
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrollPercentage + '%';
        
        // Optional: Change navbar transparency on scroll
        const navbar = document.querySelector('.navbar');
        if (scrollTop > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // 5. Initialize Typed.js on load
    initTyped(currentLang);
});

// Remove preloader on window load
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Function to initialize or re-initialize Typed.js
function initTyped(lang) {
    if (typedInstance) {
        typedInstance.destroy();
    }
    
    // Get strings from translations object (defined in lang.js)
    const strings = translations[lang].typed_strings;
    
    typedInstance = new Typed('#typed-text', {
        strings: strings,
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 1500,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Listen for language changes from lang.js to update Typed strings
window.addEventListener('languageChanged', (e) => {
    initTyped(e.detail.lang);
});

// Contact Form WhatsApp Integration
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Format message
            const whatsappNumber = "201066608128";
            let formattedMessage = `*New Contact Message* %0a`;
            formattedMessage += `*Name:* ${name} %0a`;
            formattedMessage += `*Email:* ${email} %0a`;
            formattedMessage += `*Subject:* ${subject} %0a`;
            formattedMessage += `*Message:* ${message}`;
            
            // Open WhatsApp API in new tab
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${formattedMessage}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});
