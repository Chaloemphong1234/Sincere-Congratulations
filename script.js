/* script.js - Dynamic Interaction and Loading */

document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    const friendsGrid = document.getElementById('friends-grid');
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const closeModal = document.querySelector('.close-modal');
    const loadMoreBtn = document.getElementById('load-more');

    // Configuration
    const FOLDER_1_COUNT = 27; // pdf24_convertImage
    const FOLDER_2_COUNT = 89; // im
    const IM2_INDICES = [12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
    const ALL_IMAGES = [];

    const balloonColors = ['#b89e6b', '#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9ff3', '#a29bfe'];

    for (let i = 1; i <= FOLDER_1_COUNT; i++) ALL_IMAGES.push(`pdf24_convertImage/1 (${i}).jpg`);
    for (let i = 1; i <= FOLDER_2_COUNT; i++) ALL_IMAGES.push(`im/1 (${i}).jpg`);
    IM2_INDICES.forEach(i => ALL_IMAGES.push(`im2/1 (${i}).JPEG`));

    const TOTAL_IMAGES = ALL_IMAGES.length;
    const IMAGES_PER_LOAD = 12;
    let currentImageCount = 0;

    // Helper to create gallery items
    function createGalleryItem(index) {
        const item = document.createElement('div');
        item.className = 'gallery-item fade-in';
        item.style.animationDelay = `${(index % IMAGES_PER_LOAD) * 0.1}s`;

        const img = document.createElement('img');
        const imgSrc = ALL_IMAGES[index];
        img.src = imgSrc;
        img.alt = `Graduation Memory ${index + 1}`;
        img.loading = 'lazy';

        // Error handling for missing images - try alternative extensions
        img.onerror = function () {
            if (this.src.endsWith('.jpg')) {
                this.src = this.src.replace('.jpg', '.JPEG');
            } else if (this.src.endsWith('.JPEG')) {
                this.src = this.src.replace('.JPEG', '.JPG');
            } else if (this.src.endsWith('.JPG')) {
                this.src = this.src.replace('.JPG', '.heic');
            } else {
                this.src = `https://picsum.photos/seed/${index + 1}/500/500`;
                this.onerror = null; // Prevent infinite loop
            }
        };

        item.appendChild(img);

        item.onclick = () => {
            modal.style.display = "flex";
            modalImg.src = img.src;
        };

        return item;
    }

    // Load Gallery Images
    function loadGallery() {
        const remaining = TOTAL_IMAGES - currentImageCount;
        const toLoad = Math.min(remaining, IMAGES_PER_LOAD);

        for (let i = 0; i < toLoad; i++) {
            galleryGrid.appendChild(createGalleryItem(currentImageCount + i));
        }

        currentImageCount += toLoad;

        if (currentImageCount >= TOTAL_IMAGES) {
            loadMoreBtn.style.display = 'none';
        }
    }

    // List of names for the Friends section (im3)
    const FRIEND_NAMES = [
        "นายสมบัติ แสนวิลัย",
        "นายปรีชา ลุงโชติ",
        "นายเฉลิมพงษ์ กินตาว",
        "นายธนกร สิทธิ",
        "นายมณฑล ติยะโคตร",
        "นายธีรภัทร สุขอุดม",
        "นายทวีเกียรติ พวงยะ",
        "นางสาวชุติมา มุกดาธนพงศ์",
        "นางสาวหทัยชนก อวยชัย"
    ];

    // Load Friends from im3
    function loadFriends() {
        FRIEND_NAMES.forEach((name, index) => {
            const i = index + 1;
            const card = document.createElement('div');
            card.className = 'friend-card fade-in';
            card.style.animationDelay = `${index * 0.15}s`;

            const imgSrc = `im3/รูปภาพ${i}.png`;

            card.innerHTML = `
                <div class="friend-image-wrapper">
                    <img src="${imgSrc}" alt="${name}" onerror="this.src='https://i.pravatar.cc/150?u=${i}'">
                </div>
                <h3 class="friend-name">${name}</h3>
                <p class="friend-role">Classmate & Friend</p>
            `;

            card.onclick = () => {
                modal.style.display = "flex";
                modalImg.src = imgSrc;
            };

            friendsGrid.appendChild(card);
        });
    }

    // Modal behavior
    closeModal.onclick = () => {
        modal.style.display = "none";
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };

    // Initialize
    loadGallery();
    loadFriends();

    // Event Listeners
    loadMoreBtn.onclick = loadGallery;

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-header').forEach(header => {
        header.classList.add('fade-in');
        observer.observe(header);
    });

    // --- Celebratory Effects: Balloons & Confetti ---
    const effectsContainer = document.getElementById('effects-container');

    function createConfetti(x, y, count = 35) {
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            confetti.style.backgroundColor = balloonColors[Math.floor(Math.random() * balloonColors.length)];

            const tx = (Math.random() - 0.5) * 400;
            const ty = (Math.random() - 0.5) * 400 - 100;

            confetti.style.setProperty('--tx', `${tx}px`);
            confetti.style.setProperty('--ty', `${ty}px`);
            confetti.style.animation = `confettiFall ${1.5 + Math.random() * 2}s forwards ease-out`;

            effectsContainer.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }
    }

    function spawnBalloon() {
        if (document.hidden) return;
        const balloon = document.createElement('div');
        balloon.className = 'balloon';

        const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        balloon.style.backgroundColor = color;
        balloon.style.color = color;

        const startX = Math.random() * 100;
        balloon.style.left = startX + 'vw';

        const duration = 12 + Math.random() * 10;
        balloon.style.animation = `floatUp ${duration}s forwards linear`;

        const string = document.createElement('div');
        string.className = 'balloon-string';
        balloon.appendChild(string);

        balloon.onclick = () => {
            const rect = balloon.getBoundingClientRect();
            createConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 60);
            balloon.remove();
        };

        effectsContainer.appendChild(balloon);
        setTimeout(() => { if (balloon.parentElement) balloon.remove(); }, duration * 1000);
    }

    // Spawn balloons periodically
    setInterval(spawnBalloon, 2500);

    // Initial burst of balloons
    for (let i = 0; i < 6; i++) {
        setTimeout(spawnBalloon, i * 1000);
    }
});
