// Modern Real Estate Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Search functionality
    const searchBtn = document.getElementById('search-btn');
    const locationInput = document.getElementById('location');
    const typeSelect = document.getElementById('type');
    const minPriceInput = document.getElementById('min-price');
    const maxPriceInput = document.getElementById('max-price');
    const propertyGrid = document.getElementById('property-grid');
    const properties = document.querySelectorAll('.property');

    searchBtn.addEventListener('click', function() {
        const location = locationInput.value.toLowerCase();
        const type = typeSelect.value;
        const minPrice = parseInt(minPriceInput.value) || 0;
        const maxPrice = parseInt(maxPriceInput.value) || Infinity;

        properties.forEach(property => {
            const propLocation = property.dataset.location.toLowerCase();
            const propType = property.dataset.type;
            const propPrice = parseInt(property.dataset.price);

            const locationMatch = !location || propLocation.includes(location);
            const typeMatch = !type || propType === type;
            const priceMatch = propPrice >= minPrice && propPrice <= maxPrice;

            if (locationMatch && typeMatch && priceMatch) {
                property.style.display = 'block';
            } else {
                property.style.display = 'none';
            }
        });
    });

    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // In a real application, this would send data to a server
        alert(`Thank you, ${name}! Your message has been sent. We will contact you at ${email} soon.`);
        
        // Reset form
        contactForm.reset();
    });

    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Property details modal (simple alert for demo)
    const detailsBtns = document.querySelectorAll('.details-btn');
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const property = this.parentElement;
            const title = property.querySelector('h3').textContent;
            const location = property.querySelector('p:nth-child(2)').textContent;
            const type = property.querySelector('p:nth-child(3)').textContent;
            const price = property.querySelector('p:nth-child(4)').textContent;

            alert(`Property Details:\n${title}\n${location}\n${type}\n${price}`);
        });
    });

    // Add some animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(section);
    });
});