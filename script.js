// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {

    // 1. Sticky Header
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.add("scrolled"); // Remove this later if you want clear header initially. Activating always on scroll.
            if (window.scrollY === 0) {
                header.classList.remove("scrolled");
            }
        }
    });
    // Check initial scroll
    if (window.scrollY > 50) header.classList.add("scrolled");

    // 2. Active Links on Scroll (ScrollSpy)
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Init Swiper Gallery
    const swiper = new Swiper('.gallery-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });

    // 5. GSAP ScrollTrigger Animations
    gsap.registerPlugin(ScrollTrigger);

    // Canvas Storytelling Sequence
    const canvas = document.getElementById("hero-lightpass");
    const context = canvas.getContext("2d");

    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = 117;
    const currentFrame = index => (
        `assets/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
    );

    const images = [];
    const sequence = {
        frame: 0
    };

    // Preload images
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    images[0].onload = render;

    function render() {
        if (!images[sequence.frame]) return;
        context.clearRect(0, 0, canvas.width, canvas.height);

        // Calculate image aspect ratio and container aspect ratio for correct object-fit: cover drawing
        const imgRatio = images[sequence.frame].width / images[sequence.frame].height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        context.drawImage(images[sequence.frame], offsetX, offsetY, drawWidth, drawHeight);
    }

    gsap.to(sequence, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            trigger: ".storytelling",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5
        },
        onUpdate: render
    });

    // Fade storytelling text panels in and out
    const panels = gsap.utils.toArray('.fade-panel');
    panels.forEach((panel) => {
        gsap.to(panel, {
            scrollTrigger: {
                trigger: panel,
                start: "top 70%",
                end: "bottom 30%",
                scrub: true,
                onUpdate: self => {
                    // Parabola: opacity is 1 in the middle
                    const p = self.progress;
                    const opacity = Math.sin(p * Math.PI);
                    gsap.set(panel, { opacity: opacity });
                }
            }
        });
    });

    // Fade-up elements on scroll
    const fadeUpElements = gsap.utils.toArray('.fade-up');
    fadeUpElements.forEach((element) => {
        gsap.fromTo(element,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // Staggered Highlights
    gsap.utils.toArray(".highlight-card").forEach((card, i) => {
        gsap.fromTo(card,
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // Staggered Amenities
    gsap.from(".amenity-item", {
        scrollTrigger: {
            trigger: ".amenities-grid",
            start: "top 85%"
        },
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power1.out"
    });

});

// Global functions for modal
function openEnquiry() {
    document.getElementById('enquiryModal').classList.add('active');
}

function closeEnquiry() {
    document.getElementById('enquiryModal').classList.remove('active');
}

// Prevent Form Submissions from reloading
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your enquiry! Our expert will connect with you shortly.');
        closeEnquiry();
        form.reset();
    });
});
