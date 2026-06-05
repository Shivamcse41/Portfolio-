/* ==========================================================================
   Shivam Kumar Portfolio JS - Clean Light Theme Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* --------------------------------------------------------------------------
       1. Preloader Handler
       -------------------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.style.overflow = 'initial';
            }, 600); // Clean and fast load buffer
        });
    }

    /* --------------------------------------------------------------------------
       2. Sticky Header & Back-To-Top Button
       -------------------------------------------------------------------------- */
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    window.addEventListener('scroll', () => {
        // Header styling on scroll
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top indicator visibility
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* --------------------------------------------------------------------------
       3. Mobile Navigation Menu Toggle
       -------------------------------------------------------------------------- */
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileNavToggle.classList.toggle('open');
            mobileNavToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu on clicking nav items
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileNavToggle.classList.remove('open');
                mobileNavToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu on click outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileNavToggle.contains(e.target)) {
                navMenu.classList.remove('open');
                mobileNavToggle.classList.remove('open');
                mobileNavToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* --------------------------------------------------------------------------
       4. Typing Effect for Roles
       -------------------------------------------------------------------------- */
    const roles = ["Full-Stack Developer", "AI Enthusiast", "Problem Solver", "Software Developer"];
    const typewriterSpan = document.getElementById('typewriter-text');
    let currentRoleIdx = 0;
    let currentCharIdx = 0;
    let isDeleting = false;
    let typingTimer = null;

    function typeEffect() {
        const fullText = roles[currentRoleIdx];
        
        if (isDeleting) {
            // Remove character
            typewriterSpan.textContent = fullText.substring(0, currentCharIdx - 1);
            currentCharIdx--;
        } else {
            // Add character
            typewriterSpan.textContent = fullText.substring(0, currentCharIdx + 1);
            currentCharIdx++;
        }

        // Determine speed
        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && currentCharIdx === fullText.length) {
            // Finished typing word, wait before deleting
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && currentCharIdx === 0) {
            isDeleting = false;
            // Move to next word index
            currentRoleIdx = (currentRoleIdx + 1) % roles.length;
            typeSpeed = 400; // Pause before typing next word
        }

        typingTimer = setTimeout(typeEffect, typeSpeed);
    }

    if (typewriterSpan) {
        typeEffect();
    }

    /* --------------------------------------------------------------------------
       5. Project Filters
       -------------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectGrid = document.getElementById('projects-grid');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons && projectGrid) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Toggle active filter button styling
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterCategory = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterCategory === 'all' || cardCategory === filterCategory) {
                        card.style.display = 'flex';
                        card.style.animation = 'fadeIn 0.4s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    /* --------------------------------------------------------------------------
       6. Scroll Animation Observer (Skills & Reveal Items)
       -------------------------------------------------------------------------- */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
    };

    // Generic reveal trigger
    const revealElements = document.querySelectorAll('.glass-card, .timeline-item, .section-header, .achievement-card, .cert-card');
    
    // Add default reveal style helper class
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Progress bar loader
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress-bar');
    let skillsAnimated = false;

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                progressBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                });
                skillsAnimated = true; // Trigger once
            }
        });
    }, observerOptions);

    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    /* --------------------------------------------------------------------------
       7. Navigation Active Tracking on Scroll
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-menu a');

    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger focus when section occupies center
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(sec => navObserver.observe(sec));

    /* --------------------------------------------------------------------------
       8. Contact Form Validation & Submission
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const successAlert = document.getElementById('form-success-alert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const fields = [
                { id: 'contact-name', errorId: 'name-error', validate: val => val.trim().length > 0 },
                { id: 'contact-email', errorId: 'email-error', validate: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) },
                { id: 'contact-subject', errorId: 'subject-error', validate: val => val.trim().length > 0 },
                { id: 'contact-message', errorId: 'message-error', validate: val => val.trim().length > 0 }
            ];

            // Reset error styles
            fields.forEach(field => {
                const inputEl = document.getElementById(field.id);
                const parentGroup = inputEl.closest('.form-group');
                parentGroup.classList.remove('has-error');
                inputEl.classList.remove('invalid');
            });

            // Perform validation checks
            fields.forEach(field => {
                const inputEl = document.getElementById(field.id);
                const parentGroup = inputEl.closest('.form-group');
                const isFieldValid = field.validate(inputEl.value);

                if (!isFieldValid) {
                    parentGroup.classList.add('has-error');
                    inputEl.classList.add('invalid');
                    isValid = false;
                }
            });

            if (isValid) {
                const submitBtn = document.getElementById('btn-submit-contact');
                const originalHtml = submitBtn.innerHTML;
                
                // Show loading status inside submit button
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...';

                // Simulate post submit delay
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalHtml;
                    
                    // Display success banner
                    successAlert.style.display = 'flex';
                    contactForm.reset();

                    // Hide success banner after 5 seconds
                    setTimeout(() => {
                        successAlert.style.display = 'none';
                    }, 5000);

                }, 1500);
            }
        });

        // Remove error displays dynamically on key inputs
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const parentGroup = input.closest('.form-group');
                if (parentGroup.classList.contains('has-error')) {
                    parentGroup.classList.remove('has-error');
                    input.classList.remove('invalid');
                }
            });
        });
    }
});
