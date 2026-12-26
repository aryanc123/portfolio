// ============================================
// Document Ready - jQuery
// ============================================
$(document).ready(function() {
    // Mobile Navigation Toggle
    $('.hamburger').click(function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });

    // Close mobile menu when clicking on a nav link
    $('.nav-link').click(function() {
        $('.nav-menu').removeClass('active');
        $('.hamburger').removeClass('active');
    });

    // Active Navigation Link Highlighting
    highlightActiveNavLink();

    // Smooth Scrolling
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 800);
        }
    });

    // Dynamic Current Year in Footer
    $('#current-year').text(new Date().getFullYear());

    // Back to Top Button
    initBackToTop();

    // Animate Skill Bars on Resume Page
    animateSkillBars();

    // Contact Form Validation
    initContactForm();
});

// ============================================
// Active Navigation Link Highlighting
// ============================================
function highlightActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    $('.nav-link').each(function() {
        const href = $(this).attr('href');
        if (href === currentPage) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });
}

// ============================================
// Back to Top Button
// ============================================
function initBackToTop() {
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#backToTop').addClass('visible');
        } else {
            $('#backToTop').removeClass('visible');
        }
    });

    $('#backToTop').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 600);
    });
}

// ============================================
// Animate Skill Bars
// ============================================
function animateSkillBars() {
    $('.skill-progress').each(function() {
        const progress = $(this).data('progress');
        $(this).css('width', progress);
    });
}

// ============================================
// Contact Form Validation
// ============================================
function initContactForm() {
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Clear previous error messages
        $('.error-message').text('');
        
        // Validate Name
        const name = $('#name').val().trim();
        if (name === '') {
            $('#nameError').text('Please enter your name');
            isValid = false;
        } else if (name.length < 2) {
            $('#nameError').text('Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate Email
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            $('#emailError').text('Please enter your email');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#emailError').text('Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Subject
        const subject = $('#subject').val().trim();
        if (subject === '') {
            $('#subjectError').text('Please enter a subject');
            isValid = false;
        } else if (subject.length < 3) {
            $('#subjectError').text('Subject must be at least 3 characters');
            isValid = false;
        }
        
        // Validate Message
        const message = $('#message').val().trim();
        if (message === '') {
            $('#messageError').text('Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            $('#messageError').text('Message must be at least 10 characters');
            isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
            $('#contactForm').addClass('hidden');
            $('#successMessage').removeClass('hidden');
        }
    });
}

// ============================================
// Reset Contact Form
// ============================================
function resetForm() {
    $('#contactForm')[0].reset();
    $('#contactForm').removeClass('hidden');
    $('#successMessage').addClass('hidden');
}

// ============================================
// Download Resume as PDF
// ============================================
function downloadResume() {
    alert('To download your resume as PDF:\n\n1. Click "Print Resume"\n2. In the print dialog, select "Save as PDF" as the destination\n3. Click Save\n4. Choose your desired location and save the file');
    window.print();
}

// ============================================
// Window Scroll Event for Additional Animations
// ============================================
$(window).scroll(function() {
    // Add scroll-based animations if needed
    const scrollTop = $(this).scrollTop();
    
    // Example: Fade in elements as they come into view
    $('.info-card, .project-item, .experience-item').each(function() {
        const elementTop = $(this).offset().top;
        const elementBottom = elementTop + $(this).outerHeight();
        const viewportTop = scrollTop + $(window).height();
        
        if (elementBottom < viewportTop) {
            $(this).css('opacity', '1').css('transform', 'translateY(0)');
        }
    });
});

// ============================================
// Initialize animations on page load
// ============================================
$(window).on('load', function() {
    // Add initial animation states
    $('.info-card, .project-item, .experience-item').css({
        'opacity': '0',
        'transform': 'translateY(20px)',
        'transition': 'all 0.6s ease'
    });
    
    // Trigger animations after a short delay
    setTimeout(function() {
        $(window).scroll();
    }, 300);
});
