
/* ==========================================
   CINEMATIC 3D LOVE PROPOSAL
   Main JavaScript
========================================== */

/* ==========================================
   1. PERSONALIZATION
========================================== */

const settings = {
    senderName: "Tushar",
    partnerName: "Subhashree",

    messages: [
        "You are the most beautiful part of my story. ❤️",
        "Every heartbeat reminds me of you. 💗",
        "I don't need a perfect life, I just want you in mine.",
        "You are my today and all of my tomorrows. 💍"
    ],

    letter: `My Dearest Subhashree,

I don't know exactly when you became so special to me, but somewhere along the way, you became a beautiful part of my world.

Your smile makes my ordinary days special. Your happiness matters to me more than words can express.

I cannot promise that every day will be perfect, but I can promise that I will always try to make you smile.

If I could choose one person to make countless memories with, I would choose you, again and again.

You are my favourite thought, my sweetest feeling, and a beautiful dream I never want to wake up from.

Will you let me be a part of your forever?

With all my love ❤️`
};

/* ==========================================
   2. ELEMENTS
========================================== */

const $ = (id) => document.getElementById(id);

const introScreen = $("introScreen");
const mainContent = $("mainContent");
const openBtn = $("openBtn");

const music = $("backgroundMusic");
const musicBtn = $("musicBtn");

const cube = $("photoCube");
const pauseBtn = $("cubePause");

const letterBtn = $("letterBtn");
const letterModal = $("letterModal");
const closeLetter = $("closeLetter");

const letterText = $("letterText");

const yesBtn = $("yesBtn");
const noBtn = $("noBtn");
const noMessage = $("noMessage");

const successSection = $("successSection");

const petalContainer = $("petalContainer");

const fireworksCanvas = $("fireworksCanvas");
const ctx = fireworksCanvas.getContext("2d");

/* ==========================================
   3. SET NAMES
========================================== */

$("senderName").textContent = settings.senderName;
$("partnerName").textContent = settings.partnerName;
$("letterSender").textContent = settings.senderName;
$("finalSender").textContent = settings.senderName;

/* ==========================================
   4. MUSIC SYSTEM
========================================== */

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
            updateMusicButton(true);
        } catch (error) {
            updateMusicButton(false);
            alert("Please check music/romantic.mp3");
        }

    } else {

        music.pause();
        updateMusicButton(false);

    }

});

function updateMusicButton(isPlaying) {
    musicBtn.innerHTML = isPlaying
        ? "♫ <span>Pause Music</span>"
        : "♫ <span>Play Music</span>";
}

music.addEventListener("play", () => updateMusicButton(true));
music.addEventListener("pause", () => updateMusicButton(false));

/* ==========================================
   5. OPEN WEBSITE
========================================== */

