// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
const navLinks = document.querySelectorAll('#nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navMenu.classList.remove('active');
    });
});

// Contact button - opens email
const contactBtn = document.querySelector('.btn-secondary');
if (contactBtn) {
    contactBtn.addEventListener('click', function() {
        const email = 'mariafegolez@yahoo.com';
        window.location.href = 'mailto:' + email;
    });
}

// Download resume button
const downloadBtn = document.querySelector('.btn-primary');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
        alert('Resume download functionality would be implemented here.\n\nEmail: mariafegolez@yahoo.com');
    });
}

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
