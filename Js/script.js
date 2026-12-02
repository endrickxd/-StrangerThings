document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    const preloader = document.getElementById('preloader');
    const preloaderLogo = document.querySelector('.preloader-logo');
    const preloaderText = document.querySelector('.preloader-text');

    gsap.set(preloaderLogo, { opacity: 0, scale: 0.8 });
    gsap.set(preloaderText, { opacity: 0 });

    const tlPreloader = gsap.timeline();

    tlPreloader
        .to(preloaderLogo, { 
            duration: 1, 
            opacity: 1, 
            scale: 1, 
            ease: 'power2.out' 
        })
        .to(preloaderText, { 
            duration: 0.8, 
            opacity: 1, 
            ease: 'power1.inOut' 
        }, "-=0.5") 
        .to([preloaderLogo, preloaderText], { 
            duration: 0.7, 
            opacity: 0, 
            delay: 1 
        })
        .to(preloader, { 
            duration: 1, 
            y: '-100%', 
            ease: 'power3.inOut',
            onComplete: () => {
                playMusic();
                animateHero();
                document.body.style.overflow = 'auto'; 
            }
        });

    document.body.style.overflow = 'hidden';

    const cursor = document.querySelector('.custom-cursor');
    
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            duration: 0.2,
            x: e.clientX,
            y: e.clientY,
            ease: 'power2.out'
        });
    });

    const music = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    const musicIcon = musicBtn.querySelector('i');
    let isPlaying = false;

    function playMusic() {
        music.volume = 0.4; 
        music.play().then(() => {
            isPlaying = true;
            musicIcon.classList.remove('fa-volume-xmark');
            musicIcon.classList.add('fa-volume-high');
        }).catch(() => {
            isPlaying = false;
            console.log("Autoplay de música bloqueado. Haz clic en el botón para iniciarla.");
        });
    }

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicIcon.classList.remove('fa-volume-high');
            musicIcon.classList.add('fa-volume-xmark');
        } else {
            music.play();
            musicIcon.classList.remove('fa-volume-xmark');
            musicIcon.classList.add('fa-volume-high');
        }
        isPlaying = !isPlaying;
    });

    function animateHero() {
        gsap.to('.hero-content', {
            duration: 1.5,
            opacity: 1,
            y: 0,
            ease: 'power3.out',
            delay: 0.5 
        });
    }

    const tabButtons = document.querySelectorAll('.tab-button');
    const seasonPanels = document.querySelectorAll('.season-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const seasonId = button.dataset.season;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            seasonPanels.forEach(panel => panel.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(`season-${seasonId}`).classList.add('active');
        });
    });

   
    gsap.utils.toArray('.parallax-img').forEach(img => {
        const speed = parseFloat(img.dataset.speed); 
        const wrapper = img.closest('.character-card') || img.closest('.creature-card'); 

        if (wrapper) {
            gsap.to(img, {
                yPercent: speed * 100,
                ease: 'none',
                scrollTrigger: {
                    trigger: wrapper,
                    start: 'top bottom', 
                    end: 'bottom top',   
                    scrub: true,        
                }
            });
        }
    });

    document.querySelectorAll('.creature-card').forEach(card => {
        const toggleBtn = card.querySelector('.read-more-toggle');
        const fullDesc = card.querySelector('.full-description');

        toggleBtn.addEventListener('click', () => {
            card.classList.toggle('expanded');
            if (card.classList.contains('expanded')) {
                gsap.to(fullDesc, { maxHeight: fullDesc.scrollHeight + 20, opacity: 1, duration: 0.5, ease: 'power2.out' });
            } else {
                gsap.to(fullDesc, { maxHeight: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
            }
        });
    });

  
    gsap.utils.toArray('.content-section').forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 85%', 
                toggleActions: 'play none none none' 
            }
        });
    });

    gsap.from('.info-card', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.info-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

     gsap.from('.character-card', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.characters-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.episode-card', {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power1.out',
        scrollTrigger: {
            trigger: '.episodes-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.creature-card', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        stagger: 0.25,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.creature-gallery',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.trivia-card', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power1.out',
        scrollTrigger: {
            trigger: '.trivia-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });

});