const starsLayer = document.getElementById('starsLayer');
const sakuraContainer = document.getElementById('sakuraContainer');
const heartContainer = document.getElementById('heartContainer');
const messageCard = document.getElementById('messageCard');
const flowersContainer = document.getElementById('flowersContainer');
const textElement = document.getElementById('typewriter-text');
const gardenScene = document.getElementById('garden-scene');
const mainContainer = document.getElementById('mainContainer');
const tapMsg = document.getElementById('tap-anywhere');
const transitionContainer = document.getElementById('transition-container');
const bgMusic = document.getElementById('bgMusic');

const message = "Eres la razón de mis sonrisas. Cada pequeño detalle tuyo hace que mi mundo sea mejor. ¡Te quiero mucho! ❤️";
let index = 0;
let canTransition = false;

function createMagicDust() {
    const container = document.querySelector('#shade-main');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 1;

        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.transitionDelay = `${Math.random() * 0.2}s`;

        container.appendChild(particle);
    }
}

function initRoseMagic() {
    createMagicDust();
}

// Crear estrellas
function createStars() {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.width = `${Math.random() * 2 + 1}px`;
        star.style.height = star.style.width;
        star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
        starsLayer.appendChild(star);
    }
}

// Crear pétalos
function createSakura() {
    for (let i = 0; i < 40; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}%`;
        const size = Math.random() * 12 + 8;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.animationDuration = `${Math.random() * 5 + 7}s`;
        petal.style.animationDelay = `${Math.random() * -10}s`;
        sakuraContainer.appendChild(petal);
    }
}

// Explosión de corazones
function heartBurst() {
    for (let i = 0; i < 150; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'burst-heart';
            heart.style.left = '50%';
            heart.style.top = '50%';
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 13 + 6;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            transitionContainer.appendChild(heart);
            let posX = window.innerWidth / 2;
            let posY = window.innerHeight / 2;
            const move = () => {
                posX += vx; posY += vy;
                heart.style.left = `${posX}px`;
                heart.style.top = `${posY}px`;
                heart.style.opacity = parseFloat(heart.style.opacity || 1) - 0.012;
                if (parseFloat(heart.style.opacity) > 0) requestAnimationFrame(move);
                else heart.remove();
            };
            requestAnimationFrame(move);
        }, i * 4);
    }
}

// Máquina de escribir
function typeWriter() {
    if (index < message.length) {
        textElement.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(() => {
            tapMsg.classList.add('show-msg');
            canTransition = true;
        }, 1000);
    }
}

// Evento: click en el corazón 
heartContainer.addEventListener('click', () => {
    if (bgMusic) {
        bgMusic.play().catch(e => console.log("Error de audio:", e));
    }

    const heartImg = document.querySelector('.heart-img-large');
    heartImg.classList.add('zoom-effect');
    document.querySelector('.instruction').style.opacity = '0';

    setTimeout(() => {
        heartContainer.classList.add('hidden');
        flowersContainer.classList.remove('hidden');
        messageCard.classList.remove('hidden');
        typeWriter();
    }, 1000);
});

// Evento: click en la pantalla para pasar al jardín
document.body.addEventListener('click', () => {
    if (canTransition) {
        canTransition = false;
        heartBurst();
        mainContainer.classList.add('fade-out');
        setTimeout(() => {
            mainContainer.classList.add('hidden');
            gardenScene.classList.remove('hidden');
            initRoseMagic();
            document.getElementById('final-question').style.display = 'block';

            setTimeout(() => {
                document.querySelector('.garden-msg').style.opacity = '1';
            }, 2500);
        }, 1500);
    }
});

// Mostrar/Cerrar tarjeta final
function showFinalMessage() {
    const card = document.getElementById('final-card');
    card.classList.remove('hidden');
    setTimeout(() => card.classList.add('show-card'), 10);
}

function closeCard() {
    const card = document.getElementById('final-card');
    card.classList.remove('show-card');
    setTimeout(() => card.classList.add('hidden'), 600);
}

// Inicializar elementos base
createStars();
createSakura();

// Lógica de repulsión de partículas
document.addEventListener('mousemove', (e) => {
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        const rect = particle.getBoundingClientRect();
        const pX = rect.left + rect.width / 2;
        const pY = rect.top + rect.height / 2;
        const distX = e.clientX - pX;
        const distY = e.clientY - pY;
        const distance = Math.sqrt(distX * distX + distY * distY);

        if (distance < 100) {
            const angle = Math.atan2(distY, distX);
            const force = (100 - distance) / 2;
            const moveX = Math.cos(angle) * force * -1;
            const moveY = Math.sin(angle) * force * -1;
            particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            particle.style.transform = `translate(0, 0)`;
        }
    });
});

// 2. FRASES ALEATORIAS
const phrases = [
    "Eres mi persona favorita en el mundo. ❤️",
    "Cada día a tu lado es un regalo. 🌹",
    "Gracias por existir y por ser tú.",
    "Tu sonrisa ilumina mis días más oscuros. ✨",
    "Eres el pétalo más hermoso de mi jardín.",
    "Te quiero más de lo que las palabras pueden decir. 😊",
    "Eres mi refugio y mi alegría.",
    "A tu lado, la vida es mucho más bonita.",
    "No hay rosa que se compare con tu belleza.",
    "Eres el sueño del que nunca quiero despertar. 🌙"
];

const flower = document.querySelector('#flower-wrap');
const finalCard = document.getElementById('final-card');

let roseClickCount = 0;

flower.addEventListener('click', () => {
    roseClickCount++;

    const randomIndex = Math.floor(Math.random() * phrases.length);
    const selectedPhrase = phrases[randomIndex];

    const messageElement = document.getElementById('final-phrase');
    if (messageElement) {
        messageElement.textContent = selectedPhrase;
    }

    finalCard.classList.remove('hidden');
    finalCard.classList.add('show-card');

    const gMsg = document.querySelector('.garden-msg');
    if (gMsg) gMsg.style.opacity = '0';

    document.querySelector('#shade-main').style.boxShadow = "0 0 50px rgba(255,255,255,0.8)";

    if (roseClickCount >= 2) {
        const finalQ = document.getElementById('final-question');
        finalQ.style.display = 'block';
        setTimeout(() => {
            finalQ.style.opacity = '1';
        }, 100);
    }
});

function heartCurtain() {
    document.getElementById('final-question').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('final-question').style.display = 'none';
    }, 1000);
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'curtain-heart';

        const heartTypes = ['❤️', '💖', '💘', '💝', '💕'];
        heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];

        heart.style.left = Math.random() * 100 + 'vw';

        const size = Math.random() * 50 + 30;
        heart.style.fontSize = size + 'px';

        const duration = Math.random() * 3 + 4;
        heart.style.animationDuration = duration + 's';

        heart.style.opacity = Math.random() * 0.5 + 0.5;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 100);
}