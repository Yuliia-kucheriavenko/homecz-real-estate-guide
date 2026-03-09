// ===== COOKIE BANNER =====
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const declineBtn = document.getElementById('declineCookies');
    
    // Check if user has already made a choice
    if (cookieBanner) {
        const cookieConsent = localStorage.getItem('cookieConsent');
        
        if (!cookieConsent) {
            cookieBanner.classList.add('show');
        }
        
        // Accept cookies
        if (acceptBtn) {
            acceptBtn.addEventListener('click', function() {
                localStorage.setItem('cookieConsent', 'accepted');
                cookieBanner.classList.remove('show');
            });
        }
        
        // Decline cookies
        if (declineBtn) {
            declineBtn.addEventListener('click', function() {
                localStorage.setItem('cookieConsent', 'declined');
                cookieBanner.classList.remove('show');
            });
        }
    }
});

// ===== FORM VALIDATION =====
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Get form fields
            const firstName = document.getElementById('firstName');
            const lastName = document.getElementById('lastName');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            
            // Clear previous errors
            clearErrors();
            
            // Validate first name
            if (!firstName.value.trim()) {
                showError(firstName, 'Jméno je povinné');
                isValid = false;
            }
            
            // Validate last name
            if (!lastName.value.trim()) {
                showError(lastName, 'Příjmení je povinné');
                isValid = false;
            }
            
            // Validate email
            if (!email.value.trim()) {
                showError(email, 'E-mail je povinný');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Zadejte platný e-mail');
                isValid = false;
            }
            
            // Validate phone
            if (!phone.value.trim()) {
                showError(phone, 'Telefon je povinný');
                isValid = false;
            } else if (!isValidPhone(phone.value)) {
                showError(phone, 'Telefon musí obsahovat pouze čísla');
                isValid = false;
            }
            
            // If all valid, redirect to thank you page
            if (isValid) {
                window.location.href = 'thankyou.html';
            }
        });
    }
});

// Helper function to show error
function showError(input, message) {
    input.classList.add('is-invalid');
    const feedback = input.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = message;
        feedback.classList.add('show');
    }
}

// Helper function to clear all errors
function clearErrors() {
    const invalidInputs = document.querySelectorAll('.is-invalid');
    invalidInputs.forEach(input => {
        input.classList.remove('is-invalid');
    });
    
    const feedbacks = document.querySelectorAll('.invalid-feedback.show');
    feedbacks.forEach(feedback => {
        feedback.classList.remove('show');
    });
}

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone validation (only numbers)
function isValidPhone(phone) {
    const re = /^[0-9]+$/;
    return re.test(phone);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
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

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow');
        } else {
            navbar.classList.remove('shadow');
        }
    }
});