openBtn.addEventListener("click", async () => {

    introScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");

    // Start romantic music after user interaction
    try {
        await music.play();
        updateMusicButton(true);
    } catch (error) {
        updateMusicButton(false);
        console.log("Music needs manual playback.");
    }

    startTypingMessages();
    startPetals();

    // Smooth entrance
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* ==========================================
   6. ROSE PETALS ANIMATION
========================================== */

let petalsRunning = false;

function createPetal() {

    if (!petalsRunning) return;

    const petal = document.createElement("div");

    petal.className = "petal";

    const petals = ["🌹", "🌸", "♥", "🌺"];

    petal.textContent =
        petals[Math.floor(Math.random() * petals.length)];

    petal.style.left = Math.random() * 100 + "vw";

    const duration = 6 + Math.random() * 7;

    petal.style.animationDuration = duration + "s";

    petal.style.fontSize =
        (12 + Math.random() * 15) + "px";

    petalContainer.appendChild(petal);

    setTimeout(() => petal.remove(), duration * 1000);

}

let petalTimer = null;

function startPetals() {

    if (petalsRunning) return;

    petalsRunning = true;

    petalTimer = setInterval(createPetal, 450);

}

/* ==========================================
   7. TYPING LOVE MESSAGES
========================================== */

let messageIndex = 0;
let characterIndex = 0;
let deleting = false;

function startTypingMessages() {

    const target = $("typingMessage");

    if (!target) return;

    function type() {

        const currentMessage =
            settings.messages[messageIndex];

        if (!deleting) {

            target.textContent =
                currentMessage.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentMessage.length) {

                deleting = true;
                setTimeout(type, 1800);
                return;

            }

            setTimeout(type, 65);

        } else {

            target.textContent =
                currentMessage.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {

                deleting = false;

                messageIndex =
                    (messageIndex + 1) % settings.messages.length;

                setTimeout(type, 400);
                return;

            }

            setTimeout(type, 30);

        }

    }

    type();

}

/* ==========================================
   8. 3D ROTATING PHOTO CUBE
========================================== */

let cubePaused = false;

let cubeX = 0;
let cubeY = 0;
let manualCubeMode = false;


function updateCube() {

    const depth = window.innerWidth <= 600 ? 105 : 125;

    cube.style.transform =
        `translateZ(-${depth}px) rotateX(${cubeX}deg) rotateY(${cubeY}deg)`;

}
function manualRotate(direction) {

    cubePaused = true;
    manualCubeMode = true;

    cube.style.animation = "none";

    pauseBtn.textContent = "Resume Rotation";

    cubeY += direction * 90;

    updateCube();

}

$("rotateLeft").addEventListener("click", () => {
    manualRotate(-1);
});

$("rotateRight").addEventListener("click", () => {
    manualRotate(1);
});


pauseBtn.addEventListener("click", () => {

   if (cubePaused) {

        cubePaused = false;
        manualCubeMode = false;

        cube.style.animation = "";
        cube.style.animationPlayState = "running";

        pauseBtn.textContent = "Pause Rotation";

    } else {

        cubePaused = true;

        cube.style.animationPlayState = "paused";

        pauseBtn.textContent = "Resume Rotation";

    }

});

/* ==========================================
   9. SECRET LOVE LETTER
========================================== */

let letterTypingStarted = false;
let letterPosition = 0;
let letterTimer = null;

function typeLetter() {

    if (letterPosition >= settings.letter.length) {
        return;
    }

    letterText.textContent +=
        settings.letter.charAt(letterPosition);

    letterPosition++;

    letterTimer = setTimeout(typeLetter, 35);

}

letterBtn.addEventListener("click", () => {

    letterModal.classList.remove("hidden");

    if (!letterTypingStarted) {

        letterTypingStarted = true;
        letterPosition = 0;
        letterText.textContent = "";

        typeLetter();

    }

});

function closeLoveLetter() {

    letterModal.classList.add("hidden");

    if (letterTimer) {
        clearTimeout(letterTimer);
    }

}

closeLetter.addEventListener("click", closeLoveLetter);

letterModal.addEventListener("click", (event) => {

    if (event.target === letterModal) {
        closeLoveLetter();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeLoveLetter();
    }

});

/* ==========================================
   10. NO BUTTON
========================================== */

let noCount = 0;

const noMessages = [
    "Are you sure? 🥺",
    "Please think once again! ❤️",
    "My heart is waiting for your YES! 💗",
    "One little YES can make my day! 🌹",
    "I'll keep smiling and hoping! 💕"
];

noBtn.addEventListener("click", () => {

    noCount++;

    noMessage.textContent =
        noMessages[Math.min(noCount - 1, noMessages.length - 1)];

    // Playful movement inside the proposal section
    const maxX = Math.min(window.innerWidth * 0.2, 90);
    const maxY = 35;

    const x = (Math.random() * 2 - 1) * maxX;
    const y = (Math.random() * 2 - 1) * maxY;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

});

/* ==========================================
   11. FIREWORKS ENGINE
========================================== */

let particles = [];
let fireworksRunning = false;
let fireworksFrame = null;

function resizeCanvas() {

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    fireworksCanvas.width =
        window.innerWidth * pixelRatio;

    fireworksCanvas.height =
        window.innerHeight * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

function createFirework(x, y) {

    const colors = [
        "#ff4d87",
        "#ffd27f",
        "#ffffff",
        "#ff8fbd",
        "#e9a5ff"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const count = 65;

    for (let i = 0; i < count; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            1.5 + Math.random() * 5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,
            size: 1.5 + Math.random() * 2.5,

            color: color,

            gravity: 0.045 + Math.random() * 0.035

        });

    }

}

function animateFireworks() {

    if (!fireworksRunning) return;

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((particle) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += particle.gravity;

        particle.vx *= 0.99;
        particle.vy *= 0.99;

        particle.alpha -= 0.009;

        if (particle.alpha <= 0) return;

        ctx.globalAlpha = particle.alpha;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;

    particles = particles.filter(
        particle => particle.alpha > 0
    );

    fireworksFrame =
        requestAnimationFrame(animateFireworks);

}

function launchFireworks() {

    fireworksCanvas.style.display = "block";

    fireworksRunning = true;

    particles = [];

    animateFireworks();

    let launchCount = 0;

    const launchTimer = setInterval(() => {

        if (!fireworksRunning) {
            clearInterval(launchTimer);
            return;
        }

        const x =
            60 + Math.random() * (window.innerWidth - 120);

        const y =
            70 + Math.random() * (window.innerHeight * 0.55);

        createFirework(x, y);

        launchCount++;

        if (launchCount >= 18) {
            clearInterval(launchTimer);
        }

    }, 350);

    setTimeout(() => {

        fireworksRunning = false;

        cancelAnimationFrame(fireworksFrame);

        particles = [];

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        fireworksCanvas.style.display = "none";

    }, 10000);

}

/* ==========================================
   12. YES BUTTON - FINAL SURPRISE
========================================== */

let proposalAccepted = false;

yesBtn.addEventListener("click", () => {

    if (proposalAccepted) return;

    proposalAccepted = true;

    // Reveal final message
    successSection.classList.remove("hidden");

    noMessage.textContent = "";

    yesBtn.textContent = "YES FOREVER ♥";

    yesBtn.disabled = true;
    noBtn.disabled = true;

    noBtn.style.display = "none";

    // Stop the moving cube
    cube.style.animationPlayState = "paused";

    // Launch fireworks
    launchFireworks();

    // More rose petals
    for (let i = 0; i < 25; i++) {
        setTimeout(createPetal, i * 100);
    }

    // Scroll to success section
    setTimeout(() => {

        successSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

});

/* ==========================================
   13. IMAGE FALLBACK
========================================== */

document.querySelectorAll(".cube-face img").forEach((img) => {

    img.addEventListener("error", () => {

        img.style.opacity = "0.2";
        img.alt = "Photo not found - Check your image file";

        console.warn("Image not found:", img.getAttribute("src"));

    });

});

/* ==========================================
   14. INITIALIZATION
========================================== */

console.log(
    "❤️ Cinematic Proposal Website Loaded Successfully!"
);

console.log(
    "Made with love for " + settings.partnerName
);
