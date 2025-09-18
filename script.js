// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const message = this.querySelector('textarea').value.trim();

        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields.');
            return;
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Social media links in footer
const socialLinks = [
    { name: 'Facebook', url: 'https://www.facebook.com/TechNovaHub', icon: 'fab fa-facebook-f' },
    { name: 'Twitter', url: 'https://twitter.com/TechNovaHub', icon: 'fab fa-twitter' },
    { name: 'Instagram', url: 'https://www.instagram.com/TechNovaHub', icon: 'fab fa-instagram' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/TechNovaHub', icon: 'fab fa-linkedin-in' }
];

const socialLinksContainer = document.getElementById('social-links');
if (socialLinksContainer) {
    socialLinks.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.title = link.name;
        a.style.margin = '0 15px';
        a.style.display = 'inline-block';
        a.style.color = '#eaeaea';
        a.style.fontSize = '1.8rem';
        a.style.transition = 'color 0.3s';

        const i = document.createElement('i');
        i.className = link.icon;

        a.appendChild(i);
        socialLinksContainer.appendChild(a);

        a.addEventListener('mouseenter', () => {
            a.style.color = '#00adb5';
        });
        a.addEventListener('mouseleave', () => {
            a.style.color = '#eaeaea';
        });
    });
}

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}
