document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.createElement('div');
    cursor.classList.add('cursor-follower');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
    });

    // Scroll Progress
    const progress = document.createElement('div');
    progress.classList.add('scroll-progress');
    document.body.appendChild(progress);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progress.style.width = scrolled + "%";
    });

    // Reveal Animations on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 150;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Tech Orbit Logic
    const items = document.querySelectorAll('.orbit-item');
    const radius = 220;
    const total = items.length;

    const arrangeOrbit = () => {
        items.forEach((item, i) => {
            const angle = (i / total) * (Math.PI * 2);
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * (radius * 0.4); // Subtle ellipse for 3D feel
            const z = Math.sin(angle) * radius;
            item.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
            item.style.opacity = (z + radius) / (radius * 2) + 0.3; // Depth fading
        });
    };

    arrangeOrbit();

    // Auto-rotate orbit slowly
    let rotation = 0;
    const animateOrbit = () => {
        rotation += 0.005;
        items.forEach((item, i) => {
            const angle = ((i / total) * (Math.PI * 2)) + rotation;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * (radius * 0.3);
            const z = Math.sin(angle) * radius;
            item.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
            item.style.opacity = (z + radius) / (radius * 2) + 0.3;
            item.style.zIndex = Math.round(z);
        });
        requestAnimationFrame(animateOrbit);
    };

    animateOrbit();

    // Project Gallery
    const projectImages = {
        'misgustos-shop': [
            'img/misgustosshop.png'
        ],
        'kamila-rrhh': [
            'img/kamila-dashboard.jpeg',
            'img/kamila-payroll.jpeg',
            'img/kamila-facial-recognition.jpeg',
            'img/kamila-employees.jpeg',
            'img/kamila-login.jpeg'
        ]
    };

    const overlay = document.getElementById('galleryOverlay');
    const galleryImage = document.getElementById('galleryImage');
    const galleryCounter = document.getElementById('galleryCounter');
    const galleryThumbs = document.getElementById('galleryThumbs');
    const galleryClose = document.getElementById('galleryClose');
    const galleryPrev = document.getElementById('galleryPrev');
    const galleryNext = document.getElementById('galleryNext');

    let currentProject = [];
    let currentIndex = 0;

    function openGallery(projectId) {
        currentProject = projectImages[projectId] || [];
        if (!currentProject.length) return;
        currentIndex = 0;
        showImage();
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function showImage() {
        galleryImage.src = currentProject[currentIndex];
        galleryImage.alt = `Imagen ${currentIndex + 1}`;
        galleryCounter.textContent = `${currentIndex + 1} / ${currentProject.length}`;

        galleryThumbs.innerHTML = '';
        currentProject.forEach((src, i) => {
            const thumb = document.createElement('img');
            thumb.src = src;
            thumb.alt = `Thumb ${i + 1}`;
            if (i === currentIndex) thumb.classList.add('active');
            thumb.addEventListener('click', () => {
                currentIndex = i;
                showImage();
            });
            galleryThumbs.appendChild(thumb);
        });

        galleryPrev.style.display = currentProject.length > 1 ? 'flex' : 'none';
        galleryNext.style.display = currentProject.length > 1 ? 'flex' : 'none';
    }

    function prevImage() {
        if (currentProject.length < 2) return;
        currentIndex = (currentIndex - 1 + currentProject.length) % currentProject.length;
        showImage();
    }

    function nextImage() {
        if (currentProject.length < 2) return;
        currentIndex = (currentIndex + 1) % currentProject.length;
        showImage();
    }

    function closeGallery() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.project;
            openGallery(projectId);
        });
    });

    galleryClose.addEventListener('click', closeGallery);
    galleryPrev.addEventListener('click', prevImage);
    galleryNext.addEventListener('click', nextImage);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeGallery();
    });

    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('active')) return;
        if (e.key === 'Escape') closeGallery();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    });

    // Console Typing Effect (Minimal)
    const consoleText = document.querySelector('#console-content');
    // We could add more complex typing here if needed.

    // Magnetic effect for buttons
    const magneticBtns = document.querySelectorAll('.btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
        });
    });
});
