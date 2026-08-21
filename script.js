/**
 * ZapNotify — SaaS Landing Page JavaScript
 * Vanilla JS interactivity: Accordion, Navbar Scroll, IntersectionObserver Animations, Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ------------------------------------------------------------------------
       1. NAVBAR SCROLL EFFECT
       ------------------------------------------------------------------------ */
    const header = document.getElementById('site-header');
    
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ------------------------------------------------------------------------
       2. MOBILE MENU TOGGLE
       ------------------------------------------------------------------------ */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mainNav = document.getElementById('main-nav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const isExpanded = mainNav.classList.contains('active');
            mobileToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    /* ------------------------------------------------------------------------
       3. FAQ ACCORDION
       ------------------------------------------------------------------------ */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherBtn = otherItem.querySelector('.faq-question');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherBtn && otherAnswer) {
                    otherBtn.setAttribute('aria-expanded', 'false');
                    otherAnswer.style.maxHeight = null;
                }
            });

            // Toggle current item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                questionBtn.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ------------------------------------------------------------------------
       4. INTERSECTION OBSERVER FOR FADE-UP ANIMATIONS
       ------------------------------------------------------------------------ */
    const fadeElements = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally unobserve once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));

    /* ------------------------------------------------------------------------
       5. SMOOTH SCROLLING FOR ANCHOR LINKS
       ------------------------------------------------------------------------ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ------------------------------------------------------------------------
       6. INTERACTIVE DASHBOARD TOGGLES IN MOCKUP
       ------------------------------------------------------------------------ */
    const mockToggles = document.querySelectorAll('.toggle-switch input');
    mockToggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const row = e.target.closest('.flow-row');
            if (row) {
                if (e.target.checked) {
                    row.style.opacity = '1';
                } else {
                    row.style.opacity = '0.5';
                }
            }
        });
    });

    /* ------------------------------------------------------------------------
       7. CHAT SHOWCASE TABS INTERACTION
       ------------------------------------------------------------------------ */
    const chatTabBtns = document.querySelectorAll('.chat-tab-btn');
    const chatTabPanes = document.querySelectorAll('.chat-tab-pane');

    chatTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            chatTabBtns.forEach(b => b.classList.remove('active'));
            chatTabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPane = document.getElementById(`tab-${targetTab}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
});
