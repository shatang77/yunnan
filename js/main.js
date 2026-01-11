document.addEventListener('DOMContentLoaded', () => {
    // Navigation Active State
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Nav Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Carousel Logic
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 4000;

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() { showSlide(currentSlide + 1); }
    function prevSlide() { showSlide(currentSlide - 1); }

    function startSlide() { slideInterval = setInterval(nextSlide, intervalTime); }
    function stopSlide() { clearInterval(slideInterval); }

    if(slides.length > 0) {
        document.querySelector('.next').addEventListener('click', () => { nextSlide(); stopSlide(); startSlide(); });
        document.querySelector('.prev').addEventListener('click', () => { prevSlide(); stopSlide(); startSlide(); });
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                stopSlide();
                startSlide();
            });
        });

        const container = document.querySelector('.carousel-container');
        container.addEventListener('mouseenter', stopSlide);
        container.addEventListener('mouseleave', startSlide);

        startSlide();
    }

    // Scroll Animation (IntersectionObserver)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

    // Accordion Logic (Culture Page)
    const accItems = document.querySelectorAll('.acc-item');
    if(accItems.length > 0) {
        accItems.forEach(item => {
            item.querySelector('.acc-header').addEventListener('click', () => {
                accItems.forEach(i => {
                    if(i !== item) i.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        });
    }
});