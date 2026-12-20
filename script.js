/* ==========================================================================
   Lake Harbor Institute Website Script
   Contains Navigation behaviors, Scroll Animations, Accordion and Form submission
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scrolled Accent Toggle ---
    const header = document.querySelector('.main-header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case user starts scrolled down

    // --- Mobile Navigation Menu Drawer ---
    const menuToggle = document.querySelector('.mobile-nav-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close drawer when clicking nav links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // --- Accordions (Deep Learning vs Surface Learning) ---
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const item = this.parentElement;
            const content = this.nextElementSibling;
            const isOpen = item.classList.contains('active');

            // Close other accordions in the same container
            const siblings = item.parentElement.querySelectorAll('.accordion-item');
            siblings.forEach(sibling => {
                sibling.classList.remove('active');
                sibling.querySelector('.accordion-content').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // Open first accordion by default
    const firstAccordion = document.querySelector('.accordion-item');
    if (firstAccordion) {
        firstAccordion.classList.add('active');
        const content = firstAccordion.querySelector('.accordion-content');
        content.style.maxHeight = content.scrollHeight + 'px';
    }

    // --- Intersection Observer for Scroll Animations ---
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Once it appears, we can unobserve it
                animationObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        animationObserver.observe(el);
    });

    // --- ScrollSpy: Active Navigation Links on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const isHomePage = !!document.querySelector('.hero-section');

    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 120; // offset matching header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Special case for Home (scrolled to top)
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.remove('active'));
            const homeLink = document.querySelector('.nav-link[href="#"]');
            if (homeLink) homeLink.classList.add('active');
        }
    };
    if (isHomePage) window.addEventListener('scroll', scrollSpy);

    // --- Contact Form Submission Handler ---
    const contactForm = document.getElementById('inquiryForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation confirmation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const interest = document.getElementById('interest').value;
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !interest || !message) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all required fields.';
                return;
            }

            // Show submitting status
            formStatus.className = 'form-status';
            formStatus.style.display = 'block';
            formStatus.style.backgroundColor = 'rgba(11, 35, 64, 0.05)';
            formStatus.style.color = 'var(--primary-color)';
            formStatus.style.border = '1px solid rgba(11, 35, 64, 0.1)';
            formStatus.textContent = 'Submitting your inquiry, please wait...';

            // Simulate server response (since it's a static site)
            setTimeout(() => {
                contactForm.reset();
                formStatus.className = 'form-status success';
                formStatus.textContent = `Thank you, ${name}! Your inquiry has been sent. Our Lake Harbor representative will contact you at ${email} shortly.`;
                
                // Re-collapse all accordions in case they were resized, etc.
                accordionTriggers.forEach(trigger => {
                    const content = trigger.nextElementSibling;
                    if (trigger.parentElement.classList.contains('active')) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                    }
                });
            }, 1200);
        });
    }
});
