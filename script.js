// 1. Initialize AOS Animation Library
AOS.init({
    once: true, // Animation happens only once while scrolling down
    offset: 100 // Trigger point
});

// 2. Mobile Menu Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});

// 3. Sticky Navbar Shadow on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 4. Form Validation Logic
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Roko page reload ko
    
    let isValid = true;

    // Check Name
    if (nameInput.value.trim() === '') {
        setErrorFor(nameInput);
        isValid = false;
    } else {
        setSuccessFor(nameInput);
    }

    // Check Email with simple Regex
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value.trim())) {
        setErrorFor(emailInput);
        isValid = false;
    } else {
        setSuccessFor(emailInput);
    }

    // Check Message
    if (messageInput.value.trim() === '') {
        setErrorFor(messageInput);
        isValid = false;
    } else {
        setSuccessFor(messageInput);
    }

    // If all valid, show success message and clear form
    if (isValid) {
        successMessage.style.display = 'block';
        form.reset();
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    }
});

// Helper functions for validation UI
function setErrorFor(input) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
}

function setSuccessFor(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
}``